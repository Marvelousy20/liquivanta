"use client";

import { WorkspaceShell } from "@/components/workspace/shell";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatDate } from "@/lib/format";
import { useForecast } from "@/lib/workspace/use-forecast";
import { useWorkspace } from "@/lib/workspace/store";

export default function ReportsPage() {
  const { data } = useWorkspace();
  const { forecast } = useForecast();
  const currency = data.profile?.currency ?? "USD";

  function exportCsv() {
    if (!forecast || !data.profile) return;
    const rows = [
      ["Liquivanta forecast report"],
      ["Business", data.profile.name],
      ["Currency", data.profile.currency],
      ["As of", data.profile.asOfDate],
      ["Outlook", data.assumptions.outlook],
      ["Collection delay days", String(data.assumptions.collectionDelayDays)],
      ["Example dataset", data.usingExampleData ? "yes" : "no"],
      [],
      ["Date", "Inflows", "Outflows", "Net", "Balance"],
      ...forecast.points.map((point) => [
        point.date,
        String(point.inflow),
        String(point.outflow),
        String(point.net),
        String(point.balance),
      ]),
    ];
    const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "liquivanta-forecast.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <WorkspaceShell
      title="Reports"
      actions={
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => window.print()}>Print</Button>
          <Button onClick={exportCsv} disabled={!forecast}>Export CSV</Button>
        </div>
      }
    >
      {!forecast || !data.profile ? (
        <p className="text-secondary">A forecast report is available after onboarding.</p>
      ) : (
        <article className="print-surface rounded-[16px] border border-border bg-surface p-6">
          <p className="text-sm text-mint">Forecast report</p>
          <h2 className="mt-2 font-heading text-3xl">{data.profile.name}</h2>
          {data.usingExampleData ? (
            <p className="mt-2 text-sm text-amber">This report uses a labelled example dataset, not live business results.</p>
          ) : null}
          <dl className="mt-6 grid gap-3 sm:grid-cols-2">
            <Item label="Currency" value={currency} />
            <Item label="As of" value={formatDate(data.profile.asOfDate)} />
            <Item label="Opening balance" value={formatCurrency(data.profile.openingBalance, currency)} />
            <Item label="Closing projected balance" value={formatCurrency(forecast.closingBalance, currency)} />
            <Item label="Lowest projected balance" value={formatCurrency(forecast.lowestBalance, currency)} />
            <Item label="Shortfall" value={forecast.shortfallDate ? formatDate(forecast.shortfallDate) : "None in horizon"} />
            <Item label="Outlook" value={data.assumptions.outlook} />
            <Item label="Collection delay" value={`${data.assumptions.collectionDelayDays} days`} />
            <Item label="Cash records" value={String(data.records.length)} />
            <Item label="Open expected items" value={String(data.expectedItems.filter((item) => item.paymentStatus !== "paid").length)} />
          </dl>
          <p className="mt-6 text-sm leading-6 text-secondary">
            This report is an informational estimate based on the records and assumptions in the current session. It is not a guarantee of future cash outcomes or regulated financial advice.
          </p>
        </article>
      )}
    </WorkspaceShell>
  );
}

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-1 font-numeric text-sm">{value}</dd>
    </div>
  );
}
