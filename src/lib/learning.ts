import { courses, flatLessons, getCourse, lessonXp, lessonCount } from "@/content/courses";
import { XP, levelFor } from "@/content/gamification";
import type { Course } from "@/content/types";

/**
 * Pure learning helpers. Data access lives in lib/repo; these functions only
 * compute on what the repo returns, so they work identically for real and
 * demo members.
 */

/** Percentage of lessons done, counting only lessons that still exist. */
export function percentDone(course: Course, done: Set<string>) {
  const total = lessonCount(course);
  if (!total) return 0;
  const valid = flatLessons(course).filter((l) => done.has(l.slug)).length;
  return Math.round((valid / total) * 100);
}

export function nextLesson(course: Course, done: Set<string>) {
  return flatLessons(course).find((l) => !done.has(l.slug)) ?? null;
}

export function levelInfo(xp: number) {
  return { xp, ...levelFor(xp) };
}

/** ISO date (YYYY-MM-DD) of the Monday of the current week, UTC. */
export function weekStart(date = new Date()) {
  const d = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() - day + 1);
  return d.toISOString().slice(0, 10);
}

/** Consecutive days with activity ending today or yesterday. Never shames: just a number. */
export function streakFrom(activity: Map<string, number>) {
  let streak = 0;
  const cursor = new Date();
  const todayKey = cursor.toISOString().slice(0, 10);
  if (!activity.has(todayKey)) cursor.setUTCDate(cursor.getUTCDate() - 1);
  for (;;) {
    const key = cursor.toISOString().slice(0, 10);
    if (!activity.has(key)) break;
    streak++;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return streak;
}

export function weekLessons(activity: Map<string, number>) {
  const start = weekStart();
  let n = 0;
  for (const [day, count] of activity) if (day >= start) n += count;
  return n;
}

/**
 * Rule-based recommendations. Deliberately simple and explainable: no ML.
 * Picks the first course in the user's preferred path that isn't done,
 * falling back to the canonical order.
 */
export function recommendNext(opts: { interests: string[]; experience: string | null; completed: Set<string>; enrolled: Set<string> }): Course[] {
  const order: string[] = [];
  const push = (...slugs: string[]) => slugs.forEach((s) => !order.includes(s) && order.push(s));

  if (opts.interests.includes("vindbaarheid")) push("ai-voor-ondernemers", "seo-geo-ai-search");
  if (opts.interests.includes("automatisering")) push("ai-voor-ondernemers", "ai-assistenten", "ai-automatiseren");
  if (opts.interests.includes("marketing")) push("ai-voor-ondernemers", "ai-assistenten", "ai-marketing");
  if (opts.interests.includes("content")) push("ai-voor-ondernemers", "ai-assistenten", "ai-content");
  if (opts.interests.includes("klantcontact")) push("ai-voor-ondernemers", "ai-assistenten", "ai-klantcontact");
  if (opts.interests.includes("bouwen")) push("ai-voor-ondernemers", "ai-automatiseren", "bouwen-met-ai");
  if (opts.interests.includes("strategie")) push("ai-voor-ondernemers", "ai-operating-system");
  push(...courses.map((c) => c.slug));

  return order
    .map(getCourse)
    .filter((c): c is Course => Boolean(c) && !opts.completed.has(c!.slug) && !opts.enrolled.has(c!.slug))
    .slice(0, 3);
}

/** XP amount for completing a lesson, by its kind. */
export function xpForLesson(course: Course, lessonSlug: string) {
  const lesson = flatLessons(course).find((l) => l.slug === lessonSlug);
  return lesson ? lessonXp(lesson) : XP.lesson;
}
