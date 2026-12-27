import {
  ArrowRight,
  Building2,
  FileSearch,
  GitCompare,
  LineChart,
  ShieldAlert,
  Upload,
  Wallet,
} from "lucide-react";
import { HeroForecast } from "@/components/marketing/hero-forecast";
import { FaqList } from "@/components/marketing/faq";
import { ForecastChart } from "@/components/charts/forecast-chart";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";
import { pricingConfig } from "@/lib/pricing";

export const metadata = pageMetadata({
  title: "Liquivanta",
  description:
    "AI-powered cash flow forecasting for businesses. Turn financial records into forward-looking forecasts, uncover funding gaps and explore financial decisions.",
  path: "/",
});

const workflow = [
  {
    step: "01",
    title: "Upload financial records",
    copy: "Bring bank CSVs, invoice exports, expense records and recurring commitments into one workspace.",
    icon: Upload,
    color: "text-mint",
  },
  {
    step: "02",
    title: "AI analyses records",
    copy: "AI-powered review can suggest categories, identify recurring patterns and flag missing information or possible duplicates.",
    icon: FileSearch,
    color: "text-blue",
  },
  {
    step: "03",
    title: "Forecast cash flow",
    copy: "Calculate 30, 60 and 90-day projected balances from opening cash, expected receipts and obligations.",
    icon: LineChart,
    color: "text-amber",
  },
  {
    step: "04",
    title: "Explore scenarios",
    copy: "Adjust collection delays, hiring, purchases and operating costs, then compare outcomes with the baseline.",
    icon: GitCompare,
    color: "text-coral",
  },
  {
    step: "05",
    title: "Act with clarity",
    copy: "Review prioritised liquidity risks, recommendations and exportable reports before cash decisions are made.",
    icon: ShieldAlert,
    color: "text-mint",
  },
];

export default function HomePage() {
  return (
    <main>
      <section className="marketing-shell grid items-center gap-10 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-5">
          <p className="text-sm font-medium tracking-wide text-mint">AI-Powered Cash Flow Intelligence</p>
          <h1 className="mt-4 font-heading text-[2.4rem] leading-[1.05] tracking-tight sm:text-5xl lg:text-[4.25rem]">
            See what&apos;s ahead. Stay financially prepared.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-secondary sm:text-lg">
            Turn your financial records into forward-looking cash flow forecasts, uncover potential funding gaps and explore smarter financial decisions with AI.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/get-started">
              Get started
              <ArrowRight size={16} />
            </Button>
            <Button href="/how-it-works" variant="secondary">
              See how it works
            </Button>
          </div>
        </div>
        <div className="lg:col-span-7">
          <HeroForecast />
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="marketing-shell grid gap-10 py-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm text-mint">The cash problem</p>
            <h2 className="mt-3 font-heading text-3xl sm:text-4xl">Records are scattered. Cash timing is not.</h2>
          </div>
          <div className="space-y-5 text-base leading-7 text-secondary lg:col-span-7">
            <p>
              Many businesses can see last month&apos;s transactions and still be surprised by next month&apos;s cash position. Bank exports, unpaid invoices, payroll and supplier commitments often live in different files, so the funding gap only becomes obvious when it is already close.
            </p>
            <p>
              Liquivanta is built for that gap. It uses the records you already have, applies AI-powered analysis where it helps interpret those records, and calculates a transparent cash forecast from opening balance, expected inflows and expected outflows.
            </p>
          </div>
        </div>
      </section>

      <section className="marketing-shell py-16 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-sm text-mint">Product capabilities</p>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl">Forward-looking cash intelligence, not another ledger.</h2>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-12">
          <article className="rounded-[16px] border border-border bg-surface p-5 lg:col-span-7">
            <p className="text-sm text-blue">Record analysis</p>
            <h3 className="mt-2 font-heading text-2xl">Turn exports into structured cash records</h3>
            <p className="mt-3 text-sm leading-6 text-secondary">
              Map columns, preview rows and keep actual cash movements separate from expected receipts and obligations.
            </p>
            <div className="mt-5 overflow-hidden rounded-[12px] border border-border">
              <table className="w-full text-left text-xs">
                <thead className="bg-elevated text-muted">
                  <tr>
                    <th className="px-3 py-2 font-medium">Counterparty</th>
                    <th className="px-3 py-2 font-medium">Suggested category</th>
                    <th className="px-3 py-2 font-medium">Direction</th>
                  </tr>
                </thead>
                <tbody className="text-secondary">
                  <tr className="border-t border-border"><td className="px-3 py-2">Harbour & Co</td><td className="px-3 py-2">Sales receipts</td><td className="px-3 py-2">Inflow</td></tr>
                  <tr className="border-t border-border"><td className="px-3 py-2">Payroll run</td><td className="px-3 py-2">Payroll</td><td className="px-3 py-2">Outflow</td></tr>
                  <tr className="border-t border-border"><td className="px-3 py-2">Reserve account</td><td className="px-3 py-2">Transfer</td><td className="px-3 py-2">Transfer</td></tr>
                </tbody>
              </table>
            </div>
          </article>
          <article className="rounded-[16px] border border-border bg-surface p-5 lg:col-span-5">
            <p className="text-sm text-mint">Forecast</p>
            <h3 className="mt-2 font-heading text-2xl">See the projected balance path</h3>
            <p className="mt-3 text-sm leading-6 text-secondary">
              Daily or weekly views show opening cash, expected movement and the lowest projected balance.
            </p>
            <div className="mt-4">
              <ForecastChart
                currency="USD"
                height={180}
                showUncertainty={false}
                summary="Illustrative projected cash balance declining toward a shortfall."
                points={[
                  { date: "2026-03-16", projected: 84200 },
                  { date: "2026-03-30", projected: 76440 },
                  { date: "2026-04-13", projected: 49880 },
                  { date: "2026-04-28", projected: -6240 },
                  { date: "2026-05-12", projected: 22150 },
                ]}
              />
            </div>
          </article>
          <article className="rounded-[16px] border border-border bg-surface p-5 lg:col-span-4">
            <p className="text-sm text-amber">Obligations</p>
            <h3 className="mt-2 font-heading text-xl">Know what is due</h3>
            <ul className="mt-4 space-y-3 text-sm text-secondary">
              <li className="flex justify-between border-b border-border pb-2"><span>Rent · 1 Apr</span><span className="font-numeric">$4,200</span></li>
              <li className="flex justify-between border-b border-border pb-2"><span>Payroll · 10 Apr</span><span className="font-numeric">$9,200</span></li>
              <li className="flex justify-between"><span>Tax · 18 Apr</span><span className="font-numeric">$6,100</span></li>
            </ul>
          </article>
          <article className="rounded-[16px] border border-border bg-surface p-5 lg:col-span-4">
            <p className="text-sm text-coral">Liquidity risk</p>
            <h3 className="mt-2 font-heading text-xl">Surface the shortfall early</h3>
            <p className="mt-3 text-sm leading-6 text-secondary">
              When projected cash crosses below zero, the date and lowest balance are marked so the risk can be reviewed against supporting records.
            </p>
          </article>
          <article className="rounded-[16px] border border-border bg-surface p-5 lg:col-span-4">
            <p className="text-sm text-blue">Reports</p>
            <h3 className="mt-2 font-heading text-xl">Export the assumptions</h3>
            <p className="mt-3 text-sm leading-6 text-secondary">
              Reports include forecast assumptions, source coverage and a print-ready view for internal discussion.
            </p>
          </article>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="marketing-shell py-16">
          <p className="text-sm text-mint">How it works</p>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl sm:text-4xl">Five steps from records to a clearer cash decision.</h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {workflow.map((item) => (
              <li key={item.step} className="rounded-[16px] border border-border bg-canvas p-4">
                <item.icon className={item.color} size={22} />
                <p className="mt-4 font-numeric text-xs text-muted">{item.step}</p>
                <h3 className="mt-2 font-heading text-lg">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-secondary">{item.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="marketing-shell py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-sm text-mint">Scenario comparison</p>
            <h2 className="mt-3 font-heading text-3xl">Test a decision before cash moves.</h2>
            <p className="mt-4 text-sm leading-6 text-secondary">
              Compare a baseline forecast with an alternative that delays collections or adds a purchase. Scenario changes never rewrite the underlying records.
            </p>
          </div>
          <div className="rounded-[16px] border border-border bg-surface p-5 lg:col-span-8">
            <p className="mb-3 text-xs uppercase tracking-[0.16em] text-muted">Illustrative comparison</p>
            <ForecastChart
              currency="USD"
              summary="Illustrative baseline cash path compared with a scenario that delays collections."
              showUncertainty={false}
              points={[
                { date: "2026-03-16", projected: 84200, alternative: 84200 },
                { date: "2026-03-30", projected: 76440, alternative: 70110 },
                { date: "2026-04-13", projected: 49880, alternative: 36200 },
                { date: "2026-04-28", projected: -6240, alternative: -18400 },
                { date: "2026-05-12", projected: 22150, alternative: 6400 },
              ]}
            />
            <div className="mt-3 flex gap-4 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5"><i className="h-0.5 w-4 border-t border-dashed border-mint" /> Baseline</span>
              <span className="inline-flex items-center gap-1.5"><i className="h-0.5 w-4 border-t border-dashed border-blue" /> Delayed collections</span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="marketing-shell py-16">
          <p className="text-sm text-mint">Who it is for</p>
          <h2 className="mt-3 font-heading text-3xl">Built for businesses that need a forward view of cash.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { icon: Building2, title: "SMEs and startups", copy: "See whether upcoming receipts and commitments leave enough cash to operate." },
              { icon: Wallet, title: "Finance managers", copy: "Replace spreadsheet stitching with a forecast that shows assumptions and shortfall dates." },
              { icon: LineChart, title: "Growing businesses", copy: "Compare hiring, purchasing and collection scenarios before committing cash." },
            ].map((item) => (
              <article key={item.title} className="rounded-[16px] border border-border bg-canvas p-5">
                <item.icon className="text-mint" size={22} />
                <h3 className="mt-4 font-heading text-xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-secondary">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="marketing-shell py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm text-mint">Pricing</p>
            <h2 className="mt-3 font-heading text-3xl">Plans for different stages of cash planning.</h2>
          </div>
          <Button href="/pricing" variant="secondary">View pricing</Button>
        </div>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {pricingConfig.plans.map((plan) => (
            <article key={plan.id} className="rounded-[16px] border border-border bg-surface p-5">
              <h3 className="font-heading text-2xl">{plan.name}</h3>
              <p className="mt-2 text-sm leading-6 text-secondary">{plan.summary}</p>
              <Button href={`/request-access?plan=${plan.id}`} className="mt-5" variant="secondary">
                {plan.cta}
              </Button>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="marketing-shell grid gap-10 py-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-sm text-mint">FAQ</p>
            <h2 className="mt-3 font-heading text-3xl">Questions businesses ask first.</h2>
          </div>
          <div className="lg:col-span-8">
            <FaqList />
          </div>
        </div>
      </section>

      <section className="marketing-shell py-16 lg:py-20">
        <div className="rounded-[16px] border border-border bg-elevated px-6 py-10 sm:px-10">
          <p className="text-sm text-mint">Start with your records</p>
          <h2 className="mt-3 max-w-2xl font-heading text-3xl sm:text-4xl">See the cash path before the next obligation lands.</h2>
          <p className="mt-4 max-w-2xl text-secondary">
            Open a session workspace to upload records and calculate a forecast, or request access if you want to discuss a commercial plan.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/get-started">Get started</Button>
            <Button href="/contact" variant="secondary">Contact</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
