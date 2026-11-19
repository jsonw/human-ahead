import Link from "next/link";
import { Check, ChevronRight, Circle, Lock } from "lucide-react";
import { courseStyle } from "@/content/hues";
import { lessonCount } from "@/content/courses";
import type { Course } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Cursusnavigatie naast de les.
 *
 * Drie vragen, in deze volgorde: in welke cursus zit ik, hoe ver ben ik,
 * en waar kan ik heen. De cursus staat bovenaan in zijn eigen pigment, de
 * modules zijn inklapbaar zodat een cursus van twintig lessen niet als één
 * lange lijst over het scherm loopt, en de voortgang staat vastgeplakt
 * onderaan — altijd in beeld, ook als je halverwege de modulelijst bent.
 *
 * Alleen de module waar je in zit staat open. De rest vouwt dicht tot één
 * regel met een teller, wat de lijst van ruwweg twintig regels naar zes
 * terugbrengt.
 */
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
        <Link href={`/app/courses/${course.slug}`} className="tile block p-3.5 transition-opacity hover:opacity-80">
          <p className="font-mono text-micro uppercase tracking-[0.14em] text-fg-subtle">Cursus {String(course.number).padStart(2, "0")}</p>
          <p className="mt-1 font-display text-copy font-semibold">{course.title}</p>
        </Link>

        <ol className="scroll-thin mt-4 min-h-0 flex-1 space-y-1 overflow-y-auto pr-1">
          {course.modules.map((m, mi) => {
            const moduleDone = m.lessons.filter((l) => done.has(l.slug)).length;
            const complete = moduleDone === m.lessons.length;
            return (
              <li key={m.slug}>
                <details open={mi === currentModule} className="group">
                  <summary className="flex cursor-pointer list-none items-center gap-2 rounded-md px-2 py-2 transition-colors hover:bg-bg-muted [&::-webkit-details-marker]:hidden">
                    <ChevronRight className="size-3.5 shrink-0 text-fg-subtle transition-transform duration-200 group-open:rotate-90" aria-hidden />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-copy font-medium">{m.title}</span>
                    </span>
                    <span
                      className={cn(
                        "shrink-0 font-mono text-micro tabular-nums",
                        complete ? "text-[var(--hue-ink)]" : "text-fg-subtle",
                      )}
                    >
                      {moduleDone}/{m.lessons.length}
                    </span>
                  </summary>

                  <ol className="mt-0.5 space-y-0.5 border-l border-line pl-2.5 ml-[0.6875rem]">
                    {m.lessons.map((l) => {
                      const active = l.slug === currentSlug;
                      const isDone = done.has(l.slug);
                      const locked = !paid && !l.free;
                      return (
                        <li key={l.slug}>
                          <Link
                            href={locked ? "/membership" : `/app/courses/${course.slug}/${l.slug}`}
                            aria-current={active ? "page" : undefined}
                            className={cn(
                              "flex items-start gap-2 rounded-md px-2 py-1.5 text-copy transition-colors",
                              active
                                ? "bg-[var(--hue-tint)] font-medium text-fg ring-1 ring-[var(--hue-line)]"
                                : "text-fg-muted hover:bg-bg-muted hover:text-fg",
                            )}
                          >
                            {isDone ? (
                              <Check className="mt-0.5 size-3.5 shrink-0 text-[var(--hue-ink)]" strokeWidth={3} aria-hidden />
                            ) : locked ? (
                              <Lock className="mt-0.5 size-3.5 shrink-0 opacity-50" aria-hidden />
                            ) : (
                              <Circle className="mt-0.5 size-3.5 shrink-0 opacity-40" aria-hidden />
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
        <div className="mt-3 shrink-0 border-t border-line pt-3">
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-micro uppercase tracking-[0.14em] text-fg-subtle">Voortgang</p>
            <p className="font-mono text-micro tabular-nums text-fg-muted">
              {done.size}/{total}
            </p>
          </div>
          <div
            className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-bg-muted"
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Voortgang ${course.title}`}
          >
            <div className="h-full rounded-full bg-[var(--hue-ink)] transition-[width] duration-500" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>
    </nav>
  );
}
