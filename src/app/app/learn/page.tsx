import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { MiniScene } from "@/components/brand/MiniScene";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/Progress";
import { LEVEL_LABEL, lessonCount, publishedCourses, hoursLabel } from "@/content/courses";
import { courseStyle } from "@/content/hues";
import { courseMini } from "@/content/mini-scenes";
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
        <h1 className="font-display text-h1 font-semibold">Leren</h1>
        <p className="mt-2 max-w-2xl text-lead text-fg-muted">Negen cursussen, negen eindprojecten. {paid ? "Je hebt toegang tot alles." : "Met Explore lees je de gratis lessen; Ahead opent de rest."}</p>
      </header>

      <section>
        <p className="eyebrow">Gecureerde volgordes</p>
        <h2 className="mt-1 font-display text-h2 font-semibold">Routes</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {learningPaths.map((p) => (
            <Link key={p.slug} href={`/app/paths/${p.slug}`} className="surface p-4 transition-colors hover:border-line-strong">
              <p className="font-display text-h3 font-semibold">{p.title}</p>
              <p className="mt-1 font-mono text-label uppercase tracking-[0.08em] text-fg-subtle">{p.courses.length} cursussen</p>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <p className="eyebrow">Negen systemen</p>
        <h2 className="mt-1 font-display text-h2 font-semibold">Cursussen</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {publishedCourses.map((c) => {
            const done = progress.get(c.slug) ?? new Set<string>();
            const pct = percentDone(c, done);
            const freeCount = c.modules.reduce((n, m) => n + m.lessons.filter((l) => l.free).length, 0);
            return (
              <Link key={c.slug} href={`/app/courses/${c.slug}`} style={courseStyle(c.slug)} className="surface group flex h-full flex-col p-3 transition-colors hover:border-line-strong">
                {/* Cursuskaart zoals op bord 1g: tile met mini-scène bovenin. */}
                <div className="tile flex items-start justify-between gap-3 p-4">
                  <MiniScene items={courseMini(c.slug)} className="w-28" />
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-label uppercase tracking-[0.08em] text-fg-subtle">{String(c.number).padStart(2, "0")}</span>
                    {!paid && <Badge tone="outline"><Lock className="size-3" aria-hidden />{freeCount} gratis</Badge>}
                  </div>
                </div>
                <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-subtle">{LEVEL_LABEL[c.level]} · {hoursLabel(c)} · {lessonCount(c)} lessen</p>
                  <h3 className="mt-2 font-display text-h3 font-semibold">{c.title}</h3>
                  <p className="mt-2 text-copy text-fg-muted">Je bouwt: <span className="font-medium text-fg">{c.builds}</span></p>
                  <div className="mt-auto pt-4">
                    {enrolled.has(c.slug) && (
                      <div className="mb-3 flex items-center gap-3">
                        <div className="flex-1"><ProgressBar value={pct} label={`Voortgang ${c.title}`} /></div>
                        <span className="font-mono text-label tabular-nums">{pct}%</span>
                      </div>
                    )}
                    {/* Eén duidelijke actie per kaart: de cursus in. */}
                    <span className="inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-[10px] bg-bg-inverse px-4 text-[14px] font-medium text-fg-inverse transition-opacity group-hover:opacity-[0.88]">
                      {!enrolled.has(c.slug) || pct === 0 ? "Start de cursus" : pct >= 100 ? "Bekijk je cursus" : "Ga verder"}
                      <ArrowRight className="size-4" aria-hidden />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
