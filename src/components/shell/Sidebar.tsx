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
        "group flex min-h-11 items-center gap-3 rounded-xl px-3.5 text-[14px] font-medium transition-colors",
        active
          ? "bg-tallyra-accent text-white shadow-sm"
          : "text-tallyra-text-muted hover:bg-tallyra-bg-input hover:text-tallyra-text-primary",
      )}
    >
      <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={1.9} aria-hidden />
      <span className="truncate">{item.label}</span>
      {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-white" aria-hidden />}
    </Link>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const { session, signOut } = useSession();

  const org = session?.business;
  const monogram = org ? org.name?.slice(0, 1).toUpperCase() : "F";
  const overview = NAV_ITEMS.filter((item) => item.href === "/dashboard");
  const manage = NAV_ITEMS.filter((item) => ["/receipts", "/invoices", "/customers", "/team"].includes(item.href));
  const settings = NAV_ITEMS.filter((item) => item.href === "/settings");

  return (
    <aside
      className="no-print sticky top-[68px] hidden h-[calc(100dvh-68px)] w-[248px] shrink-0 flex-col border-r border-tallyra-border bg-tallyra-bg-surface lg:flex"
      aria-label="Workspace navigation"
    >
      <nav className="flex-1 space-y-7 overflow-y-auto px-3 py-6" aria-label="Main navigation">
        <section aria-labelledby="nav-overview">
          <h2 id="nav-overview" className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-tallyra-text-muted">Overview</h2>
          <div className="space-y-1">
            {overview.map((item) => <SidebarLink key={item.href} item={item} pathname={pathname} />)}
          </div>
        </section>

        <section aria-labelledby="nav-manage">
          <h2 id="nav-manage" className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-tallyra-text-muted">Manage</h2>
          <div className="space-y-1">
            {manage.map((item) => <SidebarLink key={item.href} item={item} pathname={pathname} />)}
          </div>
        </section>

        <section aria-labelledby="nav-preferences">
          <h2 id="nav-preferences" className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-tallyra-text-muted">Preferences</h2>
          <div className="space-y-1">
            {settings.map((item) => <SidebarLink key={item.href} item={item} pathname={pathname} />)}
          </div>
        </section>
      </nav>

      <div className="border-t border-tallyra-border p-4">
        <div className="flex min-w-0 items-center gap-3">
          {org?.logo_url ? (
            <img src={org.logo_url} alt="" aria-hidden className="h-9 w-9 shrink-0 rounded-xl border border-tallyra-border bg-white object-contain p-0.5" />
          ) : (
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-tallyra-accent text-xs font-bold text-white" aria-hidden>{monogram || "F"}</span>
          )}
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block truncate text-sm font-semibold text-tallyra-text-primary">{session?.org_name ?? "Your workspace"}</span>
            <span className="mt-1 block truncate text-[11px] text-tallyra-text-muted">{session?.owner_name ?? "Account"}</span>
          </span>
        </div>
        <button
          type="button"
          onClick={signOut}
          className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-tallyra-border text-[13px] font-medium text-tallyra-text-muted transition-colors hover:bg-tallyra-bg-input hover:text-tallyra-text-primary"
        >
          <LogOut className="h-4 w-4" strokeWidth={1.9} aria-hidden />
          Sign out
        </button>
      </div>
    </aside>
  );
}
