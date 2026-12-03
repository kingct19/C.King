import "server-only";

import { unstable_cache } from "next/cache";

/* Lifetime visitors from Talvess. The key is website-scoped and server-only.
   A successful count is cached for 900 seconds. Rate limits are retried and
   are not cached, so a busy static build does not freeze the footer at empty. */

const TALVESS_STATS_KEY = process.env.TALVESS_STATS_KEY;
const TALVESS_ORIGIN = process.env.TALVESS_ORIGIN ?? "https://talvess.app";

function describeRecord(record: Record<string, unknown>): string {
  return Object.entries(record)
    .slice(0, 8)
    .map(([key, value]) => {
      if (typeof value === "number" || typeof value === "boolean") return `${key}=${String(value)}`;
      const text = readShortText(value);
      return text ? `${key}=${text}` : `${key}:${typeof value}`;
    })
    .join(" ");
}

function readShortText(value: unknown): string {
  if (typeof value !== "string") return "";
  const text = value.replace(/\s+/g, " ").trim();
  if (!text || text.length > 120) return "";
  return text;
}

async function readFailureDetail(response: Response): Promise<string> {
  const retryAfter = response.headers.get("retry-after");
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("json")) {
    return [contentType, retryAfter ? `retry ${retryAfter}` : ""].filter(Boolean).join(" ");
  }
  try {
    const payload: unknown = await response.json();
    if (typeof payload !== "object" || payload === null) return contentType;
    const record = payload as Record<string, unknown>;
    const nested =
      typeof record.error === "object" && record.error !== null
        ? describeRecord(record.error as Record<string, unknown>)
        : "";
    const fields = describeRecord(record);
    return [nested, fields, retryAfter ? `retry ${retryAfter}` : ""].filter(Boolean).join(" ");
  } catch {
    return contentType;
  }
}

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function readCount(payload: unknown): number | null {
  const data =
    typeof payload === "object" && payload !== null && "data" in payload
      ? payload.data
      : null;
  const count =
    typeof data === "object" && data !== null && "count" in data
      ? data.count
      : null;
  if (typeof count !== "number" || !Number.isSafeInteger(count) || count < 0) {
    return null;
  }
  return count;
}

async function readLifetimeVisitors(): Promise<number> {
  if (!TALVESS_STATS_KEY) {
    throw new Error("Visitor count is not configured");
  }

  const origin = TALVESS_ORIGIN.replace(/\/+$/, "");
  const url = `${origin}/api/v1/stats/visitors?period=lifetime`;
  let failure = "Visitor count request failed";

  for (let attempt = 0; attempt < 4; attempt += 1) {
    try {
      const response = await fetch(url, {
        cache: "no-store",
        headers: {
          Authorization: `Bearer ${TALVESS_STATS_KEY}`,
          Accept: "application/json",
          "User-Agent": "Mozilla/5.0 (compatible; chandlerking.dev/1.0)",
        },
        signal: AbortSignal.timeout(8000),
      });

      if (response.status === 429 || response.status >= 500) {
        const detail = await readFailureDetail(response);
        failure = `Visitor count request failed: ${response.status}${detail ? ` ${detail}` : ""}`;
        if (attempt < 3) {
          const retryAfter = Number(response.headers.get("retry-after"));
          const delay = Number.isFinite(retryAfter)
            ? Math.min(Math.max(retryAfter, 0) * 1000, 5000)
            : 750 * 2 ** attempt;
          await wait(delay);
          continue;
        }
        break;
      }

      if (!response.ok) {
        failure = `Visitor count request failed: ${response.status}`;
        break;
      }

      const count = readCount(await response.json());
      if (count === null) throw new Error("Visitor count is invalid");
      return count;
    } catch (error) {
      failure = error instanceof Error ? error.message : "Visitor count request failed";
      if (attempt === 3 || failure.includes("invalid") || failure.includes("not configured")) {
        break;
      }
      await wait(750 * 2 ** attempt);
    }
  }

  console.error(failure);
  throw new Error(failure);
}

const loadVisitorCount = unstable_cache(
  readLifetimeVisitors,
  ["talvess-lifetime-visitors"],
  { revalidate: 900 },
);

export async function getVisitorCount(): Promise<number | null> {
  try {
    return await loadVisitorCount();
  } catch {
    return null;
  }
}
