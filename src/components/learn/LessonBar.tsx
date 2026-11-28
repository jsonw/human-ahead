"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import type { ReactNode } from "react";
import { AccountMenu, useShellOptional } from "@/components/learn/AppShell";
import { TreeDrawer } from "@/components/learn/TreeDrawer";
import { Mark } from "@/components/ui/Logo";
import { cn } from "@/lib/utils";

/**
 * De balk boven een les (bord 1h): merkteken, kruimelpad links, in het
 * midden ruimte voor de stappen, rechts zoeken en account. 64 hoog,
 * 20 zijmarge. Geen app-navigatie: die zit achter het account-icoon.
 * Buiten de leeromgeving (een voorproef op de site) staat rechts een knop
 * om gratis te beginnen.
 */
export function LessonBar({ courseTitle, courseHref, title, children, tree, actions, className }: { courseTitle: string; courseHref: string; title: string; children?: ReactNode; /** De cursusboom, op een telefoon als lade achter een knop "Lessen". */ tree?: ReactNode; /** Extra knoppen rechts, vóór zoeken (focusmodus). */ actions?: ReactNode; className?: string }) {
  const shell = useShellOptional();
  return (
    <header className={cn("flex min-h-16 shrink-0 flex-wrap items-center gap-x-3.5 gap-y-2 border-b border-line px-4 py-2 md:h-16 md:flex-nowrap md:px-5 md:py-0", className)}>
      <Link href={shell ? "/app" : "/"} aria-label={shell ? "Naar vandaag" : "Naar de startpagina"} className="-ml-2 grid size-11 shrink-0 place-items-center rounded-[10px] text-fg">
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
      {tree && <TreeDrawer>{tree}</TreeDrawer>}
      {actions}
      {/* Tijdens de les is de leerhandeling primair; "Start gratis" is een rustige omlijnde knop (masterrework 28-11-2026). */}
      {shell ? (
        <>
          {shell.user.isDemo && (
            <Link href="/register?from=demo" className="hidden h-9 shrink-0 items-center rounded-full px-3.5 text-[13px] font-medium text-fg ring-1 ring-inset ring-line-strong hover:bg-bg-muted md:inline-flex" title="Je kijkt mee in de demo. Maak een eigen account om je voortgang te bewaren.">
              Start gratis
            </Link>
          )}
          <button type="button" onClick={shell.openSearch} className="grid size-10 shrink-0 place-items-center rounded-full text-fg-muted transition-colors hover:bg-bg-muted hover:text-fg pointer-coarse:size-11" aria-label="Zoeken (⌘K)">
            <Search className="size-[18px]" strokeWidth={1.8} aria-hidden />
          </button>
          <AccountMenu user={shell.user} compact />
        </>
      ) : (
        <Link href="/register" className="inline-flex h-9 shrink-0 items-center rounded-full px-4 text-[14px] font-medium text-fg ring-1 ring-inset ring-line-strong transition-colors hover:bg-bg-muted">
          Start gratis
        </Link>
      )}
      </div>
    </header>
  );
}
