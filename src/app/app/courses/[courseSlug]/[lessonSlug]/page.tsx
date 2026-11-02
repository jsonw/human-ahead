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
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/Progress";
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
      <div className="mx-auto max-w-xl rounded-xl border border-line bg-bg-elevated p-8 text-center">
        <Lock className="mx-auto size-8 text-fg-subtle" aria-hidden />
        <h1 className="mt-4 text-2xl font-bold">Deze les hoort bij Ahead</h1>
        <p className="mt-2 text-sm text-fg-muted">Met Ahead krijg je toegang tot alle negen cursussen, de hands-on video&apos;s, templates en eindprojecten.</p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/membership">Bekijk membership<ArrowRight className="size-4" aria-hidden /></Button>
          <Button href={`/app/courses/${courseSlug}`} variant="secondary">Terug naar de cursus</Button>
        </div>
      </div>
    );
  }

  const all = flatLessons(course);
  const prev = flat.index > 0 ? all[flat.index - 1] : null;
  const next = flat.index < all.length - 1 ? all[flat.index + 1] : null;
  const [progress, note, bookmarked, Body] = await Promise.all([repo.getProgressMap(), repo.getNote(course.slug, lesson.slug), repo.isBookmarked("lesson", `${course.slug}/${lesson.slug}`), loadLesson(course.slug, lesson.slug)]);
  const done = progress.get(course.slug) ?? new Set<string>();

  const quizHref = courseModule.quiz && courseModule.quiz.length > 0 ? `/app/courses/${course.slug}/quiz/${courseModule.slug}` : null;
  const isLastInModule = courseModule.lessons[courseModule.lessons.length - 1].slug === lesson.slug;

  return (
    <div className="lg:grid lg:grid-cols-[15rem_1fr] lg:gap-10 xl:grid-cols-[15rem_1fr_14rem]">
      <LessonSidebar course={course} currentSlug={lesson.slug} done={done} paid={paid} />

      <article className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link href={`/app/courses/${course.slug}`} className="inline-flex items-center gap-1.5 text-sm text-fg-subtle hover:text-fg lg:hidden"><ArrowLeft className="size-3.5" aria-hidden />{course.title}</Link>
          <span className="font-mono text-xs text-fg-subtle">Les {flat.index + 1} van {all.length}</span>
        </div>
        <div className="mt-3"><ProgressBar value={percentDone(course, done)} label={`Voortgang ${course.title}`} /></div>

        <header className="mt-8">
          <p className="text-xs text-fg-subtle">{course.title} · <span className="text-fg-muted">{courseModule.title}</span></p>
          <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-[2.25rem]">{lesson.title}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-2.5 text-xs text-fg-subtle">
            <Badge tone="neutral">{LESSON_KIND_LABEL[lesson.kind]}</Badge>
            <span className="inline-flex items-center gap-1"><Clock className="size-3" aria-hidden />{lesson.minutes} min</span>
            <span className="inline-flex items-center gap-1"><Sparkles className="size-3" aria-hidden />{lessonXp(lesson)} XP</span>
            <span>Gecontroleerd {formatDate(lesson.reviewedAt ?? course.reviewedAt)}</span>
          </div>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-fg-muted">{lesson.summary}</p>
        </header>

        {lesson.video && <div className="mt-8"><VideoPlayer video={lesson.video} title={lesson.title} /></div>}

        <div className="mt-10 measure">
          {Body ? <Body /> : notFound()}
          <CorrectionNote path={`/app/courses/${course.slug}/${lesson.slug}`} />
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-3 border-t border-line pt-8">
          <LessonCompleteButton courseSlug={course.slug} lessonSlug={lesson.slug} initial={done.has(lesson.slug)} />
          <BookmarkButton kind="lesson" refId={`${course.slug}/${lesson.slug}`} title={lesson.title} href={`/app/courses/${course.slug}/${lesson.slug}`} initial={bookmarked} />
          {isLastInModule && quizHref && <Button href={quizHref} variant="secondary">Controleer jezelf<ArrowRight className="size-4" aria-hidden /></Button>}
        </div>

        <nav aria-label="Lesnavigatie" className="mt-8 grid gap-3 sm:grid-cols-2">
          {prev ? (
            <Link href={`/app/courses/${course.slug}/${prev.slug}`} className="group rounded-lg border border-line bg-bg-elevated px-5 py-4 transition-colors hover:border-line-strong">
              <span className="inline-flex items-center gap-1.5 text-xs text-fg-subtle"><ArrowLeft className="size-3 transition-transform group-hover:-translate-x-0.5" aria-hidden />Vorige</span>
              <p className="mt-1 text-sm font-medium">{prev.title}</p>
            </Link>
          ) : <span />}
          {next && (
            <Link href={`/app/courses/${course.slug}/${next.slug}`} className="group rounded-lg border border-line bg-bg-elevated px-5 py-4 text-right transition-colors hover:border-line-strong">
              <span className="inline-flex items-center gap-1.5 text-xs text-fg-subtle">Volgende<ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" aria-hidden /></span>
              <p className="mt-1 text-sm font-medium">{next.title}</p>
            </Link>
          )}
        </nav>
      </article>

      <aside className="mt-10 space-y-5 xl:mt-0">
        <div className="rounded-lg border border-line bg-bg-elevated p-4">
          <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle">Voortgang</p>
          <p className="mt-1 font-display text-2xl font-bold">{percentDone(course, done)}%</p>
          <p className="text-xs text-fg-subtle">{done.size} van {all.length} lessen</p>
        </div>
        <NotesPanel courseSlug={course.slug} lessonSlug={lesson.slug} initial={note} />
        {course.resources.length > 0 && (
          <div className="rounded-lg border border-line bg-bg-elevated p-4">
            <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle">Materiaal</p>
            <ul className="mt-2 space-y-1.5 text-sm">
              {course.resources.map((r) => (
                <li key={r.title}><Link href={`/app/templates?course=${course.slug}`} className="text-fg-muted hover:text-fg">{r.title}</Link></li>
              ))}
            </ul>
          </div>
        )}
      </aside>
    </div>
  );
}
