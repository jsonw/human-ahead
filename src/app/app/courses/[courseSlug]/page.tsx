import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Award, BookOpen, Clock, Hammer } from "lucide-react";
import { CourseVisual } from "@/components/brand/CourseVisual";
import { Curriculum } from "@/components/learn/Curriculum";
import { EnrollButton } from "@/components/learn/EnrollButton";
import { Button } from "@/components/ui/Button";
import { StartCourseLink } from "@/components/learn/StartCourseLink";
import { Card } from "@/components/ui/Card";
import { MetaItem, MetaRow } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/ui/Nav";
import { ProgressRing } from "@/components/ui/Progress";
import { getCourse, lessonCount, hoursLabel } from "@/content/courses";
import { courseStyle } from "@/content/hues";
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
  const total = lessonCount(course);

  return (
    <div className="space-y-10">
      <Breadcrumbs items={[{ label: "Leren", href: "/app/learn" }, { label: course.title }]} />

      {/* Koptekst: wie, wat, en de ene volgende stap — zonder los kaartje per onderdeel. */}
      <header style={courseStyle(course.slug)} className="tile grid gap-8 p-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start lg:p-8">
        <div className="flex gap-5">
          <CourseVisual slug={course.slug} className="hidden size-20 shrink-0 sm:block" />
          <div className="min-w-0">
            <p className="font-mono text-label uppercase tracking-[0.14em] text-fg-subtle">Cursus {String(course.number).padStart(2, "0")}</p>
            <h1 className="mt-2 font-display text-h1 font-bold leading-[1.1] tracking-[-0.02em]">{course.title}</h1>
            <p className="mt-2 max-w-2xl text-lead text-fg-muted">{course.subtitle}</p>
            <p className="mt-4 text-copy">
              <span className="text-fg-subtle">Je bouwt: </span>
              <span className="font-semibold">{course.builds}</span>
            </p>
            <MetaRow className="mt-5">
              <MetaItem icon={BookOpen}>{total} lessen</MetaItem>
              <MetaItem icon={Clock}>{hoursLabel(course)}</MetaItem>
              <MetaItem icon={Hammer}>{course.finalProject.deliverables.length} opleveringen</MetaItem>
            </MetaRow>
          </div>
        </div>

        {/* Voortgang en de enige primaire actie staan samen, rechts. */}
        {enrollment ? (
          <Card variant="card" padding="md" className="lg:w-72">
            <div className="flex items-center gap-4">
              <ProgressRing value={pct} size={60} stroke={6} />
              <div className="min-w-0">
                <p className="font-display text-h3 font-bold">
                  {done.size} van {total}
                </p>
                <p className="text-copy text-fg-subtle">lessen afgerond</p>
              </div>
            </div>
            <div className="mt-5">
              {next && done.size === 0 && (paid || next.free) ? (
                // Eerste keer: via de cursusintroductie (eenmalig, over te slaan).
                <StartCourseLink slug={course.slug} lessonHref={`/app/courses/${course.slug}/${next.slug}`} className="w-full">
                  Begin de eerste les
                  <ArrowRight className="size-4" aria-hidden />
                </StartCourseLink>
              ) : next ? (
                <Button href={paid || next.free ? `/app/courses/${course.slug}/${next.slug}` : `/app/billing?plan=ahead&interval=yearly&from=${encodeURIComponent(`/app/courses/${course.slug}/${next.slug}`)}`} className="w-full">
                  {!(paid || next.free) ? "Word Ahead en ga verder" : done.size === 0 ? "Begin de eerste les" : "Ga verder"}
                  <ArrowRight className="size-4" aria-hidden />
                </Button>
              ) : (
                <div className="space-y-2.5">
                  <p className="inline-flex items-center gap-2 text-copy font-medium text-ok-text">
                    <Award className="size-4" aria-hidden />
                    Cursus afgerond.
                  </p>
                  {cert ? (
                    <Button href={`/verify/${cert.verificationCode}`} className="w-full">
                      Bekijk je certificaat
                      <ArrowRight className="size-4" aria-hidden />
                    </Button>
                  ) : null}
                  <Button href="/app/learn" variant={cert ? "secondary" : "primary"} className="w-full">
                    Kies je volgende cursus
                  </Button>
                </div>
              )}
            </div>
            {next && <p className="mt-3 line-clamp-2 text-copy text-fg-muted">Volgende: {next.title}</p>}
            <Link href={`/app/courses/${course.slug}/intro`} className="mt-3 inline-block text-copy font-medium text-fg-muted underline underline-offset-4 hover:text-fg" data-course-intro-link>
              Bekijk de introductie (1 minuut)
            </Link>
          </Card>
        ) : (
          <Card variant="card" padding="md" className="lg:w-72">
            <p className="font-display text-h3 font-bold">Nog niet begonnen</p>
            <p className="mt-1.5 text-copy text-fg-muted">Schrijf je in en je voortgang wordt per les bewaard.</p>
            <div className="mt-5">
              <EnrollButton courseSlug={course.slug} />
            </div>
            {!paid && (
              <p className="mt-3 text-copy text-fg-subtle">
                Met Explore volg je de gratis lessen.{" "}
                <Link href="/app/billing?plan=ahead&interval=yearly" className="text-accent-text underline underline-offset-4">
                  Ahead
                </Link>{" "}
                opent de hele cursus.
              </p>
            )}
          </Card>
        )}
      </header>

      {/* Eén leeskolom. Het programma eerst, de context eronder: een derde
          kolom naast de navigatie maakte het scherm onrustig. */}
      <section>
        <h2 className="font-display text-h2 font-bold tracking-[-0.01em]">Het programma</h2>
        <p className="mt-2 text-copy text-fg-muted">
          {course.modules.length} modules, {total} lessen. {next ? "De module met je volgende les staat open." : "Alles afgerond; bekijk een les opnieuw wanneer je wilt."}
        </p>
        <Curriculum course={course} mode="learn" done={done} paid={paid} className="mt-6" />
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card variant="quiet" padding="md">
          <p className="font-mono text-label uppercase tracking-[0.14em] text-fg-subtle">Eindproject</p>
          <p className="mt-2 font-display text-h3 font-semibold">{course.finalProject.title}</p>
          <ul className="mt-3 space-y-1.5 text-copy text-fg-muted">
            {course.finalProject.deliverables.map((d) => (
              <li key={d} className="flex items-start gap-2">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-subtle" />
                {d}
              </li>
            ))}
          </ul>
          <Link href="/app/execute" className="mt-4 inline-flex items-center gap-1 text-copy text-accent-text underline underline-offset-4">
            Implementatietaken
          </Link>
        </Card>

        {course.resources.length > 0 && (
          <Card variant="quiet" padding="md">
            <p className="font-mono text-label uppercase tracking-[0.14em] text-fg-subtle">Materiaal</p>
            <ul className="mt-3 space-y-1.5 text-copy">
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

    </div>
  );
}
