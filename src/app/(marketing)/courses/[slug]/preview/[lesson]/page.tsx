import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Unlock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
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

export default async function PreviewLessonPage({ params }: PageProps<"/courses/[slug]/preview/[lesson]">) {
  const { slug, lesson } = await params;
  const course = getCourse(slug);
  if (!course) notFound();
  const found = findLesson(course, lesson);
  if (!found || !found.lesson.free) notFound();

  const Body = await loadLesson(course.slug, found.lesson.slug);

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

        <aside className="mt-14 rounded-xl border border-accent ring-1 ring-accent bg-bg-elevated p-7 sm:p-8">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-accent-text">Dit was les {found.flat.index + 1} van {course.title}</p>
          <h2 className="mt-2 text-2xl font-bold">Met Human Ahead krijg je toegang tot de volledige cursus.</h2>
          <p className="mt-2 text-[0.9375rem] text-fg-muted">Alle modules, hands-on video&apos;s, templates en het eindproject: <span className="font-medium text-fg">{course.builds}</span>. Plus de andere acht cursussen en de tools om te meten wat het oplevert.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button href="/membership">Bekijk membership<ArrowRight className="size-4" aria-hidden /></Button>
            <Button href="/register" variant="secondary">Start gratis</Button>
          </div>
        </aside>
      </Section>
    </>
  );
}
