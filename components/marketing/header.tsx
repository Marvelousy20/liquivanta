"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { marketingNav } from "@/lib/site";

export function MarketingHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-border/80 bg-canvas/90 backdrop-blur-sm">
      <div className="marketing-shell flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {marketingNav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition-colors duration-200 ${active ? "text-text" : "text-secondary hover:text-text"}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <Button href="/request-access" variant="ghost">
            Request access
          </Button>
          <Button href="/get-started">Get started</Button>
        </div>
        <button
          type="button"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[9px] border border-border text-text lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
      {open ? (
        <div id="mobile-nav" className="border-t border-border bg-surface lg:hidden">
          <nav className="marketing-shell flex flex-col gap-1 py-3" aria-label="Mobile">
            {marketingNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-[9px] px-3 py-3 text-sm text-secondary hover:bg-elevated hover:text-text"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/request-access" className="rounded-[9px] px-3 py-3 text-sm text-secondary" onClick={() => setOpen(false)}>
              Request access
            </Link>
            <div className="px-3 py-2">
              <Button href="/get-started" className="w-full">
                Get started
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
