import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, Award, Bookmark, Flame, Hammer, Sparkles, TrendingUp } from "lucide-react";
import { CourseVisual } from "@/components/brand/CourseVisual";
import { DemoTour } from "@/components/learn/DemoTour";
import { WeeklyGoalPicker } from "@/components/learn/WeeklyGoalPicker";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProgressBar, ProgressRing } from "@/components/ui/Progress";
import { getCourse } from "@/content/courses";
import { getBadge } from "@/content/gamification";
import { levelInfo, nextLesson, percentDone, recommendNext, streakFrom, weekLessons } from "@/lib/learning";
import { requireSession } from "@/lib/session";
import { formatNumber } from "@/lib/utils";

export const metadata: Metadata = { title: "Vandaag", robots: { index: false } };

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Goedemorgen";
  if (h < 18) return "Goedemiddag";
  return "Goedenavond";
}

export default async function TodayPage({ searchParams }: PageProps<"/app">) {
  const { repo, profile, isDemo } = await requireSession("/app");
  if (profile && !profile.onboardingCompleted) redirect("/app/onboarding");
  const params = await searchParams;

  const [enrollments, progress, xp, badgesEarned, bookmarks, activity, prefs, tasks, referral] = await Promise.all([
    repo.getEnrollments(),
    repo.getProgressMap(),
    repo.getTotalXp(),
    repo.getBadges(),
    repo.getBookmarks(),
    repo.getActivity(35),
    repo.getPreferences(),
    repo.getTasks(),
    repo.getReferralSummary(),
  ]);
  const level = levelInfo(xp);

  const firstName = (profile?.fullName || "").split(" ")[0] || "daar";
  const active = enrollments.filter((e) => !e.completedAt).map((e) => ({ e, course: getCourse(e.courseSlug)! })).filter((x) => x.course);
  const current = active[0];
  const currentDone = current ? progress.get(current.course.slug) ?? new Set<string>() : new Set<string>();
  const currentNext = current ? nextLesson(current.course, currentDone) : null;

  const streak = streakFrom(activity);
  const thisWeek = weekLessons(activity);
  const goal = profile?.weeklyGoal ?? 3;
  const weekPct = Math.min(100, Math.round((thisWeek / goal) * 100));

  const completed = new Set(enrollments.filter((e) => e.completedAt).map((e) => e.courseSlug));
  const enrolled = new Set(enrollments.map((e) => e.courseSlug));
  const recommended = recommendNext({ interests: prefs?.interests ?? [], experience: prefs?.experience ?? null, completed, enrolled });

  const openTasks = tasks.filter((t) => !t.doneAt);
  const doneTasks = tasks.filter((t) => t.doneAt);
  const todayTask = openTasks[0] ?? null;

  const days: Array<{ key: string; active: boolean }> = [];
  for (let i = 27; i >= 0; i--) {
    const d = new Date();
    d.setUTCDate(d.getUTCDate() - i);
    const key = d.toISOString().slice(0, 10);
    days.push({ key, active: activity.has(key) });
  }

  // New member: one clear path instead of an empty grid.
  if (enrollments.length === 0) {
    return (
      <div className="mx-auto max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">Welkom bij Human Ahead</p>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{greeting()}, {firstName}. Hier begin je.</h1>
        <p className="mt-3 text-fg-muted">Ontdek eerst waar AI voor jouw bedrijf het meeste verschil kan maken, of begin direct met de eerste cursus. De eerste lessen zijn gratis.</p>
        <div className="mt-6 rounded-xl border border-line bg-bg-elevated p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <p className="font-display text-lg font-bold">AI Opportunity Scan</p>
            <p className="mt-1 text-sm text-fg-muted">Zes vragen, vijf minuten, drie kansen met een quick win voor deze week.</p>
          </div>
          <Button href="/app/scan" className="mt-4 shrink-0 sm:mt-0">Doe de scan<ArrowRight className="size-4" aria-hidden /></Button>
        </div>
        <div className="mt-8 overflow-hidden rounded-xl border border-accent ring-1 ring-accent bg-bg-elevated">
          <div className="grid gap-6 p-6 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle">Aanbevolen start</p>
              <h2 className="mt-1.5 font-display text-2xl font-bold">AI voor ondernemers</h2>
              <p className="mt-1.5 text-sm text-fg-muted">Je bouwt: <span className="font-medium text-fg">AI Opportunity Map</span> — tien concrete kansen voor je bedrijf, eerlijk gerangschikt.</p>
              <div className="mt-5"><Button href="/app/courses/ai-voor-ondernemers">Start AI voor ondernemers<ArrowRight className="size-4" aria-hidden /></Button></div>
            </div>
            <CourseVisual slug="ai-voor-ondernemers" className="hidden size-36 sm:block" />
          </div>
        </div>
        <p className="mt-5 text-sm text-fg-subtle">Liever eerst kijken? <Link href="/app/learn" className="text-accent-text underline underline-offset-4">Alle cursussen en routes</Link>.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {isDemo && <DemoTour initiallyOpen={params.tour === "1"} />}

      <header>
        <h1 className="text-3xl font-bold sm:text-4xl">{greeting()}, {firstName}.</h1>
        <p className="mt-2 text-fg-muted">Waar wil je vandaag mee verder?</p>
      </header>

      {/* 1 — Continue: dominant */}
      {current && currentNext ? (
        <section className="relative overflow-hidden rounded-xl border border-line bg-bg-elevated shadow-card">
          <div className="grid gap-6 p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-7">
            <div className="min-w-0">
              <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle">Verdergaan</p>
              <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">{current.course.title}</h2>
              <p className="mt-1.5 text-sm text-fg-muted">{currentNext.moduleTitle} · <span className="text-fg">{currentNext.title}</span></p>
              <div className="mt-5 flex items-center gap-4">
                <div className="max-w-xs flex-1"><ProgressBar value={percentDone(current.course, currentDone)} label={`Voortgang ${current.course.title}`} /></div>
                <span className="font-display text-sm font-bold">{percentDone(current.course, currentDone)}%</span>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={`/app/courses/${current.course.slug}/${currentNext.slug}`} size="lg">Ga verder<ArrowRight className="size-4" aria-hidden /></Button>
                <Button href={`/app/courses/${current.course.slug}`} variant="ghost">Alle modules</Button>
              </div>
            </div>
            <CourseVisual slug={current.course.slug} className="hidden size-40 sm:block" />
          </div>
        </section>
      ) : (
        <section className="rounded-xl border border-line bg-bg-elevated p-6 shadow-card">
          <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle">Verdergaan</p>
          <h2 className="mt-2 text-2xl font-bold">Alles afgerond. Kies je volgende cursus.</h2>
          <div className="mt-5"><Button href="/app/learn">Naar de cursussen<ArrowRight className="size-4" aria-hidden /></Button></div>
        </section>
      )}

      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        {/* 2 — Today: one task */}
        <section className="rounded-xl border border-line bg-bg-elevated p-6">
          <p className="inline-flex items-center gap-2 text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle"><Hammer className="size-3.5" aria-hidden />Vandaag uitvoeren</p>
          {todayTask ? (
            <>
              <p className="mt-2 font-display text-lg font-semibold">{todayTask.title}</p>
              <p className="mt-1 text-sm text-fg-subtle">{getCourse(todayTask.courseSlug)?.builds} · {doneTasks.filter((t) => t.courseSlug === todayTask.courseSlug).length} van {tasks.filter((t) => t.courseSlug === todayTask.courseSlug).length} af</p>
              <div className="mt-4"><Button href="/app/execute" variant="secondary" size="sm">Naar uitvoeren<ArrowRight className="size-3.5" aria-hidden /></Button></div>
            </>
          ) : (
            <p className="mt-2 text-sm text-fg-muted">Geen open taak. Je volgende eindproject maakt nieuwe taken aan.</p>
          )}
        </section>

        {/* 3 — Progress */}
        <section className="rounded-xl border border-line bg-bg-elevated p-6">
          <div className="flex items-center gap-4">
            <ProgressRing value={weekPct} size={60} stroke={6} />
            <div className="min-w-0">
              <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle">Weekdoel</p>
              <p className="font-display text-lg font-bold">{thisWeek} van {goal} lessen</p>
              <p className="text-xs text-fg-subtle">{thisWeek >= goal ? "Gehaald." : "Verder wanneer het jou uitkomt."}</p>
            </div>
          </div>
          <div className="mt-3"><WeeklyGoalPicker current={goal} /></div>
          <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-sm">
            <span className="inline-flex items-center gap-1.5"><Flame className="size-4 text-coral" aria-hidden />{streak} {streak === 1 ? "dag" : "dagen"}</span>
            <span className="inline-flex items-center gap-1.5"><Sparkles className="size-4 text-accent-text" aria-hidden />{formatNumber(level.xp)} XP · {level.current.name}</span>
          </div>
          <div className="mt-3 grid grid-cols-14 gap-1" aria-label="Activiteit afgelopen 28 dagen">
            {days.map((d) => (
              <span key={d.key} title={d.key} className={d.active ? "aspect-square rounded-sm bg-accent" : "aspect-square rounded-sm bg-bg-muted"} />
            ))}
          </div>
        </section>
      </div>

      {/* 4 — Business impact */}
      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-line bg-bg-elevated p-6">
          <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle">Gebouwd voor je bedrijf</p>
          {tasks.length === 0 ? (
            <p className="mt-2 text-sm text-fg-muted">Nog niets. Je eerste eindproject vult dit.</p>
          ) : (
            <ul className="mt-3 space-y-1.5 text-sm">
              {doneTasks.slice(0, 3).map((t) => (
                <li key={t.id} className="flex items-start gap-2"><span className="text-accent-text">✓</span><span className="text-fg-muted">{t.title}</span></li>
              ))}
              {openTasks.slice(0, 2).map((t) => (
                <li key={t.id} className="flex items-start gap-2 text-fg-subtle"><span>○</span>{t.title}</li>
              ))}
            </ul>
          )}
          <Link href="/app/growth" className="mt-3 inline-flex items-center gap-1 text-sm text-accent-text underline underline-offset-4">Alles over je groei</Link>
        </div>
        <div className="rounded-xl border border-line bg-bg-inverse p-6 text-fg-inverse">
          <p className="inline-flex items-center gap-2 text-[0.6875rem] font-medium uppercase tracking-[0.12em] opacity-60"><TrendingUp className="size-3.5" aria-hidden />AI Visibility</p>
          {referral ? (
            <>
              <p className="mt-2 font-display text-2xl font-bold">{referral.visits} AI-verwijzingen</p>
              <p className="text-xs text-accent-bright">+{referral.trendPct}% t.o.v. vorige periode{referral.demo ? " · demodata" : ""}</p>
            </>
          ) : (
            <>
              <p className="mt-2 font-display text-2xl font-bold">Nog geen meting</p>
              <p className="mt-1 text-sm opacity-75">Leg tien commerciële vragen vast en doe een nulmeting.</p>
            </>
          )}
          <div className="mt-4"><Button href="/app/visibility" size="sm">Naar AI Visibility</Button></div>
        </div>
      </section>

      {/* 5 — Explore next */}
      <section>
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-display text-lg font-bold">Hierna</h2>
            <p className="text-xs text-fg-subtle">Op basis van je interesses en wat je al hebt gedaan. Eenvoudige regels, geen magie.</p>
          </div>
          <Link href="/app/learn" className="text-sm text-accent-text underline underline-offset-4">Alle cursussen</Link>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {recommended.map((c) => (
            <Link key={c.slug} href={`/app/courses/${c.slug}`} className="flex items-center gap-4 rounded-lg border border-line bg-bg-elevated p-4 transition-colors hover:border-line-strong">
              <CourseVisual slug={c.slug} className="size-14 shrink-0" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{c.title}</p>
                <p className="text-xs text-fg-subtle">Je bouwt: {c.builds}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {(bookmarks.length > 0 || badgesEarned.length > 0) && (
        <section className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-6 text-sm">
          {bookmarks.length > 0 && (
            <Link href="/app/bookmarks" className="inline-flex items-center gap-2 text-fg-muted hover:text-fg"><Bookmark className="size-4" aria-hidden />{bookmarks.length} opgeslagen</Link>
          )}
          {badgesEarned.length > 0 && (
            <span className="inline-flex flex-wrap items-center gap-2 text-fg-muted">
              <Award className="size-4" aria-hidden />
              {badgesEarned.slice(0, 3).map((b) => (
                <Badge key={b.slug} tone="accent">{getBadge(b.slug)?.name ?? b.slug}</Badge>
              ))}
              <Link href="/app/achievements" className="text-accent-text underline underline-offset-4">Alles</Link>
            </span>
          )}
        </section>
      )}
    </div>
  );
}
