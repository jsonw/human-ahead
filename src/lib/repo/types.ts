/**
 * The learning data layer.
 *
 * Every authenticated page and server action talks to a `LearningRepo`.
 * Two implementations exist: `SupabaseRepo` (real members, RLS-protected)
 * and `DemoRepo` (an in-memory, seeded member — "Sam de Vries" of Studio
 * Noord). Because the UI only ever sees this interface, the demo runs
 * through exactly the same components and flows as a paying member.
 */

export type Plan = "explore" | "ahead" | "ahead-pro" | "teams";
export type Role = "member" | "pro" | "admin";

export type AppUser = { id: string; email: string };

export type Profile = {
  id: string;
  email: string;
  fullName: string;
  company: string;
  role: Role;
  plan: Plan;
  avatarUrl: string | null;
  onboardingCompleted: boolean;
  weeklyGoal: number;
  learningReminders: boolean;
  certificatePublic: boolean;
  foundingMember: boolean;
  /** Account state; suspended accounts cannot use the app. */
  status?: "active" | "suspended";
  newsletterConsent?: boolean;
};

export type Preferences = { persona: string | null; interests: string[]; experience: string | null };

export type Enrollment = { courseSlug: string; startedAt: string; completedAt: string | null };

export type Bookmark = { id: string; kind: string; ref: string; title: string; href: string; createdAt: string };

export type Badge = { slug: string; earnedAt: string };

export type Certificate = {
  id: string;
  /** Cursus- of leerroute-slug (kolom course_slug). */
  courseSlug: string;
  learnerName: string;
  verificationCode: string;
  public: boolean;
  issuedAt: string;
  /** Soort bewijs; oude rijen zijn "completion". */
  kind: "completion" | "assessed" | "path" | "project";
  revokedAt?: string | null;
};

export type ImplementationTask = { id: string; courseSlug: string; title: string; position: number; doneAt: string | null };

export type Business = {
  name: string;
  website: string;
  sector: string;
  audience: string;
  services: string;
  objectives: string;
  competitors: string[];
  brandDescription: string;
};

export type VisibilityQuery = {
  id: string;
  query: string;
  topic: string;
  intent: string;
  location: string;
  competitors: string[];
  createdAt: string;
};

export type Measurement = {
  id: string;
  queryId: string;
  provider: string;
  brandMentioned: boolean;
  domainCited: boolean;
  pageCited: string | null;
  competitorsMentioned: string[];
  position: number | null;
  notes: string;
  measuredAt: string;
};

export type AuditFinding = { impact: "high" | "medium" | "low"; title: string; body?: string; lesson?: string };
export type GeoAudit = {
  id: string;
  url: string;
  scores: Record<string, number>;
  findings: AuditFinding[];
  mode: "manual" | "demo" | "automated";
  /** Raw observations of an automated audit (title, checks, counts). */
  observations?: Record<string, unknown>;
  createdAt: string;
};

/** AI referral traffic. `null` means no analytics source is connected yet. */
export type ReferralSummary = {
  period: string;
  visits: number;
  trendPct: number;
  conversions: number;
  sources: Array<{ name: string; visits: number }>;
  landingPages: Array<{ path: string; visits: number }>;
  /** Weekly series for the trend line. */
  series: Array<{ label: string; visits: number }>;
  competitorShare: Array<{ name: string; share: number; you?: boolean }>;
  demo: boolean;
};

export type QuizAttempt = { courseSlug: string; moduleSlug: string; score: number; total: number; passed: boolean; answers: Record<string, string> };

export interface LearningRepo {
  readonly isDemo: boolean;

  // Identity
  getUser(): Promise<AppUser | null>;
  getProfile(): Promise<Profile | null>;
  updateProfile(patch: Partial<Pick<Profile, "fullName" | "company" | "weeklyGoal" | "onboardingCompleted" | "learningReminders" | "certificatePublic">>): Promise<boolean>;
  getPreferences(): Promise<Preferences | null>;
  savePreferences(prefs: Preferences): Promise<boolean>;
  updatePassword(password: string): Promise<{ ok: boolean; message?: string }>;
  signOut(): Promise<void>;

  // Courses and progress
  getEnrollments(): Promise<Enrollment[]>;
  enroll(courseSlug: string): Promise<boolean>;
  markCourseCompleted(courseSlug: string): Promise<void>;
  getProgressMap(): Promise<Map<string, Set<string>>>;
  setLessonDone(courseSlug: string, moduleSlug: string, lessonSlug: string, done: boolean): Promise<boolean>;
  markModuleDone(courseSlug: string, moduleSlug: string): Promise<void>;
  recordQuizAttempt(attempt: QuizAttempt): Promise<void>;

  // Gamification
  /** Adds XP once per reason. Returns true when newly awarded. */
  addXp(reason: string, amount: number): Promise<boolean>;
  getTotalXp(): Promise<number>;
  recordActivity(day: string): Promise<void>;
  getActivity(days: number): Promise<Map<string, number>>;
  getBadges(): Promise<Badge[]>;
  /** Awards a badge once. Returns true when newly awarded. */
  awardBadge(slug: string): Promise<boolean>;

  // Personal content
  getBookmarks(): Promise<Bookmark[]>;
  isBookmarked(kind: string, ref: string): Promise<boolean>;
  toggleBookmark(kind: string, ref: string, title: string, href: string): Promise<boolean>;
  getNote(courseSlug: string, lessonSlug: string): Promise<string>;
  saveNote(courseSlug: string, lessonSlug: string, body: string): Promise<boolean>;

  // Certificates
  getCertificates(): Promise<Certificate[]>;
  /** Alleen aanroepen nadat de server de voorwaarden heeft gecontroleerd (content/credentials.ts). */
  issueCertificate(subject: string, kind?: Certificate["kind"], version?: number): Promise<void>;
  /** Gehaalde modulequizzen als "cursus/module". */
  getPassedQuizzes(): Promise<Set<string>>;
  setCertificatesPublic(isPublic: boolean): Promise<void>;

  // Implementation
  getTasks(): Promise<ImplementationTask[]>;
  seedTasks(rows: Array<{ courseSlug: string; title: string; position: number }>): Promise<void>;
  toggleTask(id: string, done: boolean): Promise<boolean>;

  // Business workspace
  getBusiness(): Promise<Business | null>;
  saveBusiness(b: Business): Promise<boolean>;

  // AI Visibility
  getQueries(): Promise<VisibilityQuery[]>;
  addQuery(q: Omit<VisibilityQuery, "id" | "createdAt">): Promise<boolean>;
  deleteQuery(id: string): Promise<void>;
  getMeasurements(): Promise<Measurement[]>;
  addMeasurement(m: Omit<Measurement, "id" | "measuredAt">): Promise<boolean>;
  getAudits(): Promise<GeoAudit[]>;
  addAudit(a: Omit<GeoAudit, "id" | "createdAt">): Promise<boolean>;
  getReferralSummary(): Promise<ReferralSummary | null>;
  /** Site key for the first-party AI referral snippet (null when unsupported). */
  ensureSiteKey(): Promise<string | null>;
}

/** Public certificate lookup is repo-independent: it must work without a session. */
export type PublicCertificate = { learnerName: string; courseSlug: string; issuedAt: string; verificationCode: string; kind: Certificate["kind"]; subjectVersion: number | null; revokedAt: string | null; revokedReason: string | null };
