import { createDemoState, DEMO_EMAIL, DEMO_USER_ID, type DemoState } from "./demo-seed";
import type { Business, GeoAudit, LearningRepo, Measurement, Preferences, Profile, VisibilityQuery } from "./types";

/**
 * In-memory demo repository.
 *
 * State lives per demo session id in process memory, seeded on first use.
 * Mutations (lesson done, note, bookmark, XP…) persist for the life of the
 * server process, so the demo behaves like a real account — then resets.
 * On serverless hosting a cold start resets it sooner; that is acceptable
 * and documented. Nothing here touches the database.
 */

const store = new Map<string, { state: DemoState; touched: number }>();
const MAX_SESSIONS = 200;
const TTL_MS = 1000 * 60 * 60 * 6;

function stateFor(sessionId: string): DemoState {
  const now = Date.now();
  const hit = store.get(sessionId);
  if (hit && now - hit.touched < TTL_MS) {
    hit.touched = now;
    return hit.state;
  }
  // Prune old sessions and oversize.
  for (const [k, v] of store) if (now - v.touched > TTL_MS) store.delete(k);
  if (store.size >= MAX_SESSIONS) store.delete(store.keys().next().value!);
  const state = createDemoState();
  store.set(sessionId, { state, touched: now });
  return state;
}

export function resetDemoSession(sessionId: string) {
  store.delete(sessionId);
}

export class DemoRepo implements LearningRepo {
  readonly isDemo = true;
  private s: DemoState;

  constructor(sessionId: string) {
    this.s = stateFor(sessionId);
  }

  private id(prefix: string) {
    return `${prefix}-${String(this.s.seq++).padStart(4, "0")}`;
  }

  async getUser() {
    return { id: DEMO_USER_ID, email: DEMO_EMAIL };
  }
  async getProfile(): Promise<Profile> {
    return { ...this.s.profile };
  }
  async updateProfile(patch: Parameters<LearningRepo["updateProfile"]>[0]) {
    Object.assign(this.s.profile, patch);
    return true;
  }
  async getPreferences(): Promise<Preferences> {
    return { ...this.s.preferences, interests: [...this.s.preferences.interests] };
  }
  async savePreferences(p: Preferences) {
    this.s.preferences = { ...p };
    return true;
  }
  async updatePassword() {
    return { ok: false, message: "In de demo kun je geen wachtwoord wijzigen." };
  }
  async signOut() {
    /* cookie is cleared by the route handler */
  }

  async getEnrollments() {
    return this.s.enrollments.map((e) => ({ ...e }));
  }
  async enroll(courseSlug: string) {
    if (!this.s.enrollments.some((e) => e.courseSlug === courseSlug)) {
      this.s.enrollments.unshift({ courseSlug, startedAt: new Date().toISOString(), completedAt: null });
    }
    return true;
  }
  async markCourseCompleted(courseSlug: string) {
    const e = this.s.enrollments.find((x) => x.courseSlug === courseSlug);
    if (e && !e.completedAt) e.completedAt = new Date().toISOString();
  }
  async getProgressMap() {
    const m = new Map<string, Set<string>>();
    for (const [k, v] of this.s.progress) m.set(k, new Set(v));
    return m;
  }
  async setLessonDone(courseSlug: string, _moduleSlug: string, lessonSlug: string, done: boolean) {
    const set = this.s.progress.get(courseSlug) ?? new Set<string>();
    if (done) set.add(lessonSlug);
    else set.delete(lessonSlug);
    this.s.progress.set(courseSlug, set);
    return true;
  }
  async markModuleDone() {
    /* derived from lesson progress in the demo */
  }
  async recordQuizAttempt() {
    /* attempts are not listed anywhere yet; XP is awarded via addXp */
  }

  async addXp(reason: string, amount: number) {
    if (this.s.xp.has(reason)) return false;
    this.s.xp.set(reason, amount);
    return true;
  }
  async getTotalXp() {
    return [...this.s.xp.values()].reduce((s, v) => s + v, 0);
  }
  async recordActivity(day: string) {
    this.s.activity.set(day, (this.s.activity.get(day) ?? 0) + 1);
  }
  async getActivity() {
    return new Map(this.s.activity);
  }
  async getBadges() {
    return [...this.s.badges].sort((a, b) => b.earnedAt.localeCompare(a.earnedAt));
  }
  async awardBadge(slug: string) {
    if (this.s.badges.some((b) => b.slug === slug)) return false;
    this.s.badges.push({ slug, earnedAt: new Date().toISOString() });
    return true;
  }

  async getBookmarks() {
    return [...this.s.bookmarks].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  async isBookmarked(kind: string, ref: string) {
    return this.s.bookmarks.some((b) => b.kind === kind && b.ref === ref);
  }
  async toggleBookmark(kind: string, ref: string, title: string, href: string) {
    const i = this.s.bookmarks.findIndex((b) => b.kind === kind && b.ref === ref);
    if (i >= 0) {
      this.s.bookmarks.splice(i, 1);
      return false;
    }
    this.s.bookmarks.push({ id: this.id("bm"), kind, ref, title, href, createdAt: new Date().toISOString() });
    return true;
  }
  async getNote(courseSlug: string, lessonSlug: string) {
    return this.s.notes.get(`${courseSlug}/${lessonSlug}`) ?? "";
  }
  async saveNote(courseSlug: string, lessonSlug: string, body: string) {
    this.s.notes.set(`${courseSlug}/${lessonSlug}`, body);
    return true;
  }

  async getCertificates() {
    return [...this.s.certificates];
  }
  async issueCertificate(courseSlug: string) {
    if (this.s.certificates.some((c) => c.courseSlug === courseSlug)) return;
    this.s.certificates.push({ id: this.id("cert"), courseSlug, learnerName: this.s.profile.fullName, verificationCode: `demo-${Math.random().toString(16).slice(2, 14)}`, public: this.s.profile.certificatePublic, issuedAt: new Date().toISOString() });
  }
  async setCertificatesPublic(isPublic: boolean) {
    for (const c of this.s.certificates) c.public = isPublic;
  }

  async getTasks() {
    return [...this.s.tasks].sort((a, b) => a.position - b.position);
  }
  async seedTasks(rows: Array<{ courseSlug: string; title: string; position: number }>) {
    for (const r of rows) this.s.tasks.push({ id: this.id("task"), courseSlug: r.courseSlug, title: r.title, position: r.position, doneAt: null });
  }
  async toggleTask(id: string, done: boolean) {
    const t = this.s.tasks.find((x) => x.id === id);
    if (!t) return false;
    t.doneAt = done ? new Date().toISOString() : null;
    return true;
  }

  async getBusiness(): Promise<Business> {
    return { ...this.s.business, competitors: [...this.s.business.competitors] };
  }
  async saveBusiness(b: Business) {
    this.s.business = { ...b };
    return true;
  }

  async getQueries() {
    return [...this.s.queries];
  }
  async addQuery(q: Omit<VisibilityQuery, "id" | "createdAt">) {
    this.s.queries.push({ ...q, id: this.id("q"), createdAt: new Date().toISOString() });
    return true;
  }
  async deleteQuery(id: string) {
    this.s.queries = this.s.queries.filter((q) => q.id !== id);
    this.s.measurements = this.s.measurements.filter((m) => m.queryId !== id);
  }
  async getMeasurements() {
    return [...this.s.measurements].sort((a, b) => b.measuredAt.localeCompare(a.measuredAt));
  }
  async addMeasurement(m: Omit<Measurement, "id" | "measuredAt">) {
    if (!this.s.queries.some((q) => q.id === m.queryId)) return false;
    this.s.measurements.push({ ...m, id: this.id("m"), measuredAt: new Date().toISOString() });
    return true;
  }
  async getAudits() {
    return [...this.s.audits].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  async addAudit(a: Omit<GeoAudit, "id" | "createdAt">) {
    this.s.audits.push({ ...a, id: this.id("audit"), createdAt: new Date().toISOString() });
    return true;
  }
  async getReferralSummary() {
    return this.s.referral;
  }
  async ensureSiteKey() {
    return "hak_demo000000000000000000";
  }

  /** Public certificate lookup for the demo (used by /certificate/[id]). */
  static findCertificate(code: string) {
    for (const { state } of store.values()) {
      const c = state.certificates.find((x) => x.verificationCode === code && x.public);
      if (c) return { learnerName: c.learnerName, courseSlug: c.courseSlug, issuedAt: c.issuedAt, verificationCode: c.verificationCode };
    }
    // The seeded certificate is stable; resolve it even without a live session.
    if (code === "demo-7f3a9c21e4b8") {
      const c = createDemoState().certificates[0];
      return { learnerName: c.learnerName, courseSlug: c.courseSlug, issuedAt: c.issuedAt, verificationCode: c.verificationCode };
    }
    return null;
  }
}
