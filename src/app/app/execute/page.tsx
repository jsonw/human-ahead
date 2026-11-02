import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Hammer } from "lucide-react";
import { CourseVisual } from "@/components/brand/CourseVisual";
import { ImplementationList } from "@/components/learn/ImplementationList";
import { Button } from "@/components/ui/Button";
import { getCourse } from "@/content/courses";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = { title: "Uitvoeren", robots: { index: false } };

/** "Uitvoeren": implementation progress per eindproject. Tasks are seeded from deliverables on first visit. */
export default async function ExecutePage() {
  const { repo } = await requireSession("/app/execute");
  const enrollments = await repo.getEnrollments();
  let tasks = await repo.getTasks();

  const have = new Set(tasks.map((t) => t.courseSlug));
  const toInsert = enrollments
    .map((e) => getCourse(e.courseSlug))
    .filter((c) => c && !have.has(c.slug))
    .flatMap((c) => c!.finalProject.deliverables.map((title, i) => ({ courseSlug: c!.slug, title, position: i })));
  if (toInsert.length) {
    await repo.seedTasks(toInsert);
    tasks = await repo.getTasks();
  }

  const byCourse = new Map<string, typeof tasks>();
  for (const t of tasks) byCourse.set(t.courseSlug, [...(byCourse.get(t.courseSlug) ?? []), t]);
  const total = tasks.length;
  const done = tasks.filter((t) => t.doneAt).length;

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold sm:text-4xl">Uitvoeren</h1>
        <p className="mt-2 text-fg-muted">Niet wat je hebt bekeken, maar wat je in je bedrijf hebt staan.{total > 0 && <> <span className="text-fg">{done} van {total} taken af.</span></>}</p>
      </header>

      {byCourse.size === 0 ? (
        <div className="rounded-xl border border-dashed border-line-strong p-10 text-center">
          <Hammer className="mx-auto size-8 text-fg-subtle" aria-hidden />
          <p className="mt-4 font-display text-lg font-semibold">Nog geen eindproject</p>
          <p className="mt-2 text-sm text-fg-muted">Start een cursus; de onderdelen van het eindproject worden dan je taken.</p>
          <div className="mt-6"><Button href="/app/learn">Kies een cursus<ArrowRight className="size-4" aria-hidden /></Button></div>
        </div>
      ) : (
        <div className="space-y-5">
          {[...byCourse.entries()].map(([slug, list]) => {
            const course = getCourse(slug);
            if (!course) return null;
            return (
              <section key={slug} className="rounded-xl border border-line bg-bg-elevated p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-4">
                    <CourseVisual slug={slug} className="size-12" />
                    <div>
                      <p className="font-mono text-xs text-fg-subtle">{course.title}</p>
                      <h2 className="mt-0.5 font-display text-xl font-bold">{course.builds}</h2>
                    </div>
                  </div>
                  <Link href={`/app/courses/${course.slug}`} className="text-sm text-accent-text underline underline-offset-4">Naar de cursus</Link>
                </div>
                <div className="mt-5"><ImplementationList tasks={list.map((t) => ({ id: t.id, title: t.title, done: Boolean(t.doneAt) }))} /></div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
