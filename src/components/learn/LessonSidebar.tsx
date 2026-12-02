import Link from "next/link";
import { Check, ChevronRight, Circle, FileText, GraduationCap, Hammer, ListChecks, Lock, PlayCircle, Sparkles, Target } from "lucide-react";
import { ProgressPanel } from "@/components/learn/ProgressPanel";
import { courseStyle, type Hue } from "@/content/hues";
import { lessonCount } from "@/content/courses";
import type { Course, LessonKind } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Cursusnavigatie naast de les, als boom (bord 2b: "rustiger kleur").
 *
 * Modules zijn genummerde mappen in inkt met een klein pigmentblokje;
 * lessen hangen eraan met een boomlijn en een icoon dat de lessoort
 * verraadt. Alleen de module waar je in zit staat open. De actieve les is
 * een lavendel vlak met lavendel rand; afgeronde lessen een vinkje in
 * `--ok`. De voortgang staat onderaan, altijd in beeld.
 */

const MODULE_HUES: Hue[] = ["lemon", "mint", "lavender", "peach", "sky", "rose", "clay"];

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

/** Map-icoon in inkt met een pigmentblokje rechtsonder. */
export function Folder({ hue, open = false, className }: { hue: Hue; open?: boolean; className?: string }) {
  return (
    <span className={cn("relative inline-block size-[18px] shrink-0", className)} aria-hidden>
      <svg viewBox="0 0 20 16" className="size-full text-fg">
        <path d="M1.5 3.5A1.5 1.5 0 0 1 3 2h4.2l1.8 1.8H17a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 17 14.8H3a1.5 1.5 0 0 1-1.5-1.5z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        {open && <path d="M1.5 7h17l-1.6 6.3a1.5 1.5 0 0 1-1.45 1.5H3a1.5 1.5 0 0 1-1.5-1.5z" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />}
      </svg>
      <span className="absolute -bottom-0.5 -right-0.5 size-1.5 rounded-[1px]" style={{ backgroundColor: `var(--line-${hue})`, outline: "1px solid var(--bg-elevated)" }} />
    </span>
  );
}

/** De volgende les om te doen: de eerste onafgeronde na de huidige, anders de eerste onafgeronde, anders niets. */
function nextLessonFor(course: Course, done: Set<string>, currentSlug: string) {
  const all = course.modules.flatMap((m) => m.lessons);
  const idx = all.findIndex((l) => l.slug === currentSlug);
  const after = all.slice(idx + 1).find((l) => !done.has(l.slug)) ?? all.find((l) => !done.has(l.slug) && l.slug !== currentSlug);
  return after ? { href: `/app/courses/${course.slug}/${after.slug}`, title: after.title } : null;
}

export function moduleHue(index: number): Hue {
  return MODULE_HUES[index % MODULE_HUES.length];
}

export function LessonSidebar({
  course,
  currentSlug,
  done,
  paid,
  embedded = false,
}: {
  course: Course;
  currentSlug: string;
  done: Set<string>;
  paid: boolean;
  /** In het leskader (scèneles): vult de hoogte, geen eigen sticky-positie. */
  embedded?: boolean;
}) {
  const total = lessonCount(course);
  const currentModule = course.modules.findIndex((m) => m.lessons.some((l) => l.slug === currentSlug));

  return (
    <nav aria-label="Cursusnavigatie" className={cn(embedded ? "h-full min-h-0" : "hidden lg:block")} style={courseStyle(course.slug)}>
      <div className={cn("flex flex-col", embedded ? "h-full min-h-0 p-5" : "sticky top-24 max-h-[calc(100vh-7rem)]")}>
        <Link href={`/app/courses/${course.slug}`} className="flex items-start gap-2.5 rounded-md px-1 py-1 transition-colors hover:bg-[var(--control-hover)]">
          {/* Cursus en module zijn geen bestanden (feedback 02-12-2026): een hoedje voor de cursus, een nummer per module. */}
          <span className="grid size-7 shrink-0 place-items-center rounded-[8px] bg-bg-elevated text-fg" aria-hidden>
            <GraduationCap className="size-4" strokeWidth={1.8} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="line-clamp-2 font-display text-[15px] font-semibold leading-[1.2]">{course.title}</span>
            <span className="eyebrow mt-1 block">{total} lessen</span>
          </span>
        </Link>

        <ol className="scroll-thin mt-4 min-h-0 flex-1 space-y-0.5 overflow-y-auto pr-1" tabIndex={0}>
          {course.modules.map((m, mi) => {
            const moduleDone = m.lessons.filter((l) => done.has(l.slug)).length;
            const hue = moduleHue(mi);
            const open = mi === currentModule;
            return (
              <li key={m.slug}>
                <details open={open} className="group">
                  <summary className="flex cursor-pointer list-none items-start gap-2 rounded-md px-1 py-1.5 transition-colors hover:bg-[var(--control-hover)] [&::-webkit-details-marker]:hidden">
                    <ChevronRight className="mt-0.5 size-3.5 shrink-0 text-fg-subtle transition-transform duration-200 group-open:rotate-90" aria-hidden />
                    <span
                      className="grid size-[22px] shrink-0 place-items-center rounded-[6px] text-[11.5px] font-semibold tabular-nums"
                      style={moduleDone === m.lessons.length ? { backgroundColor: "var(--ok-soft)", color: "var(--ok-text)" } : { backgroundColor: `var(--tint-${hue})`, color: `var(--ink-${hue})` }}
                      aria-hidden
                    >
                      {moduleDone === m.lessons.length ? <Check className="size-3.5" strokeWidth={2.6} /> : mi + 1}
                    </span>
                    <span className="min-w-0 flex-1 text-[14px] leading-[1.3]">
                      <span className="sr-only">Module {mi + 1}: </span>
                      <span className="font-semibold">{m.title}</span>
                    </span>
                    <span className="shrink-0 pt-0.5 text-[12.5px] tabular-nums text-fg-muted font-medium">
                      {moduleDone}/{m.lessons.length}
                    </span>
                  </summary>

                  <ol className="relative ml-[1.35rem] mt-1 space-y-0.5 border-l border-line pl-2.5">
                    {m.lessons.map((l) => {
                      const active = l.slug === currentSlug;
                      const isDone = done.has(l.slug);
                      const locked = !paid && !l.free;
                      const Icon = LESSON_ICON[l.kind] ?? FileText;
                      return (
                        <li key={l.slug} className="relative before:absolute before:-left-2.5 before:top-1/2 before:h-px before:w-2 before:bg-line">
                          <Link
                            href={locked ? "/app/billing?plan=ahead&interval=yearly" : `/app/courses/${course.slug}/${l.slug}`}
                            aria-current={active ? "page" : undefined}
                            title={locked ? "Voor leden: word lid om deze les te openen" : undefined}
                            className={cn(
                              "flex items-start gap-2 rounded-[8px] border px-2 py-[7px] text-[13.5px] leading-[1.35] transition-colors",
                              active ? "border-transparent bg-tint-lavender font-semibold text-fg" : "border-transparent text-fg-muted hover:bg-[var(--control-hover)] hover:text-fg",
                            )}
                          >
                            {isDone ? (
                              <Check className="mt-0.5 size-3.5 shrink-0 text-ok" strokeWidth={2.4} aria-hidden />
                            ) : locked ? (
                              <Lock className="mt-0.5 size-3.5 shrink-0 text-fg-subtle" strokeWidth={1.6} aria-hidden />
                            ) : active ? (
                              <Icon className="mt-0.5 size-3.5 shrink-0 text-ink-lavender" strokeWidth={1.6} aria-hidden />
                            ) : (
                              <Circle className="mt-0.5 size-3.5 shrink-0 text-fg-subtle opacity-60" strokeWidth={1.6} aria-hidden />
                            )}
                            <span className="min-w-0 flex-1">{l.title}</span>
                            {locked && <span className="mt-px shrink-0 rounded-full px-1.5 text-[12.5px] text-fg-muted font-medium bg-bg-elevated">Leden</span>}
                            <span className="sr-only">{isDone ? " (afgerond)" : locked ? " (voor leden)" : active ? " (huidige les)" : ""}</span>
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

        {/* Voortgang blijft onderaan staan en opent een paneel met modules, wat overblijft en de volgende handeling. */}
        <div className="mt-4 shrink-0">
          <ProgressPanel
            courseSlug={course.slug}
            courseTitle={course.title}
            done={done.size}
            total={total}
            currentTitle={course.modules.flatMap((m) => m.lessons).find((l) => l.slug === currentSlug)?.title ?? ""}
            next={nextLessonFor(course, done, currentSlug)}
            modules={course.modules.map((m, mi) => ({ slug: m.slug, title: m.title, done: m.lessons.filter((l) => done.has(l.slug)).length, total: m.lessons.length, current: mi === currentModule }))}
          />
        </div>
      </div>
    </nav>
  );
}
