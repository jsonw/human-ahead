import Link from "next/link";
import { Check, ChevronRight, FileText, Hammer, ListChecks, Lock, PlayCircle, Sparkles, Target } from "lucide-react";
import { courseHue, courseStyle, type Hue } from "@/content/hues";
import { lessonCount } from "@/content/courses";
import type { Course, LessonKind } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Cursusnavigatie naast de les, als boom.
 *
 * Drie vragen, in deze volgorde: in welke cursus zit ik, hoe ver ben ik,
 * en waar kan ik heen. Modules zijn genummerde mappen, elk in een eigen
 * pigment zodat je ze op kleur herkent; lessen hangen eraan met een
 * boomlijn en een icoon dat de lessoort verraadt (lezen, kijken, bouwen,
 * oefenen). Alleen de module waar je in zit staat open. De voortgang staat
 * vastgeplakt onderaan, altijd in beeld.
 */

const MODULE_HUES: Hue[] = ["lemon", "mint", "lavender", "peach", "sky", "rose"];

export const LESSON_ICON: Record<LessonKind, typeof FileText> = {
  read: FileText,
  explain: Sparkles,
  "watch-me-build": PlayCircle,
  "build-with-me": Hammer,
  teardown: Target,
  "quick-win": Sparkles,
  exercise: Hammer,
  project: Target,
  quiz: ListChecks,
};

/** Map-icoon in een pigment: dicht of open. */
export function Folder({ hue, open = false, className }: { hue: Hue; open?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 20 16" className={cn("size-[18px] shrink-0", className)} aria-hidden style={{ color: `var(--ink-${hue})` }}>
      <path d="M1.5 3.5A1.5 1.5 0 0 1 3 2h4.2l1.8 1.8H17a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 17 14.8H3a1.5 1.5 0 0 1-1.5-1.5z" fill={`var(--tint-${hue})`} stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d={open ? "M1.5 7h17l-1.6 6.3a1.5 1.5 0 0 1-1.45 1.5H3a1.5 1.5 0 0 1-1.5-1.5z" : "M1.5 6.5h17"} fill={open ? "currentColor" : "none"} fillOpacity={open ? 0.35 : 1} stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  );
}

export function moduleHue(index: number): Hue {
  return MODULE_HUES[index % MODULE_HUES.length];
}

export function LessonSidebar({
  course,
  currentSlug,
  done,
  paid,
}: {
  course: Course;
  currentSlug: string;
  done: Set<string>;
  paid: boolean;
}) {
  const total = lessonCount(course);
  const pct = total === 0 ? 0 : Math.round((done.size / total) * 100);
  const currentModule = course.modules.findIndex((m) => m.lessons.some((l) => l.slug === currentSlug));

  return (
    <nav aria-label="Cursusnavigatie" className="hidden lg:block" style={courseStyle(course.slug)}>
      <div className="sticky top-20 flex max-h-[calc(100vh-6rem)] flex-col">
        <Link href={`/app/courses/${course.slug}`} className="flex items-center gap-2.5 rounded-md px-2 py-2 transition-colors hover:bg-bg-muted">
          <Folder hue={courseHue(course.slug)} open className="size-5" />
          <span className="min-w-0 flex-1">
            <span className="line-clamp-2 font-display text-copy font-semibold leading-snug">{course.title}</span>
          </span>
          <span className="shrink-0 font-mono text-micro tabular-nums text-fg-subtle">{total} lessen</span>
        </Link>

        <ol className="scroll-thin mt-2 min-h-0 flex-1 space-y-0.5 overflow-y-auto pr-1">
          {course.modules.map((m, mi) => {
            const moduleDone = m.lessons.filter((l) => done.has(l.slug)).length;
            const complete = moduleDone === m.lessons.length;
            const hue = moduleHue(mi);
            const open = mi === currentModule;
            return (
              <li key={m.slug}>
                <details open={open} className="group">
                  <summary className="flex cursor-pointer list-none items-center gap-2 rounded-md px-2 py-1.5 transition-colors hover:bg-bg-muted [&::-webkit-details-marker]:hidden">
                    <ChevronRight className="size-3.5 shrink-0 text-fg-subtle transition-transform duration-200 group-open:rotate-90" aria-hidden />
                    <span className="relative shrink-0">
                      <Folder hue={hue} className="group-open:hidden" />
                      <Folder hue={hue} open className="hidden group-open:block" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-copy leading-snug">
                        <span className="font-mono text-micro text-fg-subtle">{String(mi + 1).padStart(2, "0")}. </span>
                        <span className="font-medium">{m.title}</span>
                      </span>
                    </span>
                    <span className={cn("shrink-0 font-mono text-micro tabular-nums", complete ? "text-[var(--ink-mint)]" : "text-fg-subtle")}>
                      {moduleDone}/{m.lessons.length}
                    </span>
                  </summary>

                  <ol className="relative ml-[1.45rem] mt-0.5 space-y-0.5 border-l border-line-strong pl-3">
                    {m.lessons.map((l) => {
                      const active = l.slug === currentSlug;
                      const isDone = done.has(l.slug);
                      const locked = !paid && !l.free;
                      const Icon = LESSON_ICON[l.kind] ?? FileText;
                      return (
                        <li key={l.slug} className="relative before:absolute before:-left-3 before:top-1/2 before:h-px before:w-2.5 before:bg-line-strong">
                          <Link
                            href={locked ? "/membership" : `/app/courses/${course.slug}/${l.slug}`}
                            aria-current={active ? "page" : undefined}
                            className={cn(
                              "flex items-start gap-2 rounded-md border px-2 py-1.5 text-copy transition-colors",
                              active
                                ? "border-edge bg-[var(--hue-tint)] font-medium text-fg shadow-pop"
                                : "border-transparent text-fg-muted hover:bg-bg-muted hover:text-fg",
                            )}
                          >
                            {isDone ? (
                              <Check className="mt-0.5 size-3.5 shrink-0 text-[var(--ink-mint)]" strokeWidth={3} aria-hidden />
                            ) : locked ? (
                              <Lock className="mt-0.5 size-3.5 shrink-0 opacity-50" aria-hidden />
                            ) : (
                              <Icon className="mt-0.5 size-3.5 shrink-0 opacity-60" aria-hidden />
                            )}
                            <span className="leading-snug">{l.title}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ol>
                </details>
              </li>
            );
          })}
        </ol>

        {/* Voortgang blijft onderaan staan, ook tijdens het scrollen door de modules. */}
        <Link href={`/app/courses/${course.slug}`} className="surface-outline mt-3 flex shrink-0 items-center justify-between gap-3 px-3 py-2.5 transition-colors hover:border-edge">
          <span className="font-mono text-micro uppercase tracking-[0.14em] text-fg-subtle">Voortgang</span>
          <span className="inline-flex items-center gap-1.5 font-mono text-micro tabular-nums text-fg-muted">
            {done.size} / {total}
            <ChevronRight className="size-3" aria-hidden />
          </span>
          <span className="sr-only" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={`Voortgang ${course.title}`} />
        </Link>
        <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-bg-muted" aria-hidden>
          <div className="h-full rounded-full bg-[var(--hue-ink)] transition-[width] duration-500" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </nav>
  );
}
