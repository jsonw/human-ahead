import { createAdminClient } from "@/lib/supabase/admin";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import type {
  AppUser,
  Badge,
  Bookmark,
  Business,
  Certificate,
  Enrollment,
  GeoAudit,
  ImplementationTask,
  LearningRepo,
  Measurement,
  Preferences,
  Profile,
  QuizAttempt,
  ReferralSummary,
  VisibilityQuery,
} from "./types";

/**
 * Supabase-backed repository. Every query is scoped to the signed-in user
 * explicitly; RLS is the second line of defence.
 */
export class SupabaseRepo implements LearningRepo {
  readonly isDemo = false;

  constructor(
    private readonly db: SupabaseClient,
    private readonly user: User,
  ) {}

  private get uid() {
    return this.user.id;
  }

  async getUser(): Promise<AppUser> {
    return { id: this.user.id, email: this.user.email ?? "" };
  }

  async getProfile(): Promise<Profile | null> {
    const { data } = await this.db
      .from("profiles")
      .select("id, full_name, company, role, plan, avatar_url, onboarding_completed, weekly_goal, learning_reminders, certificate_public, founding_member, status, newsletter_consent_at, newsletter_unsubscribed_at")
      .eq("id", this.uid)
      .maybeSingle();
    if (!data) return null;
    return {
      id: data.id as string,
      email: this.user.email ?? "",
      fullName: (data.full_name as string) ?? "",
      company: (data.company as string) ?? "",
      role: (data.role as Profile["role"]) ?? "member",
      plan: (data.plan as Profile["plan"]) ?? "explore",
      avatarUrl: (data.avatar_url as string | null) ?? null,
      onboardingCompleted: Boolean(data.onboarding_completed),
      weeklyGoal: (data.weekly_goal as number) ?? 3,
      learningReminders: Boolean(data.learning_reminders),
      certificatePublic: data.certificate_public !== false,
      foundingMember: Boolean(data.founding_member),
      status: (data.status as "active" | "suspended") ?? "active",
      newsletterConsent: Boolean(data.newsletter_consent_at) && !data.newsletter_unsubscribed_at,
    };
  }

  async updateProfile(patch: Parameters<LearningRepo["updateProfile"]>[0]) {
    const row: Record<string, unknown> = {};
    if (patch.fullName !== undefined) row.full_name = patch.fullName;
    if (patch.company !== undefined) row.company = patch.company;
    if (patch.weeklyGoal !== undefined) row.weekly_goal = patch.weeklyGoal;
    if (patch.onboardingCompleted !== undefined) row.onboarding_completed = patch.onboardingCompleted;
    if (patch.learningReminders !== undefined) row.learning_reminders = patch.learningReminders;
    if (patch.certificatePublic !== undefined) row.certificate_public = patch.certificatePublic;
    const { error } = await this.db.from("profiles").update(row).eq("id", this.uid);
    return !error;
  }

  async getPreferences(): Promise<Preferences | null> {
    const { data } = await this.db.from("user_preferences").select("persona, interests, experience").eq("user_id", this.uid).maybeSingle();
    return data ? { persona: (data.persona as string | null) ?? null, interests: (data.interests as string[]) ?? [], experience: (data.experience as string | null) ?? null } : null;
  }

  async savePreferences(prefs: Preferences) {
    const { error } = await this.db.from("user_preferences").upsert({ user_id: this.uid, ...prefs }, { onConflict: "user_id" });
    return !error;
  }

  async updatePassword(password: string) {
    const { error } = await this.db.auth.updateUser({ password });
    return error ? { ok: false, message: error.message } : { ok: true };
  }

  async signOut() {
    await this.db.auth.signOut();
  }

  async getEnrollments(): Promise<Enrollment[]> {
    const { data } = await this.db.from("enrollments").select("course_slug, started_at, completed_at").eq("user_id", this.uid).order("started_at", { ascending: false });
    return (data ?? []).map((r) => ({ courseSlug: r.course_slug as string, startedAt: r.started_at as string, completedAt: (r.completed_at as string | null) ?? null }));
  }

  async enroll(courseSlug: string) {
    const { error } = await this.db.from("enrollments").upsert({ user_id: this.uid, course_slug: courseSlug }, { onConflict: "user_id,course_slug", ignoreDuplicates: true });
    return !error;
  }

  async markCourseCompleted(courseSlug: string) {
    await this.db.from("enrollments").update({ completed_at: new Date().toISOString() }).eq("user_id", this.uid).eq("course_slug", courseSlug).is("completed_at", null);
  }

  async getProgressMap() {
    const map = new Map<string, Set<string>>();
    const { data } = await this.db.from("lesson_progress").select("course_slug, lesson_slug").eq("user_id", this.uid);
    for (const row of data ?? []) {
      const set = map.get(row.course_slug as string) ?? new Set<string>();
      set.add(row.lesson_slug as string);
      map.set(row.course_slug as string, set);
    }
    return map;
  }

  async setLessonDone(courseSlug: string, moduleSlug: string, lessonSlug: string, done: boolean) {
    if (!done) {
      const { error } = await this.db.from("lesson_progress").delete().eq("user_id", this.uid).eq("course_slug", courseSlug).eq("lesson_slug", lessonSlug);
      return !error;
    }
    const { error } = await this.db
      .from("lesson_progress")
      .upsert({ user_id: this.uid, course_slug: courseSlug, module_slug: moduleSlug, lesson_slug: lessonSlug }, { onConflict: "user_id,course_slug,lesson_slug" });
    return !error;
  }

  async markModuleDone(courseSlug: string, moduleSlug: string) {
    await this.db.from("module_progress").upsert({ user_id: this.uid, course_slug: courseSlug, module_slug: moduleSlug }, { onConflict: "user_id,course_slug,module_slug", ignoreDuplicates: true });
  }

  async recordQuizAttempt(a: QuizAttempt) {
    await this.db.from("quiz_attempts").insert({ user_id: this.uid, course_slug: a.courseSlug, module_slug: a.moduleSlug, score: a.score, total: a.total, passed: a.passed, answers: a.answers });
  }

  async addXp(reason: string, amount: number) {
    const { data } = await this.db.from("xp_ledger").upsert({ user_id: this.uid, amount, reason }, { onConflict: "user_id,reason", ignoreDuplicates: true }).select("id").maybeSingle();
    return Boolean(data);
  }

  async getTotalXp() {
    const { data } = await this.db.from("xp_ledger").select("amount").eq("user_id", this.uid);
    return (data ?? []).reduce((s, r) => s + (r.amount as number), 0);
  }

  async recordActivity(day: string) {
    const { data } = await this.db.from("learning_activity").select("lessons_completed").eq("user_id", this.uid).eq("day", day).maybeSingle();
    await this.db.from("learning_activity").upsert({ user_id: this.uid, day, lessons_completed: ((data?.lessons_completed as number) ?? 0) + 1 }, { onConflict: "user_id,day" });
  }

  async getActivity(days: number) {
    const map = new Map<string, number>();
    const since = new Date();
    since.setUTCDate(since.getUTCDate() - days);
    const { data } = await this.db.from("learning_activity").select("day, lessons_completed").eq("user_id", this.uid).gte("day", since.toISOString().slice(0, 10));
    for (const r of data ?? []) map.set(r.day as string, r.lessons_completed as number);
    return map;
  }

  async getBadges(): Promise<Badge[]> {
    const { data } = await this.db.from("user_badges").select("badge_slug, earned_at").eq("user_id", this.uid).order("earned_at", { ascending: false });
    return (data ?? []).map((r) => ({ slug: r.badge_slug as string, earnedAt: r.earned_at as string }));
  }

  async awardBadge(slug: string) {
    const { data } = await this.db.from("user_badges").upsert({ user_id: this.uid, badge_slug: slug }, { onConflict: "user_id,badge_slug", ignoreDuplicates: true }).select("badge_slug").maybeSingle();
    return Boolean(data);
  }

  async getBookmarks(): Promise<Bookmark[]> {
    const { data } = await this.db.from("bookmarks").select("id, kind, ref, title, href, created_at").eq("user_id", this.uid).order("created_at", { ascending: false });
    return (data ?? []).map((r) => ({ id: r.id as string, kind: r.kind as string, ref: r.ref as string, title: r.title as string, href: r.href as string, createdAt: r.created_at as string }));
  }

  async isBookmarked(kind: string, ref: string) {
    const { data } = await this.db.from("bookmarks").select("id").eq("user_id", this.uid).eq("kind", kind).eq("ref", ref).maybeSingle();
    return Boolean(data);
  }

  async toggleBookmark(kind: string, ref: string, title: string, href: string) {
    const { data: existing } = await this.db.from("bookmarks").select("id").eq("user_id", this.uid).eq("kind", kind).eq("ref", ref).maybeSingle();
    if (existing) {
      await this.db.from("bookmarks").delete().eq("id", existing.id as string);
      return false;
    }
    await this.db.from("bookmarks").insert({ user_id: this.uid, kind, ref, title, href });
    return true;
  }

  async getNote(courseSlug: string, lessonSlug: string) {
    const { data } = await this.db.from("user_notes").select("body").eq("user_id", this.uid).eq("course_slug", courseSlug).eq("lesson_slug", lessonSlug).maybeSingle();
    return (data?.body as string) ?? "";
  }

  async saveNote(courseSlug: string, lessonSlug: string, body: string) {
    const { error } = await this.db.from("user_notes").upsert({ user_id: this.uid, course_slug: courseSlug, lesson_slug: lessonSlug, body, updated_at: new Date().toISOString() }, { onConflict: "user_id,course_slug,lesson_slug" });
    return !error;
  }

  async getCertificates(): Promise<Certificate[]> {
    const { data } = await this.db.from("certificates").select("id, course_slug, learner_name, verification_code, public, issued_at, kind, revoked_at").eq("user_id", this.uid).order("issued_at", { ascending: false });
    return (data ?? []).map((r) => ({ id: r.id as string, courseSlug: r.course_slug as string, learnerName: r.learner_name as string, verificationCode: r.verification_code as string, public: Boolean(r.public), issuedAt: r.issued_at as string, kind: ((r.kind as string) ?? "completion") as Certificate["kind"], revokedAt: (r.revoked_at as string | null) ?? null }));
  }

  /**
   * Uitreiken gebeurt met de service-role (zie migratie 0003): de leerling zelf mag geen certificaten
   * schrijven. De aanroeper heeft de voorwaarden al gecontroleerd. Zonder service-role-sleutel: niets.
   * Nooit het e-mailadres als naam: zonder naam staat er "Lid van Human Ahead".
   */
  async issueCertificate(subject: string, kind: Certificate["kind"] = "completion", version?: number) {
    const admin = createAdminClient();
    if (!admin) return;
    const profile = await this.getProfile();
    await admin.from("certificates").upsert(
      { user_id: this.uid, course_slug: subject, kind, subject_version: version ?? null, learner_name: profile?.fullName?.trim() || "Lid van Human Ahead", public: profile?.certificatePublic ?? true },
      { onConflict: "user_id,course_slug,kind", ignoreDuplicates: true },
    );
  }

  async getPassedQuizzes() {
    const { data } = await this.db.from("quiz_attempts").select("course_slug, module_slug").eq("user_id", this.uid).eq("passed", true);
    return new Set((data ?? []).map((r) => `${r.course_slug as string}/${r.module_slug as string}`));
  }

  async setCertificatesPublic(isPublic: boolean) {
    await this.db.from("certificates").update({ public: isPublic }).eq("user_id", this.uid);
  }

  async getTasks(): Promise<ImplementationTask[]> {
    const { data } = await this.db.from("implementation_tasks").select("id, course_slug, title, position, done_at").eq("user_id", this.uid).order("position");
    return (data ?? []).map((r) => ({ id: r.id as string, courseSlug: r.course_slug as string, title: r.title as string, position: r.position as number, doneAt: (r.done_at as string | null) ?? null }));
  }

  async seedTasks(rows: Array<{ courseSlug: string; title: string; position: number }>) {
    if (!rows.length) return;
    await this.db.from("implementation_tasks").insert(rows.map((r) => ({ user_id: this.uid, course_slug: r.courseSlug, title: r.title, position: r.position })));
  }

  async toggleTask(id: string, done: boolean) {
    const { error } = await this.db.from("implementation_tasks").update({ done_at: done ? new Date().toISOString() : null }).eq("id", id).eq("user_id", this.uid);
    return !error;
  }

  async getBusiness(): Promise<Business | null> {
    const { data } = await this.db.from("businesses").select("name, website, sector, audience, services, objectives, competitors, brand_description").eq("user_id", this.uid).maybeSingle();
    if (!data) return null;
    return {
      name: (data.name as string) ?? "",
      website: (data.website as string) ?? "",
      sector: (data.sector as string) ?? "",
      audience: (data.audience as string) ?? "",
      services: (data.services as string) ?? "",
      objectives: (data.objectives as string) ?? "",
      competitors: (data.competitors as string[]) ?? [],
      brandDescription: (data.brand_description as string) ?? "",
    };
  }

  async saveBusiness(b: Business) {
    const { error } = await this.db.from("businesses").upsert(
      { user_id: this.uid, name: b.name, website: b.website, sector: b.sector, audience: b.audience, services: b.services, objectives: b.objectives, competitors: b.competitors, brand_description: b.brandDescription, updated_at: new Date().toISOString() },
      { onConflict: "user_id" },
    );
    return !error;
  }

  async getQueries(): Promise<VisibilityQuery[]> {
    const { data } = await this.db.from("visibility_queries").select("id, query, topic, intent, location, competitors, created_at").eq("user_id", this.uid).order("created_at");
    return (data ?? []).map((r) => ({ id: r.id as string, query: r.query as string, topic: (r.topic as string) ?? "", intent: (r.intent as string) ?? "", location: (r.location as string) ?? "", competitors: (r.competitors as string[]) ?? [], createdAt: r.created_at as string }));
  }

  async addQuery(q: Omit<VisibilityQuery, "id" | "createdAt">) {
    const { error } = await this.db.from("visibility_queries").insert({ user_id: this.uid, ...q });
    return !error;
  }

  async deleteQuery(id: string) {
    await this.db.from("visibility_queries").delete().eq("id", id).eq("user_id", this.uid);
  }

  async getMeasurements(): Promise<Measurement[]> {
    const { data } = await this.db.from("visibility_measurements").select("id, query_id, provider, brand_mentioned, domain_cited, page_cited, competitors_mentioned, position, notes, measured_at").eq("user_id", this.uid).order("measured_at", { ascending: false });
    return (data ?? []).map((r) => ({ id: r.id as string, queryId: r.query_id as string, provider: r.provider as string, brandMentioned: Boolean(r.brand_mentioned), domainCited: Boolean(r.domain_cited), pageCited: (r.page_cited as string | null) ?? null, competitorsMentioned: (r.competitors_mentioned as string[]) ?? [], position: (r.position as number | null) ?? null, notes: (r.notes as string) ?? "", measuredAt: r.measured_at as string }));
  }

  async addMeasurement(m: Omit<Measurement, "id" | "measuredAt">) {
    const { data: owned } = await this.db.from("visibility_queries").select("id").eq("id", m.queryId).eq("user_id", this.uid).maybeSingle();
    if (!owned) return false;
    const { error } = await this.db.from("visibility_measurements").insert({ user_id: this.uid, query_id: m.queryId, provider: m.provider, brand_mentioned: m.brandMentioned, domain_cited: m.domainCited, page_cited: m.pageCited, competitors_mentioned: m.competitorsMentioned, position: m.position, notes: m.notes });
    return !error;
  }

  async getAudits(): Promise<GeoAudit[]> {
    const { data } = await this.db.from("geo_audits").select("id, url, scores, findings, mode, observations, created_at").eq("user_id", this.uid).order("created_at", { ascending: false }).limit(10);
    return (data ?? []).map((r) => ({ id: r.id as string, url: r.url as string, scores: (r.scores as Record<string, number>) ?? {}, findings: (r.findings as GeoAudit["findings"]) ?? [], mode: r.mode as GeoAudit["mode"], observations: (r.observations as Record<string, unknown>) ?? {}, createdAt: r.created_at as string }));
  }

  async addAudit(a: Omit<GeoAudit, "id" | "createdAt">) {
    const { error } = await this.db.from("geo_audits").insert({ user_id: this.uid, url: a.url, scores: a.scores, findings: a.findings, mode: a.mode, observations: a.observations ?? {} });
    return !error;
  }

  /**
   * AI referral traffic from the member's own site via the first-party
   * snippet (referral_visits). Null until a site key exists and at least one
   * visit was recorded — the UI then shows the setup path instead.
   */
  async getReferralSummary(): Promise<ReferralSummary | null> {
    const { data: biz } = await this.db.from("businesses").select("id, site_key, competitors, name").eq("user_id", this.uid).maybeSingle();
    if (!biz?.site_key) return null;
    const now = Date.now();
    const since = new Date(now - 30 * 86_400_000).toISOString();
    const prevSince = new Date(now - 60 * 86_400_000).toISOString();
    const [{ data: cur }, { count: prevCount }] = await Promise.all([
      this.db.from("referral_visits").select("source, landing_path, converted, visited_at").eq("business_id", biz.id).gte("visited_at", since),
      this.db.from("referral_visits").select("*", { count: "exact", head: true }).eq("business_id", biz.id).gte("visited_at", prevSince).lt("visited_at", since),
    ]);
    const rows = cur ?? [];
    if (rows.length === 0 && !prevCount) return null;
    const { sourceName } = await import("@/lib/visibility/referrers");
    const bySource = new Map<string, number>();
    const byPath = new Map<string, number>();
    const weeks = [0, 0, 0, 0, 0, 0, 0, 0];
    let conversions = 0;
    for (const r of rows) {
      bySource.set(r.source as string, (bySource.get(r.source as string) ?? 0) + 1);
      byPath.set(r.landing_path as string, (byPath.get(r.landing_path as string) ?? 0) + 1);
      if (r.converted) conversions++;
      const age = Math.floor((now - new Date(r.visited_at as string).getTime()) / (7 * 86_400_000));
      if (age >= 0 && age < 8) weeks[7 - age]++;
    }
    const prev = prevCount ?? 0;
    const trendPct = prev === 0 ? (rows.length > 0 ? 100 : 0) : Math.round(((rows.length - prev) / prev) * 100);
    return {
      period: "Laatste 30 dagen",
      visits: rows.length,
      trendPct,
      conversions,
      sources: [...bySource.entries()].sort((a, b) => b[1] - a[1]).map(([id, visits]) => ({ name: sourceName(id), visits })),
      landingPages: [...byPath.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([path, visits]) => ({ path, visits })),
      series: weeks.map((visits, i) => ({ label: `W-${7 - i}`, visits })),
      competitorShare: [],
      demo: false,
    };
  }

  /** Returns the site key for the first-party snippet, creating it on first use. */
  async ensureSiteKey(): Promise<string | null> {
    const { data: biz } = await this.db.from("businesses").select("id, site_key").eq("user_id", this.uid).maybeSingle();
    if (biz?.site_key) return biz.site_key as string;
    const { randomBytes } = await import("node:crypto");
    const key = `hak_${randomBytes(12).toString("hex")}`;
    if (biz) {
      const { error } = await this.db.from("businesses").update({ site_key: key, analytics_provider: "first-party" }).eq("id", biz.id);
      return error ? null : key;
    }
    const { error } = await this.db.from("businesses").insert({ user_id: this.uid, site_key: key, analytics_provider: "first-party" });
    return error ? null : key;
  }
}
