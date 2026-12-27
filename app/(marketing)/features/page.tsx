import { ForecastChart } from "@/components/charts/forecast-chart";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Features",
  description:
    "Explore Liquivanta features for AI-powered record analysis, cash flow forecasting, liquidity risk detection, scenario planning and reporting.",
  path: "/features",
});

const features = [
  {
    eyebrow: "AI-assisted record analysis",
    title: "Make uploaded records usable for forecasting",
    outcome: "Spend less time cleaning exports and more time understanding what those records imply for cash.",
    copy: "Upload bank CSVs, invoice exports and obligation lists. Map columns, preview rows and keep actual transactions distinct from expected receipts. When AI analysis is configured, it can suggest categories, recurring patterns, missing fields and possible duplicates. Until then, matching rules can still suggest categories without pretending to be a live model.",
  },
  {
    eyebrow: "Cash flow forecasting",
    title: "Calculate the path of cash, not just a monthly total",
    outcome: "See projected balances across 30, 60 and 90 days, including the lowest point and closing position.",
    copy: "The forecast starts from opening cash and as-of date, then adds expected inflows and subtracts expected outflows. Recurring items use an explicit cadence. Missing inputs produce warnings rather than invented numbers.",
  },
  {
    eyebrow: "Liquidity risk detection",
    title: "Identify funding pressure before it becomes urgent",
    outcome: "Know if and when projected cash falls below zero, and which records support that view.",
    copy: "Shortfall dates, thin cash buffers and overdue receivables are surfaced as reviewable insights. Status is explained in text as well as colour.",
  },
  {
    eyebrow: "Scenario planning",
    title: "Compare decisions without rewriting the baseline",
    outcome: "Understand how delayed collections, extra payroll, purchases, cost reductions or funding would change the cash path.",
    copy: "Scenario assumptions sit beside the baseline forecast. Records stay unchanged, so you can compare outcomes rather than overwrite history.",
  },
  {
    eyebrow: "Receivables and obligations",
    title: "Keep expected cash separate from cash already moved",
    outcome: "Avoid double counting by distinguishing settled transactions from invoices and commitments still outstanding.",
    copy: "Receivables and obligations include due date, amount, payment status and expected settlement date. Internal transfers are treated separately from operating cash flow.",
  },
  {
    eyebrow: "Recommendations and reporting",
    title: "Leave with a forecast you can explain",
    outcome: "Share assumptions, source coverage and projected outcomes with the people who need to review them.",
    copy: "Insights are suggestions for review, not automatic financial actions. Reports can be exported as CSV or opened as a print-ready view.",
  },
];

export default function FeaturesPage() {
  return (
    <main className="marketing-shell py-16">
      <p className="text-sm text-mint">Features</p>
      <h1 className="mt-3 max-w-3xl font-heading text-4xl sm:text-5xl">AI-powered cash intelligence for the decisions that depend on timing.</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-secondary">
        Liquivanta helps businesses forecast cash, inspect liquidity risk and compare financial decisions using the records they already hold.
      </p>

      <div className="mt-14 space-y-8">
        {features.map((feature, index) => (
          <section
            key={feature.title}
            className={`grid items-center gap-8 rounded-[16px] border border-border bg-surface p-6 lg:grid-cols-12 ${index % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""}`}
          >
            <div className="lg:col-span-6">
              <p className="text-sm text-mint">{feature.eyebrow}</p>
              <h2 className="mt-2 font-heading text-3xl">{feature.title}</h2>
              <p className="mt-4 text-sm leading-7 text-secondary">{feature.copy}</p>
              <p className="mt-4 text-sm text-text">{feature.outcome}</p>
            </div>
            <div className="rounded-[14px] border border-border bg-canvas p-4 lg:col-span-6">
              {index === 1 || index === 3 ? (
                <ForecastChart
                  currency="USD"
                  height={200}
                  showUncertainty={index === 1}
                  summary="Illustrative feature chart showing projected cash balances."
                  points={
                    index === 3
                      ? [
                          { date: "2026-03-16", projected: 84200, alternative: 84200 },
                          { date: "2026-04-13", projected: 49880, alternative: 36200 },
                          { date: "2026-04-28", projected: -6240, alternative: -18400 },
                          { date: "2026-05-12", projected: 22150, alternative: 6400 },
                        ]
                      : [
                          { date: "2026-03-16", projected: 84200, low: 84200, high: 84200 },
                          { date: "2026-04-13", projected: 49880, low: 44100, high: 56200 },
                          { date: "2026-04-28", projected: -6240, low: -14800, high: 4200 },
                          { date: "2026-05-12", projected: 22150, low: 9800, high: 31200 },
                        ]
                  }
                />
              ) : (
                <FeatureVisual index={index} />
              )}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-12">
        <Button href="/get-started">Get started</Button>
      </div>
    </main>
  );
}

function FeatureVisual({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="space-y-2 text-sm">
        <p className="text-xs uppercase tracking-[0.14em] text-muted">Illustrative mapping</p>
        {["Date → Transaction date", "Amount → Amount", "Counterparty → Description", "Category → Suggested"].map((row) => (
          <div key={row} className="rounded-[10px] border border-border bg-elevated px-3 py-2 text-secondary">{row}</div>
        ))}
      </div>
    );
  }
  if (index === 2) {
    return (
      <div className="rounded-[12px] border border-coral/40 bg-coral/10 p-4">
        <p className="text-sm text-coral">High · Projected shortfall</p>
        <p className="mt-2 text-sm leading-6 text-secondary">
          Illustrative insight: projected cash falls below zero after a delayed receipt and payroll. Review supporting obligations before treating this as a decision.
        </p>
      </div>
    );
  }
  if (index === 4) {
    return (
      <ul className="space-y-3 text-sm text-secondary">
        <li className="flex justify-between border-b border-border pb-2"><span>Receivable · Mira Retail</span><span className="text-amber">Overdue</span></li>
        <li className="flex justify-between border-b border-border pb-2"><span>Obligation · Rent</span><span>Expected</span></li>
        <li className="flex justify-between"><span>Transfer · Reserve account</span><span>Excluded from operating cash</span></li>
      </ul>
    );
  }
  return (
    <div className="space-y-3 text-sm text-secondary">
      <p className="text-xs uppercase tracking-[0.14em] text-muted">Illustrative report extract</p>
      <p>Horizon: 90 days</p>
      <p>Outlook: Base assumptions</p>
      <p>Source coverage: uploaded records and open obligations</p>
      <p>Limitation: informational estimate, not a guarantee</p>
    </div>
  );
}
