import { cn } from "@/lib/cn";

interface LogoProps {
  showTagline?: boolean;
  className?: string;
  compact?: boolean;
}

/** Folio's master identity, with theme-aware wordmark contrast. */
export function Logo({ showTagline = true, className, compact = false }: LogoProps) {
  if (compact) {
    return <img src="/brand/folio-icon.svg" alt="Folio" className={cn("h-9 w-9 shrink-0 object-contain", className)} />;
  }

  return (
    <span className={cn("inline-flex min-w-0 flex-col items-start gap-1", className)}>
      <span className="folio-logo-lockup inline-flex items-center">
        <img src="/brand/folio-logo-light.svg" alt="Folio" className="folio-logo-light h-8 w-auto max-w-full object-contain" />
        <img src="/brand/folio-logo-dark.svg" alt="Folio" aria-hidden="true" className="folio-logo-dark h-8 w-auto max-w-full object-contain" />
      </span>
      {showTagline && (
        <span className="pl-1 text-[9px] font-medium uppercase tracking-[0.17em] text-vg-text-muted">
          Receipts &amp; invoicing
        </span>
      )}
    </span>
  );
}
