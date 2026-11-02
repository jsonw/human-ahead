import Link from "next/link";
import { CheckCircle2, Circle, Lock } from "lucide-react";
import type { Course } from "@/content/types";
import { cn } from "@/lib/utils";

/** Course navigation beside the lesson. Collapses into the top on small screens. */
export function LessonSidebar({ course, currentSlug, done, paid }: { course: Course; currentSlug: string; done: Set<string>; paid: boolean }) {
  return (
    <nav aria-label="Cursusnavigatie" className="hidden lg:block">
      <div className="sticky top-6 max-h-[calc(100vh-3rem)] overflow-y-auto pr-2 scroll-thin">
        <Link href={`/app/courses/${course.slug}`} className="block font-display text-sm font-semibold hover:text-accent-text">
          {course.title}
        </Link>
        <ol className="mt-4 space-y-4">
          {course.modules.map((m, mi) => (
            <li key={m.slug}>
              <p className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-fg-subtle">Module {String(mi + 1).padStart(2, "0")}</p>
              <p className="mt-0.5 text-xs font-medium">{m.title}</p>
              <ol className="mt-1.5 space-y-0.5">
                {m.lessons.map((l) => {
                  const active = l.slug === currentSlug;
                  const isDone = done.has(l.slug);
                  const locked = !paid && !l.free;
                  return (
                    <li key={l.slug}>
                      <Link
                        href={locked ? "/membership" : `/app/courses/${course.slug}/${l.slug}`}
                        aria-current={active ? "page" : undefined}
                        className={cn("flex items-start gap-2 rounded-md px-2 py-1.5 text-xs transition-colors", active ? "bg-bg-inverse text-fg-inverse" : "text-fg-muted hover:bg-bg-muted hover:text-fg")}
                      >
                        {isDone ? <CheckCircle2 className={cn("mt-0.5 size-3.5 shrink-0", active ? "text-accent-bright" : "text-accent-text")} aria-hidden /> : locked ? <Lock className="mt-0.5 size-3.5 shrink-0 opacity-60" aria-hidden /> : <Circle className="mt-0.5 size-3.5 shrink-0 opacity-50" aria-hidden />}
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
