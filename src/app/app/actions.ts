"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { flatLessons, getCourse } from "@/content/courses";
import { XP, badges } from "@/content/gamification";
import { xpForLesson } from "@/lib/learning";
import { track } from "@/lib/analytics";
import { getSession } from "@/lib/session";

type Result = { ok: boolean; message?: string; xp?: number; badges?: string[] };

/** Enrol the current member in a course. */
export async function enroll(courseSlug: string): Promise<Result> {
  const session = await getSession();
  if (!session) return { ok: false, message: "Niet ingelogd." };
  if (!getCourse(courseSlug)) return { ok: false, message: "Onbekende cursus." };
  const ok = await session.repo.enroll(courseSlug);
  if (!ok) return { ok: false, message: "Inschrijven mislukt." };
  revalidatePath("/app", "layout");
  redirect(`/app/courses/${courseSlug}`);
}

/**
 * Mark a lesson complete (or undo). Awards XP once per reason, records daily
 * activity, closes modules/courses, issues certificates and evaluates badges.
 * Identical for real and demo members.
 */
export async function setLessonComplete(courseSlug: string, lessonSlug: string, complete: boolean): Promise<Result> {
  const session = await getSession();
  if (!session) return { ok: false, message: "Niet (meer) ingelogd." };
  const { repo } = session;
  const course = getCourse(courseSlug);
  if (!course) return { ok: false, message: "Onbekende cursus." };
  const lesson = flatLessons(course).find((l) => l.slug === lessonSlug);
  if (!lesson) return { ok: false, message: "Onbekende les." };

  if (!complete) {
    const ok = await repo.setLessonDone(courseSlug, lesson.moduleSlug, lessonSlug, false);
    revalidatePath("/app", "layout");
    return ok ? { ok: true } : { ok: false, message: "Terugdraaien mislukt." };
  }

  await repo.enroll(courseSlug);
  const ok = await repo.setLessonDone(courseSlug, lesson.moduleSlug, lessonSlug, true);
  if (!ok) return { ok: false, message: "Opslaan mislukt. Probeer het opnieuw." };

  const amount = xpForLesson(course, lessonSlug);
  const earned = (await repo.addXp(`lesson:${courseSlug}/${lessonSlug}`, amount)) ? amount : 0;
  await repo.recordActivity(new Date().toISOString().slice(0, 10));

  const done = (await repo.getProgressMap()).get(courseSlug) ?? new Set<string>();
  const courseModule = course.modules.find((m) => m.slug === lesson.moduleSlug)!;
  if (courseModule.lessons.every((l) => done.has(l.slug))) {
    await repo.markModuleDone(courseSlug, courseModule.slug);
    await repo.addXp(`module:${courseSlug}/${courseModule.slug}`, XP.module);
  }
  if (flatLessons(course).every((l) => done.has(l.slug))) {
    await repo.markCourseCompleted(courseSlug);
    await repo.addXp(`course:${courseSlug}`, XP.course);
    await repo.issueCertificate(courseSlug);
  }

  // Badges
  const [progress, enrollments] = await Promise.all([repo.getProgressMap(), repo.getEnrollments()]);
  const totalLessons = [...progress.values()].reduce((n, s) => n + s.size, 0);
  const completedSet = new Set(enrollments.filter((e) => e.completedAt).map((e) => e.courseSlug));
  const newBadges: string[] = [];
  for (const badge of badges) {
    let earn = false;
    switch (badge.rule.kind) {
      case "first-lesson":
        earn = totalLessons >= 1;
        break;
      case "course-complete":
        earn = completedSet.has(badge.rule.course);
        break;
      case "all-courses":
        earn = completedSet.size >= 9;
        break;
      case "lessons-count":
        earn = totalLessons >= badge.rule.count;
        break;
      default:
        earn = false;
    }
    if (earn && (await repo.awardBadge(badge.slug))) newBadges.push(badge.slug);
  }

  revalidatePath("/app", "layout");
  return { ok: true, xp: earned, badges: newBadges };
}

const noteSchema = z.string().max(20000);

export async function saveNote(courseSlug: string, lessonSlug: string, body: string): Promise<Result> {
  const session = await getSession();
  if (!session) return { ok: false };
  const parsed = noteSchema.safeParse(body);
  if (!parsed.success) return { ok: false, message: "Notitie is te lang." };
  return { ok: await session.repo.saveNote(courseSlug, lessonSlug, parsed.data) };
}

export async function toggleBookmark(kind: string, ref: string, title: string, href: string): Promise<Result & { bookmarked?: boolean }> {
  const session = await getSession();
  if (!session) return { ok: false, message: "Niet ingelogd." };
  const bookmarked = await session.repo.toggleBookmark(kind, ref, title, href);
  revalidatePath("/app/bookmarks");
  return { ok: true, bookmarked };
}

export async function submitQuiz(courseSlug: string, moduleSlug: string, answers: Record<string, string>): Promise<Result & { score?: number; total?: number; passed?: boolean }> {
  const session = await getSession();
  if (!session) return { ok: false, message: "Niet ingelogd." };
  const course = getCourse(courseSlug);
  const courseModule = course?.modules.find((m) => m.slug === moduleSlug);
  if (!course || !courseModule || !courseModule.quiz) return { ok: false, message: "Onbekende quiz." };

  const gradable = courseModule.quiz.filter((q) => q.kind !== "reflection");
  let score = 0;
  for (const q of gradable) {
    const correct = q.options?.find((o) => o.correct)?.id;
    if (correct && answers[q.id] === correct) score++;
  }
  const total = gradable.length;
  const passed = total === 0 ? true : score / total >= 0.7;

  await session.repo.recordQuizAttempt({ courseSlug, moduleSlug, score, total, passed, answers });
  let xp = 0;
  if (passed && (await session.repo.addXp(`quiz:${courseSlug}/${moduleSlug}`, XP.quizPass))) xp = XP.quizPass;
  revalidatePath("/app", "layout");
  return { ok: true, score, total, passed, xp };
}

export async function setWeeklyGoal(goal: number): Promise<Result> {
  const session = await getSession();
  if (!session) return { ok: false };
  if (![1, 3, 5, 7].includes(goal)) return { ok: false, message: "Ongeldig doel." };
  const ok = await session.repo.updateProfile({ weeklyGoal: goal });
  revalidatePath("/app");
  return { ok };
}

export async function toggleImplementationTask(id: string, done: boolean): Promise<Result> {
  const session = await getSession();
  if (!session) return { ok: false };
  const ok = await session.repo.toggleTask(id, done);
  revalidatePath("/app", "layout");
  return { ok };
}

const onboardingSchema = z.object({
  persona: z.enum(["starter", "zzp", "mkb", "marketing", "operations", "developer", "other"]),
  interests: z.array(z.string()).max(8),
  experience: z.enum(["new", "occasional", "daily", "advanced"]),
  weeklyGoal: z.coerce.number().refine((n) => [1, 3, 5, 7].includes(n)),
});

export async function completeOnboarding(_prev: Result | null, form: FormData): Promise<Result> {
  const session = await getSession();
  if (!session) return { ok: false, message: "Niet ingelogd." };
  const parsed = onboardingSchema.safeParse({ persona: form.get("persona"), interests: form.getAll("interests"), experience: form.get("experience"), weeklyGoal: form.get("weeklyGoal") });
  if (!parsed.success) return { ok: false, message: "Beantwoord alle vragen." };
  await session.repo.savePreferences({ persona: parsed.data.persona, interests: parsed.data.interests, experience: parsed.data.experience });
  await session.repo.updateProfile({ onboardingCompleted: true, weeklyGoal: parsed.data.weeklyGoal });
  await track("onboarding_completed", { persona: parsed.data.persona }, session.isDemo ? null : session.user.id);
  revalidatePath("/app", "layout");
  const plan = String(form.get("plan") ?? "");
  redirect(plan && plan !== "explore" ? `/app/onboarding/klaar?plan=${encodeURIComponent(plan)}` : "/app/onboarding/klaar");
}
