import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Download, Lock } from "lucide-react";
import { BadgeIcon } from "@/components/learn/BadgeIcon";
import { CredentialBadge, type BadgeState } from "@/components/credentials/CredentialBadge";
import { ProgressBar } from "@/components/ui/Progress";
import { Button } from "@/components/ui/Button";
import { badges } from "@/content/gamification";
import { credentials, KIND_LABEL, KIND_MEANING, progressToward, type CredentialDef, type CredentialKind } from "@/content/credentials";
import { publishedCourses } from "@/content/courses";
import { learningPaths } from "@/content/paths";
import { levelInfo } from "@/lib/learning";
import { requireSession } from "@/lib/session";
import { getEntitlements } from "@/lib/entitlements";
import { flatLessons } from "@/content/courses";
import { workMarkdown } from "@/content/work/export";
import { ResourceList } from "@/components/learn/ResourceList";
import type { Certificate } from "@/lib/repo/types";
import { cn, formatDate, formatNumber } from "@/lib/utils";

export const metadata: Metadata = { title: "Prestaties", robots: { index: false } };

/**
 * Prestaties (docs/human-ahead/achievement-design-system.md). Bewijzen eerst: wat je hebt
 * afgerond of laten zien, controleerbaar en deelbaar. Mijlpalen daarna, klein en uitdrukkelijk
 * geen kwalificatie. Voortgang alleen waar die je helpt een volgende stap te zetten.
 */
const RANK: Record<CredentialKind, number> = { project: 4, path: 3, assessed: 2, completion: 1 };

export default async function AchievementsPage() {
  const session = await requireSession("/app/achievements");
  const { repo } = session;
  const paid = getEntitlements(session.profile).paid;
  const [earnedBadges, xp, certs, done, passedQuizzes] = await Promise.all([repo.getBadges(), repo.getTotalXp(), repo.getCertificates(), repo.getProgressMap(), repo.getPassedQuizzes()]);
  const level = levelInfo(xp);
  const progress = { done, passedQuizzes };
  const held = new Map<string, Certificate>(certs.map((c) => [`${c.courseSlug}:${c.kind}`, c]));
  const badgeMap = new Map(earnedBadges.map((b) => [b.slug, b.earnedAt]));

  const stateOf = (d: CredentialDef): { state: BadgeState; ratio: number } => {
    const c = held.get(d.id);
    if (c) return { state: c.revokedAt ? "revoked" : "earned", ratio: 1 };
    if (!d.available) return { state: "locked", ratio: 0 };
    const p = progressToward(d, progress);
    const sum = p.steps.reduce((n, s) => n + s.total, 0);
    const got = p.steps.reduce((n, s) => n + s.done, 0);
    return { state: got > 0 ? "progress" : "available", ratio: sum ? got / sum : 0 };
  };

  const valid = certs.filter((c) => !c.revokedAt);
  const featured = [...valid].sort((a, b) => RANK[b.kind] - RANK[a.kind] || b.issuedAt.localeCompare(a.issuedAt))[0] ?? null;
  const featuredDef = featured ? credentials.find((d) => d.id === `${featured.courseSlug}:${featured.kind}`) ?? null : null;
  // Volgende stap: het beschikbare bewijs waar je het dichtst bij bent.
  const next = credentials
    .filter((d) => d.available && !held.has(d.id))
    .map((d) => ({ d, ...stateOf(d) }))
    .filter((x) => x.ratio > 0)
    .sort((a, b) => b.ratio - a.ratio)[0];

  // Ontgrendeld (feedback 01-12-2026): per afgeronde les het werkstuk als bestand, en het materiaal van
  // een cursus zodra je daar een module hebt afgerond. Waarvoor het dient, staat erbij.
  const unlocked = publishedCourses
    .map((c) => {
      const got = done.get(c.slug) ?? new Set<string>();
      const works = flatLessons(c)
        .filter((l) => got.has(l.slug) && l.scene)
        .flatMap((l) => {
          const f = workMarkdown(l.scene!);
          return f ? [{ lesson: l.title, title: f.title, href: `/app/werkstuk/${l.scene}` }] : [];
        });
      const moduleDone = c.modules.some((m) => m.lessons.length > 0 && m.lessons.every((l) => got.has(l.slug)));
      return { course: c, works, resources: moduleDone ? (c.resources ?? []) : [] };
    })
    .filter((u) => u.works.length > 0 || u.resources.length > 0);

  return (
    <div className="space-y-12">
      <header>
        <p className="eyebrow">Prestaties</p>
        <h1 className="mt-2 font-display text-h1 font-semibold leading-[1.1] tracking-[-0.02em]">Wat je hebt laten zien</h1>
        <p className="mt-2 max-w-2xl text-lead text-fg-muted">Bewijzen zijn controleerbaar en deelbaar: iedereen met de link kan zien wat je hebt afgerond of getoetst. Mijlpalen houden je op gang, maar zijn geen kwalificatie.</p>
        <p className="mt-4 flex flex-wrap gap-2 text-[13.5px]">
          <span className="rounded-full bg-bg-inverse px-3 py-1 text-fg-inverse">{valid.length} {valid.length === 1 ? "bewijs" : "bewijzen"}</span>
          <span className="rounded-full px-3 py-1 bg-bg-muted">{earnedBadges.length} mijlpalen</span>
          <span className="rounded-full px-3 py-1 bg-bg-muted">Niveau {level.current.name}</span>
        </p>
      </header>

      {/* Uitgelicht: je belangrijkste bewijs, of het bewijs waar je het dichtst bij bent. */}
      {featured && featuredDef ? (
        <section className="surface-raised grid gap-8 p-6 sm:p-9 md:grid-cols-[auto_minmax(0,1fr)] md:items-center" aria-labelledby="featured">
          <CredentialBadge kind={featured.kind} subject={featured.kind === "path" ? undefined : featured.courseSlug} size={168} className="justify-self-center" title={`Badge: ${KIND_LABEL[featured.kind]}`} />
          <div className="min-w-0">
            <p className="eyebrow">Uitgelicht · {KIND_LABEL[featured.kind]}</p>
            <h2 id="featured" className="mt-2 font-display text-[1.9rem] font-semibold leading-tight">{featuredDef.title}</h2>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-fg-muted">{KIND_MEANING[featured.kind]}</p>
            <p className="mt-3 text-[14px] text-fg-muted">Uitgereikt {formatDate(featured.issuedAt)} · ID <span className="font-mono">{featured.verificationCode}</span></p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href={`/verify/${featured.verificationCode}`}>
                <BadgeCheck className="size-4" aria-hidden /> Bekijken en delen
              </Button>
              {/* Gewone link: een pdf-route hoort niet vooraf geladen te worden. */}
              <a href={`/verify/${featured.verificationCode}/certificaat`} className="inline-flex h-11 items-center rounded-[10px] bg-bg-elevated px-5 text-copy font-medium text-fg hover:bg-bg-muted">
                Certificaat (pdf)
              </a>
            </div>
            {!featured.public && <p className="mt-3 text-[13px] text-fg-muted">Dit bewijs is privé. De link werkt pas als je het openbaar maakt in je instellingen.</p>}
          </div>
        </section>
      ) : (
        <section className="surface p-6 sm:p-8">
          <p className="eyebrow">Je eerste bewijs</p>
          <h2 className="mt-2 font-display text-h2 font-semibold">Rond een cursus af voor je eerste controleerbare bewijs</h2>
          <p className="mt-2 max-w-xl text-copy text-fg-muted">Elke afgeronde cursus levert een bewijs op dat je kunt delen. Haal je ook alle modulequizzen, dan krijg je het bewijs &ldquo;Kennis getoetst&rdquo;.</p>
        </section>
      )}

      {next && (
        <section className="flex flex-col gap-4 rounded-[14px] bg-bg-elevated p-5 sm:flex-row sm:items-center" aria-labelledby="next">
          <CredentialBadge kind={next.d.kind} subject={next.d.kind === "path" ? undefined : next.d.subject} state="progress" progress={next.ratio} size={72} />
          <div className="min-w-0 flex-1">
            <p className="eyebrow">Volgende stap</p>
            <h2 id="next" className="font-display text-[18px] font-semibold">{KIND_LABEL[next.d.kind]}: {next.d.title}</h2>
            <p className="text-[14px] text-fg-muted">{progressToward(next.d, progress).steps.map((s) => `${s.label}: ${s.done} van ${s.total}`).join(" · ")}</p>
          </div>
          <Button href={next.d.kind === "path" ? `/app/paths/${next.d.subject}` : `/app/courses/${next.d.subject}`}>
            Ga verder <ArrowRight className="size-4" aria-hidden />
          </Button>
        </section>
      )}

      {/* Bewijzen per cursus: drie soorten naast elkaar, zodat het verschil zichtbaar is. */}
      <section aria-labelledby="per-cursus">
        <h2 id="per-cursus" className="font-display text-h2 font-semibold">Bewijzen per cursus</h2>
        <p className="mt-1 max-w-2xl text-[14.5px] text-fg-muted">
          <strong className="text-fg">Cursus afgerond</strong> zegt dat je alle lessen deed. <strong className="text-fg">Kennis getoetst</strong> vraagt ook alle modulequizzen. <strong className="text-fg">Toegepast project</strong> vraagt een beoordeling door een mens en komt binnenkort.
        </p>
        <ul className="mt-6 grid gap-4 lg:grid-cols-2">
          {publishedCourses.map((course) => {
            const defs = credentials.filter((d) => d.subject === course.slug);
            return (
              <li key={course.slug} className="surface p-5" data-course-credentials={course.slug}>
                <h3 className="font-display text-[17px] font-semibold leading-snug">{course.title}</h3>
                <ul className="mt-4 grid grid-cols-3 gap-3">
                  {defs.map((d) => {
                    const { state, ratio } = stateOf(d);
                    const c = held.get(d.id);
                    const p = progressToward(d, progress);
                    return (
                      <li key={d.id} className="flex flex-col items-center text-center" data-credential={d.id} data-state={state}>
                        <CredentialBadge kind={d.kind} subject={course.slug} state={state} progress={ratio} size={84} />
                        <p className="mt-2 text-[12.5px] font-semibold leading-tight">{KIND_LABEL[d.kind]}</p>
                        <p className="mt-0.5 text-[12px] leading-snug text-fg-muted">
                          {state === "earned" && c ? (
                            <Link href={`/verify/${c.verificationCode}`} className="font-medium text-fg underline underline-offset-4">Bekijken</Link>
                          ) : state === "revoked" ? (
                            "Ingetrokken"
                          ) : state === "locked" ? (
                            <span className="inline-flex items-center gap-1"><Lock className="size-3" aria-hidden />Binnenkort</span>
                          ) : (
                            p.steps.map((s) => `${s.done}/${s.total}`).join(" · ")
                          )}
                        </p>
                      </li>
                    );
                  })}
                </ul>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="ontgrendeld-titel" id="ontgrendeld" className="scroll-mt-24">
        <h2 id="ontgrendeld-titel" className="font-display text-h2 font-semibold">Ontgrendeld materiaal</h2>
        <p className="mt-2 max-w-2xl text-copy text-fg-muted">Wat je in je lessen hebt gemaakt, en het materiaal van een cursus zodra je er een module hebt afgerond. Download het en pas het aan op je eigen bedrijf.</p>
        {unlocked.length === 0 ? (
          <p className="mt-5 rounded-[14px] bg-bg-elevated p-5 text-copy text-fg-muted">Nog niets. Rond je eerste les af met de korte quiz; dan staat het werkstuk van die les hier.</p>
        ) : (
          <div className="mt-6 space-y-6">
            {unlocked.map((u) => (
              <article key={u.course.slug} className="rounded-[14px] bg-bg-elevated p-5 sm:p-6" data-unlocked-course={u.course.slug}>
                <h3 className="font-display text-[19px] font-semibold">{u.course.title}</h3>
                {u.works.length > 0 && (
                  <>
                    <p className="mt-3 text-[13.5px] font-semibold text-fg-muted">Werkstukken uit afgeronde lessen</p>
                    <ul className="mt-2 divide-y divide-line">
                      {u.works.map((w) => (
                        <li key={w.href} className="flex flex-col gap-2 py-2.5 sm:flex-row sm:items-center">
                          <div className="min-w-0 flex-1">
                            <p className="font-medium leading-snug">{w.title}</p>
                            <p className="text-[13px] text-fg-muted">Uit de les: {w.lesson}</p>
                          </div>
                          <a href={w.href} download className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[8px] bg-bg-muted px-3 text-[13px] font-medium text-fg">
                            <Download className="size-3.5" aria-hidden />
                            Download (.md)
                          </a>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                {u.resources.length > 0 && (
                  <>
                    <p className="mb-2 mt-4 text-[13.5px] font-semibold text-fg-muted">Materiaal bij deze cursus</p>
                    <ResourceList resources={u.resources} paid={paid} compact />
                  </>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      <section aria-labelledby="routes">
        <h2 id="routes" className="font-display text-h2 font-semibold">Leerroutes</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {learningPaths.map((path) => {
            const d = credentials.find((x) => x.id === `${path.slug}:path`)!;
            const { state, ratio } = stateOf(d);
            const c = held.get(d.id);
            const p = progressToward(d, progress);
            return (
              <li key={path.slug} className="surface flex items-center gap-4 p-4" data-credential={d.id} data-state={state}>
                <CredentialBadge kind="path" hue="lavender" state={state} progress={ratio} size={72} />
                <div className="min-w-0">
                  <p className="font-display text-[16px] font-semibold leading-tight">{path.title}</p>
                  <p className="text-[13px] text-fg-muted">{p.steps[0] ? `${p.steps[0].done} van ${p.steps[0].total} cursussen` : ""}</p>
                  {c && !c.revokedAt && <Link href={`/verify/${c.verificationCode}`} className="text-[13px] font-medium underline underline-offset-4">Bekijken</Link>}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Mijlpalen: klein, voor je eigen motivatie. */}
      <section aria-labelledby="mijlpalen">
        <h2 id="mijlpalen" className="font-display text-h3 font-semibold">Mijlpalen</h2>
        <p className="mt-1 text-[14px] text-fg-muted">Voor je eigen motivatie. Deze zijn niet openbaar en geen kwalificatie.</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {badges
            .filter((b) => b.rule.kind !== "course-complete" && b.rule.kind !== "all-courses")
            .map((b) => {
              const at = badgeMap.get(b.slug);
              return (
                <li key={b.slug} className={cn("flex items-center gap-3 rounded-[12px] bg-bg-elevated p-3", !at && "opacity-70")}>
                  <BadgeIcon slug={b.slug} earned={Boolean(at)} />
                  <div className="min-w-0">
                    <p className="text-[14px] font-semibold">{b.name}</p>
                    <p className="text-[12.5px] text-fg-muted">{at ? `Behaald ${formatDate(at)}` : b.description}</p>
                  </div>
                </li>
              );
            })}
        </ul>
        <div className="mt-6 max-w-xl">
          <div className="flex items-end justify-between gap-3 text-[14px]">
            <p>
              <span className="font-semibold">Niveau {level.current.name}</span> <span className="text-fg-muted">· {formatNumber(level.xp)} XP</span>
            </p>
            {level.next && <p className="text-fg-muted">Nog {formatNumber(level.next.minXp - level.xp)} XP tot {level.next.name}</p>}
          </div>
          <div className="mt-2"><ProgressBar value={level.progress} label="Voortgang naar volgend niveau" /></div>
        </div>
      </section>
    </div>
  );
}
