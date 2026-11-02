import { createHmac, timingSafeEqual } from "node:crypto";
import { site } from "@/config/site";
import { getCourse } from "@/content/courses";
import { nextLesson } from "@/lib/learning";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmail } from "@/lib/email";
import { weeklyRecap } from "@/lib/email/templates";

const SECRET = () => process.env.DEMO_SESSION_SECRET || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "dev-unsubscribe-secret";

/** Signed, user-specific unsubscribe links for recap mails (no login needed). */
export function unsubscribeToken(userId: string) {
  return createHmac("sha256", SECRET()).update(`recap:${userId}`).digest("hex").slice(0, 32);
}
export function verifyUnsubscribe(userId: string, token: string) {
  const expected = unsubscribeToken(userId);
  return token.length === expected.length && timingSafeEqual(Buffer.from(token), Buffer.from(expected));
}

/** Weekly recap to members with learning_reminders on. Returns number sent. */
export async function sendWeeklyRecaps(): Promise<number> {
  const admin = createAdminClient();
  if (!admin) return 0;
  const { data: members } = await admin.from("profiles").select("id, full_name, weekly_goal").eq("learning_reminders", true).eq("status", "active");
  const weekAgo = new Date(Date.now() - 7 * 86_400_000).toISOString();
  let sent = 0;
  for (const m of members ?? []) {
    const uid = m.id as string;
    const { data: user } = await admin.auth.admin.getUserById(uid);
    const email = user.user?.email;
    if (!email) continue;
    const [{ count: lessons }, { data: activity }, { data: enrollments }, { data: progress }] = await Promise.all([
      admin.from("lesson_progress").select("*", { count: "exact", head: true }).eq("user_id", uid).gte("completed_at", weekAgo),
      admin.from("learning_activity").select("day").eq("user_id", uid).order("day", { ascending: false }).limit(14),
      admin.from("enrollments").select("course_slug").eq("user_id", uid).is("completed_at", null).order("started_at", { ascending: false }).limit(1),
      admin.from("lesson_progress").select("lesson_slug, course_slug").eq("user_id", uid),
    ]);
    const days = new Set((activity ?? []).map((a) => String(a.day)));
    let streak = 0;
    for (let i = 0; i < 14; i++) {
      const d = new Date(Date.now() - i * 86_400_000).toISOString().slice(0, 10);
      if (days.has(d)) streak++;
      else if (i > 0) break;
    }
    let nextTitle: string | null = null;
    let nextHref: string | null = null;
    const courseSlug = enrollments?.[0]?.course_slug as string | undefined;
    const course = courseSlug ? getCourse(courseSlug) : null;
    if (course) {
      const done = new Set((progress ?? []).filter((p) => p.course_slug === courseSlug).map((p) => p.lesson_slug as string));
      const nl = nextLesson(course, done);
      if (nl) {
        nextTitle = nl.title;
        nextHref = `/app/courses/${course.slug}/${nl.slug}`;
      }
    }
    const t = weeklyRecap((m.full_name as string) || "", { lessons: lessons ?? 0, goal: (m.weekly_goal as number) || 3, streak, nextTitle, nextHref }, `${site.url}/unsubscribe?u=${uid}&t=${unsubscribeToken(uid)}`);
    const r = await sendEmail({ to: email, subject: t.subject, html: t.html, text: t.text, template: "weekly_recap", userId: uid });
    if (r.ok) sent++;
  }
  return sent;
}
