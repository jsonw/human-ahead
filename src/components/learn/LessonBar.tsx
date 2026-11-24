"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import type { ReactNode } from "react";
import { AccountMenu, useShellOptional } from "@/components/learn/AppShell";
import { Mark } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

/**
 * De balk boven een les (bord 1h): merkteken, kruimelpad links, in het
 * midden ruimte voor de stappen, rechts zoeken en account. 64 hoog,
 * 20 zijmarge. Geen app-navigatie: die zit achter het account-icoon.
 * Buiten de leeromgeving (een voorproef op de site) staat rechts een knop
 * om gratis te beginnen.
 */
export function LessonBar({ courseTitle, courseHref, title, children, className }: { courseTitle: string; courseHref: string; title: string; children?: ReactNode; className?: string }) {
  const shell = useShellOptional();
  return (
    <header className={cn("flex min-h-16 shrink-0 flex-wrap items-center gap-x-3.5 gap-y-2 border-b border-line px-4 py-2 md:h-16 md:flex-nowrap md:px-5 md:py-0", className)}>
      <Link href={shell ? "/app" : "/"} aria-label={shell ? "Naar vandaag" : "Naar de startpagina"} className="shrink-0 text-fg">
        <Mark size={28} />
      </Link>
      <p className="flex min-w-0 flex-1 items-center gap-3.5 text-[14px] md:flex-initial">
        <Link href={courseHref} className="hidden truncate text-fg-muted transition-colors hover:text-fg sm:inline">
          {courseTitle}
        </Link>
        <span className="hidden text-fg-subtle sm:inline" aria-hidden>
          /
        </span>
        <span className="truncate font-semibold text-fg">{title}</span>
      </p>
      {/* Op een telefoon breken de stappen af naar een eigen regel onder de titel (bord 1h, mobiel). */}
      {children && <div className="order-last flex w-full min-w-0 items-center md:order-none md:mx-auto md:w-auto">{children}</div>}
      <div className="ml-auto flex shrink-0 items-center gap-1">
      {shell ? (
        <>
          {shell.user.isDemo && (
            <a href="/demo?exit=1" className="eyebrow hidden shrink-0 rounded-full border border-line px-2.5 py-1 transition-colors hover:border-line-strong hover:text-fg md:inline-block" title="Je kijkt mee als Sam de Vries. Klik om de demo te verlaten.">
              Demo
            </a>
          )}
          <button type="button" onClick={shell.openSearch} className="grid size-10 shrink-0 place-items-center rounded-full text-fg-muted transition-colors hover:bg-bg-muted hover:text-fg" aria-label="Zoeken (⌘K)">
            <Search className="size-[18px]" strokeWidth={1.8} aria-hidden />
          </button>
          <AccountMenu user={shell.user} compact />
        </>
      ) : (
        <Link href="/register" className="inline-flex h-9 shrink-0 items-center rounded-full bg-bg-inverse px-4 text-[14px] font-medium text-fg-inverse transition-opacity hover:opacity-[0.88]">
          Start gratis
        </Link>
      )}
      </div>
    </header>
  );
}
