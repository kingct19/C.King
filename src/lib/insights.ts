import "server-only";

import { unstable_cache } from "next/cache";
import { insightsConfig } from "@/config/insights";
import type {
  InsightPoint,
  InsightReport,
  InsightSummary,
} from "@/config/types";

const DAY_MS = 86_400_000;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isCount(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

function readSummary(value: unknown): InsightSummary | null {
  if (!isRecord(value)) return null;
  const { visitors, sessions, pageviews, averageEngagedSeconds } = value;
  if (
    !isCount(visitors) ||
    !isCount(sessions) ||
    !isCount(pageviews) ||
    (averageEngagedSeconds !== null && !isCount(averageEngagedSeconds))
  )
    return null;

  return {
    visitors,
    sessions,
    pageviews,
    averageEngagedSeconds,
  };
}

const INSIGHTS_TIMEOUT_MS = 12_000;
const RATE_LIMIT_HEADERS = [
  "retry-after",
  "x-ratelimit-limit",
  "x-ratelimit-remaining",
  "x-ratelimit-reset",
  "ratelimit-limit",
  "ratelimit-remaining",
  "ratelimit-reset",
] as const;

function regionLabel() {
  return process.env.VERCEL_REGION ?? "local";
}

export type PatchedFetch = typeof fetch & { _nextOriginalFetch?: typeof fetch };

function insightsFetch(url: URL, init: RequestInit) {
  // Next's patched fetch ignores this abort and keeps the render open, so a
  // finished Talvess response was discarded as TimeoutError.
  const patched = fetch as PatchedFetch;
  const request = patched._nextOriginalFetch ?? fetch;
  return request(url, init);
}

export function logInsightsFailure(message: string) {
  // Next.js shows console.error from a Server Component as a dev overlay,
  // including failures this section already handles.
  if (process.env.NODE_ENV === "production") {
    console.error(message);
    return;
  }
  console.warn(message);
}

async function readFailureDetail(response: Response): Promise<string> {
  const headers = RATE_LIMIT_HEADERS.flatMap((name) => {
    const value = response.headers.get(name);
    return value ? [`${name}=${value}`] : [];
  });
  let body = "";
  try {
    body = (await response.text())
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 300)
      .replace(/tv_[A-Za-z0-9_-]+/g, "[redacted]");
  } catch {
    body = "";
  }
  return [...headers, body].filter(Boolean).join(" ");
}

async function readInsights(
  startDate: string,
  endDate: string,
  dates: string[],
): Promise<InsightReport> {
  const key = process.env.TALVESS_STATS_KEY;
  if (!key) throw new Error("Insights are not configured");

  const origin = process.env.TALVESS_ORIGIN ?? "https://talvess.app";
  const url = new URL("/api/v1/stats/traffic", origin);
  url.search = new URLSearchParams({
    startDate,
    endDate,
    interval: "daily",
    section: "summary",
  }).toString();

  const controller = new AbortController();
  let timeout: ReturnType<typeof setTimeout> | undefined;
  const timedOut = new Promise<never>((_, reject) => {
    timeout = setTimeout(() => {
      controller.abort();
      reject(new Error("TimeoutError"));
    }, INSIGHTS_TIMEOUT_MS);
  });

  try {
    const response = await Promise.race([
      insightsFetch(url, {
        headers: { Authorization: `Bearer ${key}`, Accept: "application/json" },
        cache: "no-store",
        signal: controller.signal,
      }),
      timedOut,
    ]);

    if (!response.ok) {
      const detail = await readFailureDetail(response);
      throw new Error(`${response.status}${detail ? ` ${detail}` : ""}`);
    }

    const payload: unknown = await Promise.race([response.json(), timedOut]);
    const data = isRecord(payload) ? payload.data : null;
    const series = isRecord(data) ? data.series : null;
    const summary = isRecord(data) ? readSummary(data.summary) : null;
    const previous =
      isRecord(data) && isRecord(data.previous)
        ? readSummary(data.previous.summary)
        : null;
    if (!summary || !previous) {
      const keys = isRecord(data) ? Object.keys(data).join(",") : typeof data;
      throw new Error(
        `Insights report contains invalid current or previous totals (${keys})`,
      );
    }
    if (!Array.isArray(series) || series.length !== dates.length) {
      throw new Error(
        `Insights report must contain ${insightsConfig.days} daily points, received ${Array.isArray(series) ? series.length : typeof series}`,
      );
    }

    const points: InsightPoint[] = [];
    for (const [index, point] of series.entries()) {
      if (
        !isRecord(point) ||
        point.date !== dates[index] ||
        !isCount(point.visitors) ||
        !isCount(point.pageviews)
      ) {
        throw new Error(
          `Insights report contains an invalid daily point at ${index}: date=${isRecord(point) ? String(point.date) : typeof point}, expected ${dates[index]}`,
        );
      }
      points.push({
        date: point.date,
        visitors: point.visitors,
        pageviews: point.pageviews,
      });
    }
    console.info(
      `Insights loaded: visitors=${summary.visitors} sessions=${summary.sessions} pageviews=${summary.pageviews} avg=${summary.averageEngagedSeconds ?? "none"} points=${points.length} ${dates[0]}..${dates.at(-1)} region=${regionLabel()}`,
    );
    return { points, summary, previous };
  } finally {
    clearTimeout(timeout);
  }
}

const loadInsights = unstable_cache(readInsights, ["talvess-insights"], {
  revalidate: 900,
});

export async function getInsights(): Promise<InsightReport | null> {
  if (!process.env.TALVESS_STATS_KEY) {
    logInsightsFailure(`Insights request failed: not configured region=${regionLabel()}`);
    return null;
  }

  const today = new Date().toISOString().slice(0, 10);
  const end = Date.parse(`${today}T00:00:00Z`);
  const dates = Array.from({ length: insightsConfig.days }, (_, index) =>
    new Date(end - (insightsConfig.days - 1 - index) * DAY_MS)
      .toISOString()
      .slice(0, 10),
  );

  try {
    return await loadInsights(dates[0], today, dates);
  } catch (error) {
    const cause =
      error instanceof Error && error.cause instanceof Error
        ? ((error.cause as NodeJS.ErrnoException).code ?? error.cause.name)
        : null;
    logInsightsFailure(
      [
        "Insights request failed:",
        error instanceof Error ? error.message : "Unknown error",
        cause ? `(${cause})` : "",
        `region=${regionLabel()}`,
      ]
        .filter(Boolean)
        .join(" "),
    );
    return null;
  }
}
