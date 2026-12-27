"use client";

import { useMemo, useState } from "react";
import { WorkspaceShell } from "@/components/workspace/shell";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/fields";
import { isLikelyDuplicate, recordCategories, suggestCategory } from "@/lib/categories";
import { guessMapping, parseCsv, validateUpload } from "@/lib/csv/parse";
import { formatCurrency, formatDate } from "@/lib/format";
import { createId } from "@/lib/ids";
import type { CashDirection, ColumnMapping, ParsedTable, RecordSource, RecurringCadence } from "@/lib/types";
import { useWorkspace } from "@/lib/workspace/store";

export default function RecordsPage() {
  const { data, addRecords, addExpectedItems, addRecurringItem, updateRecord } = useWorkspace();
  const [recurringName, setRecurringName] = useState("");
  const [recurringAmount, setRecurringAmount] = useState("");
  const [recurringDate, setRecurringDate] = useState("");
  const [recurringCadence, setRecurringCadence] = useState<RecurringCadence>("monthly");
  const [recurringEnd, setRecurringEnd] = useState("");
  const [query, setQuery] = useState("");
  const [sourceFilter, setSourceFilter] = useState("all");
  const [table, setTable] = useState<ParsedTable | null>(null);
  const [mapping, setMapping] = useState<ColumnMapping | null>(null);
  const [uploadKind, setUploadKind] = useState<"transactions" | "expected">("transactions");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [aiStatus, setAiStatus] = useState("");

  const filtered = useMemo(() => {
    return data.records.filter((record) => {
      const matchesQuery = `${record.counterparty} ${record.reference} ${record.category}`.toLowerCase().includes(query.toLowerCase());
      const matchesSource = sourceFilter === "all" || record.source === sourceFilter;
      return matchesQuery && matchesSource;
    });
  }, [data.records, query, sourceFilter]);

  async function onFile(file: File | undefined) {
    if (!file) return;
    const validation = validateUpload(file);
    if (validation) {
      setError(validation);
      return;
    }
    try {
      const text = await file.text();
      const parsed = parseCsv(text, file.name);
      setTable(parsed);
      setMapping(guessMapping(parsed.headers));
      setError("");
      setNotice("");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The file could not be parsed.");
    }
  }

  function confirmImport() {
    if (!table || !mapping || !data.profile) return;
    if (!mapping.date || !mapping.amount) {
      setError("Map at least a date column and an amount column.");
      return;
    }

    const dateIndex = table.headers.indexOf(mapping.date);
    const amountIndex = table.headers.indexOf(mapping.amount);
    const currencyIndex = mapping.currency ? table.headers.indexOf(mapping.currency) : -1;
    const directionIndex = mapping.direction ? table.headers.indexOf(mapping.direction) : -1;
    const categoryIndex = mapping.category ? table.headers.indexOf(mapping.category) : -1;
    const counterpartyIndex = mapping.counterparty ? table.headers.indexOf(mapping.counterparty) : -1;
    const referenceIndex = mapping.reference ? table.headers.indexOf(mapping.reference) : -1;
    const dueIndex = mapping.dueDate ? table.headers.indexOf(mapping.dueDate) : -1;
    const statusIndex = mapping.paymentStatus ? table.headers.indexOf(mapping.paymentStatus) : -1;
    const settlementIndex = mapping.expectedSettlementDate ? table.headers.indexOf(mapping.expectedSettlementDate) : -1;

    let duplicates = 0;
    const importedRecords = [];
    const importedExpected = [];

    for (const row of table.rows) {
      const amount = Number(String(row[amountIndex] ?? "").replace(/[^0-9.-]/g, ""));
      const date = normaliseDate(row[dateIndex] ?? "");
      if (!date || !Number.isFinite(amount)) continue;
      const currency = (currencyIndex >= 0 ? row[currencyIndex] : data.profile.currency) || data.profile.currency;
      const counterparty = counterpartyIndex >= 0 ? row[counterpartyIndex] : "";
      const reference = referenceIndex >= 0 ? row[referenceIndex] : "";
      const category = (categoryIndex >= 0 ? row[categoryIndex] : "") || suggestCategory(`${counterparty} ${reference}`);
      const direction = inferDirection(directionIndex >= 0 ? row[directionIndex] : "", amount);

      if (uploadKind === "transactions") {
        const candidate = { date, amount: Math.abs(amount), reference, counterparty };
        if (isLikelyDuplicate(candidate, data.records) || isLikelyDuplicate(candidate, importedRecords)) {
          duplicates += 1;
          continue;
        }
        importedRecords.push({
          id: createId("rec"),
          date,
          amount: Math.abs(amount),
          currency,
          direction,
          category,
          counterparty,
          reference,
          source: "bank" as RecordSource,
        });
      } else {
        const dueDate = normaliseDate(dueIndex >= 0 ? row[dueIndex] : date) || date;
        importedExpected.push({
          id: createId("exp"),
          kind: direction === "inflow" ? ("receivable" as const) : ("obligation" as const),
          counterparty,
          reference,
          amount: Math.abs(amount),
          currency,
          dueDate,
          expectedSettlementDate: normaliseDate(settlementIndex >= 0 ? row[settlementIndex] : dueDate) || dueDate,
          paymentStatus: inferStatus(statusIndex >= 0 ? row[statusIndex] : ""),
          category,
          source: "invoice" as RecordSource,
        });
      }
    }

    if (importedRecords.length) addRecords(importedRecords);
    if (importedExpected.length) addExpectedItems(importedExpected);
    setNotice(
      `Imported ${importedRecords.length + importedExpected.length} row${importedRecords.length + importedExpected.length === 1 ? "" : "s"}${duplicates ? `. Skipped ${duplicates} possible duplicate${duplicates === 1 ? "" : "s"}.` : "."}`,
    );
    setTable(null);
    setMapping(null);
  }

  async function runAiAnalysis() {
    setAiStatus("Requesting AI analysis…");
    const response = await fetch("/api/ai/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ records: data.records.slice(0, 80) }),
    });
    const payload = (await response.json()) as { error?: string };
    if (!response.ok) {
      setAiStatus(
        response.status === 503
          ? "AI analysis is not configured. Deterministic forecasts and rule-based category suggestions remain available."
          : payload.error ?? "AI analysis is unavailable.",
      );
      return;
    }
    setAiStatus("AI analysis returned. Review suggested categories before accepting them.");
  }

  return (
    <WorkspaceShell title="Financial Records">
      <div className="grid gap-4 xl:grid-cols-12">
        <section className="rounded-[16px] border border-border bg-surface p-5 xl:col-span-5">
          <h2 className="font-heading text-xl">Upload records</h2>
          <p className="mt-2 text-sm leading-6 text-secondary">
            Upload a CSV of bank transactions or expected invoices and obligations. Files stay in this session.
          </p>
          <div className="mt-4">
            <Label htmlFor="upload-kind">Record type</Label>
            <Select id="upload-kind" value={uploadKind} onChange={(event) => setUploadKind(event.target.value as "transactions" | "expected")}>
              <option value="transactions">Actual cash transactions</option>
              <option value="expected">Receivables and obligations</option>
            </Select>
          </div>
          <label className="mt-4 flex min-h-32 cursor-pointer flex-col items-center justify-center rounded-[12px] border border-dashed border-border bg-canvas px-4 text-center text-sm text-secondary">
            Drop a CSV here or choose a file
            <input
              type="file"
              accept=".csv,text/csv,.txt"
              className="sr-only"
              onChange={(event) => onFile(event.target.files?.[0])}
            />
          </label>
          {error ? <p className="mt-3 text-sm text-coral">{error}</p> : null}
          {notice ? <p className="mt-3 text-sm text-mint">{notice}</p> : null}
        </section>

        <section className="rounded-[16px] border border-border bg-surface p-5 xl:col-span-7">
          <h2 className="font-heading text-xl">Column mapping</h2>
          {!table || !mapping ? (
            <p className="mt-3 text-sm text-secondary">Upload a file to preview columns and confirm the mapping.</p>
          ) : (
            <div className="mt-4 space-y-3">
              <p className="text-sm text-secondary">{table.fileName} · {table.rows.length} rows</p>
              {(["date", "amount", "currency", "direction", "category", "counterparty", "reference"] as const).map((field) => (
                <div key={field} className="grid gap-2 sm:grid-cols-[140px_1fr] sm:items-center">
                  <Label htmlFor={`map-${field}`}>{field}</Label>
                  <Select
                    id={`map-${field}`}
                    value={mapping[field] ?? ""}
                    onChange={(event) => setMapping({ ...mapping, [field]: event.target.value })}
                  >
                    <option value="">Not mapped</option>
                    {table.headers.map((header) => (
                      <option key={header} value={header}>{header}</option>
                    ))}
                  </Select>
                </div>
              ))}
              <div className="overflow-x-auto rounded-[12px] border border-border">
                <table className="min-w-full text-left text-xs">
                  <thead className="bg-elevated text-muted">
                    <tr>{table.headers.map((header) => <th key={header} className="px-3 py-2">{header}</th>)}</tr>
                  </thead>
                  <tbody>
                    {table.rows.slice(0, 5).map((row, index) => (
                      <tr key={index} className="border-t border-border text-secondary">
                        {row.map((cell, cellIndex) => <td key={cellIndex} className="px-3 py-2">{cell}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Button onClick={confirmImport}>Confirm import</Button>
            </div>
          )}
        </section>
      </div>

      <section className="mt-4 rounded-[16px] border border-border bg-surface p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-heading text-xl">Cash records</h2>
            <p className="mt-1 text-sm text-secondary">Actual transactions, including transfers kept separate from operating cash.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Input placeholder="Filter records" value={query} onChange={(event) => setQuery(event.target.value)} />
            <Select value={sourceFilter} onChange={(event) => setSourceFilter(event.target.value)}>
              <option value="all">All sources</option>
              <option value="bank">Bank</option>
              <option value="example">Example</option>
              <option value="manual">Manual</option>
            </Select>
            <Button variant="secondary" onClick={runAiAnalysis}>Request AI analysis</Button>
          </div>
        </div>
        {aiStatus ? <p className="mt-3 text-sm text-secondary">{aiStatus}</p> : null}
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="sticky top-0 bg-elevated text-muted">
              <tr>
                <th className="px-3 py-2">Date</th>
                <th className="px-3 py-2">Counterparty</th>
                <th className="px-3 py-2">Category</th>
                <th className="px-3 py-2">Direction</th>
                <th className="px-3 py-2 text-right">Amount</th>
                <th className="px-3 py-2">Source</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((record) => (
                <tr key={record.id} className="border-t border-border">
                  <td className="px-3 py-2 font-numeric">{formatDate(record.date)}</td>
                  <td className="px-3 py-2">{record.counterparty || "—"}</td>
                  <td className="px-3 py-2">
                    <Select
                      value={record.category}
                      onChange={(event) => updateRecord({ ...record, category: event.target.value })}
                    >
                      {recordCategories.map((category) => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </Select>
                  </td>
                  <td className="px-3 py-2 capitalize">{record.direction}</td>
                  <td className="px-3 py-2 text-right font-numeric">{formatCurrency(record.amount, record.currency)}</td>
                  <td className="px-3 py-2 capitalize">{record.source}</td>
                </tr>
              ))}
              {filtered.length === 0 ? (
                <tr>
                  <td className="px-3 py-6 text-secondary" colSpan={6}>No cash records yet. Upload a CSV or load the example dataset from Settings.</td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-4 rounded-[16px] border border-border bg-surface p-5">
        <h2 className="font-heading text-xl">Recurring commitments</h2>
        <p className="mt-2 text-sm text-secondary">Add repeating outflows with an explicit cadence and optional end date.</p>
        <form
          className="mt-4 grid gap-3 md:grid-cols-5"
          onSubmit={(event) => {
            event.preventDefault();
            if (!data.profile || !recurringName || !recurringDate) return;
            const amount = Number(recurringAmount);
            if (!Number.isFinite(amount) || amount <= 0) return;
            addRecurringItem({
              id: createId("run"),
              name: recurringName,
              amount,
              currency: data.profile.currency,
              direction: "outflow",
              cadence: recurringCadence,
              nextDate: recurringDate,
              endDate: recurringEnd || undefined,
              category: suggestCategory(recurringName),
            });
            setRecurringName("");
            setRecurringAmount("");
          }}
        >
          <Input placeholder="Name" value={recurringName} onChange={(event) => setRecurringName(event.target.value)} />
          <Input placeholder="Amount" value={recurringAmount} onChange={(event) => setRecurringAmount(event.target.value)} />
          <Input type="date" value={recurringDate} onChange={(event) => setRecurringDate(event.target.value)} />
          <Select value={recurringCadence} onChange={(event) => setRecurringCadence(event.target.value as RecurringCadence)}>
            <option value="weekly">Weekly</option>
            <option value="fortnightly">Fortnightly</option>
            <option value="monthly">Monthly</option>
            <option value="quarterly">Quarterly</option>
            <option value="yearly">Yearly</option>
          </Select>
          <Input type="date" value={recurringEnd} onChange={(event) => setRecurringEnd(event.target.value)} aria-label="End date" />
          <div className="md:col-span-5">
            <Button type="submit">Add recurring outflow</Button>
          </div>
        </form>
        <ul className="mt-4 space-y-2 text-sm text-secondary">
          {data.recurringItems.map((item) => (
            <li key={item.id} className="flex justify-between border-b border-border py-2">
              <span>{item.name} · {item.cadence} · next {item.nextDate}{item.endDate ? ` · ends ${item.endDate}` : ""}</span>
              <span className="font-numeric">{formatCurrency(item.amount, item.currency)}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-4 rounded-[16px] border border-border bg-surface p-5">
        <h2 className="font-heading text-xl">Receivables and obligations</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-elevated text-muted">
              <tr>
                <th className="px-3 py-2">Type</th>
                <th className="px-3 py-2">Counterparty</th>
                <th className="px-3 py-2">Due</th>
                <th className="px-3 py-2">Expected settlement</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {data.expectedItems.map((item) => (
                <tr key={item.id} className="border-t border-border">
                  <td className="px-3 py-2 capitalize">{item.kind}</td>
                  <td className="px-3 py-2">{item.counterparty}</td>
                  <td className="px-3 py-2 font-numeric">{formatDate(item.dueDate)}</td>
                  <td className="px-3 py-2 font-numeric">{formatDate(item.expectedSettlementDate)}</td>
                  <td className="px-3 py-2 capitalize">{item.paymentStatus}</td>
                  <td className="px-3 py-2 text-right font-numeric">{formatCurrency(item.amount, item.currency)}</td>
                </tr>
              ))}
              {data.expectedItems.length === 0 ? (
                <tr>
                  <td className="px-3 py-6 text-secondary" colSpan={6}>No receivables or obligations yet.</td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>
    </WorkspaceShell>
  );
}

function inferDirection(value: string, amount: number): CashDirection {
  const normalised = value.toLowerCase();
  if (normalised.includes("transfer")) return "transfer";
  if (normalised.includes("out") || normalised.includes("debit") || normalised.includes("payment")) return "outflow";
  if (normalised.includes("in") || normalised.includes("credit") || normalised.includes("receipt")) return "inflow";
  return amount < 0 ? "outflow" : "inflow";
}

function inferStatus(value: string) {
  const normalised = value.toLowerCase();
  if (normalised.includes("paid")) return "paid" as const;
  if (normalised.includes("overdue")) return "overdue" as const;
  if (normalised.includes("cancel")) return "cancelled" as const;
  return "expected" as const;
}

function normaliseDate(value: string) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toISOString().slice(0, 10);
}
