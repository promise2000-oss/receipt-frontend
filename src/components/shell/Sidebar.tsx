"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut } from "lucide-react";
import { NAV_ITEMS, type NavItem } from "./nav";
import { useSession } from "@/components/auth/SessionProvider";
import { cn } from "@/lib/cn";

function SidebarLink({ item, pathname }: { item: NavItem; pathname: string }) {
  const active = item.isActive(pathname);
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative flex h-11 items-center gap-3 rounded-control pl-4 pr-3.5 text-[15px] transition-colors",
        active
          ? "bg-vg-mint text-vg-charcoal"
          : "text-vg-grey-600 hover:text-vg-mint",
      )}
    >
      {active && (
        <span
          className="absolute left-0 top-1/2 h-px w-1 rounded-tl-md rounded-br-md bg-vg-mint -translate-y-1/2"
          aria-hidden
        />
      )}
      <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={1.8} aria-hidden />
      {item.label}
    </Link>
  );
}

/* Light‑mode sidebar (desktop, lg+). Mobile gets a bottom nav instead. */
export function Sidebar() {
  const pathname = usePathname();
  const { session, signOut } = useSession();

  const org = session?.business;
  const monogram = org ? org.name?.slice(0, 1).toUpperCase() : "-";

  return (
    <aside
      className="no-print sticky top-16 hidden h-[calc(100dvh-4rem)] w-64 shrink-0 flex-col border-r border-vg-charcoal bg-vg-off-white lg:flex"
      aria-label="Main navigation"
    >
      <nav className="flex-1 space-y-1 overflow-y-auto p-4" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => (
          <SidebarLink key={item.href} item={item} pathname={pathname} />
        ))}
      </nav>

      <div className="border-t border-vg-grey-200 p-4">
        <div className="flex items-center gap-3">
          {org?.logo_url ? (
            <img
              src={org.logo_url}
              alt=""
              aria-hidden
              className="h-9 w-9 shrink-0 rounded-full border border-vg-charcoal bg-vg-white object-contain p-0.5"
            />
          ) : (
            <span
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-vg-mint bg-vg-mint text-xs font-bold text-vg-charcoal"
              aria-hidden
            >
              {monogram || "-"}
            </span>
          )}
          <span className="min-w-0 leading-tight">
            <span className="block truncate text-sm font-medium text-vg-charcoal">
              {session?.org_name ?? "Signed out"}
            </span>
            <span className="mt-0.5 block truncate text-[11px] uppercase tracking-[0.16em] text-vg-grey-500">
              {session?.owner_name ?? ""}
            </span>
          </span>
        </div>
        <button
          type="button"
          onClick={signOut}
          className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-control border border-vg-grey-300 text-[13px] text-vg-grey-600 transition-colors hover:border-vg-mint hover:text-vg-mint"
        >
          <LogOut className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden />
          Sign out
        </button>
      </div>
    </aside>
  );
}