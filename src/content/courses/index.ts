import type { Course, CourseCategory, Lesson, Level, Module } from "@/content/types";
import { aiVoorOndernemers } from "./01-ai-voor-ondernemers";
import { aiAssistenten } from "./02-ai-assistenten";
import { seoGeoAiSearch } from "./03-seo-geo-ai-search";
import { aiMarketing } from "./04-ai-marketing";
import { aiContent } from "./05-ai-content";
import { aiAutomatiseren } from "./06-ai-automatiseren";
import { bouwenMetAi } from "./07-bouwen-met-ai";
import { aiKlantcontact } from "./08-ai-klantcontact";
import { aiOperatingSystem } from "./09-ai-operating-system";

export const courses: Course[] = [
  aiVoorOndernemers,
  aiAssistenten,
  seoGeoAiSearch,
  aiMarketing,
  aiContent,
  aiAutomatiseren,
  bouwenMetAi,
  aiKlantcontact,
  aiOperatingSystem,
];

export const publishedCourses = courses.filter((c) => c.status === "published");

export const CATEGORY_LABEL: Record<CourseCategory, string> = {
  basis: "Basis",
  marketing: "Marketing",
  vindbaarheid: "Vindbaarheid",
  content: "Content",
  automatisering: "Automatisering",
  bouwen: "Bouwen",
  klantcontact: "Klantcontact",
  strategie: "Strategie",
};

export const LEVEL_LABEL: Record<Level, string> = {
  beginner: "Beginner",
  intermediate: "Gevorderd",
  advanced: "Expert",
};

export const LESSON_KIND_LABEL: Record<Lesson["kind"], string> = {
  read: "Leesles",
  explain: "Explain",
  "watch-me-build": "Watch me build",
  "build-with-me": "Build with me",
  teardown: "Teardown",
  "quick-win": "Quick win",
  exercise: "Oefening",
  project: "Eindproject",
  quiz: "Quiz",
};

export function getCourse(slug: string): Course | undefined {
  return courses.find((c) => c.slug === slug);
}

export type FlatLesson = Lesson & { moduleSlug: string; moduleTitle: string; index: number };

/** All lessons of a course in reading order, annotated with their module. */
export function flatLessons(course: Course): FlatLesson[] {
  let index = 0;
  return course.modules.flatMap((m) =>
    m.lessons.map((l) => ({ ...l, moduleSlug: m.slug, moduleTitle: m.title, index: index++ })),
  );
}

export function lessonCount(course: Course) {
  return course.modules.reduce((n, m) => n + m.lessons.length, 0);
}

export function totalMinutes(course: Course) {
  return course.modules.reduce((n, m) => n + m.lessons.reduce((s, l) => s + l.minutes, 0), 0);
}

/** Studieduur zoals overal getoond: berekend uit de lessen, afgerond op hele uren. */
export function hoursLabel(course: Course) {
  return `ongeveer ${Math.max(1, Math.round(totalMinutes(course) / 60))} uur`;
}

export function videoCount(course: Course) {
  return course.modules.reduce((n, m) => n + m.lessons.filter((l) => l.video).length, 0);
}

/** Share of minutes spent doing rather than reading — the "hands-on rule". */
export function handsOnShare(course: Course) {
  const doing = new Set<Lesson["kind"]>(["exercise", "project", "build-with-me", "quiz"]);
  const total = totalMinutes(course);
  if (!total) return 0;
  const hands = course.modules.reduce(
    (n, m) => n + m.lessons.filter((l) => doing.has(l.kind)).reduce((s, l) => s + l.minutes, 0),
    0,
  );
  return Math.round((hands / total) * 100);
}

export function findLesson(course: Course, lessonSlug: string): { module: Module; lesson: Lesson; flat: FlatLesson } | null {
  const flat = flatLessons(course).find((l) => l.slug === lessonSlug);
  if (!flat) return null;
  const courseModule = course.modules.find((m) => m.slug === flat.moduleSlug)!;
  const lesson = courseModule.lessons.find((l) => l.slug === lessonSlug)!;
  return { module: courseModule, lesson, flat };
}

export function freeLessons(course: Course) {
  return flatLessons(course).filter((l) => l.free);
}

export function quizCount(course: Course) {
  return course.modules.reduce((n, m) => n + (m.quiz?.length ?? 0), 0);
}

/** Lesson XP: per-lesson override or the default by kind. */
export function lessonXp(lesson: Lesson) {
  if (lesson.xp) return lesson.xp;
  switch (lesson.kind) {
    case "exercise":
    case "build-with-me":
      return 40;
    case "project":
      return 150;
    default:
      return 20;
  }
}
