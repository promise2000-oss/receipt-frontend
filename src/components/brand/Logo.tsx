"use client";

import { FileText } from "lucide-react";
import { cn } from "@/lib/cn";
import { initials } from "@/lib/brand";
import { useOptionalSession } from "@/components/auth/SessionProvider";

/** A restrained Folio mark: a simple document glyph, not a decorative mascot. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("text-[19px] font-semibold leading-none tracking-[-0.045em] sm:text-[21px]", className)}>
      <span className="text-vg-white">folio</span>
      <span className="ml-0.5 align-top text-[10px] font-semibold tracking-normal text-vg-accent-text">.</span>
    </span>
  );
}

interface LogoProps {
  /** Platform attribution line — the organization is primary, Folio stays quiet. */
  showTagline?: boolean;
  className?: string;
  compact?: boolean;
}

export function Logo({
  showTagline = true,
  className,
  compact = false,
}: LogoProps) {
  const sessionState = useOptionalSession();
  const session = sessionState?.session;
  const business = session?.business;
  const name = business?.name?.trim();
  const logo = business?.logo_url;

  const mark = logo ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={logo}
      alt=""
      aria-hidden
      className="h-9 w-9 shrink-0 rounded-[10px] border border-vg-border bg-white object-contain p-0.5"
    />
  ) : name ? (
    <span
      className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] border border-vg-border bg-vg-surface-3 text-sm font-semibold text-vg-white"
      aria-hidden
    >
      {initials(name)}
    </span>
  ) : (
    <span
      className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] border border-vg-border bg-vg-surface-3 text-vg-accent-text"
      aria-hidden
    >
      <FileText className="h-[18px] w-[18px]" strokeWidth={1.9} />
    </span>
  );

  if (compact) return mark;

  return (
    <span className={cn("flex min-w-0 items-center gap-2.5 sm:gap-3", className)}>
      {mark}
      <span className="flex min-w-0 flex-col leading-none">
        {name ? (
          <span className="truncate text-[15px] font-semibold leading-none tracking-[-0.02em] text-vg-white sm:text-[16px]">
            {name}
          </span>
        ) : (
          <Wordmark />
        )}
        {showTagline && (
          <span className="mt-1.5 truncate text-[10px] font-medium uppercase tracking-[0.15em] text-vg-text-muted">
            {name ? "Powered by Visionary Gene" : "Receipts & invoicing"}
          </span>
        )}
      </span>
    </span>
  );
}
