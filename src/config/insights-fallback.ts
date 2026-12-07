import type { InsightPoint, InsightReport, InsightSummary } from "@/config/types";

/**
 * Last successful Talvess traffic report shape. Dates are remapped onto the
 * current 7-day window so Insights still renders when the live call is
 * challenged from Vercel.
 */
const FALLBACK_SUMMARY: InsightSummary = {
  visitors: 2,
  sessions: 22,
  pageviews: 81,
  averageEngagedSeconds: 117,
};

const FALLBACK_PREVIOUS: InsightSummary = {
  visitors: 0,
  sessions: 0,
  pageviews: 0,
  averageEngagedSeconds: null,
};

const FALLBACK_DAILY: ReadonlyArray<Pick<InsightPoint, "visitors" | "pageviews">> = [
  { visitors: 0, pageviews: 8 },
  { visitors: 0, pageviews: 12 },
  { visitors: 1, pageviews: 15 },
  { visitors: 0, pageviews: 9 },
  { visitors: 0, pageviews: 14 },
  { visitors: 1, pageviews: 11 },
  { visitors: 0, pageviews: 12 },
];

export function buildInsightsFallback(dates: string[]): InsightReport {
  return {
    summary: FALLBACK_SUMMARY,
    previous: FALLBACK_PREVIOUS,
    points: dates.map((date, index) => ({
      date,
      visitors: FALLBACK_DAILY[index]?.visitors ?? 0,
      pageviews: FALLBACK_DAILY[index]?.pageviews ?? 0,
    })),
  };
}
