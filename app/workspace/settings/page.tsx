"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { WorkspaceShell } from "@/components/workspace/shell";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/fields";
import { supportedCurrencies } from "@/lib/format";
import type { BusinessProfile } from "@/lib/types";
import { useWorkspace } from "@/lib/workspace/store";

export default function SettingsPage() {
  const router = useRouter();
  const { data, loadExampleData, clearWorkspace } = useWorkspace();

  return (
    <WorkspaceShell title="Settings">
      <div className="grid gap-4 lg:grid-cols-2">
        {data.profile ? <ProfileForm key={`${data.profile.name}-${data.profile.currency}-${data.profile.asOfDate}`} profile={data.profile} /> : null}
        <section className="rounded-[16px] border border-border bg-surface p-5">
          <h2 className="font-heading text-xl">Data controls</h2>
          <p className="mt-2 text-sm leading-6 text-secondary">
            Records are kept in this browser session only. Clearing the workspace removes them. Example data is labelled and is not a customer result.
          </p>
          <div className="mt-4 flex flex-col gap-2">
            <Button
              variant="secondary"
              onClick={() => {
                loadExampleData();
                router.push("/workspace");
              }}
            >
              Load labelled example dataset
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                clearWorkspace();
                router.push("/workspace/onboarding");
              }}
            >
              Clear session data
            </Button>
          </div>
        </section>
      </div>
    </WorkspaceShell>
  );
}

function ProfileForm({ profile }: { profile: BusinessProfile }) {
  const { setProfile } = useWorkspace();
  const [name, setName] = useState(profile.name);
  const [currency, setCurrency] = useState(profile.currency);
  const [openingBalance, setOpeningBalance] = useState(String(profile.openingBalance));
  const [asOfDate, setAsOfDate] = useState(profile.asOfDate);
  const [saved, setSaved] = useState("");

  return (
    <section className="rounded-[16px] border border-border bg-surface p-5">
      <h2 className="font-heading text-xl">Business profile</h2>
      <div className="mt-4 space-y-3">
        <div>
          <Label htmlFor="settings-name">Business name</Label>
          <Input id="settings-name" value={name} onChange={(event) => setName(event.target.value)} />
        </div>
        <div>
          <Label htmlFor="settings-currency">Reporting currency</Label>
          <Select id="settings-currency" value={currency} onChange={(event) => setCurrency(event.target.value)}>
            {supportedCurrencies.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="settings-balance">Opening cash balance</Label>
          <Input id="settings-balance" value={openingBalance} onChange={(event) => setOpeningBalance(event.target.value)} />
        </div>
        <div>
          <Label htmlFor="settings-date">As-of date</Label>
          <Input id="settings-date" type="date" value={asOfDate} onChange={(event) => setAsOfDate(event.target.value)} />
        </div>
        <Button
          onClick={() => {
            const balance = Number(openingBalance);
            if (!Number.isFinite(balance)) return;
            setProfile({ name, currency, openingBalance: balance, asOfDate });
            setSaved("Profile updated for this session.");
          }}
        >
          Save profile
        </Button>
        {saved ? <p className="text-sm text-mint">{saved}</p> : null}
      </div>
    </section>
  );
}
