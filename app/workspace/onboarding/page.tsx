"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label, Select } from "@/components/ui/fields";
import { supportedCurrencies, todayISO } from "@/lib/format";
import { useWorkspace } from "@/lib/workspace/store";

export default function OnboardingPage() {
  const router = useRouter();
  const { setProfile, loadExampleData } = useWorkspace();
  const [name, setName] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [openingBalance, setOpeningBalance] = useState("");
  const [asOfDate, setAsOfDate] = useState("");
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const balance = Number(openingBalance);
    if (name.trim().length < 2) {
      setError("Enter a business name.");
      return;
    }
    if (!Number.isFinite(balance)) {
      setError("Enter an opening cash balance.");
      return;
    }
    setProfile({
      name: name.trim(),
      currency,
      openingBalance: balance,
      asOfDate: asOfDate || todayISO(),
    });
    router.push("/workspace");
  }

  return (
    <main id="main" className="mx-auto flex min-h-screen w-full max-w-xl flex-col justify-center px-4 py-12">
      <Logo />
      <h1 className="mt-8 font-heading text-3xl">Set up your cash workspace</h1>
      <p className="mt-3 text-sm leading-6 text-secondary">
        This session workspace keeps records in the current browser session. It is not a cloud account. Forecasts use the opening balance and as-of date you provide.
      </p>
      <form onSubmit={onSubmit} className="mt-8 space-y-4 rounded-[16px] border border-border bg-surface p-5">
        <div>
          <Label htmlFor="business-name">Business name</Label>
          <Input id="business-name" value={name} onChange={(event) => setName(event.target.value)} />
        </div>
        <div>
          <Label htmlFor="currency">Reporting currency</Label>
          <Select id="currency" value={currency} onChange={(event) => setCurrency(event.target.value)}>
            {supportedCurrencies.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="opening">Opening cash balance</Label>
          <Input id="opening" inputMode="decimal" value={openingBalance} onChange={(event) => setOpeningBalance(event.target.value)} />
        </div>
        <div>
          <Label htmlFor="as-of">As-of date</Label>
          <Input id="as-of" type="date" value={asOfDate} onChange={(event) => setAsOfDate(event.target.value)} />
          <p className="mt-1.5 text-xs text-muted">Leave blank to use today&apos;s date.</p>
        </div>
        <FieldError id="onboarding-error" message={error} />
        <Button type="submit">Continue to overview</Button>
      </form>
      <div className="mt-4">
        <Button
          variant="secondary"
          onClick={() => {
            loadExampleData();
            router.push("/workspace");
          }}
        >
          Load labelled example dataset
        </Button>
      </div>
    </main>
  );
}
