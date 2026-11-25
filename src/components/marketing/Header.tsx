"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { publicNav, type NavGroup, type NavLink } from "@/config/navigation";
import { FIRST_LESSON } from "@/components/marketing/funnel";
import { cn } from "@/lib/utils";

function isGroup(item: NavGroup | NavLink): item is NavGroup {
  return "links" in item;
}

/**
 * Public header. Full-width at the top of the page; after a bit of scroll it
 * docks into a compact floating pill so it stays available without stealing
 * vertical space.
 */
export function Header({ signedIn = false, cta, demo = false }: { signedIn?: boolean; cta?: { label: string; href: string }; demo?: boolean }) {
  const pathname = usePathname();
  const [docked, setDocked] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setDocked(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation — adjusting state during render, per React's guidance.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMobile(false);
    setOpen(null);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openGroup = (label: string) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpen(label);
  };
  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(null), 120);
  };

  // Wie al lid is, hoort niet opnieuw in de wervingsfunnel: één knop, terug naar het leren.
  // Wie nog geen lid is, gaat meteen de eerste les in: zonder account.
  const funnelCta = !cta && !signedIn;
  const primaryCta = cta ?? (signedIn ? { label: "Ga verder met leren", href: "/app" } : { label: FIRST_LESSON.label, href: FIRST_LESSON.href });

  return (
    <header className={cn("sticky top-0 z-50 transition-all duration-300", docked ? "pt-3" : "pt-0")}>
      <div
        className={cn(
          "mx-auto transition-all duration-300",
          docked
            ? "max-w-5xl rounded-full border border-line bg-bg-elevated/85 shadow-float backdrop-blur-xl"
            : "max-w-7xl border-b border-transparent bg-transparent",
        )}
      >
        <div className={cn("flex items-center justify-between gap-6 px-5 transition-all duration-300", docked ? "h-14 sm:px-5" : "h-18 sm:px-8")}>
          <Logo compact={docked} />

          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Hoofdnavigatie">
            {publicNav.map((item) =>
              isGroup(item) ? (
                <div
                  key={item.label}
                  className="relative"
                  // Alleen een muis opent op zweven; een vinger op een breed scherm (tablet in landschap) tikt en toggelt.
                  onPointerEnter={(e) => e.pointerType === "mouse" && openGroup(item.label)}
                  onPointerLeave={(e) => e.pointerType === "mouse" && scheduleClose()}
                >
                  <button
                    type="button"
                    aria-expanded={open === item.label}
                    aria-haspopup="true"
                    onClick={() => setOpen(open === item.label ? null : item.label)}
                    onFocus={() => openGroup(item.label)}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm transition-colors",
                      open === item.label ? "bg-bg-muted text-fg" : "text-fg-muted hover:bg-bg-muted hover:text-fg",
                    )}
                  >
                    {item.label}
                    <ChevronDown className={cn("size-3.5 transition-transform", open === item.label && "rotate-180")} aria-hidden />
                  </button>

                  {open === item.label && (
                    <div
                      className="absolute left-1/2 top-full z-50 w-[22rem] -translate-x-1/2 pt-3"
                      onPointerEnter={(e) => e.pointerType === "mouse" && openGroup(item.label)}
                      onPointerLeave={(e) => e.pointerType === "mouse" && scheduleClose()}
                    >
                      <div className="surface-raised p-2">
                        {item.links.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            className="group flex items-start justify-between gap-3 rounded-md px-3 py-2.5 transition-colors hover:bg-bg-muted"
                            onBlur={scheduleClose}
                          >
                            <span>
                              <span className="block text-sm font-medium text-fg">{link.label}</span>
                              {link.description && (
                                <span className="mt-0.5 block text-xs text-fg-subtle">{link.description}</span>
                              )}
                            </span>
                            <ArrowUpRight className="mt-0.5 size-3.5 shrink-0 text-fg-subtle opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={cn(
                    "rounded-full px-3.5 py-2 text-sm transition-colors",
                    pathname === item.href ? "bg-bg-muted text-fg" : "text-fg-muted hover:bg-bg-muted hover:text-fg",
                  )}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="hidden items-center gap-1.5 xl:flex">
            <ThemeToggle />
            {signedIn ? null : demo ? (
              <Button href="/demo" variant="ghost" size="sm" className="px-3.5">
                Bekijk de demo
              </Button>
            ) : (
              <Button href="/login" variant="ghost" size="sm" className="px-3.5">
                Inloggen
              </Button>
            )}
            <Button href={primaryCta.href} size={docked ? "sm" : "md"}>
              {funnelCta ? (
                // Gedockt is de balk smaller: zichtbaar "Start gratis", voorgelezen blijft de volledige naam.
                <span>
                  Start <span className={cn(docked && "sr-only")}>de eerste les </span>gratis
                </span>
              ) : (
                primaryCta.label
              )}
            </Button>
          </div>

          <div className="flex items-center gap-1.5 xl:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobile((m) => !m)}
              aria-expanded={mobile}
              aria-controls="mobile-nav"
              className="grid size-10 place-items-center rounded-full text-fg ring-1 ring-line-strong"
            >
              <span className="sr-only">{mobile ? "Menu sluiten" : "Menu openen"}</span>
              {mobile ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
          </div>
        </div>
      </div>

      {mobile && (
        <div id="mobile-nav" className="mx-auto mt-2 max-w-7xl px-5 xl:hidden">
          <div className="surface-raised p-4">
            <nav className="flex flex-col" aria-label="Mobiele navigatie">
              {publicNav.map((item) =>
                isGroup(item) ? (
                  <div key={item.label} className="border-b border-line py-3 last:border-0">
                    <p className="px-2 font-mono text-label uppercase tracking-[0.16em] text-fg-subtle">{item.label}</p>
                    <div className="mt-1.5 flex flex-col">
                      {item.links.map((link) => (
                        <Link key={link.href} href={link.href} className="rounded-md px-2 py-2 text-copy text-fg hover:bg-bg-muted">
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link key={item.href} href={item.href} className="border-b border-line px-2 py-3.5 text-copy text-fg last:border-0 hover:bg-bg-muted">
                    {item.label}
                  </Link>
                ),
              )}
            </nav>
            <div className="mt-4 flex flex-col gap-2">
              <Button href={primaryCta.href} size="lg">
                {primaryCta.label}
              </Button>
              {!signedIn && (
                <Button href="/login" variant="secondary" size="lg">
                  Inloggen
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
