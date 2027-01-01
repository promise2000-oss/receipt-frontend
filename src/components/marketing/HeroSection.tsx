import { ArrowUpRight, Check, FileText } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

function DocumentPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div className="absolute -right-3 -top-4 z-10 hidden rounded-xl border border-vg-border bg-vg-surface-1 px-4 py-3 shadow-[var(--folio-shadow-popover)] sm:block">
        <div className="flex items-center gap-2 text-xs font-medium text-vg-white">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-vg-success/12 text-vg-success">
            <Check className="h-3 w-3" strokeWidth={2.5} />
          </span>
          Ready to share
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-vg-border bg-vg-surface-1 shadow-[var(--folio-shadow-popover)]">
        <div className="flex items-center justify-between border-b border-vg-border px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-vg-surface-3 text-vg-accent-text">
              <FileText className="h-[18px] w-[18px]" strokeWidth={1.8} />
            </span>
            <div>
              <p className="text-sm font-semibold tracking-tight text-vg-white">Folio</p>
              <p className="text-[11px] text-vg-text-muted">Document preview</p>
            </div>
          </div>
          <span className="rounded-full border border-vg-success/30 bg-vg-success/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-vg-success">
            Sample
          </span>
        </div>

        <div className="p-5 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-vg-text-muted">Receipt</p>
              <h2 className="mt-1 text-xl font-semibold tracking-tight text-vg-white">RC-000124</h2>
              <p className="mt-1 text-xs text-vg-text-muted">Issued 01 January 2027</p>
            </div>
            <span className="rounded-full bg-vg-success/10 px-3 py-1 text-[11px] font-medium text-vg-success">Paid</span>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-4 border-y border-vg-border py-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-vg-text-muted">Billed to</p>
              <p className="mt-1.5 text-sm font-medium text-vg-white">Maya Okafor</p>
              <p className="text-xs text-vg-text-muted">maya@example.com</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-vg-text-muted">From</p>
              <p className="mt-1.5 text-sm font-medium text-vg-white">Northline Studio</p>
              <p className="text-xs text-vg-text-muted">Lagos, Nigeria</p>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <div className="grid grid-cols-[1fr_auto] gap-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-vg-text-muted">
              <span>Description</span><span>Amount</span>
            </div>
            <div className="flex items-center justify-between gap-4 text-sm">
              <span className="text-vg-white">Brand identity package</span><span className="tabular-nums text-vg-white">₦180,000</span>
            </div>
            <div className="flex items-center justify-between gap-4 text-sm">
              <span className="text-vg-white">Print-ready stationery</span><span className="tabular-nums text-vg-white">₦45,000</span>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between rounded-xl bg-vg-surface-3 px-4 py-4">
            <span className="text-sm font-medium text-vg-text-muted">Total paid</span>
            <span className="text-xl font-semibold tracking-tight tabular-nums text-vg-white">₦225,000</span>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-4 -left-3 hidden rounded-xl border border-vg-border bg-vg-surface-1 px-4 py-3 shadow-[var(--folio-shadow-popover)] sm:block">
        <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-vg-text-muted">Your documents</p>
        <p className="mt-0.5 text-sm font-semibold text-vg-white">Receipts · Invoices · PDFs</p>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="overflow-hidden border-b border-vg-border">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[minmax(0,0.95fr)_minmax(440px,1.05fr)] lg:gap-16 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-vg-border bg-vg-surface-1 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-vg-accent-text">
            <span className="h-1.5 w-1.5 rounded-full bg-vg-accent-text" />
            Receipts &amp; invoicing, made clear
          </p>

          <h1 className="mt-6 text-[2.65rem] font-semibold leading-[1.06] tracking-[-0.055em] text-vg-white sm:text-5xl lg:text-[3.65rem]">
            The paperwork side of business, <span className="text-vg-accent-text">sorted.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-vg-text-muted sm:text-lg sm:leading-8">
            Create professional receipts, send clear invoices, keep track of payments and share finished documents with your customers. All from one straightforward workspace.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="/signup" size="lg">
              Create your workspace
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </ButtonLink>
            <ButtonLink href="/features" size="lg" variant="outline">
              Explore Folio
            </ButtonLink>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-vg-text-muted">
            <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-vg-success" /> Your own business branding</span>
            <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-vg-success" /> Receipts and invoices together</span>
          </div>
        </div>

        <DocumentPreview />
      </div>
    </section>
  );
}
