import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Check, Clock, Download, Layers, Sparkles, Unlock } from "lucide-react";
import { CourseVisual } from "@/components/brand/CourseVisual";
import { Curriculum } from "@/components/learn/Curriculum";
import { CtaBand } from "@/components/marketing/CtaBand";
import { FIRST_LESSON } from "@/components/marketing/funnel";
import { HeroScene } from "@/components/marketing/HeroScene";
import { Badge, Eyebrow, MetaItem, MetaRow } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Breadcrumbs } from "@/components/ui/Nav";
import { Section, SectionHeading } from "@/components/ui/Section";
import { getPlan, yearlyAsMonthly } from "@/config/pricing";
import { site } from "@/config/site";
import { CATEGORY_LABEL, LEVEL_LABEL, getCourse, handsOnShare, lessonCount, publishedCourses, quizCount, totalMinutes } from "@/content/courses";
import { getScene } from "@/content/scenes";
import { learningPaths } from "@/content/paths";
import { ogImage } from "@/lib/og";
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

/**
 * Cursusdetail in twee kolommen: links het verhaal van de cursus in de
 * volgorde waarin iemand beslist (wat levert het op → wat leer je → wat
 * behandelen we → wat bouw je), rechts één meelopende kolom met het
 * eindproduct, de prijs en de enige primaire actie. Het programma staat
 * hoog, omdat dat de vraag is waarop bezoekers afhaken of doorklikken.
 */
export default async function CoursePage({ params }: PageProps<"/courses/[slug]">) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course || course.status !== "published") notFound();

  const ahead = getPlan("ahead");
  const perMonth = yearlyAsMonthly(ahead);
  const inPaths = learningPaths.filter((p) => p.courses.includes(course.slug));
  const related = publishedCourses.filter((c) => c.slug !== course.slug && (c.category === course.category || inPaths.some((p) => p.courses.includes(c.slug)))).slice(0, 3);
  const freeCount = course.modules.reduce((n, m) => n + m.lessons.filter((l) => l.free).length, 0);
  const firstFree = course.modules.flatMap((m) => m.lessons).find((l) => l.free);
  const freeHref = firstFree ? `/courses/${course.slug}/preview/${firstFree.slug}` : null;
  const freeScene = getScene(firstFree?.scene);
  // Eén urenaantal op de hele pagina, berekend uit de lessen zelf.
  const hours = Math.max(1, Math.round(totalMinutes(course) / 60));
  const hoursLabel = `Ongeveer ${hours} uur`;
  const aheadCta = { label: `Word lid: alle ${publishedCourses.length} cursussen`, href: `/register?plan=ahead&course=${course.slug}` };

  return (
    <>
      <JsonLd data={[courseLd(course), breadcrumbLd([{ name: "Home", path: "/" }, { name: "Cursussen", path: "/courses" }, { name: course.title, path: `/courses/${course.slug}` }])]} />

      <Section spacing="tight" className="pt-8">
        <Breadcrumbs items={[{ label: "Cursussen", href: "/courses" }, { label: CATEGORY_LABEL[course.category], href: `/courses?categorie=${course.category}` }, { label: course.title }]} />

        <div className="mt-8 grid gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-16">
          {/* ------------------------------------------------- verhaal */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-copy text-fg-muted">Cursus {String(course.number).padStart(2, "0")}</span>
              <Badge tone="neutral">{CATEGORY_LABEL[course.category]}</Badge>
              <Badge tone="outline">{LEVEL_LABEL[course.level]}</Badge>
              {course.flagship && (
                <Badge tone="accent">
                  <Sparkles className="size-3" aria-hidden />
                  Uitgelicht
                </Badge>
              )}
            </div>

            <h1 className="mt-5 text-h1 font-bold sm:text-display">{course.title}</h1>
            <p className="mt-3 font-display text-h3 font-medium text-fg-muted">{course.subtitle}</p>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed">{course.outcome}</p>

            <MetaRow className="mt-7">
              <MetaItem icon={Clock}>{hoursLabel}</MetaItem>
              <MetaItem icon={Layers}>{course.modules.length} modules</MetaItem>
              <MetaItem icon={BookOpen}>{lessonCount(course)} lessen</MetaItem>
              {freeCount > 0 && (
                <MetaItem icon={Unlock}>
                  <span className="font-medium text-fg">{freeCount === 1 ? "1 gratis les" : `${freeCount} gratis lessen`}</span>
                </MetaItem>
              )}
            </MetaRow>

            {/* Mobiele actie: op smalle schermen staat de rail onderaan, dus hier de CTA. */}
            {/* Eerst leren, dan kopen: de gratis eerste les is de hoofdactie, het lidmaatschap de tweede. */}
            <div className="mt-8 flex flex-wrap gap-3 lg:hidden">
              {freeHref && (
                <Button href={freeHref} size="lg">
                  {FIRST_LESSON.label}
                  <ArrowRight className="size-4" aria-hidden />
                </Button>
              )}
              <Button href={aheadCta.href} variant={freeHref ? "secondary" : "primary"} size="lg">
                {aheadCta.label}
              </Button>
            </div>

            {/* De eerste les in het klein: dezelfde scène die je in de les krijgt. */}
            {freeScene && firstFree && freeHref && (
              <section className="mt-12" aria-labelledby="eerste-les">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <h2 id="eerste-les" className="text-h3 font-semibold">
                    Zo ziet de eerste les eruit
                  </h2>
                  <Link href={freeHref} className="inline-flex min-h-11 items-center gap-1.5 text-copy font-medium text-fg underline underline-offset-4 hover:no-underline">
                    Open de les
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </div>
                <div className="mt-4">
                  <HeroScene scene={freeScene} caption={`Gratis les · ${firstFree.title}`} />
                </div>
              </section>
            )}

            {/* --------------------------------------------- wat je leert */}
            <section className="mt-14" aria-labelledby="wat-je-leert">
              <h2 id="wat-je-leert" className="text-h2 font-bold">
                Wat je na afloop kunt
              </h2>
              <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {course.youLearn.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-copy text-fg-muted">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              <details className="mt-7 max-w-2xl [&_summary::-webkit-details-marker]:hidden">
                <summary className="cursor-pointer text-copy text-accent-text underline underline-offset-4">Meer over deze cursus</summary>
                <p className="mt-3 text-lead text-fg-muted">{course.description}</p>
              </details>
            </section>

            {/* ----------------------------------------------- programma */}
            <section id="curriculum" className="mt-14 scroll-mt-24" aria-labelledby="programma">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h2 id="programma" className="text-h2 font-bold">
                  Het programma
                </h2>
                <p className="text-copy text-fg-muted">
                  {course.modules.length} modules · {lessonCount(course)} lessen · ongeveer {hours} uur
                </p>
              </div>
              <Curriculum course={course} mode="preview" className="mt-6" />
            </section>

            {/* ---------------------------------------------- eindproject */}
            <section className="mt-14" aria-labelledby="eindproject">
              <Card variant="card" padding="lg" highlighted>
                <Eyebrow>Eindproject</Eyebrow>
                <h2 id="eindproject" className="mt-3 text-h2 font-bold">
                  {course.finalProject.title}
                </h2>
                <p className="mt-3 text-lead text-fg-muted">{course.finalProject.description}</p>
                <ul className="mt-6 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                  {course.finalProject.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-copy text-fg-muted">
                      <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                      {d}
                    </li>
                  ))}
                </ul>
              </Card>
            </section>

            {/* ------------------------------------ materiaal + voorkennis */}
            <div className="mt-14 grid gap-10 sm:grid-cols-2">
              <section aria-labelledby="materiaal">
                <h2 id="materiaal" className="text-h3 font-bold">
                  Materiaal dat je meekrijgt
                </h2>
                <ul className="mt-4 divide-y divide-line">
                  {course.resources.map((r) => (
                    <li key={r.title} className="flex items-start gap-3 py-3">
                      <Download className="mt-0.5 size-4 shrink-0 text-fg-subtle" aria-hidden />
                      <div>
                        <p className="text-copy font-medium">{r.title}</p>
                        <p className="text-copy text-fg-muted">{r.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
              <div className="space-y-8">
                <section aria-labelledby="voor-wie">
                  <h2 id="voor-wie" className="text-h3 font-bold">
                    Voor wie
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {course.forWho.map((w) => (
                      <li key={w} className="flex items-start gap-3 text-copy text-fg-muted">
                        <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                        {w}
                      </li>
                    ))}
                  </ul>
                </section>
                <section aria-labelledby="vooraf">
                  <h2 id="vooraf" className="text-h3 font-bold">
                    Wat je vooraf nodig hebt
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {course.prerequisites.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-copy text-fg-muted">
                        <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-subtle" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>

            {/* --------------------------------------------------- auteur */}
            <section className="mt-14 border-t border-line pt-8" aria-labelledby="auteur">
              <h2 id="auteur" className="text-h3 font-bold">
                {site.editorialAuthor.name}
              </h2>
              <p className="mt-2 max-w-2xl text-copy text-fg-muted">{site.editorialAuthor.bio}</p>
              <p className="mt-3 text-copy text-fg-muted">
                {hoursLabel}, waarvan {handsOnShare(course)}% zelf doen · gepubliceerd {formatDate(course.publishedAt)} · gecontroleerd {formatDate(course.reviewedAt)} · versie {course.contentVersion}
              </p>
            </section>
          </div>

          {/* ------------------------------------------------- vaste rail */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <Card variant="raised" padding="lg">
              <CourseVisual slug={course.slug} className="size-16" />
              <p className="mt-5 text-label text-fg-subtle font-medium">Je bouwt</p>
              <p className="mt-1.5 font-display text-h2 font-bold">{course.builds}</p>

              <div className="mt-6 border-t border-line pt-5">
                <p className="text-copy">
                  Inbegrepen in het <span className="font-medium">lidmaatschap</span>
                </p>
                <p className="mt-1 flex items-baseline gap-2">
                  <span className="font-display text-h2 font-bold">{formatEuro(ahead.yearly!)}</span>
                  <span className="text-copy text-fg-muted">per jaar</span>
                </p>
                {perMonth !== null && (
                  <p className="text-copy text-fg-muted">
                    {formatEuro(perMonth, 2)} per maand bij jaarbetaling{ahead.monthly ? `, of ${formatEuro(ahead.monthly)} per maand` : ""} · alle {publishedCourses.length} cursussen
                  </p>
                )}
              </div>

              <div className="mt-5 flex flex-col gap-2.5">
                {freeHref && (
                  <Button href={freeHref} size="lg">
                    {FIRST_LESSON.label}
                    <ArrowRight className="size-4" aria-hidden />
                  </Button>
                )}
                <Button href={aheadCta.href} variant={freeHref ? "secondary" : "primary"} size="lg">
                  {aheadCta.label}
                </Button>
                {freeHref && <p className="text-center text-ui text-fg-muted">{FIRST_LESSON.note}</p>}
              </div>

              <ul className="mt-6 space-y-2 border-t border-line pt-5 text-copy text-fg-muted">
                {[`${handsOnShare(course)}% van de tijd zelf doen`, `${quizCount(course)} toetsvragen met uitleg`, `${course.resources.length} templates en checklists`, "Certificaat na afronding"].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>

            {inPaths.length > 0 && (
              <div className="mt-5 px-1">
                <p className="text-label text-fg-subtle font-medium">Onderdeel van</p>
                <ul className="mt-2 space-y-1">
                  {inPaths.map((p) => (
                    <li key={p.slug}>
                      <Link href="/academy#paths" className="text-copy text-fg-muted underline-offset-4 hover:text-fg hover:underline">
                        {p.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </Section>

      {related.length > 0 && (
        <Section tone="muted">
          <SectionHeading eyebrow="Verder" title="Past hierbij" />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {related.map((c) => (
              <Card key={c.slug} as={Link} href={`/courses/${c.slug}`} interactive className="group block">
                <div className="flex items-start gap-4">
                  <CourseVisual slug={c.slug} className="size-12 shrink-0" />
                  <div className="min-w-0">
                    <h3 className="font-display text-h3 font-bold">{c.title}</h3>
                    <p className="mt-1 text-copy text-fg-muted">{c.subtitle}</p>
                  </div>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-copy text-accent-text">
                  Bekijken
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </span>
              </Card>
            ))}
          </div>
        </Section>
      )}

      {freeHref ? (
        <CtaBand
          title={`Bouw je eigen ${course.builds}.`}
          follow="Begin met de eerste les."
          body={`De eerste les is gratis en werkt zonder account. Wil je verder, dan zit deze cursus in het lidmaatschap, samen met de andere ${publishedCourses.length - 1} cursussen en alle templates.`}
          primary={{ label: FIRST_LESSON.label, href: freeHref }}
          secondary={aheadCta}
        />
      ) : (
        <CtaBand
          title={`Bouw je eigen ${course.builds}.`}
          body={`Inbegrepen in het lidmaatschap, samen met de andere ${publishedCourses.length - 1} cursussen en alle templates.`}
          primary={aheadCta}
          secondary={{ label: "Bekijk de prijzen", href: "/pricing" }}
          note={null}
        />
      )}
    </>
  );
}
