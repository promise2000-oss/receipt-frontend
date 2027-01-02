"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Plus, Search } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useSession } from "@/components/auth/SessionProvider";

export function TopBar() {
  const router = useRouter();
  const { session } = useSession();
  const [query, setQuery] = useState("");

  const orgName = session?.business?.name;
  const orgLogo = session?.business?.logo_url;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = query.trim();
    router.push(q ? `/receipts?q=${encodeURIComponent(q)}` : "/receipts");
  }

  return (
    <header className="no-print sticky top-0 z-40 border-b border-tallyra-border bg-tallyra-bg-surface/95 backdrop-blur">
      <div className="mx-auto flex h-[68px] w-full max-w-[1600px] items-center gap-3 px-4 sm:gap-5 sm:px-6 lg:px-8">
        <Link href="/dashboard" aria-label="Folio dashboard" className="flex h-11 shrink-0 items-center">
          <Logo showTagline={false} />
        </Link>

        {session && (
          <Link
            href="/settings"
            aria-label={orgName ? `${orgName} workspace settings` : "Workspace settings"}
            className="hidden min-w-0 max-w-[220px] shrink-0 items-center gap-2.5 border-l border-tallyra-border pl-4 transition-colors hover:opacity-80 lg:flex"
          >
            {orgLogo ? (
              <img src={orgLogo} alt="" aria-hidden className="h-8 w-8 shrink-0 rounded-lg border border-tallyra-border bg-white object-contain p-0.5" />
            ) : (
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-tallyra-accent text-xs font-bold text-white" aria-hidden>
                {orgName?.trim().charAt(0).toUpperCase() || "F"}
              </span>
            )}
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-semibold leading-5 text-tallyra-text-primary">{orgName || "Workspace"}</span>
              <span className="block text-[11px] leading-4 text-tallyra-text-muted">Business workspace</span>
            </span>
          </Link>
        )}

        <form onSubmit={onSubmit} role="search" className="relative mx-auto hidden w-full max-w-[460px] flex-1 md:block">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-tallyra-text-muted" strokeWidth={2} aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search receipts or customers"
            aria-label="Search receipts or customers"
            className="h-10 w-full rounded-xl border border-tallyra-border bg-tallyra-bg-input pl-10 pr-4 text-sm text-tallyra-text-primary transition-colors placeholder:text-tallyra-text-muted focus:control-focus focus:outline-none"
          />
        </form>

        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
          <Link href="/receipts" aria-label="Search receipts" className="grid h-10 w-10 place-items-center rounded-xl border border-tallyra-border text-tallyra-text-primary transition-colors hover:bg-tallyra-bg-input md:hidden">
            <Search className="h-[18px] w-[18px]" strokeWidth={2} />
          </Link>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-tallyra-border">
            <ThemeToggle />
          </div>
          <ButtonLink href="/receipts/new" variant="primary" aria-label="Create a new receipt" className="h-10 shrink-0 gap-2 rounded-xl px-3 sm:px-4">
            <Plus className="h-4 w-4 shrink-0" strokeWidth={2.5} />
            <span className="hidden min-[380px]:inline">New</span>
            <span className="hidden sm:inline">Receipt</span>
          </ButtonLink>
        </div>
      </div>
    </header>
  );
}
