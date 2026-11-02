import type { Metadata } from "next";
import { ogImage } from "@/lib/og";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Check, Clock, Download, Layers, Lock, PlayCircle, Sparkles, Target, Unlock, Video } from "lucide-react";
import { CourseVisual } from "@/components/brand/CourseVisual";
import { CtaBand } from "@/components/marketing/CtaBand";
import { Badge, Eyebrow } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { getPlan, yearlyAsMonthly } from "@/config/pricing";
import { site } from "@/config/site";
import {
  CATEGORY_LABEL,
  LESSON_KIND_LABEL,
  LEVEL_LABEL,
  getCourse,
  handsOnShare,
  lessonCount,
  publishedCourses,
  quizCount,
  totalMinutes,
  videoCount,
} from "@/content/courses";
import { learningPaths } from "@/content/paths";
import { JsonLd, breadcrumbLd, courseLd } from "@/lib/seo";
import { formatDate, formatEuro } from "@/lib/utils";

export function generateStaticParams() {
  return publishedCourses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return { title: "Cursus niet gevonden" };
  return {
    title: course.title,
    description: `${course.outcome} Je bouwt: ${course.builds}.`,
    alternates: { canonical: `/courses/${course.slug}` },
    openGraph: { title: course.title, description: course.outcome, images: [{ url: ogImage({ title: course.title, sub: course.outcome, kind: "course" }), width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", images: [ogImage({ title: course.title, kind: "course" })] },
  };
}

export default async function CoursePage({ params }: PageProps<"/courses/[slug]">) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course || course.status !== "published") notFound();

  const ahead = getPlan("ahead");
  const perMonth = yearlyAsMonthly(ahead);
  const inPaths = learningPaths.filter((p) => p.courses.includes(course.slug));
  const related = publishedCourses.filter((c) => c.slug !== course.slug && (c.category === course.category || inPaths.some((p) => p.courses.includes(c.slug)))).slice(0, 3);
  const freeCount = course.modules.reduce((n, m) => n + m.lessons.filter((l) => l.free).length, 0);

  return (
    <>
      <JsonLd data={[courseLd(course), breadcrumbLd([{ name: "Home", path: "/" }, { name: "Cursussen", path: "/courses" }, { name: course.title, path: `/courses/${course.slug}` }])]} />

      {/* Hero */}
      <Section className="pb-12 pt-12 sm:pt-16">
        <nav aria-label="Kruimelpad" className="mb-8 text-sm text-fg-subtle">
          <Link href="/courses" className="hover:text-fg">
            Cursussen
          </Link>
          <span aria-hidden className="mx-2">
            /
          </span>
          <span className="text-fg-muted">{CATEGORY_LABEL[course.category]}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <Reveal>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-fg-subtle">Cursus {String(course.number).padStart(2, "0")}</span>
              <Badge tone="neutral">{CATEGORY_LABEL[course.category]}</Badge>
              <Badge tone="outline">{LEVEL_LABEL[course.level]}</Badge>
              {course.flagship && (
                <Badge tone="accent">
                  <Sparkles className="size-3" aria-hidden />
                  Flagship
                </Badge>
              )}
            </div>
            <h1 className="mt-5 text-4xl font-bold leading-[1.05] sm:text-5xl">{course.title}</h1>
            <p className="mt-3 font-display text-lg font-medium text-fg-muted">{course.subtitle}</p>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-fg">{course.outcome}</p>
            <details className="mt-4 max-w-2xl text-sm text-fg-muted [&_summary::-webkit-details-marker]:hidden">
              <summary className="cursor-pointer text-accent-text underline underline-offset-4">Lees meer over de cursus</summary>
              <p className="mt-3 text-base leading-relaxed">{course.description}</p>
            </details>

            <dl className="mt-9 grid grid-cols-2 gap-5 sm:grid-cols-4">
              {[
                { term: "Tijd", value: course.hours, icon: Clock },
                { term: "Modules", value: `${course.modules.length}`, icon: Layers },
                { term: "Lessen", value: `${lessonCount(course)}`, icon: BookOpen },
                { term: "Video's", value: `${videoCount(course)}`, icon: Video },
              ].map((item) => (
                <div key={item.term} className="border-l border-line pl-4">
                  <dt className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-fg-subtle">
                    <item.icon className="size-3.5" aria-hidden />
                    {item.term}
                  </dt>
                  <dd className="mt-1 font-display text-lg font-bold">{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={120}>
            <aside className="sticky top-24 rounded-xl border border-line bg-bg-elevated p-7 shadow-float">
              <CourseVisual slug={course.slug} className="mb-5 size-20" />
              <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle">Je bouwt</p>
              <p className="mt-1.5 font-display text-2xl font-bold">{course.builds}</p>
              <p className="mt-3 text-sm leading-relaxed text-fg-muted">{course.finalProject.description}</p>

              <div className="mt-6 rounded-lg border border-line bg-bg-muted/60 p-4">
                <p className="text-sm font-medium">Inclusief bij Human Ahead Ahead</p>
                <p className="mt-1 text-sm text-fg-muted">
                  {formatEuro(ahead.yearly!)} / jaar voor alle 9 cursussen + Human Ahead tools
                  {perMonth !== null && <span className="text-fg-subtle"> · {formatEuro(perMonth, 2)} per maand</span>}
                </p>
              </div>

              <div className="mt-5 flex flex-col gap-2.5">
                <Button href={`/register?plan=ahead&course=${course.slug}`} size="lg">
                  Krijg toegang
                  <ArrowRight className="size-4" aria-hidden />
                </Button>
                {freeCount > 0 && (
                  <Button href={`#curriculum`} variant="secondary">
                    <Unlock className="size-4" aria-hidden />
                    {freeCount === 1 ? "1 gratis les" : `${freeCount} gratis lessen`}
                  </Button>
                )}
              </div>

              <ul className="mt-6 space-y-2 border-t border-line pt-5 text-sm text-fg-muted">
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-accent-text" aria-hidden />
                  {handsOnShare(course)}% van de tijd zelf doen
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-accent-text" aria-hidden />
                  {quizCount(course)} toetsvragen met uitleg
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-accent-text" aria-hidden />
                  {course.resources.length} templates en checklists
                </li>
                <li className="flex items-center gap-2">
                  <Check className="size-4 text-accent-text" aria-hidden />
                  Certificaat na afronding
                </li>
              </ul>

              <p className="mt-5 text-xs text-fg-subtle">
                Bijgewerkt {formatDate(course.updatedAt)} · Gecontroleerd {formatDate(course.reviewedAt)}
              </p>
            </aside>
          </Reveal>
        </div>
      </Section>

      {/* Outcomes */}
      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Eyebrow>Wat je leert</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-[1.1] sm:text-[2.25rem]">Na afloop kun je dit</h2>
            <ul className="mt-8 space-y-3.5">
              {course.youLearn.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[0.9375rem] text-fg-muted">
                  <Target className="mt-0.5 size-4 shrink-0 text-accent-text" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-10">
            <div>
              <h3 className="font-display text-lg font-bold">Voor wie</h3>
              <ul className="mt-4 space-y-2.5">
                {course.forWho.map((w) => (
                  <li key={w} className="flex items-start gap-3 text-sm text-fg-muted">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent-text" aria-hidden />
                    {w}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold">Wat je vooraf nodig hebt</h3>
              <ul className="mt-4 space-y-2.5">
                {course.prerequisites.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm text-fg-muted">
                    <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-fg-subtle" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Curriculum */}
      <Section id="curriculum">
        <SectionHeading eyebrow="Het programma" title="Module voor module" intro="Precies wat er behandeld wordt, hoe lang het duurt, en welke lessen je gratis kunt lezen." />
        <div className="mt-12 space-y-4">
          {course.modules.map((module, mi) => (
            <Reveal key={module.slug} delay={mi * 50}>
              <details className="group overflow-hidden rounded-xl border border-line bg-bg-elevated [&_summary::-webkit-details-marker]:hidden" open={mi === 0}>
                <summary className="flex cursor-pointer flex-col gap-2 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                  <div>
                    <p className="font-mono text-xs text-fg-subtle">Module {String(mi + 1).padStart(2, "0")}</p>
                    <h3 className="mt-1 text-lg font-bold">{module.title}</h3>
                    <p className="mt-0.5 text-sm text-accent-text">{module.promise}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-bg-muted px-3 py-1.5 font-mono text-xs text-fg-subtle">
                      {module.lessons.length} lessen · {module.lessons.reduce((s, l) => s + l.minutes, 0)} min
                    </span>
                    <span aria-hidden className="grid size-6 place-items-center rounded-full border border-line-strong text-fg-subtle transition-transform group-open:rotate-45">
                      +
                    </span>
                  </div>
                </summary>
                <ol className="divide-y divide-line border-t border-line">
                  {module.lessons.map((lesson, li) => (
                    <li key={lesson.slug} className="flex gap-4 px-6 py-4 sm:px-7">
                      <span className="mt-0.5 font-mono text-xs text-fg-subtle">{String(li + 1).padStart(2, "0")}</span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          {lesson.free ? (
                            <Link href={`/courses/${course.slug}/preview/${lesson.slug}`} className="font-medium text-accent-text underline-offset-4 hover:underline">
                              {lesson.title}
                            </Link>
                          ) : (
                            <span className="font-medium">{lesson.title}</span>
                          )}
                          <Badge tone="neutral">
                            {lesson.video ? <PlayCircle className="size-3" aria-hidden /> : null}
                            {LESSON_KIND_LABEL[lesson.kind]}
                          </Badge>
                          {lesson.free ? (
                            <Badge tone="accent">
                              <Unlock className="size-3" aria-hidden />
                              Gratis
                            </Badge>
                          ) : (
                            <Lock className="size-3.5 text-fg-subtle" aria-label="Alleen voor leden" />
                          )}
                        </div>
                        <p className="mt-1 text-sm text-fg-subtle">{lesson.summary}</p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-fg-subtle">
                        <Clock className="size-3" aria-hidden />
                        {lesson.minutes}
                      </span>
                    </li>
                  ))}
                  {module.quiz && module.quiz.length > 0 && (
                    <li className="flex items-center gap-3 bg-bg-muted/40 px-6 py-3 text-sm text-fg-subtle sm:px-7">
                      <Sparkles className="size-4" aria-hidden />
                      Modulequiz: {module.quiz.length} vragen met uitleg
                    </li>
                  )}
                </ol>
              </details>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Project + resources */}
      <Section tone="muted">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-xl border border-accent/50 bg-bg-elevated p-8">
            <Eyebrow>Eindproject</Eyebrow>
            <h2 className="mt-3 text-2xl font-bold">{course.finalProject.title}</h2>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-muted">{course.finalProject.description}</p>
            <ul className="mt-5 space-y-2">
              {course.finalProject.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2.5 text-sm text-fg-muted">
                  <Check className="mt-0.5 size-4 shrink-0 text-accent-text" aria-hidden />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-line bg-bg-elevated p-8">
            <Eyebrow>Inbegrepen materiaal</Eyebrow>
            <h2 className="mt-3 text-2xl font-bold">Templates en checklists</h2>
            <ul className="mt-5 divide-y divide-line">
              {course.resources.map((r) => (
                <li key={r.title} className="flex items-start gap-3 py-3">
                  <Download className="mt-0.5 size-4 shrink-0 text-fg-subtle" aria-hidden />
                  <div>
                    <p className="text-sm font-medium">{r.title}</p>
                    <p className="text-xs text-fg-subtle">{r.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Author + totals */}
      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-xl border border-line bg-bg-elevated p-7">
            <Eyebrow>Auteur</Eyebrow>
            <p className="mt-3 font-display text-lg font-bold">{site.editorialAuthor.name}</p>
            <p className="mt-2 text-sm leading-relaxed text-fg-muted">{site.editorialAuthor.bio}</p>
            <p className="mt-4 text-xs text-fg-subtle">
              Gepubliceerd {formatDate(course.publishedAt)} · Versie {course.contentVersion}
            </p>
          </div>
          <div className="rounded-xl border border-line bg-bg-elevated p-7">
            <Eyebrow>Verwachte inspanning</Eyebrow>
            <p className="mt-3 font-display text-lg font-bold">
              Ongeveer {Math.round(totalMinutes(course) / 60)} uur, waarvan {handsOnShare(course)}% zelf doen
            </p>
            <p className="mt-2 text-sm leading-relaxed text-fg-muted">
              Verdeeld over {course.modules.length} modules. De meeste leden doen één module per week en bouwen tussendoor aan het eindproject. Bij Ahead houd je toegang zolang je lid bent, dus je eigen tempo is het juiste tempo.
            </p>
          </div>
        </div>
      </Section>

      {related.length > 0 && (
        <Section tone="muted">
          <SectionHeading eyebrow="Verder" title="Past hierbij" />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {related.map((c) => (
              <Link key={c.slug} href={`/courses/${c.slug}`} className="group rounded-lg border border-line bg-bg-elevated p-6 transition-colors hover:border-line-strong">
                <p className="font-mono text-xs text-fg-subtle">{String(c.number).padStart(2, "0")}</p>
                <h3 className="mt-2 font-display text-lg font-bold">{c.title}</h3>
                <p className="mt-1.5 text-sm text-fg-muted">{c.subtitle}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-accent-text transition-transform group-hover:translate-x-0.5">
                  Bekijken
                  <ArrowRight className="size-3.5" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </Section>
      )}

      <CtaBand
        title={`Bouw je eigen ${course.builds}.`}
        body="Inclusief bij Ahead, samen met de andere acht cursussen, alle templates en de tools om te meten wat het oplevert."
        primary={{ label: "Krijg toegang", href: `/register?plan=ahead&course=${course.slug}` }}
        secondary={{ label: "Bekijk membership", href: "/membership" }}
      />
    </>
  );
}
