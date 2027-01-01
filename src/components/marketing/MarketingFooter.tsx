import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

export function MarketingFooter({
  nav,
}: {
  nav: Array<{ href: string; label: string }>;
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-vg-border bg-vg-surface-1">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-[minmax(0,1.5fr)_1fr_1fr]">
          <div className="max-w-sm">
            <Logo className="h-7 w-auto" />
            <p className="mt-4 max-w-xs text-sm leading-6 text-vg-text-muted">
              Clear, professional receipts and invoices for the everyday work of running a business.
            </p>
            <p className="mt-4 text-xs text-vg-text-muted">
              A product by <span className="font-medium text-vg-white">Visionary Gene</span>.
            </p>
          </div>

          <nav aria-label="Product">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-vg-white">Product</h2>
            <ul className="mt-3 space-y-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex min-h-10 items-center text-sm text-vg-text-muted transition-colors hover:text-vg-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company and legal">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-vg-white">Company</h2>
            <ul className="mt-3 space-y-1">
              {[
                { href: "/about", label: "About" },
                { href: "/contact", label: "Contact" },
                { href: "/privacy", label: "Privacy policy" },
                { href: "/terms", label: "Terms of service" },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex min-h-10 items-center text-sm text-vg-text-muted transition-colors hover:text-vg-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-vg-border pt-6 text-xs text-vg-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Folio. All rights reserved.</p>
          <p>Powered by Visionary Gene.</p>
        </div>
      </div>
    </footer>
  );
}
