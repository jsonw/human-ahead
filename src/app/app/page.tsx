import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { ArrowRight, Award, Bookmark, CheckCircle2, Circle, Flame, Hammer, Sparkles, TrendingUp } from "lucide-react";
import { CourseVisual } from "@/components/brand/CourseVisual";
import { DemoTour } from "@/components/learn/DemoTour";
import { WeeklyGoalPicker } from "@/components/learn/WeeklyGoalPicker";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState, PageHeader } from "@/components/ui/Nav";
import { ProgressRing } from "@/components/ui/Progress";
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

/** Sectielabel binnen het dashboard: rustig, consistent, altijd op dezelfde plek. */
function Label({ icon: Icon, children }: { icon?: React.ComponentType<{ className?: string }>; children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 font-mono text-label uppercase tracking-[0.14em] text-fg-subtle">
      {Icon && <Icon className="size-3.5" aria-hidden />}
      {children}
    </p>
  );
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
  const active = enrollments
    .filter((e) => !e.completedAt)
    .map((e) => ({ e, course: getCourse(e.courseSlug)! }))
    .filter((x) => x.course);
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

  // Nieuw lid: één duidelijk pad in plaats van een leeg dashboard.
  if (enrollments.length === 0) {
    return (
      <div className="mx-auto max-w-2xl">
        <PageHeader
          eyebrow="Welkom bij Human Ahead"
          title={`${greeting()}, ${firstName}. Hier begin je.`}
          intro="Ontdek eerst waar AI voor jouw bedrijf het meeste verschil kan maken, of begin direct met de eerste cursus. De eerste lessen zijn gratis."
        />

        <Card variant="raised" padding="md" highlighted className="mt-8">
          <Label>Aanbevolen start</Label>
          <div className="mt-3 grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
            <div>
              <h2 className="font-display text-h2 font-bold">AI voor ondernemers</h2>
              <p className="mt-2 text-copy text-fg-muted">
                Je bouwt: <span className="font-medium text-fg">AI Opportunity Map</span> — tien concrete kansen voor je bedrijf, eerlijk gerangschikt.
              </p>
              <div className="mt-5">
                <Button href="/app/courses/ai-voor-ondernemers">
                  Start AI voor ondernemers
                  <ArrowRight className="size-4" aria-hidden />
                </Button>
              </div>
            </div>
            <CourseVisual slug="ai-voor-ondernemers" className="hidden size-32 sm:block" />
          </div>
        </Card>

        <Card variant="quiet" padding="md" className="mt-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <p className="font-display text-copy font-semibold">Liever eerst weten waar je staat?</p>
            <p className="mt-1 text-copy text-fg-muted">Zes vragen, vijf minuten, drie kansen met een quick win voor deze week.</p>
          </div>
          <Button href="/app/scan" variant="secondary" className="mt-4 shrink-0 sm:mt-0">
            Doe de scan
            <ArrowRight className="size-4" aria-hidden />
          </Button>
        </Card>

        <p className="mt-5 text-copy text-fg-subtle">
          Alles bekijken?{" "}
          <Link href="/app/learn" className="text-accent-text underline underline-offset-4">
            Alle cursussen en routes
          </Link>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {isDemo && <DemoTour initiallyOpen={params.tour === "1"} />}

      <PageHeader title={`${greeting()}, ${firstName}.`} intro="Waar wil je vandaag mee verder?" />

      {/* 1 — Verdergaan: het dominante blok, de enige primaire actie van de pagina. */}
      {current && currentNext ? (
        <Card variant="raised" padding="none" className="overflow-hidden">
          <div className="grid gap-6 p-6 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-7 sm:p-7">
            <ProgressRing value={percentDone(current.course, currentDone)} size={76} stroke={7} className="hidden sm:inline-grid" />
            <div className="min-w-0">
              <Label>Verdergaan</Label>
              <h2 className="mt-2 font-display text-h2 font-bold leading-tight">{current.course.title}</h2>
              <p className="mt-2 text-copy text-fg-muted">
                {currentNext.moduleTitle} · <span className="text-fg">{currentNext.title}</span>
              </p>
              <p className="mt-1 text-copy text-fg-subtle sm:hidden">{percentDone(current.course, currentDone)}% afgerond</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button href={`/app/courses/${current.course.slug}/${currentNext.slug}`} size="lg">
                  Ga verder
                  <ArrowRight className="size-4" aria-hidden />
                </Button>
                <Button href={`/app/courses/${current.course.slug}`} variant="ghost">
                  Alle modules
                </Button>
              </div>
            </div>
            <CourseVisual slug={current.course.slug} className="hidden size-32 lg:block" />
          </div>
        </Card>
      ) : (
        <Card variant="raised" padding="md">
          <Label>Verdergaan</Label>
          <h2 className="mt-2 font-display text-h2 font-bold">Alles afgerond. Kies je volgende cursus.</h2>
          <div className="mt-5">
            <Button href="/app/learn">
              Naar de cursussen
              <ArrowRight className="size-4" aria-hidden />
            </Button>
          </div>
        </Card>
      )}

      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        {/* 2 — Uitvoeren: wat je vandaag doet en wat er al staat, in één blok. */}
        <Card variant="card" padding="none">
          <div className="p-6">
            <Label icon={Hammer}>Vandaag uitvoeren</Label>
            {todayTask ? (
              <>
                <p className="mt-2.5 font-display text-h3 font-semibold">{todayTask.title}</p>
                <p className="mt-1 text-copy text-fg-subtle">
                  {getCourse(todayTask.courseSlug)?.builds} · {doneTasks.filter((t) => t.courseSlug === todayTask.courseSlug).length} van{" "}
                  {tasks.filter((t) => t.courseSlug === todayTask.courseSlug).length} af
                </p>
                <div className="mt-4">
                  <Button href="/app/execute" variant="secondary" size="sm">
                    Naar uitvoeren
                    <ArrowRight className="size-3.5" aria-hidden />
                  </Button>
                </div>
              </>
            ) : (
              <p className="mt-2.5 text-copy text-fg-muted">Geen open taak. Je volgende eindproject maakt nieuwe taken aan.</p>
            )}
          </div>

          <div className="border-t border-line p-6">
            <Label>Gebouwd voor je bedrijf</Label>
            {tasks.length === 0 ? (
              <p className="mt-2.5 text-copy text-fg-muted">Nog niets. Je eerste eindproject vult dit.</p>
            ) : (
              <ul className="mt-3 space-y-2 text-copy">
                {doneTasks.slice(0, 3).map((t) => (
                  <li key={t.id} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                    <span className="text-fg-muted">{t.title}</span>
                  </li>
                ))}
                {openTasks.slice(0, 2).map((t) => (
                  <li key={t.id} className="flex items-start gap-2.5 text-fg-subtle">
                    <Circle className="mt-0.5 size-4 shrink-0 opacity-60" aria-hidden />
                    {t.title}
                  </li>
                ))}
              </ul>
            )}
            <Link href="/app/growth" className="mt-4 inline-flex items-center gap-1 text-copy text-accent-text underline underline-offset-4">
              Alles over je groei
            </Link>
          </div>
        </Card>

        {/* 3 — Je week: ritme, niet een scorebord. */}
        <Card variant="card" padding="md" className="lg:self-start">
          <div className="flex items-center gap-4">
            <ProgressRing value={weekPct} size={60} stroke={6} />
            <div className="min-w-0">
              <Label>Weekdoel</Label>
              <p className="mt-1 font-display text-h3 font-bold">
                {thisWeek} van {goal} lessen
              </p>
              <p className="text-copy text-fg-subtle">{thisWeek >= goal ? "Gehaald." : "Verder wanneer het jou uitkomt."}</p>
            </div>
          </div>
          <div className="mt-4">
            <WeeklyGoalPicker current={goal} />
          </div>
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4 text-copy">
            <span className="inline-flex items-center gap-1.5">
              <Flame className="size-4 text-coral" aria-hidden />
              {streak} {streak === 1 ? "dag" : "dagen"}
            </span>
            <span className="inline-flex items-center gap-1.5 text-fg-muted">
              <Sparkles className="size-4 text-accent-text" aria-hidden />
              {formatNumber(level.xp)} XP · {level.current.name}
            </span>
          </div>
          <div className="mt-4">
            <p className="mb-2 font-mono text-micro uppercase tracking-[0.14em] text-fg-subtle">Afgelopen 28 dagen</p>
            <div className="grid grid-cols-14 gap-1" aria-label={`Activiteit afgelopen 28 dagen: ${days.filter((d) => d.active).length} actieve dagen`} role="img">
              {days.map((d) => (
                <span key={d.key} title={d.key} className={d.active ? "aspect-square rounded-sm bg-accent" : "aspect-square rounded-sm bg-bg-muted"} />
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* 4 — AI Visibility: het enige donkere vlak, dus het valt op zonder te schreeuwen. */}
      <Card variant="plain" padding="md" className="rounded-card bg-bg-inverse text-fg-inverse">
        <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
          <div>
            <p className="inline-flex items-center gap-2 font-mono text-label uppercase tracking-[0.14em] opacity-60">
              <TrendingUp className="size-3.5" aria-hidden />
              AI Visibility
            </p>
            {referral ? (
              <>
                <p className="mt-2 font-display text-h2 font-bold">{referral.visits} AI-verwijzingen</p>
                <p className="mt-1 text-copy text-accent-bright">
                  +{referral.trendPct}% t.o.v. vorige periode
                  {referral.demo ? " · demodata" : ""}
                </p>
              </>
            ) : (
              <>
                <p className="mt-2 font-display text-h2 font-bold">Nog geen meting</p>
                <p className="mt-1 text-copy opacity-75">Leg tien commerciële vragen vast en doe een nulmeting.</p>
              </>
            )}
          </div>
          <Button href="/app/visibility" variant="inverse" className="shrink-0">
            Naar AI Visibility
            <ArrowRight className="size-4" aria-hidden />
          </Button>
        </div>
      </Card>

      {/* 5 — Hierna: lichter dan het bovenstaande, want het is een suggestie. */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <div>
            <h2 className="font-display text-h3 font-bold">Hierna</h2>
            <p className="mt-0.5 text-copy text-fg-subtle">Op basis van je interesses en wat je al hebt gedaan.</p>
          </div>
          <Link href="/app/learn" className="text-copy text-accent-text underline underline-offset-4">
            Alle cursussen
          </Link>
        </div>
        {recommended.length === 0 ? (
          <EmptyState
            className="mt-4"
            title="Je hebt alles al in beeld"
            body="Je bent ingeschreven voor alle cursussen die bij je profiel passen. Verfijn je interesses om andere suggesties te krijgen."
            action={
              <Button href="/app/profile" variant="secondary" size="sm">
                Interesses aanpassen
              </Button>
            }
          />
        ) : (
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {recommended.map((c) => (
              <li key={c.slug} className="min-w-0">
                <Card as={Link} href={`/app/courses/${c.slug}`} variant="outline" padding="sm" className="flex h-full min-w-0 items-center gap-4 transition-colors hover:border-line-strong">
                  <CourseVisual slug={c.slug} className="size-12 shrink-0" />
                  <span className="min-w-0">
                    <span className="block truncate text-copy font-semibold">{c.title}</span>
                    <span className="mt-0.5 block text-copy text-fg-subtle">Je bouwt: {c.builds}</span>
                  </span>
                </Card>
              </li>
            ))}
          </ul>
        )}
      </section>

      {(bookmarks.length > 0 || badgesEarned.length > 0) && (
        <section className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-6 text-copy">
          {bookmarks.length > 0 && (
            <Link href="/app/bookmarks" className="inline-flex items-center gap-2 text-fg-muted transition-colors hover:text-fg">
              <Bookmark className="size-4" aria-hidden />
              {bookmarks.length} opgeslagen
            </Link>
          )}
          {badgesEarned.length > 0 && (
            <span className="inline-flex flex-wrap items-center gap-2 text-fg-muted">
              <Award className="size-4" aria-hidden />
              {badgesEarned.slice(0, 3).map((b) => (
                <Badge key={b.slug} tone="accent">
                  {getBadge(b.slug)?.name ?? b.slug}
                </Badge>
              ))}
              <Link href="/app/achievements" className="text-accent-text underline underline-offset-4">
                Alles
              </Link>
            </span>
          )}
        </section>
      )}
    </div>
  );
}
