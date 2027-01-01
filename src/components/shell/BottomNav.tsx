"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BOTTOM_NAV_ITEMS } from "./nav";
import { cn } from "@/lib/cn";

/** Mobile bottom nav — replaces the sidebar below lg. */
export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-tallyra-border bg-tallyra-bg-surface/95 backdrop-blur lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-label="Main navigation"
    >
      <ul className="grid grid-cols-5">
        {BOTTOM_NAV_ITEMS.map((item) => {
          const active = item.isActive(pathname);
          const Icon = item.icon;

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-16 flex-col items-center justify-center gap-1 text-[10px] font-medium tracking-[0.06em] transition-colors",
                  item.cta
                    ? "text-white"
                    : active
                      ? "text-tallyra-accent"
                      : "text-tallyra-text-muted hover:text-white",
                )}
              >
                {item.cta ? (
                  <span
                    className="grid h-9 w-9 place-items-center rounded-full border border-tallyra-border bg-tallyra-accent text-white"
                  >
                    <Icon className="h-[18px] w-[18px]" strokeWidth={2.2} aria-hidden />
                  </span>
                ) : (
                  <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden />
                )}
                <span>{item.shortLabel}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}