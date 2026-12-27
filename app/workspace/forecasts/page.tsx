"use client";

import { ForecastChart } from "@/components/charts/forecast-chart";
import { WorkspaceShell } from "@/components/workspace/shell";
import { Button } from "@/components/ui/button";
import { Label, Select } from "@/components/ui/fields";
import { formatCurrency, formatDate } from "@/lib/format";
import { useForecast } from "@/lib/workspace/use-forecast";
import { useWorkspace } from "@/lib/workspace/store";

export default function ForecastsPage() {
  const { data, setAssumptions } = useWorkspace();
  const { forecast, horizonDays, setHorizonDays, aggregation, setAggregation } = useForecast();
  const currency = data.profile?.currency ?? "USD";

  return (
    <WorkspaceShell
      title="Forecasts"
      actions={
        <div className="flex gap-2">
          {[30, 60, 90].map((days) => (
            <Button
              key={days}
              variant={horizonDays === days ? "primary" : "secondary"}
              onClick={() => setHorizonDays(days as 30 | 60 | 90)}
            >
              {days}d
            </Button>
          ))}
        </div>
      }
    >
      {!forecast || !data.profile ? (
        <p className="text-secondary">Complete onboarding to calculate a forecast.</p>
      ) : (
        <div className="grid gap-4 xl:grid-cols-12">
          <section className="rounded-[16px] border border-border bg-surface p-5 xl:col-span-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-heading text-xl">Projected cash balance</h2>
                <p className="text-sm text-secondary">
                  Opening balance plus expected inflows minus expected outflows. Actual history is not mixed into future arithmetic.
                </p>
              </div>
              <Select value={aggregation} onChange={(event) => setAggregation(event.target.value as "daily" | "weekly")}>
                <option value="weekly">Weekly</option>
                <option value="daily">Daily</option>
              </Select>
            </div>
            <ForecastChart
              currency={currency}
              summary={`Projected ${horizonDays}-day cash balance. Lowest ${formatCurrency(forecast.lowestBalance, currency)}.`}
              points={forecast.points.map((point) => ({ date: point.date, projected: point.balance }))}
            />
          </section>
          <aside className="rounded-[16px] border border-border bg-surface p-5 xl:col-span-4">
            <h2 className="font-heading text-xl">Assumptions</h2>
            <div className="mt-4 space-y-3">
              <div>
                <Label htmlFor="outlook">Outlook</Label>
                <Select
                  id="outlook"
                  value={data.assumptions.outlook}
                  onChange={(event) =>
                    setAssumptions({
                      ...data.assumptions,
                      outlook: event.target.value as "base" | "optimistic" | "conservative",
                    })
                  }
                >
                  <option value="base">Base</option>
                  <option value="optimistic">Optimistic</option>
                  <option value="conservative">Conservative</option>
                </Select>
              </div>
              <div>
                <Label htmlFor="delay">Collection delay (days)</Label>
                <Select
                  id="delay"
                  value={String(data.assumptions.collectionDelayDays)}
                  onChange={(event) =>
                    setAssumptions({
                      ...data.assumptions,
                      collectionDelayDays: Number(event.target.value),
                    })
                  }
                >
                  {[0, 3, 7, 14, 21].map((days) => (
                    <option key={days} value={days}>{days}</option>
                  ))}
                </Select>
              </div>
            </div>
            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between"><dt className="text-muted">As of</dt><dd className="font-numeric">{formatDate(forecast.asOfDate)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Closing balance</dt><dd className="font-numeric">{formatCurrency(forecast.closingBalance, currency)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Lowest balance</dt><dd className="font-numeric">{formatCurrency(forecast.lowestBalance, currency)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted">Shortfall</dt><dd>{forecast.shortfallDate ? formatDate(forecast.shortfallDate) : "None in horizon"}</dd></div>
            </dl>
            {forecast.warnings.length ? (
              <ul className="mt-4 space-y-2 text-sm text-amber">
                {forecast.warnings.map((warning) => <li key={warning}>{warning}</li>)}
              </ul>
            ) : null}
            <p className="mt-4 text-xs leading-5 text-muted">
              These outlooks change collection timing assumptions. They are not statistical confidence intervals.
            </p>
          </aside>
          <section className="overflow-x-auto rounded-[16px] border border-border bg-surface p-5 xl:col-span-12">
            <h2 className="font-heading text-xl">Cash movement</h2>
            <table className="mt-4 min-w-full text-left text-sm">
              <thead className="bg-elevated text-muted">
                <tr>
                  <th className="px-3 py-2">Period</th>
                  <th className="px-3 py-2 text-right">Inflows</th>
                  <th className="px-3 py-2 text-right">Outflows</th>
                  <th className="px-3 py-2 text-right">Net</th>
                  <th className="px-3 py-2 text-right">Balance</th>
                </tr>
              </thead>
              <tbody>
                {forecast.points.map((point) => (
                  <tr key={point.date} className="border-t border-border">
                    <td className="px-3 py-2 font-numeric">{formatDate(point.date)}</td>
                    <td className="px-3 py-2 text-right font-numeric">{formatCurrency(point.inflow, currency)}</td>
                    <td className="px-3 py-2 text-right font-numeric">{formatCurrency(point.outflow, currency)}</td>
                    <td className="px-3 py-2 text-right font-numeric">{formatCurrency(point.net, currency, { signed: true })}</td>
                    <td className={`px-3 py-2 text-right font-numeric ${point.balance < 0 ? "text-coral" : ""}`}>
                      {formatCurrency(point.balance, currency)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
      )}
    </WorkspaceShell>
  );
}
