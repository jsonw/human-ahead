import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Unlock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { ScenePlayer } from "@/components/learn/ScenePlayer";
import { getScene } from "@/content/scenes";
import { courseStyle } from "@/content/hues";
import { LESSON_KIND_LABEL, findLesson, flatLessons, getCourse, publishedCourses } from "@/content/courses";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

/** Free preview lessons: public, indexable, and ending in a contextual CTA. */

export function generateStaticParams() {
  return publishedCourses.flatMap((c) =>
    c.modules.flatMap((m) => m.lessons.filter((l) => l.free).map((l) => ({ slug: c.slug, lesson: l.slug }))),
  );
}

export async function generateMetadata({ params }: PageProps<"/courses/[slug]/preview/[lesson]">): Promise<Metadata> {
  const { slug, lesson } = await params;
  const course = getCourse(slug);
  const found = course ? findLesson(course, lesson) : null;
  if (!course || !found || !found.lesson.free) return { title: "Les niet gevonden" };
  return {
    title: `${found.lesson.title} — gratis les uit ${course.title}`,
    description: found.lesson.summary,
    alternates: { canonical: `/courses/${course.slug}/preview/${found.lesson.slug}` },
  };
}

async function loadLesson(courseSlug: string, lessonSlug: string) {
  try {
    const mod = await import(`@/content/lessons/${courseSlug}/${lessonSlug}.mdx`);
    return mod.default as React.ComponentType;
  } catch {
    return null;
  }
}

/** Kop boven het podium van een scèneles. */

export default async function PreviewLessonPage({ params }: PageProps<"/courses/[slug]/preview/[lesson]">) {
  const { slug, lesson } = await params;
  const course = getCourse(slug);
  if (!course) notFound();
  const found = findLesson(course, lesson);
  if (!found || !found.lesson.free) notFound();

  const Body = await loadLesson(course.slug, found.lesson.slug);
  const scene = getScene(found.lesson.scene);
  // Na deze les: de volgende les in de cursus. Is die ook gratis, dan kan dat nog zonder account.
  const all = flatLessons(course);
  const after = all[found.flat.index + 1] ?? null;
  const nextFree = all.slice(found.flat.index + 1).find((l) => l.free) ?? null;
  const next = after ? `/app/courses/${course.slug}/${after.slug}` : `/app/courses/${course.slug}`;

  const cta = (
    <div>
      <p className="text-[15px] leading-[1.5] text-fg">
        Met een gratis account houden we bij waar je bent{after ? <> en ga je verder met <span className="font-medium">les {found.flat.index + 2}: {after.title}</span></> : null}. Met Ahead krijg je de hele cursus en bouw je <span className="font-medium">{course.builds}</span>.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button href={`/register?next=${encodeURIComponent(next)}`}>Bewaar je voortgang en ga verder<ArrowRight className="size-4" aria-hidden /></Button>
        {nextFree && (
          <Link href={`/courses/${course.slug}/preview/${nextFree.slug}`} className="text-[14px] font-medium text-fg underline underline-offset-4">
            Eerst nog een gratis les: {nextFree.title}
          </Link>
        )}
      </div>
      {/* Wie al is ingelogd, stuurt de proxy van /register direct door naar de volgende les. */}
      <p className="mt-3 text-[13.5px] text-fg-muted">Een gratis account is genoeg. Heb je er al een? Dan ga je meteen verder.</p>
    </div>
  );

  if (scene) {
    return (
      <>
        <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Cursussen", path: "/courses" }, { name: course.title, path: `/courses/${course.slug}` }, { name: found.lesson.title, path: `/courses/${course.slug}/preview/${found.lesson.slug}` }])} />
        <Section width="wide" className="pt-10 sm:pt-12" spacing="tight">
          <div style={courseStyle(course.slug)}>
            <ScenePlayer
              scene={scene}
              title={found.lesson.title}
              courseTitle={course.title}
              courseHref={`/courses/${course.slug}`}
              finale={{
                prev: null,
                next: null,
                complete: cta,
                intro: `Je hebt les ${found.flat.index + 1} van ${course.title} gedaan. Zo ga je verder:`,
                extra: (
                  <details className="group rounded-[12px] border border-line bg-bg-elevated">
                    <summary className="cursor-pointer list-none px-4 py-3.5 font-display text-[16px] font-semibold [&::-webkit-details-marker]:hidden">Verdieping: de uitleg als tekst</summary>
                    <div className="measure px-4 pb-4">{Body ? <Body /> : null}</div>
                  </details>
                ),
              }}
            />
          </div>
        </Section>
      </>
    );
  }

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Cursussen", path: "/courses" }, { name: course.title, path: `/courses/${course.slug}` }, { name: found.lesson.title, path: `/courses/${course.slug}/preview/${found.lesson.slug}` }])} />
      <Section width="narrow" className="pt-12 sm:pt-16">
        <Link href={`/courses/${course.slug}`} className="inline-flex items-center gap-1.5 text-sm text-fg-subtle hover:text-fg">
          <ArrowLeft className="size-3.5" aria-hidden />
          {course.title}
        </Link>
        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="accent"><Unlock className="size-3" aria-hidden />Gratis les</Badge>
            <Badge tone="neutral">{LESSON_KIND_LABEL[found.lesson.kind]}</Badge>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-fg-subtle"><Clock className="size-3" aria-hidden />{found.lesson.minutes} min</span>
          </div>
          <p className="mt-5 font-mono text-xs uppercase tracking-[0.16em] text-fg-subtle">{found.module.title}</p>
          <h1 className="mt-2 text-4xl font-bold leading-[1.08] sm:text-5xl">{found.lesson.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-fg-muted">{found.lesson.summary}</p>
          <p className="mt-4 text-xs text-fg-subtle">Gecontroleerd {formatDate(found.lesson.reviewedAt ?? course.reviewedAt)}</p>
        </header>

        <div className="mt-10 measure">
          {Body ? (
            <Body />
          ) : (
            <div className="rounded-lg border border-dashed border-line-strong p-8">
              <p className="font-display text-lg font-semibold">Deze lestekst wordt nog geschreven.</p>
              <p className="mt-2 text-sm text-fg-muted">De opzet staat vast; de uitgewerkte tekst volgt.</p>
            </div>
          )}
        </div>

        {cta}
      </Section>
    </>
  );
}
