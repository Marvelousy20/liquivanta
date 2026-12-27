"use client";

import { WorkspaceShell } from "@/components/workspace/shell";
import { Button } from "@/components/ui/button";
import { useForecast } from "@/lib/workspace/use-forecast";
import { useWorkspace } from "@/lib/workspace/store";

export default function InsightsPage() {
  const { data, reviewInsight } = useWorkspace();
  const { insights } = useForecast();

  return (
    <WorkspaceShell title="Insights">
      <p className="mb-4 max-w-3xl text-sm leading-6 text-secondary">
        These insights are calculated from your records and forecast assumptions. AI recommendations appear only when a live analysis service is configured. Suggestions are for review and do not trigger financial actions.
      </p>
      <div className="space-y-3">
        {insights.map((insight) => {
          const review = data.insightReviews[insight.id];
          return (
            <article key={insight.id} className="rounded-[16px] border border-border bg-surface p-5">
              <p className="text-xs uppercase tracking-[0.14em] text-muted">
                {insight.severity} · {insight.source}
                {review ? ` · ${review}` : ""}
              </p>
              <h2 className="mt-2 font-heading text-2xl">{insight.title}</h2>
              <p className="mt-3 text-sm leading-6 text-secondary">{insight.explanation}</p>
              <p className="mt-2 text-sm text-text">{insight.evidence}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button href={insight.href} variant="secondary">View supporting records</Button>
                <Button variant="secondary" onClick={() => reviewInsight(insight.id, "accepted")}>Mark reviewed</Button>
                <Button variant="ghost" onClick={() => reviewInsight(insight.id, "dismissed")}>Dismiss</Button>
              </div>
            </article>
          );
        })}
        {insights.length === 0 ? (
          <div className="rounded-[16px] border border-border bg-surface p-6 text-sm text-secondary">
            Insights appear after a business profile and forecast inputs are available.
          </div>
        ) : null}
      </div>
    </WorkspaceShell>
  );
}
