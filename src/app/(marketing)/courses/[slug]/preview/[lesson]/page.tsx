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
import { LESSON_KIND_LABEL, findLesson, getCourse, publishedCourses } from "@/content/courses";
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
function SceneLessonHeader({ course, found }: { course: NonNullable<ReturnType<typeof getCourse>>; found: NonNullable<ReturnType<typeof findLesson>> }) {
  return (
                <header>
    <Link href={`/courses/${course.slug}`} className="inline-flex items-center gap-1.5 text-sm text-fg-subtle hover:text-fg">
      <ArrowLeft className="size-3.5" aria-hidden />
      {course.title}
    </Link>
    <div className="mt-5 flex flex-wrap items-center gap-2">
      <Badge tone="accent"><Unlock className="size-3" aria-hidden />Gratis les</Badge>
      <Badge tone="neutral">{LESSON_KIND_LABEL[found.lesson.kind]}</Badge>
      <span className="inline-flex items-center gap-1 font-mono text-xs text-fg-subtle"><Clock className="size-3" aria-hidden />{found.lesson.minutes} min</span>
    </div>
    <h1 className="mt-3 font-display text-h1 font-bold leading-[1.1] tracking-[-0.02em]">{found.lesson.title}</h1>
    <p className="measure mt-3 text-copy leading-relaxed text-fg-muted">{found.lesson.summary}</p>
                </header>
  );
}

export default async function PreviewLessonPage({ params }: PageProps<"/courses/[slug]/preview/[lesson]">) {
  const { slug, lesson } = await params;
  const course = getCourse(slug);
  if (!course) notFound();
  const found = findLesson(course, lesson);
  if (!found || !found.lesson.free) notFound();

  const Body = await loadLesson(course.slug, found.lesson.slug);
  const scene = getScene(found.lesson.scene);
  const next = `/app/courses/${course.slug}/${found.lesson.slug}`;

  const cta = (
    <aside className="mt-14 rounded-xl border border-accent ring-1 ring-accent bg-bg-elevated p-7 sm:p-8">
      <p className="font-mono text-label uppercase tracking-[0.14em] text-accent-text">Dit was les {found.flat.index + 1} van {course.title}</p>
      <h2 className="mt-2 text-2xl font-bold">Met een gratis account ga je verder waar je bent.</h2>
      <p className="mt-2 text-copy text-fg-muted">Je voortgang wordt bewaard, de eerste lessen van elke cursus zijn gratis, en met Ahead krijg je de hele cursus: <span className="font-medium text-fg">{course.builds}</span>.</p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Button href={`/register?next=${encodeURIComponent(next)}`}>Maak een gratis account<ArrowRight className="size-4" aria-hidden /></Button>
        <Button href="/membership" variant="secondary">Bekijk membership</Button>
      </div>
    </aside>
  );

  if (scene) {
    return (
      <>
        <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Cursussen", path: "/courses" }, { name: course.title, path: `/courses/${course.slug}` }, { name: found.lesson.title, path: `/courses/${course.slug}/preview/${found.lesson.slug}` }])} />
        <Section width="wide" className="pt-10 sm:pt-12" spacing="tight">
          <div style={courseStyle(course.slug)}>
            <ScenePlayer
              scene={scene}
              header={<SceneLessonHeader course={course} found={found} />}
              extra={
                <details className="surface-outline group p-5">
                  <summary className="cursor-pointer list-none font-display text-copy font-semibold [&::-webkit-details-marker]:hidden">
                    Verdieping: de uitleg als tekst
                    <span className="ml-2 font-mono text-micro uppercase tracking-[0.12em] text-fg-subtle group-open:hidden">openen</span>
                  </summary>
                  <div className="measure mt-4">{Body ? <Body /> : null}</div>
                </details>
              }
              finale={cta}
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
