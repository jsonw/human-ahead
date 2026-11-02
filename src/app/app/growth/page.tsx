import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BarChart3, Hammer, Sparkles, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/Progress";
import { getCourse, lessonCount } from "@/content/courses";
import { levelInfo, percentDone } from "@/lib/learning";
import { requireSession } from "@/lib/session";
import { formatNumber } from "@/lib/utils";

export const metadata: Metadata = { title: "Groei", robots: { index: false } };

/** "Groei": the four questions a member should be able to answer. */
export default async function GrowthPage() {
  const { repo } = await requireSession("/app/growth");
  const [enrollments, progress, xp, tasks, measurements] = await Promise.all([repo.getEnrollments(), repo.getProgressMap(), repo.getTotalXp(), repo.getTasks(), repo.getMeasurements()]);
  const level = levelInfo(xp);

  const lessonsDone = [...progress.values()].reduce((n, s) => n + s.size, 0);
  const lessonsTotal = enrollments.reduce((n, e) => n + lessonCount(getCourse(e.courseSlug)!), 0);
  const tasksDone = tasks.filter((t) => t.doneAt).length;
  const coursesDone = enrollments.filter((e) => e.completedAt).length;
  const nextHref = enrollments.length === 0 ? "/app/learn" : tasksDone < tasks.length ? "/app/execute" : measurements.length === 0 ? "/app/visibility" : "/app/learn";
  const nextLabel = enrollments.length === 0 ? "Start je eerste cursus." : tasksDone < tasks.length ? "Maak je huidige eindproject af." : measurements.length === 0 ? "Doe een AI Visibility-nulmeting." : "Kies je volgende cursus.";

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold sm:text-4xl">Groei</h1>
        <p className="mt-2 text-fg-muted">Vier vragen die een Human Ahead-lid moet kunnen beantwoorden.</p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-xl border border-line bg-bg-elevated p-6">
          <p className="inline-flex items-center gap-2 text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle"><Sparkles className="size-3.5" aria-hidden />Wat heb ik geleerd?</p>
          <p className="mt-2 font-display text-3xl font-bold">{lessonsDone} lessen</p>
          <p className="text-sm text-fg-muted">{coursesDone} cursus{coursesDone === 1 ? "" : "sen"} afgerond · {formatNumber(level.xp)} XP · {level.current.name}</p>
          {lessonsTotal > 0 && <div className="mt-4"><ProgressBar value={(lessonsDone / lessonsTotal) * 100} label="Leervoortgang" /></div>}
        </section>
        <section className="rounded-xl border border-line bg-bg-elevated p-6">
          <p className="inline-flex items-center gap-2 text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle"><Hammer className="size-3.5" aria-hidden />Wat heb ik gebouwd?</p>
          <p className="mt-2 font-display text-3xl font-bold">{tasksDone} van {tasks.length} taken</p>
          <p className="text-sm text-fg-muted">Implementatievoortgang over je eindprojecten.</p>
          {tasks.length > 0 && <div className="mt-4"><ProgressBar value={(tasksDone / tasks.length) * 100} tone="info" label="Implementatievoortgang" /></div>}
          <Link href="/app/execute" className="mt-3 inline-flex items-center gap-1 text-sm text-accent-text underline underline-offset-4">Naar uitvoeren</Link>
        </section>
        <section className="rounded-xl border border-line bg-bg-elevated p-6">
          <p className="inline-flex items-center gap-2 text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle"><BarChart3 className="size-3.5" aria-hidden />Wat is er veranderd?</p>
          <p className="mt-2 font-display text-3xl font-bold">{measurements.length} metingen</p>
          <p className="text-sm text-fg-muted">{measurements.length === 0 ? "Nog geen AI Visibility-meting. Begin met een nulmeting." : "AI Visibility-metingen vastgelegd."}</p>
          <Link href="/app/visibility" className="mt-3 inline-flex items-center gap-1 text-sm text-accent-text underline underline-offset-4">Naar AI Visibility</Link>
        </section>
        <section className="rounded-xl border border-line bg-bg-inverse p-6 text-fg-inverse">
          <p className="inline-flex items-center gap-2 text-[0.6875rem] font-medium uppercase tracking-[0.12em] opacity-60"><TrendingUp className="size-3.5" aria-hidden />Wat moet ik hierna doen?</p>
          <p className="mt-2 font-display text-xl font-bold">{nextLabel}</p>
          <p className="mt-1 text-sm opacity-75">Eén volgende stap tegelijk. De rest komt daarna.</p>
          <div className="mt-4"><Button href={nextHref} size="sm">Ga verder<ArrowRight className="size-4" aria-hidden /></Button></div>
        </section>
      </div>

      {enrollments.length > 0 && (
        <section>
          <h2 className="font-display text-lg font-bold">Per cursus</h2>
          <ul className="mt-4 divide-y divide-line rounded-xl border border-line bg-bg-elevated">
            {enrollments.map((e) => {
              const c = getCourse(e.courseSlug);
              if (!c) return null;
              const pct = percentDone(c, progress.get(c.slug) ?? new Set());
              return (
                <li key={e.courseSlug} className="flex items-center gap-4 px-5 py-4">
                  <div className="min-w-0 flex-1">
                    <Link href={`/app/courses/${c.slug}`} className="font-medium hover:text-accent-text">{c.title}</Link>
                    <p className="text-xs text-fg-subtle">{c.builds}</p>
                  </div>
                  <div className="w-32"><ProgressBar value={pct} label={`Voortgang ${c.title}`} /></div>
                  <span className="w-10 text-right font-mono text-xs">{pct}%</span>
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </div>
  );
}
