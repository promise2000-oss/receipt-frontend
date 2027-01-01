import Link from "next/link";
import { Menu } from "lucide-react";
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
          <details className="relative md:hidden">
            <summary className="grid h-[42px] w-[42px] cursor-pointer list-none place-items-center rounded-[10px] border border-vg-border bg-vg-surface-1 text-vg-text-muted transition-colors hover:bg-vg-surface-3 hover:text-vg-white [&::-webkit-details-marker]:hidden">
              <Menu className="h-[18px] w-[18px]" aria-hidden />
              <span className="sr-only">Open site navigation</span>
            </summary>
            <nav aria-label="Mobile" className="absolute right-0 top-12 z-50 w-64 rounded-card border border-vg-border bg-vg-surface-1 p-2 shadow-xl">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={activePath === item.href ? "page" : undefined}
                  className="flex min-h-11 items-center rounded-control px-3 text-sm font-medium text-vg-white transition-colors hover:bg-vg-row-hover"
                >
                  {item.label}
                </Link>
              ))}
              <div className="my-2 border-t border-vg-border" />
              <Link href="/login" className="flex min-h-11 items-center rounded-control px-3 text-sm font-medium text-vg-text-muted hover:bg-vg-row-hover hover:text-vg-white">Sign in</Link>
            </nav>
          </details>
          <ButtonLink href="/login" variant="ghost" size="sm" className="hidden sm:inline-flex">Sign in</ButtonLink>
          <ButtonLink href="/signup" size="sm"><span className="hidden min-[380px]:inline">Get started</span><span className="min-[380px]:hidden">Start</span></ButtonLink>
        </div>
      </div>
    </header>
  );
}
