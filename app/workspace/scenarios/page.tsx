"use client";

import { useMemo, useState } from "react";
import { ForecastChart } from "@/components/charts/forecast-chart";
import { WorkspaceShell } from "@/components/workspace/shell";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/fields";
import { addDays, formatCurrency, formatDate } from "@/lib/format";
import { createId } from "@/lib/ids";
import type { ScenarioAssumptions } from "@/lib/types";
import { useForecast } from "@/lib/workspace/use-forecast";
import { useWorkspace } from "@/lib/workspace/store";

export default function ScenariosPage() {
  const { data, saveScenario, deleteScenario } = useWorkspace();
  const asOf = data.profile?.asOfDate ?? "";
  const [scenario, setScenario] = useState<ScenarioAssumptions>(() => createDefaultScenario(asOf));
  const baseline = useForecast();
  const compared = useForecast(scenario);
  const currency = data.profile?.currency ?? "USD";

  const chartPoints = useMemo(() => {
    if (!baseline.forecast || !compared.forecast) return [];
    return baseline.forecast.points.map((point, index) => ({
      date: point.date,
      projected: point.balance,
      alternative: compared.forecast?.points[index]?.balance ?? null,
    }));
  }, [baseline.forecast, compared.forecast]);

  return (
    <WorkspaceShell title="Scenarios">
      <ScenarioDatesSync asOf={asOf} scenario={scenario} onSync={setScenario} />
      <div className="grid gap-4 xl:grid-cols-12">
        <section className="rounded-[16px] border border-border bg-surface p-5 xl:col-span-4">
          <h2 className="font-heading text-xl">Scenario assumptions</h2>
          <p className="mt-2 text-sm text-secondary">These changes do not alter baseline records.</p>
          <div className="mt-4 space-y-3">
            <Field label="Name" value={scenario.name} onChange={(value) => setScenario({ ...scenario, name: value })} />
            <Field label="Extra collection delay (days)" value={String(scenario.collectionDelayDays)} onChange={(value) => setScenario({ ...scenario, collectionDelayDays: Number(value) || 0 })} />
            <Field label="Additional payroll" value={String(scenario.additionalPayroll)} onChange={(value) => setScenario({ ...scenario, additionalPayroll: Number(value) || 0 })} />
            <Field label="Payroll date" type="date" value={scenario.payrollDate} onChange={(value) => setScenario({ ...scenario, payrollDate: value })} />
            <Field label="One-off purchase" value={String(scenario.oneOffPurchase)} onChange={(value) => setScenario({ ...scenario, oneOffPurchase: Number(value) || 0 })} />
            <Field label="Purchase date" type="date" value={scenario.purchaseDate} onChange={(value) => setScenario({ ...scenario, purchaseDate: value })} />
            <Field label="Expense reduction %" value={String(scenario.expenseReductionPercent)} onChange={(value) => setScenario({ ...scenario, expenseReductionPercent: Number(value) || 0 })} />
            <Field label="Additional funding" value={String(scenario.additionalFunding)} onChange={(value) => setScenario({ ...scenario, additionalFunding: Number(value) || 0 })} />
            <Field label="Funding date" type="date" value={scenario.fundingDate} onChange={(value) => setScenario({ ...scenario, fundingDate: value })} />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button
              onClick={() =>
                saveScenario({
                  ...scenario,
                  id: createId("scn"),
                  createdAt: new Date().toISOString(),
                })
              }
            >
              Save scenario
            </Button>
          </div>
        </section>
        <section className="rounded-[16px] border border-border bg-surface p-5 xl:col-span-8">
          <h2 className="font-heading text-xl">Baseline vs scenario</h2>
          <ForecastChart
            currency={currency}
            showUncertainty={false}
            summary="Baseline cash path compared with the current scenario."
            points={chartPoints}
          />
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Outcome label="Baseline lowest balance" value={baseline.forecast ? formatCurrency(baseline.forecast.lowestBalance, currency) : "—"} />
            <Outcome label="Scenario lowest balance" value={compared.forecast ? formatCurrency(compared.forecast.lowestBalance, currency) : "—"} />
            <Outcome label="Baseline closing balance" value={baseline.forecast ? formatCurrency(baseline.forecast.closingBalance, currency) : "—"} />
            <Outcome label="Scenario closing balance" value={compared.forecast ? formatCurrency(compared.forecast.closingBalance, currency) : "—"} />
            <Outcome label="Baseline shortfall" value={baseline.forecast?.shortfallDate ? formatDate(baseline.forecast.shortfallDate) : "None"} />
            <Outcome label="Scenario shortfall" value={compared.forecast?.shortfallDate ? formatDate(compared.forecast.shortfallDate) : "None"} />
          </div>
        </section>
        <section className="rounded-[16px] border border-border bg-surface p-5 xl:col-span-12">
          <h2 className="font-heading text-xl">Saved scenarios</h2>
          <ul className="mt-4 space-y-2">
            {data.scenarios.map((item) => (
              <li key={item.id} className="flex items-center justify-between rounded-[10px] border border-border px-3 py-2 text-sm">
                <span>{item.name}</span>
                <Button variant="danger" onClick={() => deleteScenario(item.id)}>Delete</Button>
              </li>
            ))}
            {data.scenarios.length === 0 ? <li className="text-sm text-secondary">No scenarios saved in this session.</li> : null}
          </ul>
        </section>
      </div>
    </WorkspaceShell>
  );
}

function ScenarioDatesSync({
  asOf,
  scenario,
  onSync,
}: {
  asOf: string;
  scenario: ScenarioAssumptions;
  onSync: (scenario: ScenarioAssumptions) => void;
}) {
  if (asOf && !scenario.payrollDate) {
    queueMicrotask(() => onSync(createDefaultScenario(asOf)));
  }
  return null;
}

function createDefaultScenario(asOf: string): ScenarioAssumptions {
  return {
    name: "Delayed collections",
    collectionDelayDays: 10,
    additionalPayroll: 0,
    payrollDate: asOf ? addDays(asOf, 20) : "",
    oneOffPurchase: 0,
    purchaseDate: asOf ? addDays(asOf, 25) : "",
    expenseReductionPercent: 0,
    additionalFunding: 0,
    fundingDate: asOf ? addDays(asOf, 15) : "",
  };
}

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type={type} value={value} onChange={(event) => onChange(event.target.value)} />
    </div>
  );
}

function Outcome({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[12px] border border-border bg-canvas px-3 py-2">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-1 font-numeric text-sm">{value}</p>
    </div>
  );
}
