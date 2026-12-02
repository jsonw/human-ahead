import Link from "next/link";
import { Check, ChevronDown, Lock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { LESSON_ICON } from "@/components/learn/LessonSidebar";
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
  // In de leeromgeving: de eerstvolgende les krijgt de nadruk ("Volgende").
  const nextInCourse = mode === "learn" ? course.modules.flatMap((m) => m.lessons).find((l) => !completed.has(l.slug)) : undefined;

  return (
    // Compact, met een duidelijke hiërarchie (feedback 02-12-2026, voorbeeld LMS-Design 06): per module een
    // kaart met titel en voortgang; per les één regel met icoon, titel en duur. Geen grijze vlakken.
    <ol style={courseStyle(course.slug)} className={cn("space-y-2.5", className)}>
      {course.modules.map((m, i) => {
        const minutes = m.lessons.reduce((n, l) => n + l.minutes, 0);
        const moduleDone = m.lessons.filter((l) => completed.has(l.slug)).length;
        const allDone = mode === "learn" && moduleDone === m.lessons.length;
        const pct = Math.round((moduleDone / Math.max(1, m.lessons.length)) * 100);
        return (
          <li key={m.slug} className="rounded-[16px] bg-bg-elevated ring-1 ring-line" data-module={m.slug}>
            <details open={i === openIndex} className="group">
              <summary className="flex cursor-pointer list-none items-center gap-3.5 rounded-[16px] px-4 py-3.5 transition-colors hover:bg-bg-muted/60 sm:px-5 [&::-webkit-details-marker]:hidden">
                <ChevronDown className="size-4 shrink-0 -rotate-90 text-fg-muted transition-transform duration-200 group-open:rotate-0" aria-hidden />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12.5px] font-medium text-fg-muted">
                    Module {i + 1} · {m.lessons.length} {m.lessons.length === 1 ? "les" : "lessen"} · {minutes} min
                  </span>
                  <span className="mt-0.5 block font-display text-[17px] font-semibold leading-snug text-fg">{m.title}</span>
                </span>
                {mode === "learn" &&
                  (allDone ? (
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ok-soft text-ok-text" aria-label="Module afgerond">
                      <Check className="size-4" strokeWidth={2.6} aria-hidden />
                    </span>
                  ) : (
                    <span className="relative grid size-9 shrink-0 place-items-center" aria-label={`${moduleDone} van ${m.lessons.length} lessen afgerond`}>
                      <svg viewBox="0 0 36 36" className="absolute inset-0 size-9 -rotate-90" aria-hidden>
                        <circle cx="18" cy="18" r="15.5" fill="none" stroke="var(--bg-muted)" strokeWidth="3" />
                        {pct > 0 && <circle cx="18" cy="18" r="15.5" fill="none" stroke="var(--ink-lavender)" strokeWidth="3" strokeLinecap="round" strokeDasharray={`${(pct / 100) * 97.4} 97.4`} />}
                      </svg>
                      <span className="text-[10.5px] font-semibold tabular-nums text-fg-muted">{pct}%</span>
                    </span>
                  ))}
              </summary>

              <ul className="px-2 pb-2.5 sm:px-3">
                {m.lessons.map((l) => {
                  const isDone = completed.has(l.slug);
                  const isCurrent = l.slug === currentSlug || (mode === "learn" && !currentSlug && l === nextInCourse);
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
                    <span className={cn("flex items-center gap-3 rounded-[10px] px-2.5 py-2", isCurrent ? "bg-tint-lavender" : openable && "group-hover/row:bg-bg-muted")}>
                      <span className="grid size-6 shrink-0 place-items-center" aria-hidden>
                        {isDone ? (
                          <span className="grid size-5 place-items-center rounded-full bg-ok text-fg-inverse">
                            <Check className="size-3" strokeWidth={3} />
                          </span>
                        ) : unlocked ? (
                          <Icon className={cn("size-[18px]", isCurrent ? "text-ink-lavender" : "text-fg-muted")} strokeWidth={1.7} />
                        ) : (
                          <Lock className="size-4 text-fg-muted" strokeWidth={1.7} />
                        )}
                      </span>
                      <span className={cn("min-w-0 flex-1 text-[15px] leading-snug", isCurrent ? "font-semibold text-fg" : isDone ? "text-fg-muted" : "text-fg")}>
                        {l.title}
                        <span className="sr-only">
                          , {LESSON_KIND_LABEL[l.kind]}
                          {isDone ? ", afgerond" : ""}
                        </span>
                      </span>
                      {mode === "preview" && l.free && (
                        <Badge tone="ok" className="shrink-0">
                          Gratis
                        </Badge>
                      )}
                      {mode === "learn" && !unlocked && (
                        <Badge tone="neutral" className="shrink-0">
                          Leden
                        </Badge>
                      )}
                      {isCurrent && <span className="shrink-0 text-[12.5px] font-semibold text-ink-lavender">Volgende</span>}
                      <span className="w-14 shrink-0 text-right text-[13.5px] tabular-nums text-fg-muted">{l.minutes} min</span>
                    </span>
                  );
                  return (
                    <li key={l.slug}>
                      {openable ? (
                        <Link href={href} className="group/row block rounded-[10px] focus-visible:outline-2 focus-visible:outline-edge">
                          {row}
                        </Link>
                      ) : (
                        row
                      )}
                    </li>
                  );
                })}
                {m.quiz && m.quiz.length > 0 && (
                  <li>
                    {(() => {
                      const Quiz = LESSON_ICON.quiz;
                      const row = (
                        <span className="flex items-center gap-3 rounded-[10px] px-2.5 py-2 text-[15px] text-fg group-hover/row:bg-bg-muted">
                          <span className="grid size-6 shrink-0 place-items-center" aria-hidden>
                            <Quiz className="size-[18px] text-fg-muted" strokeWidth={1.7} />
                          </span>
                          <span className="flex-1">Controleer jezelf: {m.title}</span>
                          <span className="shrink-0 text-right text-[13.5px] tabular-nums text-fg-muted">{m.quiz.length} vragen</span>
                        </span>
                      );
                      if (mode !== "learn") return row;
                      return (
                        <Link href={paid ? `/app/courses/${course.slug}/quiz/${m.slug}` : "/app/billing?plan=ahead&interval=yearly"} className="group/row block rounded-[10px]">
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
