import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Lock, Sparkles } from "lucide-react";
import { CorrectionNote } from "@/components/content/CorrectionNote";
import { BookmarkButton } from "@/components/learn/BookmarkButton";
import { LessonCompleteButton } from "@/components/learn/LessonCompleteButton";
import { LessonSidebar } from "@/components/learn/LessonSidebar";
import { NotesPanel } from "@/components/learn/NotesPanel";
import { VideoPlayer } from "@/components/learn/VideoPlayer";
import { Badge, MetaItem, MetaRow } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Breadcrumbs } from "@/components/ui/Nav";
import { ProgressRing } from "@/components/ui/Progress";
import { LESSON_KIND_LABEL, findLesson, flatLessons, getCourse, lessonXp } from "@/content/courses";
import { percentDone } from "@/lib/learning";
import { getEntitlements } from "@/lib/entitlements";
import { requireSession } from "@/lib/session";
import { formatDate } from "@/lib/utils";

export async function generateMetadata({ params }: PageProps<"/app/courses/[courseSlug]/[lessonSlug]">): Promise<Metadata> {
  const { courseSlug, lessonSlug } = await params;
  const course = getCourse(courseSlug);
  const found = course ? findLesson(course, lessonSlug) : null;
  return { title: found?.lesson.title ?? "Les", robots: { index: false } };
}

async function loadLesson(courseSlug: string, lessonSlug: string) {
  try {
    const mod = await import(`@/content/lessons/${courseSlug}/${lessonSlug}.mdx`);
    return mod.default as React.ComponentType;
  } catch {
    return null;
  }
}

export default async function LessonPage({ params }: PageProps<"/app/courses/[courseSlug]/[lessonSlug]">) {
  const { courseSlug, lessonSlug } = await params;
  const course = getCourse(courseSlug);
  if (!course) notFound();
  const found = findLesson(course, lessonSlug);
  if (!found) notFound();
  const { module: courseModule, lesson, flat } = found;

  const { repo, profile } = await requireSession(`/app/courses/${courseSlug}/${lessonSlug}`);
  const ent = getEntitlements(profile);
  const paid = ent.paid;

  if (!ent.canAccessCourse(lesson)) {
    return (
      <div className="mx-auto max-w-xl">
        <Breadcrumbs items={[{ label: "Leren", href: "/app/learn" }, { label: course.title, href: `/app/courses/${course.slug}` }, { label: lesson.title }]} />
        <Card variant="card" padding="lg" className="mt-6 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-bg-muted text-fg-subtle">
            <Lock className="size-5" aria-hidden />
          </span>
          <h1 className="mt-4 font-display text-h2 font-bold">Deze les hoort bij Ahead</h1>
          <p className="mt-2 text-copy text-fg-muted">Met Ahead krijg je toegang tot alle negen cursussen, de hands-on video&apos;s, templates en eindprojecten.</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/membership">
              Bekijk membership
              <ArrowRight className="size-4" aria-hidden />
            </Button>
            <Button href={`/app/courses/${courseSlug}`} variant="secondary">
              Terug naar de cursus
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const all = flatLessons(course);
  const prev = flat.index > 0 ? all[flat.index - 1] : null;
  const next = flat.index < all.length - 1 ? all[flat.index + 1] : null;
  const [progress, note, bookmarked, Body] = await Promise.all([
    repo.getProgressMap(),
    repo.getNote(course.slug, lesson.slug),
    repo.isBookmarked("lesson", `${course.slug}/${lesson.slug}`),
    loadLesson(course.slug, lesson.slug),
  ]);
  const done = progress.get(course.slug) ?? new Set<string>();
  const pct = percentDone(course, done);

  const quizHref = courseModule.quiz && courseModule.quiz.length > 0 ? `/app/courses/${course.slug}/quiz/${courseModule.slug}` : null;
  const isLastInModule = courseModule.lessons[courseModule.lessons.length - 1].slug === lesson.slug;

  return (
    <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[15rem_minmax(0,1fr)_15rem]">
      <LessonSidebar course={course} currentSlug={lesson.slug} done={done} paid={paid} />

      <article className="min-w-0">
        {/* Waar ben ik: kruimelpad voor terugnavigatie, teller voor positie in de cursus. */}
        <Breadcrumbs
          items={[
            { label: "Leren", href: "/app/learn" },
            { label: course.title, href: `/app/courses/${course.slug}` },
            { label: courseModule.title },
          ]}
        />

        <header className="mt-6">
          <h1 className="font-display text-h1 font-bold leading-[1.1] tracking-[-0.02em]">{lesson.title}</h1>
          <MetaRow className="mt-4">
            <MetaItem>
              <Badge tone="neutral">{LESSON_KIND_LABEL[lesson.kind]}</Badge>
            </MetaItem>
            <MetaItem>
              Les {flat.index + 1} van {all.length}
            </MetaItem>
            <MetaItem icon={Clock}>{lesson.minutes} min</MetaItem>
            <MetaItem icon={Sparkles}>{lessonXp(lesson)} XP</MetaItem>
            <MetaItem>Gecontroleerd {formatDate(lesson.reviewedAt ?? course.reviewedAt)}</MetaItem>
          </MetaRow>
          <p className="measure mt-5 text-lead leading-relaxed text-fg-muted">{lesson.summary}</p>
        </header>

        {lesson.video && (
          <div className="mt-8">
            <VideoPlayer video={lesson.video} title={lesson.title} />
          </div>
        )}

        <div className="measure mt-10">
          {Body ? <Body /> : notFound()}
          <CorrectionNote path={`/app/courses/${course.slug}/${lesson.slug}`} />
        </div>

        {/* Eén primaire actie: de les afronden. De rest is secundair. */}
        <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-line pt-8">
          <LessonCompleteButton courseSlug={course.slug} lessonSlug={lesson.slug} initial={done.has(lesson.slug)} />
          <BookmarkButton kind="lesson" refId={`${course.slug}/${lesson.slug}`} title={lesson.title} href={`/app/courses/${course.slug}/${lesson.slug}`} initial={bookmarked} />
          {isLastInModule && quizHref && (
            <Button href={quizHref} variant="secondary">
              Controleer jezelf
              <ArrowRight className="size-4" aria-hidden />
            </Button>
          )}
        </div>

        <nav aria-label="Lesnavigatie" className="mt-6 grid gap-3 sm:grid-cols-2">
          {prev ? (
            <Card as={Link} href={`/app/courses/${course.slug}/${prev.slug}`} variant="outline" padding="sm" className="group transition-colors hover:border-line-strong">
              <span className="inline-flex items-center gap-1.5 text-copy text-fg-subtle">
                <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5 motion-reduce:transition-none" aria-hidden />
                Vorige les
              </span>
              <p className="mt-1 text-copy font-medium">{prev.title}</p>
            </Card>
          ) : (
            <span />
          )}
          {next && (
            <Card
              as={Link}
              href={`/app/courses/${course.slug}/${next.slug}`}
              variant="outline"
              padding="sm"
              className="group text-right transition-colors hover:border-line-strong sm:col-start-2"
            >
              <span className="inline-flex items-center gap-1.5 text-copy text-fg-subtle">
                Volgende les
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden />
              </span>
              <p className="mt-1 text-copy font-medium">{next.title}</p>
            </Card>
          )}
        </nav>
      </article>

      <aside className="mt-10 space-y-5 xl:mt-0 xl:sticky xl:top-6 xl:self-start">
        <Card variant="quiet" padding="sm">
          <div className="flex items-center gap-3.5">
            <ProgressRing value={pct} size={52} stroke={5} />
            <div className="min-w-0">
              <p className="font-mono text-label uppercase tracking-[0.14em] text-fg-subtle">Voortgang</p>
              <p className="mt-0.5 text-copy font-medium">
                {done.size} van {all.length} lessen
              </p>
            </div>
          </div>
        </Card>
        <NotesPanel courseSlug={course.slug} lessonSlug={lesson.slug} initial={note} />
        {course.resources.length > 0 && (
          <Card variant="quiet" padding="sm">
            <p className="font-mono text-label uppercase tracking-[0.14em] text-fg-subtle">Materiaal</p>
            <ul className="mt-2.5 space-y-1.5 text-copy">
              {course.resources.map((r) => (
                <li key={r.title}>
                  <Link href={`/app/templates?course=${course.slug}`} className="text-fg-muted transition-colors hover:text-fg">
                    {r.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </aside>
    </div>
  );
}
