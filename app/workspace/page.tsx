"use client";

import { ForecastChart } from "@/components/charts/forecast-chart";
import { WorkspaceShell } from "@/components/workspace/shell";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatDate } from "@/lib/format";
import { useForecast } from "@/lib/workspace/use-forecast";
import { useWorkspace } from "@/lib/workspace/store";

export default function OverviewPage() {
  const { data } = useWorkspace();
  const { forecast, insights } = useForecast();
  const currency = data.profile?.currency ?? "USD";
  const empty = !data.profile || (data.records.length === 0 && data.expectedItems.length === 0 && data.recurringItems.length === 0);

  return (
    <WorkspaceShell
      title="Overview"
      actions={<Button href="/workspace/records" variant="secondary">Add records</Button>}
    >
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Metric label="Current balance" value={data.profile ? formatCurrency(data.profile.openingBalance, currency) : "—"} />
        <Metric
          label="Projected closing balance"
          value={!empty && forecast && Number.isFinite(forecast.closingBalance) ? formatCurrency(forecast.closingBalance, currency) : "—"}
        />
        <Metric
          label="Lowest projected balance"
          value={!empty && forecast && Number.isFinite(forecast.lowestBalance) ? formatCurrency(forecast.lowestBalance, currency) : "—"}
        />
        <Metric
          label="Next shortfall"
          value={empty ? "—" : forecast?.shortfallDate ? formatDate(forecast.shortfallDate) : "None in horizon"}
        />
      </div>

      {empty ? (
        <div className="mt-6 rounded-[16px] border border-border bg-surface p-6">
          <h2 className="font-heading text-2xl">No forecast yet</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-secondary">
            Upload financial records or add expected receipts and obligations. Metrics stay blank until there is enough information to calculate a cash path.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button href="/workspace/records">Upload records</Button>
            <Button href="/workspace/settings" variant="secondary">Load example dataset</Button>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 xl:grid-cols-12">
          <section className="rounded-[16px] border border-border bg-surface p-5 xl:col-span-8">
            <h2 className="font-heading text-xl">Cash forecast</h2>
            {forecast ? (
              <ForecastChart
                currency={currency}
                summary={`Projected cash balance from ${formatCurrency(forecast.openingBalance, currency)} to ${formatCurrency(forecast.closingBalance, currency)}.`}
                points={forecast.points.map((point) => ({ date: point.date, projected: point.balance }))}
              />
            ) : null}
            {forecast?.warnings.length ? (
              <ul className="mt-3 space-y-1 text-sm text-amber">
                {forecast.warnings.map((warning) => (
                  <li key={warning}>{warning}</li>
                ))}
              </ul>
            ) : null}
          </section>
          <section className="rounded-[16px] border border-border bg-surface p-5 xl:col-span-4">
            <h2 className="font-heading text-xl">Upcoming obligations</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {data.expectedItems
                .filter((item) => item.kind === "obligation" && item.paymentStatus !== "paid")
                .slice(0, 5)
                .map((item) => (
                  <li key={item.id} className="flex justify-between gap-3 border-b border-border pb-2">
                    <span className="text-secondary">{item.counterparty}</span>
                    <span className="font-numeric">{formatCurrency(item.amount, item.currency)}</span>
                  </li>
                ))}
              {data.expectedItems.filter((item) => item.kind === "obligation").length === 0 ? (
                <li className="text-secondary">No obligations recorded.</li>
              ) : null}
            </ul>
          </section>
          <section className="rounded-[16px] border border-border bg-surface p-5 xl:col-span-12">
            <h2 className="font-heading text-xl">Prioritised insights</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {insights.slice(0, 4).map((insight) => (
                <article key={insight.id} className="rounded-[12px] border border-border bg-canvas p-4">
                  <p className="text-xs uppercase tracking-[0.14em] text-muted">{insight.severity} · calculated</p>
                  <h3 className="mt-2 font-heading text-lg">{insight.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-secondary">{insight.explanation}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}
    </WorkspaceShell>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[14px] border border-border bg-surface px-4 py-3">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-2 font-numeric text-lg">{value}</p>
    </div>
  );
}
