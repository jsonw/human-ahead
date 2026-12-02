"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import {
  Award,
  BarChart3,
  BookOpen,
  Bookmark,
  ChevronDown,
  CircleUserRound,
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
      { label: "Stappenplannen", href: "/app/playbooks", icon: ListChecks },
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
      { label: "AI-zichtbaarheid", href: "/app/visibility", icon: BarChart3 },
      { label: "Groei", href: "/app/growth", icon: TrendingUp },
    ],
  },
];

const planLabel: Record<string, string> = { explore: "Gratis", ahead: "Lidmaatschap", "ahead-pro": "Lidmaatschap Pro", teams: "Teams" };

/** Wat een pagina van de schil mag weten en gebruiken: het zoekvenster en wie er is ingelogd. */
export type ShellUser = { name: string; plan: string; isAdmin: boolean; isDemo: boolean };
const ShellContext = createContext<{ openSearch: () => void; user: ShellUser } | null>(null);
export function useShell() {
  const ctx = useContext(ShellContext);
  if (!ctx) throw new Error("useShell buiten AppShell");
  return ctx;
}
/** Zoals `useShell`, maar `null` buiten de schil (bijvoorbeeld een lesvoorproef op de site). */
export function useShellOptional() {
  return useContext(ShellContext);
}

/** Een les op één scherm (bord 1h) heeft zijn eigen balk; de schil houdt zich dan stil. */
export function isLessonRoute(pathname: string) {
  return /^\/app\/courses\/[^/]+\/(?!quiz\/)[^/]+\/?$/.test(pathname);
}

/**
 * Accountmenu: naam, plan en de persoonlijke pagina's. In de balk van de
 * schil als pil met naam; in een lesbalk als los icoon, met daarin ook de
 * vier richtingen zodat je vanuit de les overal komt.
 */
export function AccountMenu({ user, compact = false }: { user: ShellUser; compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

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

  const items = [
    { label: "Prestaties", href: "/app/achievements", icon: Award },
    ...(user.isAdmin ? [{ label: "Admin", href: "/admin", icon: Shield }] : []),
    { label: "Profiel", href: "/app/profile", icon: User },
    { label: "Instellingen", href: "/app/settings", icon: Settings },
    { label: "Naar de site", href: "/courses", icon: Compass },
  ];
  const item = "flex items-center gap-2.5 rounded-sm px-3 py-2 text-copy text-fg-muted transition-colors hover:bg-bg-muted hover:text-fg";
  const signOut = user.isDemo ? (
    <a href="/demo?exit=1" className={item}>
      <LogOut className="size-4" aria-hidden />
      Demo verlaten
    </a>
  ) : (
    <form action={logout}>
      <button type="submit" className={cn(item, "w-full text-left")}>
        <LogOut className="size-4" aria-hidden />
        Uitloggen
      </button>
    </form>
  );

  return (
    <div ref={ref} className="relative">
      {compact ? (
        <button type="button" onClick={() => setOpen((a) => !a)} aria-expanded={open} aria-haspopup="menu" aria-label="Account en navigatie" className="grid size-10 place-items-center rounded-full text-fg-muted transition-colors hover:bg-bg-muted hover:text-fg pointer-coarse:size-11">
          <CircleUserRound className="size-5" strokeWidth={1.6} aria-hidden />
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen((a) => !a)}
          aria-expanded={open}
          aria-haspopup="menu"
          className="flex h-9 items-center gap-2 rounded-full bg-bg-elevated pl-1 pr-3 text-copy transition-colors"
        >
          <span className="grid size-7 place-items-center rounded-full bg-bg-inverse font-display text-micro font-bold text-fg-inverse" aria-hidden>
            {user.name.trim().charAt(0).toUpperCase() || "?"}
          </span>
          <span className="max-w-32 truncate">{user.name.split(" ")[0] || "Account"}</span>
          <ChevronDown className={cn("size-3.5 text-fg-subtle transition-transform", open && "rotate-180")} aria-hidden />
        </button>
      )}
      {open && (
        <div role="menu" className="surface-raised absolute right-0 top-full z-50 mt-2 w-60 p-1.5">
          <div className="px-3 pb-2 pt-1.5">
            <p className="truncate text-copy font-medium">{user.name}</p>
            <Badge tone={user.plan === "explore" ? "neutral" : "accent"} className="mt-1">
              {planLabel[user.plan] ?? user.plan}
            </Badge>
          </div>
          {compact && (
            <div className="border-t border-line pt-1.5">
              {groups.map((g) => (
                <Link key={g.href} role="menuitem" href={g.href} className={item}>
                  <g.icon className="size-4" aria-hidden />
                  {g.label}
                </Link>
              ))}
            </div>
          )}
          <div className="border-t border-line pt-1.5">
            {items.map((i) => (
              <Link key={i.href} role="menuitem" href={i.href} className={item}>
                <i.icon className="size-4" aria-hidden />
                {i.label}
              </Link>
            ))}
            {signOut}
          </div>
        </div>
      )}
    </div>
  );
}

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
    active ? "surface font-medium text-fg" : "text-fg-muted hover:bg-bg-muted hover:text-fg",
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
  const [search, setSearch] = useState(false);
  const user = useMemo<ShellUser>(() => ({ name, plan, isAdmin, isDemo }), [name, plan, isAdmin, isDemo]);
  const shell = useMemo(() => ({ openSearch: () => setSearch(true), user }), [user]);
  const lesson = isLessonRoute(pathname);

  // Menu's dicht bij navigatie — state aangepast tijdens render, zoals React adviseert.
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
  const groupActive = (g: Group) => isActive(g.href, g.exact) || Boolean(g.items?.some((i) => isActive(i.href)));

  const accountItems = [
    { label: "Prestaties", href: "/app/achievements", icon: Award },
    ...(isAdmin ? [{ label: "Admin", href: "/admin", icon: Shield }] : []),
    { label: "Profiel", href: "/app/profile", icon: User },
    { label: "Instellingen", href: "/app/settings", icon: Settings },
    { label: "Naar de site", href: "/courses", icon: Compass },
  ];

  // In een les is het leskader het hele scherm: eigen balk, geen schilbalk of demobanner.
  if (lesson) {
    return (
      <ShellContext.Provider value={shell}>
        {/* Les als app-scherm (feedback 02-12-2026): één grijs vlak tot de rand, geen beige rand eromheen. */}
        <div className="flex min-h-screen flex-col bg-sidebar">
          <main id="main" className="flex-1" style={{ "--shell-offset": "0rem" } as React.CSSProperties}>
            {children}
          </main>
          <CommandMenu open={search} onClose={() => setSearch(false)} />
        </div>
      </ShellContext.Provider>
    );
  }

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
    <ShellContext.Provider value={shell}>
    <div className="flex min-h-screen flex-col">
      {isDemo && (
        <div className="flex items-center justify-center gap-3 bg-bg-muted px-4 py-1.5 text-ui text-fg-muted">
          <span className="eyebrow">Demo</span>
          <span>Je kijkt mee als Sam de Vries (Studio Noord). In de demo staat alles open en wordt alles na de sessie gewist. Met een gratis account begin je met de gratis lessen.</span>
          <Link href="/register?from=demo" className="rounded-[8px] bg-bg-inverse px-2.5 py-1 font-medium text-fg-inverse hover:opacity-[0.88]">
            Begin gratis
          </Link>
          <a href="/demo?exit=1" className="rounded-[8px] px-2 py-1 font-medium text-fg hover:bg-bg-elevated">
            Demo verlaten
          </a>
        </div>
      )}

      <header className="sticky top-0 z-40 border-b border-line bg-bg">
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
            className="ml-auto hidden h-9 w-64 items-center gap-2.5 rounded-full bg-bg-elevated px-3.5 text-copy text-fg-subtle transition-colors hover:text-fg-muted lg:flex"
          >
            <Search className="size-4" aria-hidden />
            <span className="flex-1 truncate text-left">Zoeken in lessen en tools</span>
            <kbd className="rounded px-1.5 py-0.5 font-mono text-micro bg-bg-muted">⌘K</kbd>
          </button>

          <div className="ml-auto flex items-center gap-1 lg:ml-0">
            <button type="button" onClick={() => setSearch(true)} className="grid size-10 place-items-center rounded-full text-fg-muted hover:bg-bg-muted lg:hidden" aria-label="Zoeken">
              <Search className="size-4" aria-hidden />
            </button>
            <ThemeToggle />

            <div className="hidden lg:block">
              <AccountMenu user={user} />
            </div>

            <button type="button" onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-full text-fg hover:bg-bg-muted lg:hidden" aria-label="Menu openen" aria-expanded={open}>
              <Menu className="size-5" aria-hidden />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-edge/40" onClick={() => setOpen(false)} aria-hidden />
          <nav aria-label="App-navigatie" className="absolute inset-y-0 right-0 flex w-80 max-w-[90vw] flex-col overflow-y-auto border-l border-line-strong bg-bg-elevated p-4 shadow-float">
            <div className="flex items-center justify-between pb-4">
              <Logo />
              <button type="button" onClick={() => setOpen(false)} className="grid size-9 place-items-center rounded-full text-fg-subtle hover:bg-bg-muted" aria-label="Menu sluiten">
                <X className="size-4" aria-hidden />
              </button>
            </div>
            <div className="space-y-5">
              {groups.map((g) => (
                <div key={g.href}>
                  <p className="px-3 pb-1.5 text-label text-fg-subtle font-medium">{g.label}</p>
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
                <p className="px-3 pb-1.5 text-label text-fg-subtle font-medium">Account</p>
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
      <main id="main" className="flex-1 px-2 py-4 sm:px-6 sm:py-8" style={{ "--shell-offset": isDemo ? "9.5rem" : "7.5rem" } as React.CSSProperties}>
        {/* Gewone pagina's staan op een wit vel op het warme canvas, zodat inhoud en achtergrond duidelijk verschillen; een les brengt zijn eigen kader mee. */}
        <div className="mx-auto max-w-6xl rounded-[16px] bg-bg-elevated px-4 py-6 sm:px-8 sm:py-9 lg:px-12 has-[[data-wide]]:max-w-[96rem] has-[[data-wide]]:rounded-none has-[[data-wide]]:border-0 has-[[data-wide]]:bg-transparent has-[[data-wide]]:p-0" data-sheet>
          {children}
        </div>
      </main>

      <CommandMenu open={search} onClose={() => setSearch(false)} />
    </div>
    </ShellContext.Provider>
  );
}
