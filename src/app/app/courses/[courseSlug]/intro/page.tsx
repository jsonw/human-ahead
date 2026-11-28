import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseIntroduction, type CourseIntroData } from "@/components/learn/CourseIntroduction";
import { courseIntros, courseRouteScene, courseWelcomeScene } from "@/content/course-intros";
import { flatLessons, getCourse } from "@/content/courses";
import { toDiagram } from "@/engine/diagram";
import { requireSession } from "@/lib/session";

/**
 * Cursusintroductie (/app/courses/[cursus]/intro): vier korte scènes vóór de eerste les.
 * Geen voorwaarde voor de voortgang; vanuit het cursusoverzicht altijd opnieuw te openen.
 */
export async function generateMetadata({ params }: PageProps<"/app/courses/[courseSlug]/intro">): Promise<Metadata> {
  const { courseSlug } = await params;
  const course = getCourse(courseSlug);
  return { title: course ? `Introductie: ${course.title}` : "Introductie", robots: { index: false } };
}

export default async function CourseIntroPage({ params }: PageProps<"/app/courses/[courseSlug]/intro">) {
  const { courseSlug } = await params;
  const course = getCourse(courseSlug);
  if (!course) notFound();
  await requireSession(`/app/courses/${courseSlug}/intro`);
  const lessons = flatLessons(course);
  const why = courseIntros[course.slug] ?? { title: course.title, text: course.description, from: course.subtitle, to: course.outcome };
  const data: CourseIntroData = {
    slug: course.slug,
    title: course.title,
    why,
    learn: courseIntros[course.slug]?.learn ?? course.youLearn.slice(0, 4),
    exercises: lessons.filter((l) => l.kind === "exercise").length,
    welcome: why.welcome ? { quote: why.welcome.quote, promise: why.welcome.promise } : null,
    forWho: course.forWho[0] ?? null,
    modules: course.modules.length,
    lessons: lessons.length,
    hours: course.hours,
    outcome: course.outcome,
    builds: course.builds,
    deliverables: course.finalProject.deliverables.slice(0, 3),
  };
  const welcome = why.welcome ? toDiagram(courseWelcomeScene(course.slug, why.welcome)) : null;
  return <CourseIntroduction data={data} welcomeScene={welcome} route={toDiagram(courseRouteScene(course))} startHref={`/app/courses/${course.slug}/${lessons[0]?.slug ?? ""}`} overviewHref={`/app/courses/${course.slug}`} />;
}
