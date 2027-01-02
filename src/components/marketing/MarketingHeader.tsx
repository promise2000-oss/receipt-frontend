"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

/** Responsive public navigation. The mobile menu is keyboard and touch accessible. */
export function MarketingHeader({
  nav,
  activePath,
}: {
  nav: Array<{ href: string; label: string }>;
  activePath: string;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-vg-border bg-vg-surface-1/95 backdrop-blur">
      <div className="relative mx-auto flex h-16 w-full max-w-7xl items-center gap-3 px-5 lg:gap-6 lg:px-8">
        <Link
          href="/"
          onClick={closeMenu}
          className="flex min-h-11 min-w-0 shrink items-center gap-2.5"
          aria-label="Folio home"
        >
          <Logo
            className="min-w-0 [&>span:last-child]:hidden lg:[&>span:last-child]:inline-flex"
          />
        </Link>

        <nav aria-label="Main" className="hidden min-w-0 flex-1 lg:block">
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
          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <ButtonLink href="/login" variant="ghost" size="sm">
              Sign in
            </ButtonLink>
            <ButtonLink href="/signup" size="sm">
              Get started
            </ButtonLink>
          </div>

          <button
            type="button"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-[10px] border border-vg-border bg-vg-surface-1 text-vg-text-muted transition-colors hover:bg-vg-surface-3 hover:text-vg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vg-accent-text lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close site navigation" : "Open site navigation"}
            aria-controls="folio-mobile-navigation"
          >
            {menuOpen ? (
              <X className="h-[18px] w-[18px]" aria-hidden />
            ) : (
              <Menu className="h-[18px] w-[18px]" aria-hidden />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="folio-mobile-navigation"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full z-50 border-b border-vg-border bg-vg-surface-1 px-5 pb-5 pt-3 shadow-xl lg:hidden"
        >
          <ul className="space-y-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={activePath === item.href ? "page" : undefined}
                  className="flex min-h-11 items-center rounded-control px-3 text-sm font-medium text-vg-white transition-colors hover:bg-vg-row-hover"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="my-3 border-t border-vg-border" />
          <div className="grid gap-2">
            <Link
              href="/login"
              onClick={closeMenu}
              className="flex min-h-11 items-center justify-center rounded-control px-3 text-sm font-medium text-vg-text-muted transition-colors hover:bg-vg-row-hover hover:text-vg-white"
            >
              Sign in
            </Link>
            <ButtonLink
              href="/signup"
              size="md"
              className="w-full"
              onClick={closeMenu}
            >
              Get started
            </ButtonLink>
          </div>
        </nav>
      )}
    </header>
  );
}
