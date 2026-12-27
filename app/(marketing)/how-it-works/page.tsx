import { FileSearch, GitCompare, LineChart, ShieldAlert, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "How It Works",
  description:
    "See how Liquivanta turns uploaded financial records into AI-powered analysis, cash flow forecasts, scenario comparisons and liquidity actions.",
  path: "/how-it-works",
});

const stages = [
  {
    icon: Upload,
    title: "Upload financial records",
    copy: "Start with bank CSVs, invoice exports, expense records and recurring commitments. Files are validated, columns are mapped and rows are previewed before anything is confirmed.",
    detail: "Actual cash transactions stay separate from expected receipts and obligations, and internal transfers are treated separately.",
  },
  {
    icon: FileSearch,
    title: "AI analyses records",
    copy: "AI-powered analysis can suggest categories, identify recurring patterns, flag missing information and highlight potential duplicates.",
    detail: "Uploaded text is treated as data, never as instructions. If AI is not configured, deterministic tools remain available and are labelled as such.",
  },
  {
    icon: LineChart,
    title: "Forecast cash flow",
    copy: "Liquivanta calculates 30, 60 and 90-day projected balances from opening cash, expected inflows and expected outflows.",
    detail: "Assumptions and uncertainty are shown with the forecast. Missing inputs produce warnings rather than fabricated numbers.",
  },
  {
    icon: GitCompare,
    title: "Explore scenarios",
    copy: "Adjust collection delays, hiring, purchases and operating costs, then compare the alternative cash path with the baseline.",
    detail: "Scenario changes do not mutate baseline records. Save and delete are available inside the current session workspace.",
  },
  {
    icon: ShieldAlert,
    title: "Act with clarity",
    copy: "Review prioritised liquidity risks, recommendations and exportable reports before making a cash decision.",
    detail: "Recommendations are reviewable suggestions. Forecasts are informational estimates, not guarantees or regulated advice.",
  },
];

export default function HowItWorksPage() {
  return (
    <main className="marketing-shell py-16">
      <p className="text-sm text-mint">How it works</p>
      <h1 className="mt-3 max-w-3xl font-heading text-4xl sm:text-5xl">From existing records to a cash forecast you can inspect.</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-secondary">
        Liquivanta is an AI-powered workflow for businesses that need to understand cash timing, not another place to keep books.
      </p>
      <ol className="mt-12 space-y-5">
        {stages.map((stage, index) => (
          <li key={stage.title} className="grid gap-6 rounded-[16px] border border-border bg-surface p-6 lg:grid-cols-12">
            <div className="lg:col-span-1">
              <p className="font-numeric text-sm text-mint">0{index + 1}</p>
            </div>
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <stage.icon className="text-mint" size={22} />
                <h2 className="font-heading text-2xl">{stage.title}</h2>
              </div>
              <p className="mt-4 text-sm leading-7 text-secondary">{stage.copy}</p>
              <p className="mt-3 text-sm leading-7 text-text">{stage.detail}</p>
            </div>
            <div className="rounded-[14px] border border-border bg-canvas p-4 lg:col-span-4">
              <StageDiagram index={index} />
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-10">
        <Button href="/get-started">Get started</Button>
      </div>
    </main>
  );
}

function StageDiagram({ index }: { index: number }) {
  const labels = [
    ["CSV rows", "Mapped fields", "Confirmed records"],
    ["Categories", "Patterns", "Missing fields"],
    ["Opening cash", "Inflows / outflows", "Projected balance"],
    ["Baseline", "Assumption change", "Compared outcome"],
    ["Risk", "Evidence", "Report"],
  ][index];

  return (
    <ol className="space-y-3">
      {labels.map((label, itemIndex) => (
        <li key={label} className="flex items-center gap-3 text-sm text-secondary">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border font-numeric text-xs text-mint">
            {itemIndex + 1}
          </span>
          {label}
        </li>
      ))}
    </ol>
  );
}
