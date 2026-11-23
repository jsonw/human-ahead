import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Lock, Sparkles } from "lucide-react";
import { CorrectionNote } from "@/components/content/CorrectionNote";
import { BookmarkButton } from "@/components/learn/BookmarkButton";
import { LessonCompleteButton } from "@/components/learn/LessonCompleteButton";
import { LessonPlayer } from "@/components/learn/LessonPlayer";
import { ScenePlayer } from "@/components/learn/ScenePlayer";
import { LessonSidebar } from "@/components/learn/LessonSidebar";
import { NotesPanel } from "@/components/learn/NotesPanel";
import { VideoPlayer } from "@/components/learn/VideoPlayer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Breadcrumbs } from "@/components/ui/Nav";
import { LESSON_KIND_LABEL, findLesson, flatLessons, getCourse, lessonXp } from "@/content/courses";
import { courseStyle } from "@/content/hues";
import { getScene } from "@/content/scenes";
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

  const quizHref = courseModule.quiz && courseModule.quiz.length > 0 ? `/app/courses/${course.slug}/quiz/${courseModule.slug}` : null;
  const isLastInModule = courseModule.lessons[courseModule.lessons.length - 1].slug === lesson.slug;

  const scene = getScene(lesson.scene);

  const chips: Chip[] = [
    { label: LESSON_KIND_LABEL[lesson.kind] },
    { label: `Les ${flat.index + 1} van ${all.length}` },
    { icon: Clock, label: `${lesson.minutes} min` },
    { icon: Sparkles, label: `${lessonXp(lesson)} XP` },
    { label: `Gecontroleerd ${formatDate(lesson.reviewedAt ?? course.reviewedAt)}` },
  ];

  const header = (
            <>
              <Breadcrumbs
                items={[
                  { label: "Leren", href: "/app/learn" },
                  { label: course.title, href: `/app/courses/${course.slug}` },
                  { label: courseModule.title },
                ]}
              />
              <header className="mt-5">
                <h1 className="font-display text-h1 font-bold leading-[1.1] tracking-[-0.02em]">{lesson.title}</h1>
                <ul className="mt-4 flex flex-wrap items-center gap-2">
                  {chips.map((chip) => (
                    <li
                      key={chip.label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg-elevated px-2.5 py-1 font-mono text-micro uppercase tracking-[0.1em] text-fg-muted"
                    >
                      {chip.icon && <chip.icon className="size-3 text-fg-subtle" aria-hidden />}
                      {chip.label}
                    </li>
                  ))}
                </ul>
                <p className="measure mt-4 text-copy leading-relaxed text-fg-muted">{lesson.summary}</p>
              </header>
              {lesson.video && (
                <div className="mt-6">
                  <VideoPlayer video={lesson.video} title={lesson.title} />
                </div>
              )}
            </>
  );

  return (
    <div data-wide style={courseStyle(course.slug)} className={scene ? "lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-6" : "lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10"}>
      <LessonSidebar course={course} currentSlug={lesson.slug} done={done} paid={paid} />

      <article className="min-w-0">
        {scene ? (
          <ScenePlayer
            scene={scene}
            header={<SceneLessonHeader course={course} courseModule={courseModule} lesson={lesson} chips={chips} steps={scene.steps.length} />}
            extra={<SceneLessonExtra Body={Body} />}
            finale={<LessonFinale course={course} lesson={lesson} done={done.has(lesson.slug)} bookmarked={bookmarked} note={note} isLastInModule={isLastInModule} quizHref={quizHref} prev={prev} next={next} />}
          />
        ) : (
          <LessonPlayer
            bodyId="lesbody"
            header={header}
            body={
              <div id="lesbody" className="measure">
                {Body ? <Body /> : notFound()}
              </div>
            }
            finale={<LessonFinale course={course} lesson={lesson} done={done.has(lesson.slug)} bookmarked={bookmarked} note={note} isLastInModule={isLastInModule} quizHref={quizHref} prev={prev} next={next} />}
          />
        )}
      </article>
    </div>
  );
}

type Chip = { icon?: typeof Clock; label: string };

/** Scèneles: de kop in twee regels, zodat podium, stappenbalk en kompas op één scherm passen. */
function SceneLessonHeader({ course, courseModule, lesson, chips, steps }: { course: NonNullable<ReturnType<typeof getCourse>>; courseModule: { title: string }; lesson: { title: string }; chips: Chip[]; steps: number }) {
  const scene = { steps: { length: steps } };
  return (

    <div className="shrink-0">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <Breadcrumbs
          items={[
            { label: "Leren", href: "/app/learn" },
            { label: course.title, href: `/app/courses/${course.slug}` },
            { label: courseModule.title },
          ]}
        />
      </div>
      <div className="mt-1.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <h1 className="min-w-0 font-display text-h3 font-bold leading-tight tracking-[-0.02em]">{lesson.title}</h1>
        <ul className="flex flex-wrap items-center gap-1.5">
          {chips.slice(0, 4).map((chip) => (
            <li key={chip.label} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg-elevated px-2.5 py-1 font-mono text-micro uppercase tracking-[0.1em] text-fg-muted">
              {chip.icon && <chip.icon className="size-3 text-fg-subtle" aria-hidden />}
              {chip.label}
            </li>
          ))}
          <li className="inline-flex items-center gap-1.5 rounded-full border border-line bg-bg-elevated px-2.5 py-1 font-mono text-micro uppercase tracking-[0.1em] text-fg-muted">
            {scene.steps.length} stappen
          </li>
        </ul>
      </div>
    </div>
  );
}

/** Afronden, notities, materiaal en vorige/volgende les. Als servercomponent, zodat de clientspeler één element krijgt. */
function LessonFinale({ course, lesson, done, bookmarked, note, isLastInModule, quizHref, prev, next }: {
  course: NonNullable<ReturnType<typeof getCourse>>;
  lesson: { slug: string; title: string };
  done: boolean;
  bookmarked: boolean;
  note: Awaited<ReturnType<Awaited<ReturnType<typeof requireSession>>["repo"]["getNote"]>>;
  isLastInModule: boolean;
  quizHref: string | null;
  prev: { slug: string; title: string } | null;
  next: { slug: string; title: string } | null;
}) {
  return (
            <>
              <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-8">
                <LessonCompleteButton courseSlug={course.slug} lessonSlug={lesson.slug} initial={done} />
                <BookmarkButton kind="lesson" refId={`${course.slug}/${lesson.slug}`} title={lesson.title} href={`/app/courses/${course.slug}/${lesson.slug}`} initial={bookmarked} />
                {isLastInModule && quizHref && (
                  <Button href={quizHref} variant="secondary">
                    Controleer jezelf
                    <ArrowRight className="size-4" aria-hidden />
                  </Button>
                )}
                <div className="ml-auto [&>p]:mt-0">
                  <CorrectionNote path={`/app/courses/${course.slug}/${lesson.slug}`} />
                </div>
              </div>

              <div className="mt-8 grid gap-5 lg:grid-cols-2">
                <NotesPanel courseSlug={course.slug} lessonSlug={lesson.slug} initial={note} />
                {course.resources.length > 0 && (
                  <Card variant="quiet" padding="md">
                    <p className="font-mono text-label uppercase tracking-[0.14em] text-fg-subtle">Materiaal bij deze cursus</p>
                    <ul className="mt-3 space-y-2 text-copy">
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
              </div>

              <nav aria-label="Lesnavigatie" className="mt-8 grid gap-3 sm:grid-cols-2">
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
            </>
  );
}

/** Verdieping onder het scherm: de uitleg als tekst, ingeklapt. */
function SceneLessonExtra({ Body }: { Body: React.ComponentType | null }) {
  return (
    <details className="surface-outline group p-5">
      <summary className="cursor-pointer list-none font-display text-copy font-semibold [&::-webkit-details-marker]:hidden">
        Verdieping: de uitleg als tekst
        <span className="ml-2 font-mono text-micro uppercase tracking-[0.12em] text-fg-subtle group-open:hidden">openen</span>
      </summary>
      <div id="lesbody" className="measure mt-4">
        {Body ? <Body /> : null}
      </div>
    </details>
  );
}
