import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { CourseVisual } from "@/components/brand/CourseVisual";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/Progress";
import { LEVEL_LABEL, lessonCount, publishedCourses } from "@/content/courses";
import { learningPaths } from "@/content/paths";
import { percentDone } from "@/lib/learning";
import { getEntitlements } from "@/lib/entitlements";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = { title: "Leren", robots: { index: false } };

export default async function LearnPage() {
  const { repo, profile } = await requireSession("/app/learn");
  const paid = getEntitlements(profile).paid;
  const [enrollments, progress] = await Promise.all([repo.getEnrollments(), repo.getProgressMap()]);
  const enrolled = new Set(enrollments.map((e) => e.courseSlug));

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl font-bold sm:text-4xl">Leren</h1>
        <p className="mt-2 text-fg-muted">Negen cursussen, negen eindprojecten. {paid ? "Je hebt toegang tot alles." : "Met Explore lees je de gratis lessen; Ahead opent de rest."}</p>
      </header>

      <section>
        <h2 className="font-display text-lg font-bold">Routes</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {learningPaths.map((p) => (
            <Link key={p.slug} href={`/app/paths/${p.slug}`} className="rounded-lg border border-line bg-bg-elevated p-4 transition-colors hover:border-line-strong">
              <p className="font-display text-sm font-semibold">{p.title}</p>
              <p className="mt-1 text-xs text-fg-subtle">{p.courses.length} cursussen</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-display text-lg font-bold">Cursussen</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {publishedCourses.map((c) => {
            const done = progress.get(c.slug) ?? new Set<string>();
            const pct = percentDone(c, done);
            const freeCount = c.modules.reduce((n, m) => n + m.lessons.filter((l) => l.free).length, 0);
            return (
              <Link key={c.slug} href={`/app/courses/${c.slug}`} className="group flex h-full flex-col rounded-lg border border-line bg-bg-elevated p-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-line-strong">
                <div className="flex items-start justify-between gap-3">
                  <CourseVisual slug={c.slug} className="size-14" />
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-xs text-fg-subtle">{String(c.number).padStart(2, "0")}</span>
                    {!paid && <Badge tone="outline"><Lock className="size-3" aria-hidden />{freeCount} gratis</Badge>}
                  </div>
                </div>
                <h3 className="mt-4 font-display text-base font-semibold leading-snug">{c.title}</h3>
                <p className="mt-1 text-xs text-fg-subtle">{LEVEL_LABEL[c.level]} · {c.hours} · {lessonCount(c)} lessen</p>
                <p className="mt-3 text-sm text-fg-muted">Je bouwt: <span className="font-medium text-fg">{c.builds}</span></p>
                <div className="mt-auto pt-4">
                  {enrolled.has(c.slug) ? (
                    <div className="flex items-center gap-3">
                      <div className="flex-1"><ProgressBar value={pct} label={`Voortgang ${c.title}`} /></div>
                      <span className="font-mono text-xs">{pct}%</span>
                    </div>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-sm text-accent-text transition-transform group-hover:translate-x-0.5">Bekijken<ArrowRight className="size-3.5" aria-hidden /></span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
