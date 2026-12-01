"use client";

import Link from "next/link";
import { ArrowRight, Check, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Voortgang die iets doet (brief §9): het vak onderin de cursusboom opent
 * een licht paneel met de cursus, de modules, wat af is, wat overblijft en
 * de ene volgende handeling. Dezelfde gegevens als de boom en de
 * cursuspagina; geen tweede voortgangssysteem.
 */
export type ProgressModule = { slug: string; title: string; done: number; total: number; current: boolean };

export function ProgressPanel({ courseSlug, courseTitle, modules, done, total, next, currentTitle }: { courseSlug: string; courseTitle: string; modules: ProgressModule[]; done: number; total: number; next: { href: string; title: string } | null; currentTitle: string }) {
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);
  const modulesDone = modules.filter((m) => m.done === m.total).length;
  return (
    <div className="relative">
    <details className="group">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-[8px] bg-tint-lavender px-2.5 py-2 text-ink-lavender transition-colors hover:brightness-[0.97] [&::-webkit-details-marker]:hidden" aria-label={`Bekijk je voortgang: ${done} van ${total} lessen afgerond`}>
        <span className="eyebrow !text-ink-lavender">Je voortgang</span>
        <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-[13px] tabular-nums text-ink-lavender font-medium">
          {done} / {total}
          <ChevronUp className="size-3.5 text-ink-lavender transition-transform group-open:rotate-180" aria-hidden />
        </span>
      </summary>

      <div className="surface-raised absolute bottom-full left-0 right-0 z-20 mb-3 p-4" role="region" aria-label="Je voortgang in deze cursus">
        <p className="eyebrow">Je voortgang</p>
        <p className="mt-1 font-display text-[16px] font-semibold leading-tight">{courseTitle}</p>
        <p className="mt-1 text-[13px] text-fg-muted">
          {pct}% afgerond · {modulesDone} van {modules.length} modules · {total - done} {total - done === 1 ? "les" : "lessen"} te gaan
        </p>
        <ol className="mt-3 space-y-1">
          {modules.map((m, i) => {
            const complete = m.done === m.total;
            return (
              <li key={m.slug} className={cn("flex items-center gap-2 text-[13px]", m.current ? "text-fg" : "text-fg-muted")}>
                <span className={cn("grid size-4 shrink-0 place-items-center rounded-full border text-[12.5px] font-medium", complete ? "border-ok bg-ok text-fg-inverse" : m.current ? "border-edge" : "border-line-strong")} aria-hidden>
                  {complete ? <Check className="size-2.5" strokeWidth={3} /> : i + 1}
                </span>
                <span className={cn("min-w-0 flex-1 truncate", m.current && "font-medium")}>{m.title}</span>
                <span className="text-[12.5px] tabular-nums text-fg-subtle font-medium">
                  {m.done}/{m.total}
                </span>
              </li>
            );
          })}
        </ol>
        <p className="mt-3 text-[13px] text-fg-muted">
          Nu: <span className="text-fg">{currentTitle}</span>
        </p>
        <div className="mt-3 flex flex-col gap-1.5">
          {next && (
            <Link href={next.href} className="inline-flex h-9 items-center justify-center gap-1.5 rounded-[8px] bg-bg-inverse px-3 text-[13px] font-medium text-fg-inverse hover:opacity-[0.88]">
              Ga verder met leren
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          )}
          <Link href={`/app/courses/${courseSlug}`} className="inline-flex h-9 items-center justify-center rounded-[8px] text-[13px] text-fg-muted hover:bg-bg-muted hover:text-fg bg-bg-muted">
            Terug naar cursusoverzicht
          </Link>
        </div>
      </div>
    </details>
      <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-line" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`Voortgang ${courseTitle}`}>
        <div className="h-full rounded-full bg-ink-lavender transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
