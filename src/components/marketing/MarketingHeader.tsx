import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

/** Public navigation remains server-rendered; only the theme control is client-side. */
export function MarketingHeader({
  nav,
  activePath,
}: {
  nav: Array<{ href: string; label: string }>;
  activePath: string;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-vg-border bg-vg-surface-1/95 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center gap-3 px-4 sm:gap-6 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-h-11 min-w-0 items-center gap-2.5" aria-label="Product home">
          <Logo className="h-7 w-auto sm:h-8" />
        </Link>

        <nav aria-label="Main" className="hidden min-w-0 flex-1 md:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => {
              const active = activePath === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={active
                      ? "inline-flex h-11 items-center rounded-control bg-vg-row-hover px-3 text-sm font-semibold text-vg-white"
                      : "inline-flex h-11 items-center rounded-control px-3 text-sm font-medium text-vg-text-muted transition-colors hover:bg-vg-row-hover hover:text-vg-white"}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <ButtonLink href="/login" variant="ghost" size="sm" className="hidden sm:inline-flex">Sign in</ButtonLink>
          <ButtonLink href="/signup" size="sm">Get started</ButtonLink>
        </div>
      </div>
    </header>
  );
}
