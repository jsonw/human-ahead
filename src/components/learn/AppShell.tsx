"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Award,
  BarChart3,
  BookOpen,
  Bookmark,
  ChevronDown,
  Compass,
  Hammer,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  Search,
  Settings,
  Shield,
  TrendingUp,
  User,
  Wrench,
  X,
} from "lucide-react";
import { logout } from "@/app/(auth)/actions";
import { CommandMenu } from "@/components/learn/CommandMenu";
import { Badge } from "@/components/ui/Badge";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

/**
 * De schil van de leeromgeving.
 *
 * De navigatie zit in een bovenbalk, niet in een zijkolom. Daardoor is de
 * linkerkant van elk scherm vrij voor wat bij die pagina hoort — in een
 * les de cursusboom — en staat er nooit een navigatiekolom náást een
 * inhoudskolom te concurreren. Vier richtingen in de balk: vandaag, leren,
 * bouwen, meten. De pagina's daaronder zitten in een klein menu per
 * richting, en in het zoekvenster.
 */
type Item = { label: string; href: string; icon: typeof BookOpen; exact?: boolean };
type Group = { label: string; href: string; icon: typeof BookOpen; exact?: boolean; items?: Item[] };

const groups: Group[] = [
  { label: "Vandaag", href: "/app", icon: LayoutDashboard, exact: true },
  {
    label: "Leren",
    href: "/app/learn",
    icon: BookOpen,
    items: [
      { label: "Cursussen", href: "/app/learn", icon: BookOpen },
      { label: "Playbooks", href: "/app/playbooks", icon: ListChecks },
      { label: "Opgeslagen", href: "/app/bookmarks", icon: Bookmark },
    ],
  },
  {
    label: "Bouwen",
    href: "/app/execute",
    icon: Hammer,
    items: [
      { label: "Uitvoeren", href: "/app/execute", icon: Hammer },
      { label: "Tools", href: "/app/tools", icon: Wrench },
    ],
  },
  {
    label: "Meten",
    href: "/app/visibility",
    icon: BarChart3,
    items: [
      { label: "AI Visibility", href: "/app/visibility", icon: BarChart3 },
      { label: "Groei", href: "/app/growth", icon: TrendingUp },
    ],
  },
];

const planLabel: Record<string, string> = { explore: "Explore", ahead: "Ahead", "ahead-pro": "Ahead Pro", teams: "Teams" };

/** Een richting in de balk: pil-link, met een uitklapmenu als er meer pagina's onder vallen. */
function GroupPill({ group, active }: { group: Group; active: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const pill = cn(
    "inline-flex h-9 items-center gap-2 rounded-full px-3.5 text-copy transition-colors",
    active ? "border border-edge bg-bg-elevated font-medium text-fg shadow-pop" : "text-fg-muted hover:bg-bg-muted hover:text-fg",
  );

  if (!group.items) {
    return (
      <Link href={group.href} aria-current={active ? "page" : undefined} className={pill}>
        <group.icon className="size-4" aria-hidden />
        {group.label}
      </Link>
    );
  }

  return (
    <div ref={ref} className="relative">
      <div className={cn(pill, "pr-1.5")}>
        <Link href={group.href} aria-current={active ? "page" : undefined} className="inline-flex items-center gap-2 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
          <group.icon className="size-4" aria-hidden />
          {group.label}
        </Link>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-haspopup="menu"
          aria-label={`${group.label}: meer pagina's`}
          className="grid size-6 place-items-center rounded-full text-fg-subtle hover:bg-bg-muted hover:text-fg"
        >
          <ChevronDown className={cn("size-3.5 transition-transform", open && "rotate-180")} aria-hidden />
        </button>
      </div>
      {open && (
        <ul role="menu" className="surface-raised absolute left-0 top-full z-50 mt-2 min-w-48 p-1.5">
          {group.items.map((item) => (
            <li key={item.href} role="none">
              <Link
                role="menuitem"
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 rounded-sm px-3 py-2 text-copy text-fg-muted transition-colors hover:bg-bg-muted hover:text-fg"
              >
                <item.icon className="size-4" aria-hidden />
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function AppShell({ name, plan, isAdmin, isDemo, children }: { name: string; plan: string; isAdmin: boolean; isDemo: boolean; children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [account, setAccount] = useState(false);
  const [search, setSearch] = useState(false);
  const accountRef = useRef<HTMLDivElement>(null);

  // Menu's dicht bij navigatie — state aangepast tijdens render, zoals React adviseert.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setAccount(false);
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

  useEffect(() => {
    if (!account) return;
    const onDown = (e: MouseEvent) => {
      if (!accountRef.current?.contains(e.target as Node)) setAccount(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAccount(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [account]);

  const isActive = (href: string, exact?: boolean) => (exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`));
  const groupActive = (g: Group) => isActive(g.href, g.exact) || Boolean(g.items?.some((i) => isActive(i.href)));

  const accountItems = [
    { label: "Achievements", href: "/app/achievements", icon: Award },
    ...(isAdmin ? [{ label: "Admin", href: "/admin", icon: Shield }] : []),
    { label: "Profiel", href: "/app/profile", icon: User },
    { label: "Instellingen", href: "/app/settings", icon: Settings },
    { label: "Naar de site", href: "/courses", icon: Compass },
  ];

  const signOut = isDemo ? (
    <a href="/demo?exit=1" className="flex items-center gap-2.5 rounded-sm px-3 py-2 text-copy text-fg-muted transition-colors hover:bg-bg-muted hover:text-fg">
      <LogOut className="size-4" aria-hidden />
      Demo verlaten
    </a>
  ) : (
    <form action={logout}>
      <button type="submit" className="flex w-full items-center gap-2.5 rounded-sm px-3 py-2 text-left text-copy text-fg-muted transition-colors hover:bg-bg-muted hover:text-fg">
        <LogOut className="size-4" aria-hidden />
        Uitloggen
      </button>
    </form>
  );

  return (
    <div className="flex min-h-screen flex-col">
      {isDemo && (
        <div className="flex items-center justify-center gap-3 bg-bg-inverse px-4 py-2 text-xs text-fg-inverse">
          <span className="rounded-full bg-accent px-2 py-0.5 font-mono text-micro font-semibold uppercase text-white">Demo</span>
          <span className="opacity-80">Je kijkt mee als Sam de Vries (Studio Noord). Alles wat je doet werkt, maar wordt na de sessie gewist.</span>
          <a href="/demo?exit=1" className="underline underline-offset-4 opacity-80 hover:opacity-100">
            Verlaten
          </a>
        </div>
      )}

      <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-[96rem] items-center gap-3 px-4 sm:px-6">
          <Logo href="/app" className="shrink-0" />

          <nav aria-label="App-navigatie" className="ml-4 hidden items-center gap-1 lg:flex">
            {groups.map((g) => (
              <GroupPill key={g.href} group={g} active={groupActive(g)} />
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setSearch(true)}
            className="ml-auto hidden h-9 w-64 items-center gap-2.5 rounded-full border border-line bg-bg-elevated px-3.5 text-copy text-fg-subtle transition-colors hover:border-line-strong hover:text-fg-muted lg:flex"
          >
            <Search className="size-4" aria-hidden />
            <span className="flex-1 truncate text-left">Zoeken in lessen en tools</span>
            <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-micro">⌘K</kbd>
          </button>

          <div className="ml-auto flex items-center gap-1 lg:ml-0">
            <button type="button" onClick={() => setSearch(true)} className="grid size-10 place-items-center rounded-full text-fg-muted hover:bg-bg-muted lg:hidden" aria-label="Zoeken">
              <Search className="size-4" aria-hidden />
            </button>
            <ThemeToggle />

            <div ref={accountRef} className="relative hidden lg:block">
              <button
                type="button"
                onClick={() => setAccount((a) => !a)}
                aria-expanded={account}
                aria-haspopup="menu"
                className="flex h-9 items-center gap-2 rounded-full border border-line bg-bg-elevated pl-1 pr-3 text-copy transition-colors hover:border-line-strong"
              >
                <span className="grid size-7 place-items-center rounded-full bg-bg-inverse font-display text-micro font-bold text-fg-inverse" aria-hidden>
                  {name.trim().charAt(0).toUpperCase() || "?"}
                </span>
                <span className="max-w-32 truncate">{name.split(" ")[0] || "Account"}</span>
                <ChevronDown className={cn("size-3.5 text-fg-subtle transition-transform", account && "rotate-180")} aria-hidden />
              </button>
              {account && (
                <div role="menu" className="surface-raised absolute right-0 top-full z-50 mt-2 w-60 p-1.5">
                  <div className="px-3 pb-2 pt-1.5">
                    <p className="truncate text-copy font-medium">{name}</p>
                    <Badge tone={plan === "explore" ? "neutral" : "accent"} className="mt-1">
                      {planLabel[plan] ?? plan}
                    </Badge>
                  </div>
                  <div className="border-t border-line pt-1.5">
                    {accountItems.map((item) => (
                      <Link
                        key={item.href}
                        role="menuitem"
                        href={item.href}
                        className="flex items-center gap-2.5 rounded-sm px-3 py-2 text-copy text-fg-muted transition-colors hover:bg-bg-muted hover:text-fg"
                      >
                        <item.icon className="size-4" aria-hidden />
                        {item.label}
                      </Link>
                    ))}
                    {signOut}
                  </div>
                </div>
              )}
            </div>

            <button type="button" onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-full text-fg hover:bg-bg-muted lg:hidden" aria-label="Menu openen" aria-expanded={open}>
              <Menu className="size-5" aria-hidden />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} aria-hidden />
          <nav aria-label="App-navigatie" className="absolute inset-y-0 right-0 flex w-80 max-w-[90vw] flex-col overflow-y-auto bg-bg-elevated p-4 shadow-float">
            <div className="flex items-center justify-between pb-4">
              <Logo />
              <button type="button" onClick={() => setOpen(false)} className="grid size-9 place-items-center rounded-full text-fg-subtle hover:bg-bg-muted" aria-label="Menu sluiten">
                <X className="size-4" aria-hidden />
              </button>
            </div>
            <div className="space-y-5">
              {groups.map((g) => (
                <div key={g.href}>
                  <p className="px-3 pb-1.5 font-mono text-label uppercase text-fg-subtle">{g.label}</p>
                  <ul className="space-y-0.5">
                    {(g.items ?? [{ label: g.label, href: g.href, icon: g.icon, exact: g.exact }]).map((item) => {
                      const on = isActive(item.href, item.exact);
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            aria-current={on ? "page" : undefined}
                            className={cn(
                              "flex items-center gap-3 rounded-field px-3 py-2 text-copy transition-colors",
                              on ? "bg-accent-soft font-medium text-accent-text" : "text-fg-muted hover:bg-bg-muted hover:text-fg",
                            )}
                          >
                            <item.icon className="size-4 shrink-0" aria-hidden />
                            {item.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
              <div>
                <p className="px-3 pb-1.5 font-mono text-label uppercase text-fg-subtle">Account</p>
                <ul className="space-y-0.5">
                  {accountItems.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="flex items-center gap-3 rounded-field px-3 py-2 text-copy text-fg-muted transition-colors hover:bg-bg-muted hover:text-fg">
                        <item.icon className="size-4 shrink-0" aria-hidden />
                        {item.label}
                      </Link>
                    </li>
                  ))}
                  <li>{signOut}</li>
                </ul>
              </div>
            </div>
            <div className="mt-auto border-t border-line pt-4">
              <p className="truncate text-copy font-medium">{name}</p>
              <Badge tone={plan === "explore" ? "neutral" : "accent"} className="mt-1">
                {planLabel[plan] ?? plan}
              </Badge>
            </div>
          </nav>
        </div>
      )}

      {/* Breed genoeg voor drie zones in een les; gewone pagina's begrenzen zichzelf. */}
      <main id="main" className="flex-1 px-4 py-6 sm:px-6 sm:py-8" style={{ "--shell-offset": isDemo ? "9.75rem" : "7.5rem" } as React.CSSProperties}>
        <div className="mx-auto max-w-5xl has-[[data-wide]]:max-w-[96rem]">{children}</div>
      </main>

      <CommandMenu open={search} onClose={() => setSearch(false)} />
    </div>
  );
}
