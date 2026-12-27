import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Learn why Liquivanta exists: AI-powered cash flow intelligence that helps businesses anticipate funding challenges and make informed financial decisions.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main className="marketing-shell py-16">
      <p className="text-sm text-mint">About</p>
      <h1 className="mt-3 max-w-3xl font-heading text-4xl sm:text-5xl">Forward-looking cash intelligence for businesses of every size.</h1>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <article className="rounded-[16px] border border-border bg-surface p-6">
          <h2 className="font-heading text-2xl">Mission</h2>
          <p className="mt-3 text-sm leading-7 text-secondary">
            Help businesses anticipate cash flow challenges and make informed financial decisions through intelligent financial analysis.
          </p>
        </article>
        <article className="rounded-[16px] border border-border bg-surface p-6">
          <h2 className="font-heading text-2xl">Vision</h2>
          <p className="mt-3 text-sm leading-7 text-secondary">
            Make forward-looking financial intelligence accessible to businesses of every size.
          </p>
        </article>
      </div>
      <section className="mt-12 max-w-3xl space-y-5 text-base leading-8 text-secondary">
        <h2 className="font-heading text-3xl text-text">The problem</h2>
        <p>
          Cash problems are often timing problems. A business can be profitable on paper and still struggle when invoices settle late, payroll lands before receipts, or a purchase is made without a clear view of the next 60 days.
        </p>
        <p>
          Accounting records describe what has already happened. Spreadsheets can be made to look forward, but they are easy to break, hard to audit and rarely connected to the original exports. Many teams only discover a funding gap when the bank balance is already under pressure.
        </p>
        <h2 className="pt-4 font-heading text-3xl text-text">The product approach</h2>
        <p>
          Liquivanta is an AI-powered cash flow forecasting and financial intelligence platform. Businesses provide financial records. The product helps interpret those records, calculates projected cash from explicit assumptions, identifies liquidity risks and lets users simulate decisions before cash moves.
        </p>
        <p>
          Numerical forecasts use transparent calculations: opening balance, plus expected inflows, minus expected outflows. AI is used for interpretation, categorisation suggestions, pattern recognition and explanations. It is not used to invent arithmetic.
        </p>
        <p>
          Liquivanta is not an accounting ledger, bank, lender, investment adviser, payment processor or debt collection tool. Forecasts are informational estimates. They do not move funds and they do not make financial decisions automatically.
        </p>
      </section>
    </main>
  );
}
