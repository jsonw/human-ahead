"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Award, BarChart3, BookOpen, Bookmark, Compass, Hammer, LayoutDashboard, ListChecks, LogOut, Menu, Search, Settings, Shield, TrendingUp, User, Wrench, X } from "lucide-react";
import { logout } from "@/app/(auth)/actions";
import { CommandMenu } from "@/components/learn/CommandMenu";
import { Badge } from "@/components/ui/Badge";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Vandaag", href: "/app", icon: LayoutDashboard, exact: true },
  { label: "Leren", href: "/app/learn", icon: BookOpen },
  { label: "Uitvoeren", href: "/app/execute", icon: Hammer },
  { label: "Groei", href: "/app/growth", icon: TrendingUp },
  { label: "AI Visibility", href: "/app/visibility", icon: BarChart3 },
  { label: "Playbooks", href: "/app/playbooks", icon: ListChecks },
  { label: "Tools", href: "/app/tools", icon: Wrench },
  { label: "Opgeslagen", href: "/app/bookmarks", icon: Bookmark },
  { label: "Achievements", href: "/app/achievements", icon: Award },
];

const planLabel: Record<string, string> = { explore: "Explore", ahead: "Ahead", "ahead-pro": "Ahead Pro", teams: "Teams" };

export function AppShell({ name, plan, isAdmin, isDemo, children }: { name: string; plan: string; isAdmin: boolean; isDemo: boolean; children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState(false);

  // Close the drawer on navigation — state adjusted during render, per React's guidance.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearch((s) => !s);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string, exact?: boolean) => (exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`));

  const Sidebar = (
    <nav aria-label="App-navigatie" className="flex h-full flex-col">
      <div className="flex items-center justify-between px-2 pb-6">
        <Logo />
        <button type="button" onClick={() => setOpen(false)} className="grid size-9 place-items-center rounded-full text-fg-subtle hover:bg-bg-muted lg:hidden" aria-label="Menu sluiten">
          <X className="size-4" aria-hidden />
        </button>
      </div>

      <button type="button" onClick={() => setSearch(true)} className="mb-4 flex items-center gap-2.5 rounded-md border border-line bg-bg px-3 py-2 text-sm text-fg-subtle transition-colors hover:border-line-strong">
        <Search className="size-4" aria-hidden />
        <span className="flex-1 text-left">Zoeken</span>
        <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[0.625rem]">⌘K</kbd>
      </button>

      <ul className="space-y-0.5">
        {nav.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive(item.href, item.exact) ? "page" : undefined}
              className={cn("group flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors", isActive(item.href, item.exact) ? "bg-bg-inverse text-fg-inverse" : "text-fg-muted hover:bg-bg-muted hover:text-fg")}
            >
              <item.icon className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              {item.label}
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-auto space-y-0.5 border-t border-line pt-4">
        {isAdmin && (
          <Link href="/admin" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-fg-muted hover:bg-bg-muted hover:text-fg">
            <Shield className="size-4" aria-hidden />
            Admin
          </Link>
        )}
        <Link href="/app/profile" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-fg-muted hover:bg-bg-muted hover:text-fg">
          <User className="size-4" aria-hidden />
          Profiel
        </Link>
        <Link href="/app/settings" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-fg-muted hover:bg-bg-muted hover:text-fg">
          <Settings className="size-4" aria-hidden />
          Instellingen
        </Link>
        <Link href="/courses" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-fg-muted hover:bg-bg-muted hover:text-fg">
          <Compass className="size-4" aria-hidden />
          Naar de site
        </Link>
        <div className="flex items-center justify-between px-3 pt-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{name}</p>
            <Badge tone={plan === "explore" ? "neutral" : "accent"} className="mt-1">
              {planLabel[plan] ?? plan}
            </Badge>
          </div>
          <div className="flex items-center gap-0.5">
            <ThemeToggle />
            {isDemo ? (
              <a href="/demo?exit=1" className="grid size-9 place-items-center rounded-full text-fg-subtle hover:bg-bg-muted hover:text-fg" aria-label="Demo verlaten">
                <LogOut className="size-4" aria-hidden />
              </a>
            ) : (
              <form action={logout}>
                <button type="submit" className="grid size-9 place-items-center rounded-full text-fg-subtle hover:bg-bg-muted hover:text-fg" aria-label="Uitloggen">
                  <LogOut className="size-4" aria-hidden />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </nav>
  );

  return (
    <div className="flex min-h-screen flex-col">
      {isDemo && (
        <div className="flex items-center justify-center gap-3 bg-bg-inverse px-4 py-2 text-xs text-fg-inverse">
          <span className="rounded-full bg-accent px-2 py-0.5 font-mono text-[0.625rem] font-semibold uppercase tracking-[0.12em] text-white">Demo</span>
          <span className="opacity-80">Je kijkt mee als Sam de Vries (Studio Noord). Alles wat je doet werkt, maar wordt na de sessie gewist.</span>
          <a href="/demo?exit=1" className="underline underline-offset-4 opacity-80 hover:opacity-100">Verlaten</a>
        </div>
      )}
      <div className="flex flex-1">
        <aside className="hidden w-64 shrink-0 border-r border-line bg-bg-elevated/60 p-4 lg:sticky lg:top-0 lg:block lg:h-screen">{Sidebar}</aside>

        {open && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} aria-hidden />
            <aside className="absolute inset-y-0 left-0 w-72 overflow-y-auto bg-bg-elevated p-4 shadow-float">{Sidebar}</aside>
          </div>
        )}

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-line bg-bg/85 px-4 backdrop-blur-xl lg:hidden">
            <Logo compact />
            <div className="flex items-center gap-1">
              <button type="button" onClick={() => setSearch(true)} className="grid size-10 place-items-center rounded-full text-fg-muted" aria-label="Zoeken">
                <Search className="size-4" aria-hidden />
              </button>
              <button type="button" onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-full text-fg" aria-label="Menu openen" aria-expanded={open}>
                <Menu className="size-5" aria-hidden />
              </button>
            </div>
          </header>
          <main id="main" className="flex-1 px-5 py-8 sm:px-8 sm:py-10">
            <div className="mx-auto max-w-5xl">{children}</div>
          </main>
        </div>
      </div>

      <CommandMenu open={search} onClose={() => setSearch(false)} />
    </div>
  );
}
