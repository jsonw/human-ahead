import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Award, Bookmark, CheckCircle2, Circle, Flame, Hammer, Sparkles, TrendingUp } from "lucide-react";
import { MiniScene } from "@/components/brand/MiniScene";
import { DemoTour } from "@/components/learn/DemoTour";
import { WeeklyGoalPicker } from "@/components/learn/WeeklyGoalPicker";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/Nav";
import { ProgressRing } from "@/components/ui/Progress";
import { getCourse } from "@/content/courses";
import { courseStyle } from "@/content/hues";
import { getBadge } from "@/content/gamification";
import { courseMini } from "@/content/mini-scenes";
import { levelInfo, nextLesson, percentDone, recommendNext, streakFrom, weekLessons } from "@/lib/learning";
import { getEntitlements } from "@/lib/entitlements";
import { requireSession } from "@/lib/session";
import { formatNumber } from "@/lib/utils";

export const metadata: Metadata = { title: "Vandaag", robots: { index: false } };

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "Goedemorgen";
  if (h < 18) return "Goedemiddag";
  return "Goedenavond";
}

/** Sectielabel binnen het dashboard: het kopje-patroon, altijd op dezelfde plek. */
function Label({ icon: Icon, children }: { icon?: React.ComponentType<{ className?: string }>; children: ReactNode }) {
  return (
    <p className="eyebrow inline-flex items-center gap-2">
      {Icon && <Icon className="size-3.5" aria-hidden />}
      {children}
    </p>
  );
}

/** Sectiekop: eyebrow plus h2, zonder gekleurde streep. */
function SectionTitle({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
  return (
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-1 font-display text-h2 font-semibold">{children}</h2>
    </div>
  );
}

/** Chip in `surface`: mono-kapitalen, pill. Voor badges en tellers. */
function Chip({ children, href }: { children: ReactNode; href?: string }) {
  const cls = "surface inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-label uppercase tracking-[0.08em] text-fg-muted";
  if (href) {
    return (
      <Link href={href} className={`${cls} transition-colors hover:border-line-strong hover:text-fg`}>
        {children}
      </Link>
    );
  }
  return <span className={cls}>{children}</span>;
}

/** Ring en matrix in de inkt van het cursuspigment; zonder cursus in de contour. */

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
  // Staat de volgende les achter Ahead, dan zegt het blok dat eerlijk en gaat de knop naar afrekenen.
  const ent = getEntitlements(profile);
  const nextLocked = Boolean(currentNext && !ent.canAccessCourse(currentNext));

  const streak = streakFrom(activity);
  const thisWeek = weekLessons(activity);
  const goal = profile?.weeklyGoal ?? 3;
  const weekPct = Math.min(100, Math.round((thisWeek / goal) * 100));
  const weekStyle: CSSProperties = current ? courseStyle(current.course.slug) : ({ "--hue-ink": "var(--edge)" } as CSSProperties);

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
        <header className="min-w-0">
          <p className="eyebrow mb-3">Welkom bij Human Ahead</p>
          <h1 className="font-display text-[2.375rem] font-semibold leading-[1.05] tracking-[-0.03em] [overflow-wrap:anywhere] sm:text-display">
            {greeting()}, {firstName}. Hier begin je.
          </h1>
          <p className="mt-4 max-w-2xl text-lead text-fg-muted">
            Ontdek eerst waar AI voor jouw bedrijf het meeste verschil kan maken, of begin direct met de eerste cursus. De eerste lessen zijn gratis.
          </p>
        </header>

        <section style={courseStyle("ai-voor-ondernemers")} className="tile mt-8 overflow-hidden p-6 sm:p-8">
          <Label>Aanbevolen start</Label>
          <div className="mt-3 grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
            <div>
              <h2 className="font-display text-h2 font-semibold">AI voor ondernemers</h2>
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
            <MiniScene items={courseMini("ai-voor-ondernemers")} className="hidden w-36 sm:block" />
          </div>
        </section>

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
    <div className="space-y-10">
      {isDemo && <DemoTour initiallyOpen={params.tour === "1"} />}

      {/* Eén kolom, van boven naar beneden in volgorde van belang. Geen
          panelen naast elkaar: die lazen als een derde kolom naast de
          navigatie en maakten het scherm druk. Kleur scheidt de blokken,
          niet een rand om elk blok heen. */}
      <header className="min-w-0">
        <h1 className="font-display text-[2.375rem] font-semibold leading-[1.05] tracking-[-0.03em] [overflow-wrap:anywhere] sm:text-display">
          {greeting()}, {firstName}.
        </h1>
        <p className="mt-3 max-w-2xl text-lead text-fg-muted">Waar wil je vandaag mee verder?</p>
      </header>

      {/* 1 — Verdergaan: het grootste blok, in het pigment van de cursus. */}
      {current && currentNext ? (
        <section style={courseStyle(current.course.slug)} className="tile overflow-hidden">
          <div className="grid gap-6 p-7 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-8 sm:p-9">
            <ProgressRing value={percentDone(current.course, currentDone)} size={84} stroke={7} />
            <div className="min-w-0">
              <Label>Verdergaan</Label>
              <h2 className="mt-2 font-display text-h1 font-semibold">{current.course.title}</h2>
              <p className="mt-3 text-lead text-fg-muted">
                {nextLocked ? (
                  <>Je gratis lessen zitten erop. Met Ahead ga je verder met <span className="text-fg">{currentNext.title}</span>.</>
                ) : (
                  <>
                    {currentNext.moduleTitle} · <span className="text-fg">{currentNext.title}</span>
                  </>
                )}
              </p>
              <p className="mt-1 text-copy text-fg-muted sm:hidden">{percentDone(current.course, currentDone)}% afgerond</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href={nextLocked ? `/app/billing?plan=ahead&interval=yearly&from=${encodeURIComponent(`/app/courses/${current.course.slug}/${currentNext.slug}`)}` : `/app/courses/${current.course.slug}/${currentNext.slug}`} size="lg">
                  {nextLocked ? "Word Ahead en ga verder" : "Ga verder"}
                  <ArrowRight className="size-4" aria-hidden />
                </Button>
                <Button href={`/app/courses/${current.course.slug}`} variant="ghost">
                  Alle modules
                </Button>
              </div>
            </div>
            <MiniScene items={courseMini(current.course.slug)} className="hidden w-44 lg:block" />
          </div>
        </section>
      ) : (
        <section className="surface-quiet overflow-hidden p-9">
          <Label>Verdergaan</Label>
          <h2 className="mt-2 font-display text-h1 font-semibold">Alles afgerond. Kies je volgende cursus.</h2>
          <div className="mt-6">
            <Button href="/app/learn" size="lg">
              Naar de cursussen
              <ArrowRight className="size-4" aria-hidden />
            </Button>
          </div>
        </section>
      )}

      {/* 2 — Uitvoeren: de ene taak van vandaag, met wat er al staat eronder. */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <SectionTitle eyebrow="Wat je bouwt">Uitvoeren</SectionTitle>
          <Link href="/app/growth" className="text-copy text-accent-text underline underline-offset-4">
            Alles over je groei
          </Link>
        </div>

        {todayTask ? (
          <Card variant="card" padding="md" className="mt-5">
            <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
              <div className="min-w-0">
                <Label icon={Hammer}>Vandaag</Label>
                <p className="mt-2 font-display text-h3 font-semibold">{todayTask.title}</p>
                <p className="mt-1 text-copy text-fg-subtle">
                  {getCourse(todayTask.courseSlug)?.builds} · {doneTasks.filter((t) => t.courseSlug === todayTask.courseSlug).length} van{" "}
                  {tasks.filter((t) => t.courseSlug === todayTask.courseSlug).length} af
                </p>
              </div>
              <Button href="/app/execute" variant="secondary" className="shrink-0">
                Naar uitvoeren
                <ArrowRight className="size-4" aria-hidden />
              </Button>
            </div>

            {tasks.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-5 text-copy">
                {doneTasks.slice(0, 3).map((t) => (
                  <li key={t.id} className="inline-flex items-center gap-2 text-fg-muted">
                    <CheckCircle2 className="size-4 shrink-0 text-ok" aria-hidden />
                    {t.title}
                  </li>
                ))}
                {openTasks.slice(1, 3).map((t) => (
                  <li key={t.id} className="inline-flex items-center gap-2 text-fg-subtle">
                    <Circle className="size-4 shrink-0 opacity-50" aria-hidden />
                    {t.title}
                  </li>
                ))}
              </ul>
            )}
          </Card>
        ) : (
          <EmptyState
            className="mt-5"
            icon={Hammer}
            title="Geen open taak"
            body="Je volgende eindproject maakt nieuwe implementatietaken aan."
            action={
              <Button href="/app/learn" variant="secondary" size="sm">
                Kies een cursus
              </Button>
            }
          />
        )}
      </section>

      {/* 3 — Je week: één liggende strook in plaats van een paneel ernaast.
          Ring en 28-dagenmatrix in de inkt van het cursuspigment op `--line`. */}
      <section style={weekStyle}>
        <SectionTitle eyebrow="Voortgang">Je week</SectionTitle>
        <div className="surface mt-5 p-6">
          <div className="flex flex-wrap items-center gap-x-10 gap-y-6">
            <div className="flex items-center gap-4">
              <ProgressRing value={weekPct} size={60} stroke={6} />
              <div>
                <p className="font-display text-h3 font-semibold">
                  {thisWeek} van {goal} lessen
                </p>
                <p className="text-copy text-fg-muted">{thisWeek >= goal ? "Weekdoel gehaald. Mooi bezig." : `Nog ${goal - thisWeek} ${goal - thisWeek === 1 ? "les" : "lessen"} voor je weekdoel (+50 XP).`}</p>
              </div>
            </div>

            <div className="flex items-center gap-6 text-copy">
              <span className="inline-flex items-center gap-2">
                <Flame className="size-4 text-error" aria-hidden />
                {streak} {streak === 1 ? "dag" : "dagen"} op rij
              </span>
              <span className="inline-flex min-w-[14rem] flex-col gap-1.5 text-fg-muted">
                <span className="inline-flex items-center gap-2">
                  <Sparkles className="size-4 text-fg-muted" aria-hidden />
                  <span className="font-mono tabular-nums text-fg">{formatNumber(level.xp)} XP</span> · {level.current.name}
                </span>
                {level.next && (
                  <>
                    <span className="h-1.5 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuenow={level.progress} aria-valuemin={0} aria-valuemax={100} aria-label={`Op weg naar ${level.next.name}`}>
                      <span className="block h-full rounded-full bg-[var(--hue-ink)]" style={{ width: `${level.progress}%` }} />
                    </span>
                    <span className="text-[13px]">Nog {formatNumber(level.next.minXp - level.xp)} XP tot {level.next.name}</span>
                  </>
                )}
              </span>
            </div>

            <div className="ml-auto flex flex-wrap items-center gap-x-8 gap-y-4">
              <div>
                <p className="eyebrow mb-2">Afgelopen 28 dagen</p>
                <div
                  className="grid grid-flow-col grid-rows-2 gap-1"
                  role="img"
                  aria-label={`Activiteit afgelopen 28 dagen: ${days.filter((d) => d.active).length} actieve dagen`}
                >
                  {days.map((d) => (
                    <span key={d.key} title={d.key} className={d.active ? "size-3 rounded-[3px] bg-[var(--hue-ink)]" : "size-3 rounded-[3px] bg-line"} />
                  ))}
                </div>
              </div>
              <WeeklyGoalPicker current={goal} />
            </div>
          </div>
        </div>
      </section>

      {/* 4 — AI Visibility: het enige donkere vlak op de pagina. De trend
          staat in `--ok-soft`: de lichte variant van ok, zodat hij op het
          inktvlak in beide thema's leesbaar blijft. */}
      <section className="surface-inverse p-7 sm:p-9">
        <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
          <div>
            <p className="eyebrow inline-flex items-center gap-2 text-fg-inverse/70">
              <TrendingUp className="size-3.5" aria-hidden />
              AI Visibility
            </p>
            {referral ? (
              <>
                <p className="mt-2 font-display text-h1 font-semibold">{referral.visits} AI-verwijzingen</p>
                <p className="mt-1 font-mono text-copy tabular-nums text-ok-soft">
                  +{referral.trendPct}% t.o.v. vorige periode
                  {referral.demo ? " · demodata" : ""}
                </p>
              </>
            ) : (
              <>
                <p className="mt-2 font-display text-h1 font-semibold">Nog geen meting</p>
                <p className="mt-1 text-copy text-fg-inverse/75">Leg tien commerciële vragen vast en doe een nulmeting.</p>
              </>
            )}
          </div>
          <Button href="/app/visibility" variant="inverse" className="shrink-0">
            Naar AI Visibility
            <ArrowRight className="size-4" aria-hidden />
          </Button>
        </div>
      </section>

      {/* 5 — Hierna: een suggestie, dus lichter dan al het bovenstaande. */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
          <div>
            <SectionTitle eyebrow="Aanbevolen">Hierna</SectionTitle>
            <p className="mt-2 text-copy text-fg-subtle">Op basis van je interesses en wat je al hebt gedaan.</p>
          </div>
          <Link href="/app/learn" className="text-copy text-accent-text underline underline-offset-4">
            Alle cursussen
          </Link>
        </div>
        {recommended.length === 0 ? (
          <EmptyState
            className="mt-5"
            title="Je hebt alles al in beeld"
            body="Je bent ingeschreven voor alle cursussen die bij je profiel passen. Verfijn je interesses om andere suggesties te krijgen."
            action={
              <Button href="/app/profile" variant="secondary" size="sm">
                Interesses aanpassen
              </Button>
            }
          />
        ) : (
          <ul className="mt-5 grid gap-4 sm:grid-cols-3">
            {recommended.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/app/courses/${c.slug}`}
                  style={courseStyle(c.slug)}
                  className="tile flex h-full flex-col gap-4 p-5 transition-colors hover:border-[var(--hue-ink)]"
                >
                  <MiniScene items={courseMini(c.slug)} className="w-28" />
                  <span className="min-w-0">
                    <span className="block font-display text-h3 font-semibold">{c.title}</span>
                    <span className="mt-1 block text-copy text-fg-muted">Je bouwt: {c.builds}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      {(bookmarks.length > 0 || badgesEarned.length > 0) && (
        <section className="flex flex-wrap items-center gap-2 border-t border-line pt-6">
          {bookmarks.length > 0 && (
            <Chip href="/app/bookmarks">
              <Bookmark className="size-3.5" aria-hidden />
              {bookmarks.length} opgeslagen
            </Chip>
          )}
          {badgesEarned.length > 0 && (
            <>
              {badgesEarned.slice(0, 3).map((b) => (
                <Chip key={b.slug}>
                  <Award className="size-3.5" aria-hidden />
                  {getBadge(b.slug)?.name ?? b.slug}
                </Chip>
              ))}
              <Link href="/app/achievements" className="ml-2 text-copy text-accent-text underline underline-offset-4">
                Alles
              </Link>
            </>
          )}
        </section>
      )}
    </div>
  );
}
