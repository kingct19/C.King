import "server-only";

/* Lifetime visitors from Talvess. The key is website-scoped and server-only.
   Talvess caches matching reports for 900 seconds, so this uses the same window. */

const TALVESS_STATS_KEY = process.env.TALVESS_STATS_KEY;
const TALVESS_ORIGIN = process.env.TALVESS_ORIGIN ?? "https://talvess.app";

export async function getVisitorCount(): Promise<number | null> {
  if (!TALVESS_STATS_KEY) return null;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const origin = TALVESS_ORIGIN.replace(/\/+$/, "");

    const response = await fetch(
      `${origin}/api/v1/stats/visitors?period=lifetime`,
      {
        next: { revalidate: 900 },
        headers: {
          Authorization: `Bearer ${TALVESS_STATS_KEY}`,
          Accept: "application/json",
        },
        signal: controller.signal,
      },
    ).finally(() => clearTimeout(timeout));

    if (!response.ok) {
      console.error("Visitor count request failed:", response.status);
      return null;
    }

    const payload: unknown = await response.json();
    const data =
      typeof payload === "object" && payload !== null && "data" in payload
        ? payload.data
        : null;
    const count =
      typeof data === "object" && data !== null && "count" in data
        ? data.count
        : null;

    if (typeof count !== "number" || !Number.isSafeInteger(count) || count < 0) {
      console.error("Visitor count is invalid");
      return null;
    }

    return count;
  } catch (error) {
    console.error(
      "Visitor count request failed:",
      error instanceof Error ? error.name : "Unknown error",
    );
    return null;
  }
}
