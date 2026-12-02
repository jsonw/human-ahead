"use server";

import { safeInternalPath } from "@/lib/utils";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { flatLessons, getCourse } from "@/content/courses";
import { XP, badges } from "@/content/gamification";
import { earnedCredentials, type CredentialKind } from "@/content/credentials";
import type { LearningRepo } from "@/lib/repo/types";
import { streakFrom, weekLessons, weekStart, xpForLesson } from "@/lib/learning";
import { getEntitlements } from "@/lib/entitlements";
import { track } from "@/lib/analytics";
import { getSession } from "@/lib/session";
import { quizForScene } from "@/content/quizzes";
import { lessonQuizPass } from "@/content/quizzes/types";

type Result = {
  ok: boolean;
  message?: string;
  xp?: number;
  badges?: string[];
  /** Beloningsmomenten bij afronden: module en cursus af, en de code van het nieuwe certificaat. */
  moduleDone?: string;
  courseDone?: boolean;
  certificate?: string;
  /** Weekdoel deze week net gehaald (bonus-XP). */
  weekGoal?: boolean;
  /** Bewijzen die de server zojuist heeft uitgereikt (na controle van de voorwaarden). */
  credentials?: AwardedCredential[];
};

export type AwardedCredential = { kind: CredentialKind; subject: string; title: string; code?: string };

/**
 * Reikt de bewijzen uit waaraan de leerling nu voldoet en die hij nog niet heeft. De voorwaarden
 * komen uit content/credentials.ts en worden hier, op de server, getoetst aan de opgeslagen
 * voortgang en quizpogingen. Een bewijs claimen we pas als het in de administratie staat.
 */
async function awardCredentials(repo: LearningRepo, userId: string | null): Promise<AwardedCredential[]> {
  const [done, passedQuizzes, owned] = await Promise.all([repo.getProgressMap(), repo.getPassedQuizzes(), repo.getCertificates()]);
  const has = new Set(owned.map((c) => `${c.courseSlug}:${c.kind}`));
  const fresh = earnedCredentials({ done, passedQuizzes }).filter((d) => !has.has(d.id));
  if (!fresh.length) return [];
  for (const d of fresh) await repo.issueCertificate(d.subject, d.kind, d.version);
  const after = await repo.getCertificates();
  const out: AwardedCredential[] = [];
  for (const d of fresh) {
    const row = after.find((c) => c.courseSlug === d.subject && c.kind === d.kind);
    if (!row) continue; // niet in de administratie beland: niet claimen
    out.push({ kind: d.kind, subject: d.subject, title: d.title, code: row.verificationCode });
    await track("credential_issued", { credential: d.id }, userId);
  }
  return out;
}

/** Enrol the current member in a course. */
export async function enroll(courseSlug: string): Promise<Result> {
  const session = await getSession();
  if (!session) return { ok: false, message: "Je bent niet ingelogd." };
  if (!getCourse(courseSlug)) return { ok: false, message: "Onbekende cursus." };
  const ok = await session.repo.enroll(courseSlug);
  if (!ok) return { ok: false, message: "Inschrijven mislukt." };
  revalidatePath("/app", "layout");
  // Starten is één klik (feedback 02-12-2026): na inschrijven meteen de eerste les, niet eerst
  // terug naar het overzicht en dan een introductie. De introductie blijft een link op het overzicht.
  const course = getCourse(courseSlug)!;
  const first = flatLessons(course).find((l) => getEntitlements(session.profile).canAccessCourse(l));
  redirect(first ? `/app/courses/${courseSlug}/${first.slug}` : `/app/courses/${courseSlug}`);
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
  // Alleen lessen die je mag openen, kun je afronden (en daarmee XP verdienen).
  if (!getEntitlements(session.profile).canAccessCourse(lesson)) return { ok: false, message: "Deze les is alleen voor leden." };

  if (!complete) {
    const ok = await repo.setLessonDone(courseSlug, lesson.moduleSlug, lessonSlug, false);
    revalidatePath("/app", "layout");
    return ok ? { ok: true } : { ok: false, message: "Terugdraaien mislukt." };
  }

  // Een les met een afrondingsquiz rond je af door de quiz te halen (feedback 01-12-2026). Server-side
  // gecontroleerd: zonder gehaalde quiz geen afronding, geen XP en geen bewijzen.
  if (quizForScene(lesson.scene) && !(await repo.getPassedQuizzes()).has(`${courseSlug}/${lessonQuizKey(lessonSlug)}`)) {
    return { ok: false, message: "Rond de les af met de korte quiz." };
  }

  await repo.enroll(courseSlug);
  const ok = await repo.setLessonDone(courseSlug, lesson.moduleSlug, lessonSlug, true);
  if (!ok) return { ok: false, message: "Opslaan mislukt. Probeer het opnieuw." };

  const amount = xpForLesson(course, lessonSlug);
  const earned = (await repo.addXp(`lesson:${courseSlug}/${lessonSlug}`, amount)) ? amount : 0;
  await repo.recordActivity(new Date().toISOString().slice(0, 10));

  const done = (await repo.getProgressMap()).get(courseSlug) ?? new Set<string>();
  const courseModule = course.modules.find((m) => m.slug === lesson.moduleSlug)!;
  let total = earned;
  let moduleDone: string | undefined;
  let courseDone = false;
  if (courseModule.lessons.every((l) => done.has(l.slug))) {
    await repo.markModuleDone(courseSlug, courseModule.slug);
    if (await repo.addXp(`module:${courseSlug}/${courseModule.slug}`, XP.module)) {
      total += XP.module;
      moduleDone = courseModule.title;
    }
  }
  if (flatLessons(course).every((l) => done.has(l.slug))) {
    await repo.markCourseCompleted(courseSlug);
    if (await repo.addXp(`course:${courseSlug}`, XP.course)) {
      total += XP.course;
      courseDone = true;
      await track("course_completed", { course: courseSlug }, session.isDemo ? null : session.user.id);
    }
  }
  // Bewijzen: afgeronde cursus, getoetste kennis, afgeronde leerroute. Server-side gecontroleerd.
  const awarded = await awardCredentials(repo, session.isDemo ? null : session.user.id);
  const certificate = awarded.find((a) => a.subject === courseSlug && a.kind === "completion")?.code ?? (courseDone ? (await repo.getCertificates()).find((c) => c.courseSlug === courseSlug && c.kind === "completion")?.verificationCode : undefined);
  await track("lesson_completed", { course: courseSlug, lesson: lessonSlug }, session.isDemo ? null : session.user.id);
  const activity = await repo.getActivity(60);
  const streak = streakFrom(activity);
  // Weekdoel gehaald: één keer per week een bonus.
  let weekGoal = false;
  if (weekLessons(activity) >= (session.profile?.weeklyGoal ?? 3) && (await repo.addXp(`week:${weekStart()}`, XP.weekGoal))) {
    weekGoal = true;
    total += XP.weekGoal;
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
      case "streak-days":
        earn = streak >= badge.rule.days;
        break;
      case "founding-member":
        earn = Boolean(session.profile?.foundingMember);
        break;
      default:
        earn = false;
    }
    if (earn && (await repo.awardBadge(badge.slug))) newBadges.push(badge.slug);
  }

  revalidatePath("/app", "layout");
  return { ok: true, xp: total, badges: newBadges, moduleDone, courseDone, certificate, weekGoal, credentials: awarded };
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
  if (!session) return { ok: false, message: "Je bent niet ingelogd." };
  const bookmarked = await session.repo.toggleBookmark(kind, ref, title, href);
  revalidatePath("/app/bookmarks");
  return { ok: true, bookmarked };
}

export async function submitQuiz(courseSlug: string, moduleSlug: string, answers: Record<string, string>): Promise<Result & { score?: number; total?: number; passed?: boolean }> {
  const session = await getSession();
  if (!session) return { ok: false, message: "Je bent niet ingelogd." };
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
  // Alleen een reflectie (audit 30-11-2026, P0): gehaald pas als er echt iets is geschreven, niet bij een lege inzending.
  const reflections = courseModule.quiz.filter((q) => q.kind === "reflection");
  const wrote = reflections.length > 0 && reflections.every((q) => (answers[q.id] ?? "").trim().length >= MIN_REFLECTION);
  const passed = total === 0 ? wrote : score / total >= 0.7;

  await session.repo.recordQuizAttempt({ courseSlug, moduleSlug, score, total, passed, answers });
  let xp = 0;
  if (passed && (await session.repo.addXp(`quiz:${courseSlug}/${moduleSlug}`, XP.quizPass))) xp = XP.quizPass;
  if (passed) await track("quiz_passed", { course: courseSlug, module: moduleSlug, score, total }, session.isDemo ? null : session.user.id);
  // Een gehaalde quiz kan de laatste voorwaarde zijn voor "Kennis getoetst".
  const credentials = passed ? await awardCredentials(session.repo, session.isDemo ? null : session.user.id) : [];
  revalidatePath("/app", "layout");
  return { ok: true, score, total, passed, xp, credentials };
}

/** Sleutel van een afrondingsquiz in quiz_attempts (zelfde tabel als de modulequiz, geen migratie nodig). */
function lessonQuizKey(lessonSlug: string) {
  return `lesson:${lessonSlug}`;
}

export type LessonQuizResult = Result & {
  passed?: boolean;
  score?: number;
  total?: number;
  /** Per vraag: goed of fout, met de uitleg. Het juiste antwoord alleen bij een goed antwoord. */
  results?: Array<{ id: string; correct: boolean; why: string }>;
  reward?: Awaited<ReturnType<typeof setLessonComplete>>;
};

/**
 * De afrondingsquiz van een les: nakijken op de server, de poging bewaren, en bij minstens twee goed
 * de les afronden (XP, badges, bewijzen) via dezelfde weg als voorheen.
 */
export async function submitLessonQuiz(courseSlug: string, lessonSlug: string, answers: Record<string, string>): Promise<LessonQuizResult> {
  const session = await getSession();
  if (!session) return { ok: false, message: "Je bent niet ingelogd." };
  const course = getCourse(courseSlug);
  const lesson = course ? flatLessons(course).find((l) => l.slug === lessonSlug) : undefined;
  if (!course || !lesson) return { ok: false, message: "Onbekende les." };
  if (!getEntitlements(session.profile).canAccessCourse(lesson)) return { ok: false, message: "Deze les is alleen voor leden." };
  const quiz = quizForScene(lesson.scene);
  if (!quiz) return { ok: false, message: "Deze les heeft geen quiz." };
  const parsed = z.record(z.string().max(8), z.string().max(8)).safeParse(answers);
  if (!parsed.success) return { ok: false, message: "Ongeldige antwoorden." };
  const results = quiz.questions.map((q) => ({ id: q.id, correct: parsed.data[q.id] === q.answer, why: q.why }));
  const score = results.filter((r) => r.correct).length;
  const total = quiz.questions.length;
  const passed = score >= lessonQuizPass(quiz.questions.length);
  await session.repo.recordQuizAttempt({ courseSlug, moduleSlug: lessonQuizKey(lessonSlug), score, total, passed, answers: parsed.data });
  await track("lesson_quiz", { course: courseSlug, lesson: lessonSlug, score, total, passed }, session.isDemo ? null : session.user.id);
  if (!passed) return { ok: true, passed, score, total, results };
  const reward = await setLessonComplete(courseSlug, lessonSlug, true);
  return { ok: reward.ok, message: reward.message, passed, score, total, results, reward };
}

/** Minimale lengte van een reflectie: ongeveer één echte zin. */
const MIN_REFLECTION = 20;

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
  if (!session) return { ok: false, message: "Je bent niet ingelogd." };
  const parsed = onboardingSchema.safeParse({ persona: form.get("persona"), interests: form.getAll("interests"), experience: form.get("experience"), weeklyGoal: form.get("weeklyGoal") });
  if (!parsed.success) return { ok: false, message: "Beantwoord alle vragen." };
  await session.repo.savePreferences({ persona: parsed.data.persona, interests: parsed.data.interests, experience: parsed.data.experience });
  await session.repo.updateProfile({ onboardingCompleted: true, weeklyGoal: parsed.data.weeklyGoal });
  await track("onboarding_completed", { persona: parsed.data.persona }, session.isDemo ? null : session.user.id);
  revalidatePath("/app", "layout");
  const plan = String(form.get("plan") ?? "");
  const then = safeInternalPath(form.get("then"), "");
  // Kwam je van een les zonder betaald plan: meteen terug naar die les. Anders het startpunt (met de keuze voor het lidmaatschap).
  if (then.startsWith("/app/") && (!plan || plan === "explore")) redirect(then);
  const q = new URLSearchParams();
  if (plan && plan !== "explore") q.set("plan", plan);
  if (then.startsWith("/app/")) q.set("then", then);
  redirect(`/app/onboarding/klaar${q.size ? `?${q}` : ""}`);
}
