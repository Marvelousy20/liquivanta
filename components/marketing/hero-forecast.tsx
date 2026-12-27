"use client";

import { ForecastChart } from "@/components/charts/forecast-chart";
import { formatCurrency, formatDate } from "@/lib/format";
import { illustrativeForecast } from "@/lib/illustrative";

export function HeroForecast() {
  const data = illustrativeForecast;

  return (
    <div className="relative overflow-hidden rounded-[16px] border border-border bg-surface p-4 sm:p-5">
      <div className="grid-faint pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs uppercase tracking-[0.16em] text-mint">{data.label}</p>
          <p className="font-numeric text-xs text-muted">As of {formatDate(data.asOfDate)}</p>
        </div>
        <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Metric label="Opening cash" value={formatCurrency(data.openingBalance, data.currency, { compact: true })} />
          <Metric label="Projected close" value={formatCurrency(data.projectedClose, data.currency, { compact: true })} />
          <Metric label="Lowest balance" value={formatCurrency(data.lowestBalance, data.currency, { compact: true })} tone="danger" />
          <Metric label="Shortfall marker" value={formatDate(data.shortfallDate, { day: "numeric", month: "short" })} tone="warning" />
        </div>
        <ForecastChart
          currency={data.currency}
          showUncertainty
          summary="Illustrative cash forecast showing actual balances, a dashed projection, an uncertainty range, the zero threshold and a marked liquidity risk."
          points={data.points}
        />
        <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-muted">
          <span className="inline-flex items-center gap-1.5"><i className="h-0.5 w-4 bg-mint" /> Actual</span>
          <span className="inline-flex items-center gap-1.5"><i className="h-0.5 w-4 border-t border-dashed border-mint" /> Projected</span>
          <span className="inline-flex items-center gap-1.5"><i className="h-2 w-4 bg-blue/30" /> Assumption range</span>
          <span className="inline-flex items-center gap-1.5"><i className="h-0.5 w-4 bg-coral" /> Zero threshold</span>
        </div>
        <p className="mt-3 text-sm leading-6 text-secondary">{data.insight}</p>
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "danger" | "warning";
}) {
  return (
    <div className="rounded-[12px] border border-border bg-elevated/80 px-3 py-2">
      <p className="text-[11px] text-muted">{label}</p>
      <p className={`mt-1 font-numeric text-sm ${tone === "danger" ? "text-coral" : tone === "warning" ? "text-amber" : "text-text"}`}>
        {value}
      </p>
    </div>
  );
}
