import Link from "next/link";
import { Check, Circle, Lock } from "lucide-react";
import { ProgressRing } from "@/components/ui/Progress";
import { courseStyle } from "@/content/hues";
import { lessonCount } from "@/content/courses";
import type { Course } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Cursusnavigatie naast de les. Draagt ook de voortgang, die eerder in een
 * derde kolom stond: waar je bent en hoe ver je bent horen bij elkaar.
 *
 * Elke cursus heeft hier zijn eigen pigment, zodat je aan de kleur van de
 * kolom ziet in welke cursus je zit.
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

  return (
    <nav aria-label="Cursusnavigatie" className="hidden lg:block" style={courseStyle(course.slug)}>
      <div className="scroll-thin sticky top-6 max-h-[calc(100vh-3rem)] overflow-y-auto pr-2">
        <div className="rounded-card bg-[var(--hue-tint)] p-4">
          <Link href={`/app/courses/${course.slug}`} className="block font-display text-copy font-semibold text-fg transition-opacity hover:opacity-70">
            {course.title}
          </Link>
          <div className="mt-3 flex items-center gap-3">
            <ProgressRing value={pct} size={44} stroke={4} className="shrink-0" />
            <p className="text-copy text-fg-muted">
              {done.size} van {total} lessen
            </p>
          </div>
        </div>

        <ol className="mt-5 space-y-5">
          {course.modules.map((m, mi) => (
            <li key={m.slug}>
              <p className="font-mono text-micro uppercase tracking-[0.14em] text-fg-subtle">Module {String(mi + 1).padStart(2, "0")}</p>
              <p className="mt-0.5 text-copy font-medium">{m.title}</p>
              <ol className="mt-2 space-y-0.5">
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
                            ? "border-l-2 border-[var(--hue-ink)] bg-[var(--hue-tint)] pl-1.5 font-medium text-fg"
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
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
