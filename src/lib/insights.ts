import "server-only";

import { unstable_cache } from "next/cache";
import { insightsConfig } from "@/config/insights";
import { buildInsightsFallback } from "@/config/insights-fallback";
import { talvessStatsGet, talvessStatsUrl } from "@/lib/talvess-stats";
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

function regionLabel() {
  return process.env.VERCEL_REGION ?? "local";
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

async function readInsights(
  startDate: string,
  endDate: string,
  dates: string[],
): Promise<InsightReport> {
  if (!process.env.TALVESS_STATS_KEY) throw new Error("Insights are not configured");

  const url = talvessStatsUrl("/api/v1/stats/traffic", {
    startDate,
    endDate,
    interval: "daily",
    section: "summary",
  });
  const response = await talvessStatsGet(url);

  const payload: unknown = await response.json();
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
}

const loadInsights = unstable_cache(readInsights, ["talvess-insights"], {
  revalidate: 900,
});

export async function getInsights(): Promise<InsightReport> {
  const today = new Date().toISOString().slice(0, 10);
  const end = Date.parse(`${today}T00:00:00Z`);
  const dates = Array.from({ length: insightsConfig.days }, (_, index) =>
    new Date(end - (insightsConfig.days - 1 - index) * DAY_MS)
      .toISOString()
      .slice(0, 10),
  );
  const fallback = buildInsightsFallback(dates);

  if (!process.env.TALVESS_STATS_KEY) {
    logInsightsFailure(
      `Insights request failed: not configured region=${regionLabel()}; using fallback`,
    );
    return fallback;
  }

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
        `region=${regionLabel()}; using fallback`,
      ]
        .filter(Boolean)
        .join(" "),
    );
    return fallback;
  }
}
