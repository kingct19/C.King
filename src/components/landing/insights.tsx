import { Suspense } from "react";
import { GitHubSection } from "@/components/landing/github-section";
import { InsightsChart } from "@/components/landing/insights-chart";
import { InsightsSummary } from "@/components/landing/insights-summary";
import { GitSkeleton } from "@/components/skeletons/github-skeleton";
import { insightsConfig } from "@/config/insights";
import { getInsights, logInsightsFailure } from "@/lib/insights";

async function InsightsContent() {
  const report = await getInsights();

  if (!report) {
    logInsightsFailure("Insights section: unavailable");
    return (
      <p
        role="status"
        className="flex h-54 items-center justify-center px-6 text-sm text-muted-foreground"
      >
        {insightsConfig.unavailable}
      </p>
    );
  }

  console.info(
    `Insights section: visitors=${report.summary.visitors} sessions=${report.summary.sessions} pageviews=${report.summary.pageviews} points=${report.points.length}`,
  );

  return (
    <>
      <InsightsSummary summary={report.summary} previous={report.previous} />
      <InsightsChart points={report.points} />
    </>
  );
}

export function Insights() {
  return (
    <section
      aria-labelledby="insights-heading"
      className="cv-auto border-t border-dashed pt-6"
    >
      <h2 id="insights-heading" className="section-heading">
        {insightsConfig.title}
      </h2>
      <Suspense
        fallback={
          <div
            role="status"
            aria-label={insightsConfig.loading}
            className="mt-2.5 h-[367px] border-y border-border motion-safe:animate-pulse sm:h-[272px]"
          >
            <div className="blueprint-bg h-[175px] opacity-50 sm:h-20" />
          </div>
        }
      >
        <InsightsContent />
      </Suspense>
      <Suspense fallback={<GitSkeleton />}>
        <GitHubSection />
      </Suspense>
    </section>
  );
}
