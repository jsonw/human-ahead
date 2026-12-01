"use client";

import Link from "next/link";
import { BookOpen, ListTree, Maximize2, Minimize2, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { LessonBar } from "@/components/learn/LessonBar";
import { cn } from "@/lib/utils";

/**
 * Leskader: de cursusnavigatie links is in te klappen tot een smalle balk, en de les kan in
 * focusmodus over het hele scherm. Onderzoek naar navigatie (NN/g) zegt: houd navigatie
 * zichtbaar, verstop haar niet achter een icoon. Daarom staat de boom standaard open en houdt
 * de ingeklapte balk benoemde knoppen. Focusmodus (zoals in de meeste leerplatforms) haalt de
 * app-balk weg en laat stappen, voortgang en navigatie bereikbaar. Beide keuzes onthoudt de
 * browser van de lezer.
 */
const NAV_KEY = "ha-lesson-nav";
const FOCUS_KEY = "ha-lesson-focus";

function read(key: string) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}
function write(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* privémodus: alleen voor deze sessie */
  }
}

export function useLessonChrome({ wide = false }: { /** Breed diagram: past op een laptop alleen met ingeklapte navigatie. */ wide?: boolean } = {}) {
  // De cursusboom is standaard ingeklapt (feedback 01-12-2026): de les krijgt de ruimte. Wie hem opent,
  // houdt hem open (voorkeur in deze browser).
  const [navOpen, setNavOpen] = useState(false);
  const [focus, setFocus] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => {
      const pref = read(NAV_KEY);
      if (pref === "open" && !(wide && window.innerWidth < 1280)) setNavOpen(true);
      if (read(FOCUS_KEY) === "on") setFocus(true);
    }, 0);
    return () => window.clearTimeout(t);
  }, [wide]);

  const toggleNav = useCallback(() => {
    setNavOpen((v) => {
      write(NAV_KEY, v ? "closed" : "open");
      return !v;
    });
  }, []);
  const toggleFocus = useCallback(() => {
    setFocus((v) => {
      write(FOCUS_KEY, v ? "off" : "on");
      return !v;
    });
  }, []);

  useEffect(() => {
    if (!focus) return;
    document.documentElement.dataset.lessonFocus = "on";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.querySelector("dialog[open]")) toggleFocus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      delete document.documentElement.dataset.lessonFocus;
      window.removeEventListener("keydown", onKey);
    };
  }, [focus, toggleFocus]);

  return { navOpen, toggleNav, focus, toggleFocus };
}

/** Klassen voor het buitenste leskader: in focusmodus vult het het scherm, boven de app-balk. */
export function frameClass(focus: boolean) {
  return focus ? "fixed inset-0 z-[60] rounded-none border-0 lg:h-dvh" : "lg:h-[calc(100dvh-var(--shell-offset,2rem))]";
}

/** Linkerkolom: de cursusboom als witte container (01-12-2026: alleen de pagina is beige), of ingeklapt een balk van 56 px met benoemde knoppen. */
export function NavColumn({ nav, open, onToggle, courseHref, courseTitle }: { nav: ReactNode; open: boolean; onToggle: () => void; courseHref: string; courseTitle: string }) {
  const btn = "grid size-10 place-items-center rounded-[10px] bg-bg-muted text-fg-muted transition-colors hover:text-fg";
  return (
    <div className="relative hidden min-h-0 border-r border-line bg-bg-elevated lg:block" data-lesson-nav={open ? "open" : "closed"}>
      {open ? (
        <>
          <button type="button" onClick={onToggle} className={cn(btn, "absolute right-2 top-3 z-10 size-9")} aria-label="Cursusnavigatie inklappen" title="Navigatie inklappen" aria-expanded>
            <PanelLeftClose className="size-[18px]" strokeWidth={1.8} aria-hidden />
          </button>
          <div className="h-full min-h-0 [&_nav>div>a:first-child]:pr-10">{nav}</div>
        </>
      ) : (
        <div className="flex h-full flex-col items-center gap-1.5 py-3">
          <button type="button" onClick={onToggle} className={btn} aria-label="Cursusinhoud tonen" title="Cursusinhoud tonen" aria-expanded={false}>
            <PanelLeftOpen className="size-[18px]" strokeWidth={1.8} aria-hidden />
          </button>
          {/* Wat deze balk is, in woorden: de inhoud van déze cursus (niet de hoofdnavigatie van de app). */}
          <button type="button" onClick={onToggle} className="flex flex-col items-center gap-2 rounded-[10px] px-2 py-3 text-fg-muted transition-colors hover:bg-bg-muted hover:text-fg" aria-hidden tabIndex={-1}>
            <ListTree className="size-[18px]" strokeWidth={1.8} aria-hidden />
            <span className="text-[12.5px] [writing-mode:vertical-rl] font-medium">Cursusinhoud</span>
          </button>
          <Link href={courseHref} className={btn} aria-label={`Cursusoverzicht: ${courseTitle}`} title="Cursusoverzicht">
            <BookOpen className="size-[18px]" strokeWidth={1.8} aria-hidden />
          </Link>
        </div>
      )}
    </div>
  );
}

/** Knop in de lesbalk: focusmodus aan of uit. */
export function FocusToggle({ focus, onToggle }: { focus: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={focus}
      className={cn("hidden h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium transition-colors lg:inline-flex", focus ? "bg-bg-inverse text-fg-inverse hover:opacity-[0.88]" : "text-fg-muted hover:bg-bg-muted hover:text-fg bg-bg-muted")}
      title={focus ? "Focusmodus sluiten (Esc)" : "Focusmodus: alleen de les, over het hele scherm"}
    >
      {focus ? <Minimize2 className="size-3.5" strokeWidth={2} aria-hidden /> : <Maximize2 className="size-3.5" strokeWidth={2} aria-hidden />}
      {focus ? "Sluit focus" : "Focus"}
    </button>
  );
}

/** Kader voor een tekstles: dezelfde balk, inklapbare boom en focusmodus als een scèneles. */
export function TextLessonFrame({ title, nav, courseHref, courseTitle, children, style }: { title: string; nav: ReactNode; courseHref: string; courseTitle: string; children: ReactNode; style?: React.CSSProperties }) {
  const { navOpen, toggleNav, focus, toggleFocus } = useLessonChrome();
  return (
    <div data-wide style={style} className={cn("surface flex flex-col overflow-hidden rounded-[14px]", focus && "fixed inset-0 z-[60] rounded-none border-0")}>
      <LessonBar courseTitle={courseTitle} courseHref={courseHref} title={title} tree={nav} actions={<FocusToggle focus={focus} onToggle={toggleFocus} />} />
      <div className={cn("min-h-0 flex-1 lg:grid", navOpen ? "lg:grid-cols-[288px_minmax(0,1fr)]" : "lg:grid-cols-[56px_minmax(0,1fr)]", focus && "overflow-y-auto")}>
        <div className="hidden lg:block">
          <div className={cn("sticky top-0", focus ? "h-full" : "h-[calc(100dvh-2rem)]")}>
            <NavColumn nav={nav} open={navOpen} onToggle={toggleNav} courseHref={courseHref} courseTitle={courseTitle} />
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
