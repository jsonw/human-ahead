import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Award, CheckCircle2, Circle, Clock, Lock, PlayCircle, Sparkles, Unlock } from "lucide-react";
import { CourseVisual } from "@/components/brand/CourseVisual";
import { EnrollButton } from "@/components/learn/EnrollButton";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/Progress";
import { LESSON_KIND_LABEL, getCourse, lessonCount } from "@/content/courses";
import { nextLesson, percentDone } from "@/lib/learning";
import { getEntitlements } from "@/lib/entitlements";
import { requireSession } from "@/lib/session";

export async function generateMetadata({ params }: PageProps<"/app/courses/[courseSlug]">): Promise<Metadata> {
  const { courseSlug } = await params;
  return { title: getCourse(courseSlug)?.title ?? "Cursus", robots: { index: false } };
}

export default async function AppCoursePage({ params }: PageProps<"/app/courses/[courseSlug]">) {
  const { courseSlug } = await params;
  const course = getCourse(courseSlug);
  if (!course) notFound();
  const { repo, profile } = await requireSession(`/app/courses/${courseSlug}`);
  const paid = getEntitlements(profile).paid;

  const [enrollments, progress, certs] = await Promise.all([repo.getEnrollments(), repo.getProgressMap(), repo.getCertificates()]);
  const enrollment = enrollments.find((e) => e.courseSlug === course.slug);
  const done = progress.get(course.slug) ?? new Set<string>();
  const pct = percentDone(course, done);
  const next = nextLesson(course, done);
  const cert = certs.find((c) => c.courseSlug === course.slug) ?? null;

  return (
    <div className="space-y-8">
      <Link href="/app/learn" className="inline-flex items-center gap-1.5 text-sm text-fg-subtle hover:text-fg"><ArrowLeft className="size-3.5" aria-hidden />Leren</Link>

      <header className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex gap-5">
          <CourseVisual slug={course.slug} className="hidden size-24 shrink-0 sm:block" />
          <div className="min-w-0">
            <p className="font-mono text-xs text-fg-subtle">Cursus {String(course.number).padStart(2, "0")}</p>
            <h1 className="mt-1 text-3xl font-bold sm:text-4xl">{course.title}</h1>
            <p className="mt-2 text-fg-muted">{course.subtitle}</p>
            <p className="mt-3 text-[0.9375rem]">Je bouwt: <span className="font-semibold">{course.builds}</span></p>
            {enrollment ? (
              <div className="mt-5 max-w-md">
                <div className="mb-1.5 flex justify-between text-sm"><span className="text-fg-muted">{done.size} van {lessonCount(course)} lessen</span><span className="font-display font-bold">{pct}%</span></div>
                <ProgressBar value={pct} label={`Voortgang ${course.title}`} />
                <div className="mt-5 flex flex-wrap gap-3">
                  {next ? (
                    <Button href={`/app/courses/${course.slug}/${next.slug}`}>Verder met &ldquo;{next.title}&rdquo;<ArrowRight className="size-4" aria-hidden /></Button>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-4 py-2.5 text-sm font-medium text-accent-text"><Award className="size-4" aria-hidden />Cursus afgerond. Mooi werk.</span>
                  )}
                  {cert && <Button href={`/certificate/${cert.verificationCode}`} variant="secondary">Bekijk certificaat</Button>}
                </div>
              </div>
            ) : (
              <div className="mt-5">
                <EnrollButton courseSlug={course.slug} />
                {!paid && <p className="mt-2 text-xs text-fg-subtle">Met Explore volg je de gratis lessen. <Link href="/membership" className="text-accent-text underline underline-offset-4">Ahead</Link> opent de hele cursus.</p>}
              </div>
            )}
          </div>
        </div>
        <aside className="rounded-xl border border-line bg-bg-elevated p-5">
          <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle">Eindproject</p>
          <p className="mt-1.5 font-display text-base font-semibold">{course.finalProject.title}</p>
          <ul className="mt-3 space-y-1.5 text-sm text-fg-muted">
            {course.finalProject.deliverables.map((d) => (
              <li key={d} className="flex items-start gap-2"><span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-subtle" />{d}</li>
            ))}
          </ul>
          <Link href="/app/execute" className="mt-4 inline-flex items-center gap-1 text-sm text-accent-text underline underline-offset-4">Implementatietaken</Link>
        </aside>
      </header>

      <div className="space-y-4">
        {course.modules.map((m, mi) => {
          const doneInModule = m.lessons.filter((l) => done.has(l.slug)).length;
          const moduleDone = doneInModule === m.lessons.length;
          return (
            <section key={m.slug} className="overflow-hidden rounded-xl border border-line bg-bg-elevated">
              <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
                <div>
                  <p className="font-mono text-xs text-fg-subtle">Module {String(mi + 1).padStart(2, "0")}</p>
                  <h2 className="mt-0.5 font-display text-lg font-bold">{m.title}</h2>
                  <p className="text-sm text-accent-text">{m.promise}</p>
                </div>
                <span className={moduleDone ? "inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-3 py-1.5 text-xs font-medium text-accent-text" : "rounded-full bg-bg-muted px-3 py-1.5 font-mono text-xs text-fg-subtle"}>
                  {moduleDone && <CheckCircle2 className="size-3.5" aria-hidden />}{doneInModule}/{m.lessons.length}
                </span>
              </header>
              <ol className="divide-y divide-line">
                {m.lessons.map((l) => {
                  const isDone = done.has(l.slug);
                  const locked = !paid && !l.free;
                  return (
                    <li key={l.slug}>
                      <Link href={locked ? "/membership" : `/app/courses/${course.slug}/${l.slug}`} className="flex items-start gap-4 px-5 py-3.5 transition-colors hover:bg-bg-muted/40 sm:px-6">
                        {isDone ? <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent-text" aria-hidden /> : locked ? <Lock className="mt-0.5 size-5 shrink-0 text-fg-subtle" aria-hidden /> : <Circle className="mt-0.5 size-5 shrink-0 text-fg-subtle" aria-hidden />}
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                            <span className={isDone ? "font-medium text-fg-subtle" : "font-medium"}>{l.title}</span>
                            <Badge tone="neutral">{l.video && <PlayCircle className="size-3" aria-hidden />}{LESSON_KIND_LABEL[l.kind]}</Badge>
                            {l.free && !paid && <Badge tone="accent"><Unlock className="size-3" aria-hidden />Gratis</Badge>}
                          </div>
                          <p className="mt-0.5 line-clamp-1 text-sm text-fg-subtle">{l.summary}</p>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-fg-subtle"><Clock className="size-3" aria-hidden />{l.minutes}</span>
                      </Link>
                    </li>
                  );
                })}
                {m.quiz && m.quiz.length > 0 && (
                  <li>
                    <Link href={paid ? `/app/courses/${course.slug}/quiz/${m.slug}` : "/membership"} className="flex items-center gap-4 bg-bg-muted/30 px-5 py-3 text-sm transition-colors hover:bg-bg-muted/60 sm:px-6">
                      <Sparkles className="size-4 text-fg-subtle" aria-hidden />
                      <span className="flex-1">Controleer jezelf · {m.quiz.length} vragen</span>
                      <ArrowRight className="size-3.5 text-fg-subtle" aria-hidden />
                    </Link>
                  </li>
                )}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}
