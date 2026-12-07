import "server-only";

const TALVESS_ORIGIN =
  process.env.TALVESS_ORIGIN ?? "https://talvess.vercel.app";

type PatchedFetch = typeof fetch & { _nextOriginalFetch?: typeof fetch };

function statsFetch(url: URL, init: RequestInit) {
  // Next's patched fetch ignores AbortSignal and keeps the page render open
  // until the socket ends, which is the multi-second GET / hang.
  const patched = fetch as PatchedFetch;
  const request = patched._nextOriginalFetch ?? fetch;
  return request(url, init);
}

function readErrorCode(body: string): string | null {
  try {
    const payload: unknown = JSON.parse(body);
    if (typeof payload !== "object" || payload === null || !("error" in payload)) {
      return null;
    }
    const error = payload.error;
    if (typeof error !== "object" || error === null || !("code" in error)) {
      return null;
    }
    return typeof error.code === "string" ? error.code : null;
  } catch {
    return null;
  }
}

export function talvessStatsUrl(path: string, search: Record<string, string>) {
  const url = new URL(path, TALVESS_ORIGIN.replace(/\/+$/, ""));
  url.search = new URLSearchParams(search).toString();
  return url;
}

async function readFailure(response: Response): Promise<{ code: string | null; detail: string }> {
  const retryAfter = response.headers.get("retry-after");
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
  return {
    code: readErrorCode(body),
    detail: [body, retryAfter ? `retry-after=${retryAfter}` : ""].filter(Boolean).join(" "),
  };
}

/* Stats API client from https://talvess.app/docs/stats-api.
   One attempt. Talvess already caches the report for 900 seconds, and a
   retry during render is what stretched GET / past 30 seconds. */
export async function talvessStatsGet(url: URL): Promise<Response> {
  const key = process.env.TALVESS_STATS_KEY;
  if (!key) throw new Error("TALVESS_STATS_KEY is missing");

  const response = await statsFetch(url, {
    headers: {
      Authorization: `Bearer ${key}`,
      Accept: "application/json",
    },
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });
  if (response.ok) return response;

  const failure = await readFailure(response);
  const retryAfter = response.headers.get("retry-after");
  throw new Error(
    [
      String(response.status),
      failure.code,
      failure.code === "RATE_LIMITED"
        ? `Retry after ${retryAfter || "60"} seconds.`
        : "",
      failure.detail,
    ]
      .filter(Boolean)
      .join(" "),
  );
}
