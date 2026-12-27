"use client";

import {
  FileSpreadsheet,
  GitCompare,
  LayoutDashboard,
  Lightbulb,
  LineChart,
  Menu,
  Settings,
  FileText,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { useWorkspace } from "@/lib/workspace/store";

const nav = [
  { href: "/workspace", label: "Overview", icon: LayoutDashboard },
  { href: "/workspace/records", label: "Financial Records", icon: FileSpreadsheet },
  { href: "/workspace/forecasts", label: "Forecasts", icon: LineChart },
  { href: "/workspace/scenarios", label: "Scenarios", icon: GitCompare },
  { href: "/workspace/insights", label: "Insights", icon: Lightbulb },
  { href: "/workspace/reports", label: "Reports", icon: FileText },
  { href: "/workspace/settings", label: "Settings", icon: Settings },
];

export function WorkspaceShell({
  title,
  actions,
  children,
}: {
  title: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { data, ready } = useWorkspace();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!ready) return;
    if (!data.profile && pathname !== "/workspace/onboarding") {
      router.replace("/workspace/onboarding");
    }
  }, [data.profile, pathname, ready, router]);

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center text-secondary">
        Loading workspace…
      </div>
    );
  }

  if (!data.profile && pathname !== "/workspace/onboarding") {
    return (
      <div className="flex min-h-screen items-center justify-center text-secondary">
        Redirecting to onboarding…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="no-print hidden border-r border-border bg-surface lg:flex lg:flex-col">
        <div className="flex h-16 items-center px-4">
          <Logo href="/workspace" />
        </div>
        <nav className="flex-1 space-y-1 px-3 py-4" aria-label="Workspace">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex min-h-11 items-center gap-3 rounded-[9px] px-3 text-sm ${
                  active ? "bg-elevated text-text" : "text-secondary hover:bg-elevated hover:text-text"
                }`}
              >
                <item.icon size={16} className={active ? "text-mint" : ""} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-border p-4 text-xs text-muted">
          Session workspace
          <p className="mt-1 text-secondary">{data.profile?.name ?? "No business yet"}</p>
        </div>
      </aside>

      <div className="flex min-h-screen flex-col">
        <header className="no-print flex min-h-16 items-center justify-between gap-3 border-b border-border px-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[9px] border border-border lg:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open workspace navigation"
            >
              <Menu size={18} />
            </button>
            <div>
              <h1 className="font-heading text-lg">{title}</h1>
              <p className="font-numeric text-xs text-muted">
                {data.profile ? `${data.profile.currency} · as of ${data.profile.asOfDate}` : "Set up your business"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">{actions}</div>
        </header>
        {data.usingExampleData ? (
          <div className="border-b border-amber/30 bg-amber/10 px-4 py-2 text-sm text-amber">
            You are viewing a labelled example dataset. These figures are not your business results.
          </div>
        ) : null}
        <div id="main" className="flex-1 p-4 lg:p-6">{children}</div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 bg-canvas/80 lg:hidden">
          <div className="h-full w-[min(100%,280px)] border-r border-border bg-surface p-4">
            <div className="mb-4 flex items-center justify-between">
              <Logo href="/workspace" />
              <button type="button" className="min-h-11 min-w-11" onClick={() => setOpen(false)} aria-label="Close navigation">
                <X size={18} />
              </button>
            </div>
            <nav className="space-y-1">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex min-h-11 items-center gap-3 rounded-[9px] px-3 text-sm text-secondary"
                  onClick={() => setOpen(false)}
                >
                  <item.icon size={16} />
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-6">
              <Button href="/" variant="secondary" className="w-full">
                Back to website
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
