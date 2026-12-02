import type { Metadata } from "next";
import { quizForScene } from "@/content/quizzes";
import { workMarkdown, workNoun } from "@/content/work/export";
import { LessonQuizFinish } from "@/components/learn/LessonQuizFinish";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock, Lock, Sparkles } from "lucide-react";
import { CorrectionNote } from "@/components/content/CorrectionNote";
import { BookmarkButton } from "@/components/learn/BookmarkButton";
import { LessonCompleteButton } from "@/components/learn/LessonCompleteButton";
import { TextLessonFrame } from "@/components/learn/LessonLayout";
import { LessonPlayer } from "@/components/learn/LessonPlayer";
import { ScenePlayer } from "@/components/learn/ScenePlayer";
import { LessonSidebar } from "@/components/learn/LessonSidebar";
import { NotesPanel } from "@/components/learn/NotesPanel";
import { ResourceList } from "@/components/learn/ResourceList";
import { VideoPlayer } from "@/components/learn/VideoPlayer";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Breadcrumbs } from "@/components/ui/Nav";
import { LESSON_KIND_LABEL, findLesson, flatLessons, getCourse, lessonXp } from "@/content/courses";
import { courseStyle } from "@/content/hues";
import { getScene } from "@/content/scenes";
import { stageOverflow } from "@/content/scenes/patterns";
import { track } from "@/lib/analytics";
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

export default async function LessonPage({ params, searchParams }: PageProps<"/app/courses/[courseSlug]/[lessonSlug]">) {
  const { courseSlug, lessonSlug } = await params;
  // ?stap=4 opent die stap al op de server (deep link zonder JavaScript, bijvoorbeeld voor testtools); #stap-4 blijft werken.
  const stapParam = (await searchParams)?.stap;
  const initialStep = Math.max(0, (Number(Array.isArray(stapParam) ? stapParam[0] : stapParam) || 1) - 1);
  const course = getCourse(courseSlug);
  if (!course) notFound();
  const found = findLesson(course, lessonSlug);
  if (!found) notFound();
  const { module: courseModule, lesson, flat } = found;

  const { repo, profile } = await requireSession(`/app/courses/${courseSlug}/${lessonSlug}`);
  const ent = getEntitlements(profile);
  const paid = ent.paid;

  if (!ent.canAccessCourse(lesson)) {
    // Slot met context: welke les, hoe ver je bent, en één actie die direct naar afrekenen gaat.
    const progressMap = await repo.getProgressMap();
    await track("paywall_viewed", { course: course.slug, lesson: lesson.slug }, profile?.id ?? null);
    const doneHere = progressMap.get(course.slug)?.size ?? 0;
    const totalHere = flatLessons(course).length;
    return (
      <div className="mx-auto max-w-xl">
        <Breadcrumbs items={[{ label: "Leren", href: "/app/learn" }, { label: course.title, href: `/app/courses/${course.slug}` }, { label: lesson.title }]} />
        <Card variant="card" padding="lg" className="mt-6 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-bg-muted text-fg-muted">
            <Lock className="size-5" aria-hidden />
          </span>
          <p className="eyebrow mt-4">Les {flat.index + 1} van {totalHere} · {course.title}</p>
          <h1 className="mt-2 font-display text-h2 font-bold">{doneHere > 0 ? "Je hebt de gratis lessen gedaan" : "Deze les is voor leden"}</h1>
          <p className="mt-2 text-copy text-fg-muted">
            {doneHere > 0 ? `Je hebt ${doneHere} van ${totalHere} lessen gedaan. ` : ""}Als lid ga je verder met “{lesson.title}”. Je krijgt alle cursussen, de eindprojecten en het materiaal.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href={`/app/billing?plan=ahead&interval=yearly&from=${encodeURIComponent(`/app/courses/${course.slug}/${lesson.slug}`)}`}>
              Word lid om verder te gaan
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
              <p className="eyebrow">
                <span className="rounded-[4px] bg-bg-inverse px-1 py-px text-fg-inverse">{String(course.modules.indexOf(courseModule) + 1).padStart(2, "0")}</span> {courseModule.title}
              </p>
              <header className="mt-4">
                <h1 className="font-display text-h1 font-bold leading-[1.1] tracking-[-0.02em]">{lesson.title}</h1>
                <ul className="mt-4 flex flex-wrap items-center gap-2">
                  {chips.map((chip) => (
                    <li
                      key={chip.label}
                      className="inline-flex items-center gap-1.5 rounded-full bg-bg-elevated px-2.5 py-1 text-[12.5px] text-fg-muted font-medium"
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

  if (scene) {
    const lessonQuiz = quizForScene(scene.id);
    const workFile = workMarkdown(scene.id);
    return (
      <div data-wide style={courseStyle(course.slug)}>
        <ScenePlayer
          initialStep={initialStep}
          scene={scene}
          wide={stageOverflow(scene) > 2}
          title={lesson.title}
          summary={lesson.summary}
          courseTitle={course.title}
          courseHref={`/app/courses/${course.slug}`}
          position={{ moduleNumber: course.modules.indexOf(courseModule) + 1, moduleTitle: courseModule.title, lessonIndex: courseModule.lessons.findIndex((l) => l.slug === lesson.slug) + 1, lessonTotal: courseModule.lessons.length, minutes: lesson.minutes }}
          nav={<LessonSidebar course={course} currentSlug={lesson.slug} done={done} paid={paid} embedded />}
          finale={{
            prev: prev ? { href: `/app/courses/${course.slug}/${prev.slug}`, title: prev.title } : null,
            next: next ? { href: `/app/courses/${course.slug}/${next.slug}`, title: next.title } : null,
            quiz: isLastInModule && quizHref ? { href: quizHref, title: courseModule.title } : null,
            // Een les met een afrondingsquiz rond je af met zeven vragen, één per keer (feedback 02-12-2026); de antwoorden
            // blijven op de server. Daarna: wat je verdiende, wat je nu hebt en wat nu komt.
            complete: lessonQuiz ? (
              <LessonQuizFinish
                courseSlug={course.slug}
                lessonSlug={lesson.slug}
                questions={lessonQuiz.questions.map((q) => ({ id: q.id, prompt: q.prompt, options: q.options }))}
                initial={done.has(lesson.slug)}
                next={next ? { href: `/app/courses/${course.slug}/${next.slug}`, title: next.title } : null}
                courseHref={`/app/courses/${course.slug}`}
                work={workFile ? { title: workFile.title, noun: workNoun(scene.id), href: `/app/werkstuk/${scene.id}` } : null}
                resources={course.resources}
                paid={paid}
                practice={lessonQuiz.practice ?? null}
              />
            ) : (
              <LessonCompleteButton
                courseSlug={course.slug}
                lessonSlug={lesson.slug}
                initial={done.has(lesson.slug)}
                next={next ? { href: `/app/courses/${course.slug}/${next.slug}`, title: next.title } : null}
                courseHref={`/app/courses/${course.slug}`}
              />
            ),
            tools: (
              <>
                <BookmarkButton kind="lesson" refId={`${course.slug}/${lesson.slug}`} title={lesson.title} href={`/app/courses/${course.slug}/${lesson.slug}`} initial={bookmarked} compact />
                <CorrectionNote path={`/app/courses/${course.slug}/${lesson.slug}`} />
              </>
            ),
            notes: <NotesPanel courseSlug={course.slug} lessonSlug={lesson.slug} initial={note} />,
            resources: course.resources,
            paid,
            sources: lesson.sources,
            extra: <SceneLessonExtra Body={Body} />,
          }}
        />
      </div>
    );
  }

  // Tekstles: hetzelfde kader en dezelfde balk als een scèneles, met de boom links en de tekst rechts.
  return (
    <TextLessonFrame style={courseStyle(course.slug)} title={lesson.title} courseTitle={course.title} courseHref={`/app/courses/${course.slug}`} nav={<LessonSidebar course={course} currentSlug={lesson.slug} done={done} paid={paid} embedded />}>
        <article className="min-w-0 px-5 py-7 sm:px-10 sm:py-9">
          <LessonPlayer
            bodyId="lesbody"
            header={header}
            body={
              <div id="lesbody" className="measure text-[17px] leading-[1.65]">
                {Body ? <Body /> : notFound()}
              </div>
            }
            finale={<LessonFinale course={course} lesson={lesson} paid={paid} done={done.has(lesson.slug)} bookmarked={bookmarked} note={note} isLastInModule={isLastInModule} quizHref={quizHref} prev={prev} next={next} />}
          />
        </article>
    </TextLessonFrame>
  );
}

type Chip = { icon?: typeof Clock; label: string };


/** Afronden, notities, materiaal en vorige/volgende les. Als servercomponent, zodat de clientspeler één element krijgt. */
function LessonFinale({ course, lesson, paid, done, bookmarked, note, isLastInModule, quizHref, prev, next }: {
  course: NonNullable<ReturnType<typeof getCourse>>;
  lesson: { slug: string; title: string };
  paid: boolean;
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
              <div className="mt-5 flex flex-wrap items-center gap-3 rounded-[12px] bg-bg-elevated p-4">
                <LessonCompleteButton courseSlug={course.slug} lessonSlug={lesson.slug} initial={done} next={next ? { href: `/app/courses/${course.slug}/${next.slug}`, title: next.title } : null} courseHref={`/app/courses/${course.slug}`} />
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

              <div className="mt-5 grid gap-5">
                <NotesPanel courseSlug={course.slug} lessonSlug={lesson.slug} initial={note} />
                {course.resources.length > 0 && (
                  <div>
                    <p className="eyebrow">Materiaal bij deze cursus</p>
                    <div className="mt-2">
                      <ResourceList resources={course.resources} paid={paid} compact />
                    </div>
                  </div>
                )}
              </div>

              <nav aria-label="Lesnavigatie" className="mt-5 grid gap-3 sm:grid-cols-2">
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
    <details className="group rounded-[12px] bg-bg-elevated">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 font-display text-[16px] font-semibold [&::-webkit-details-marker]:hidden">
        Verdieping: de uitleg als tekst
        <ArrowRight className="size-4 shrink-0 text-fg-muted transition-transform group-open:rotate-90 motion-reduce:transition-none" aria-hidden />
      </summary>
      <div id="lesbody" className="measure px-4 pb-4">
        {Body ? <Body /> : null}
      </div>
    </details>
  );
}
