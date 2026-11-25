import Link from "next/link";
import { Check, ChevronDown, Lock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Folder, LESSON_ICON, moduleHue } from "@/components/learn/LessonSidebar";
import { LESSON_KIND_LABEL } from "@/content/courses";
import { courseStyle } from "@/content/hues";
import type { Course } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Het curriculum als uitklapbare, genummerde modulelijst (bord 2b): de
 * modulekop met nummer in mono en titel in `text-h3`, de teller rechts;
 * lessen als rijen met het lessoort-icoon, de duur in mono en een slotje
 * voor betaald. Geen gekleurde vlakken per module, alleen het
 * pigmentblokje van de map. Eén component voor twee contexten:
 *
 *  mode="preview"  publieke cursuspagina: gratis lessen zijn te openen,
 *                  betaalde lessen tonen een slot. Geen voortgang.
 *  mode="learn"    in de leeromgeving: voortgang per module, afgeronde
 *                  lessen afgevinkt, de eerstvolgende les uitgelicht.
 *
 * Gebouwd op <details>, dus toetsenbord- en screenreadervriendelijk en
 * bruikbaar zonder JavaScript.
 */
export function Curriculum({
  course,
  mode = "preview",
  done,
  currentSlug,
  defaultOpen = 0,
  paid = true,
  className,
}: {
  course: Course;
  mode?: "preview" | "learn";
  done?: Set<string>;
  currentSlug?: string;
  /** Index van de module die open staat; -1 voor alles dicht. */
  defaultOpen?: number;
  /** In de leeromgeving: zonder betaald lidmaatschap blijven betaalde lessen op slot. */
  paid?: boolean;
  className?: string;
}) {
  const completed = done ?? new Set<string>();
  // De eerstvolgende onafgeronde les bepaalt welke module open gaat.
  // Alles af: de eerste module staat open, zodat er altijd een ingang is.
  const firstOpen = course.modules.findIndex((m) => m.lessons.some((l) => !completed.has(l.slug)));
  const nextModule = mode === "learn" ? (firstOpen === -1 ? 0 : firstOpen) : defaultOpen;
  const openIndex = currentSlug ? course.modules.findIndex((m) => m.lessons.some((l) => l.slug === currentSlug)) : nextModule;

  return (
    <ol style={courseStyle(course.slug)} className={cn("surface-outline divide-y divide-line overflow-hidden", className)}>
      {course.modules.map((m, i) => {
        const minutes = m.lessons.reduce((n, l) => n + l.minutes, 0);
        const moduleDone = m.lessons.filter((l) => completed.has(l.slug)).length;
        const allDone = mode === "learn" && moduleDone === m.lessons.length;
        return (
          <li key={m.slug}>
            <details open={i === openIndex} className="group">
              <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-4 transition-colors hover:bg-bg-muted [&::-webkit-details-marker]:hidden">
                <span className="relative shrink-0" aria-hidden>
                  <Folder hue={moduleHue(i)} className="group-open:hidden" />
                  <Folder hue={moduleHue(i)} open className="hidden group-open:inline-block" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline gap-2.5">
                    <span className="font-mono text-[12px] font-medium text-fg-muted">{String(i + 1).padStart(2, "0")}.</span>
                    <span className="font-display text-h3 font-semibold leading-tight">{m.title}</span>
                  </span>
                  <span className="mt-0.5 block font-mono text-[11px] uppercase tracking-[0.06em] text-fg-subtle">
                    {mode === "learn" ? `${moduleDone} / ${m.lessons.length} lessen` : `${m.lessons.length} ${m.lessons.length === 1 ? "les" : "lessen"}`} · {minutes} min
                  </span>
                </span>
                {allDone ? (
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ok text-fg-inverse" aria-label="Module afgerond">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden />
                  </span>
                ) : (
                  <span className="shrink-0 font-mono text-[12px] tabular-nums text-fg-muted" aria-hidden>
                    {mode === "learn" ? `${moduleDone}/${m.lessons.length}` : m.lessons.length}
                  </span>
                )}
                <ChevronDown className="size-4 shrink-0 text-fg-subtle transition-transform duration-200 group-open:rotate-180" aria-hidden />
              </summary>

              <ul className="border-t border-line px-5 py-1.5">
                {m.lessons.map((l) => {
                  const isDone = completed.has(l.slug);
                  const isCurrent = l.slug === currentSlug;
                  const unlocked = mode === "learn" ? paid || Boolean(l.free) : Boolean(l.free);
                  // In de leeromgeving is een slotles wél aanklikbaar: hij leidt naar het lidmaatschap.
                  const openable = mode === "learn" || unlocked;
                  const href =
                    mode === "learn"
                      ? unlocked
                        ? `/app/courses/${course.slug}/${l.slug}`
                        : "/app/billing?plan=ahead&interval=yearly"
                      : `/courses/${course.slug}/preview/${l.slug}`;
                  const Icon = LESSON_ICON[l.kind];
                  const row = (
                    <span className="flex items-center gap-3 py-2.5">
                      <span className="shrink-0" aria-hidden>
                        {isDone ? <Check className="size-4 text-ok" strokeWidth={2.4} /> : unlocked ? <Icon className="size-4 text-fg-subtle" strokeWidth={1.6} /> : <Lock className="size-4 text-fg-subtle" strokeWidth={1.6} />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className={cn("block text-copy", isCurrent ? "font-semibold text-fg" : isDone ? "text-fg-muted" : "text-fg")}>{l.title}</span>
                        <span className="mt-0.5 block font-mono text-[11px] uppercase tracking-[0.06em] text-fg-subtle">
                          {LESSON_KIND_LABEL[l.kind]} · {l.minutes} min
                        </span>
                      </span>
                      {mode === "preview" && l.free && (
                        <Badge tone="ok" className="shrink-0">
                          Gratis
                        </Badge>
                      )}
                      {mode === "learn" && !unlocked && (
                        <Badge tone="neutral" className="shrink-0">
                          Ahead
                        </Badge>
                      )}
                      {isCurrent && (
                        <Badge tone="solid" className="shrink-0">
                          Nu
                        </Badge>
                      )}
                    </span>
                  );
                  return (
                    <li key={l.slug} className="border-b border-line last:border-0">
                      {openable ? (
                        <Link href={href} className="block rounded-sm transition-colors hover:text-fg [&_span]:transition-colors">
                          {row}
                        </Link>
                      ) : (
                        row
                      )}
                    </li>
                  );
                })}
                {m.quiz && m.quiz.length > 0 && (
                  <li className="border-t border-line">
                    {(() => {
                      const Quiz = LESSON_ICON.quiz;
                      const row = (
                        <span className="flex items-center gap-3 py-2.5 text-copy text-fg-muted">
                          <Quiz className="size-4 shrink-0 text-fg-subtle" strokeWidth={1.6} aria-hidden />
                          <span className="flex-1">Controleer jezelf</span>
                          <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-fg-subtle">{m.quiz.length} vragen</span>
                        </span>
                      );
                      if (mode !== "learn") return row;
                      return (
                        <Link href={paid ? `/app/courses/${course.slug}/quiz/${m.slug}` : "/app/billing?plan=ahead&interval=yearly"} className="block rounded-sm transition-colors hover:text-fg">
                          {row}
                        </Link>
                      );
                    })()}
                  </li>
                )}
              </ul>
            </details>
          </li>
        );
      })}
    </ol>
  );
}
