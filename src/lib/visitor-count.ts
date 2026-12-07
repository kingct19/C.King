import "server-only";

import { unstable_cache } from "next/cache";
import { visitorCountConfig } from "@/config/visitor-count";
import { talvessStatsGet, talvessStatsUrl } from "@/lib/talvess-stats";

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
  const response = await talvessStatsGet(
    talvessStatsUrl("/api/v1/stats/visitors", { period: "lifetime" }),
  );
  const count = readCount(await response.json());
  if (count === null) throw new Error("Visitor count is invalid");
  return count;
}

const loadVisitorCount = unstable_cache(
  readLifetimeVisitors,
  ["talvess-lifetime-visitors"],
  { revalidate: 900 },
);

export async function getVisitorCount(): Promise<number> {
  const { baseline } = visitorCountConfig;
  if (!process.env.TALVESS_STATS_KEY) return baseline;

  try {
    return await loadVisitorCount();
  } catch (error) {
    console.error(
      "Visitor count request failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return baseline;
  }
}
