/**
 * Content model.
 *
 * Catalog content (courses, modules, lessons, articles, glossary, tools,
 * playbooks, paths) lives in the repository as typed TypeScript + MDX. It is
 * version-controlled, reviewable and renders statically. Supabase mirrors
 * the metadata (seeded from these files) for search, relations and admin
 * status overrides, and owns everything personal: progress, XP, bookmarks,
 * notes, quiz attempts, certificates.
 */

export type Level = "beginner" | "intermediate" | "advanced";
export type ContentStatus = "draft" | "review" | "published" | "archived";

export type CourseCategory =
  | "basis"
  | "marketing"
  | "vindbaarheid"
  | "content"
  | "automatisering"
  | "bouwen"
  | "klantcontact"
  | "strategie";

export type LessonKind = "read" | "explain" | "watch-me-build" | "build-with-me" | "teardown" | "quick-win" | "exercise" | "project" | "quiz";

export type VideoRef = {
  /** Provider-agnostic id; the player resolves it via config. */
  provider: "mux" | "vimeo" | "youtube" | "bunny" | "placeholder";
  id: string;
  durationSeconds: number;
  chapters?: Array<{ at: number; title: string }>;
};

export type QuizOption = { id: string; text: string; correct?: boolean };
export type QuizQuestion = {
  id: string;
  kind: "single" | "scenario" | "truefalse" | "reflection";
  prompt: string;
  options?: QuizOption[];
  explanation: string;
};

/** Bronverwijzing bij een feitelijke claim; `accessed` is de controledatum. */
export type SourceRef = { title: string; url: string; accessed: string; note?: string };

export type Lesson = {
  slug: string;
  title: string;
  kind: LessonKind;
  minutes: number;
  summary: string;
  /** Leerdoelen in één zin elk; gebruikt door de lesspeler als afvinklijst. */
  objectives?: string[];
  /** Bronnen waarop de les leunt, met controledatum. */
  sources?: SourceRef[];
  /** Inhoudelijke versie van de les; verhoog bij een betekenisvolle herschrijving. */
  version?: number;
  /** Free lessons are readable by free (Gratis, id `explore`) accounts and visitors (preview). */
  free?: boolean;
  video?: VideoRef;
  /** Geanimeerde scène (src/content/scenes) die de les stap voor stap vertelt. */
  scene?: string;
  xp?: number;
  reviewedAt?: string;
};

export type Module = {
  slug: string;
  title: string;
  promise: string;
  lessons: Lesson[];
  quiz?: QuizQuestion[];
};

export type Resource = {
  title: string;
  kind: "template" | "checklist" | "workbook" | "canvas" | "prompt-set";
  description: string;
  /** Eén zin voor de leerling: waarvoor je dit bestand gebruikt (max. 140 tekens). Getoond bij het materiaal na het afronden. */
  purpose?: string;
  /** Er is ook een spreadsheet (.xlsx) met de invultabellen (markering `<!-- sheet: Naam -->` in de .md). */
  sheet?: boolean;
  /** Path under /public or storage key. Text resources ship as markdown. */
  file?: string;
};

export type Course = {
  number: number;
  slug: string;
  title: string;
  subtitle: string;
  category: CourseCategory;
  level: Level;
  hours: string;
  /** "Na deze cursus heb je…" — sold on the outcome. */
  outcome: string;
  /** The business asset the learner walks away with. */
  builds: string;
  description: string;
  forWho: string[];
  youLearn: string[];
  prerequisites: string[];
  topics: string[];
  flagship?: boolean;
  modules: Module[];
  resources: Resource[];
  finalProject: { title: string; description: string; deliverables: string[] };
  status: ContentStatus;
  publishedAt: string;
  updatedAt: string;
  reviewedAt: string;
  contentVersion: number;
};

export type LearningPath = {
  slug: string;
  title: string;
  description: string;
  courses: string[]; // course slugs in order
  forWho: string;
};

export type GlossaryTerm = {
  slug: string;
  term: string;
  short: string;
  long: string;
  example: string;
  related: string[]; // glossary slugs
  courses?: string[]; // course slugs
};

export type ToolCategory =
  | "assistants"
  | "research"
  | "content"
  | "image"
  | "video"
  | "automation"
  | "development"
  | "search"
  | "customer-service"
  | "productivity";

export type Tool = {
  slug: string;
  name: string;
  vendor: string;
  category: ToolCategory;
  website: string;
  what: string;
  forWho: string;
  bestFor: string[];
  limitations: string[];
  integrations: string[];
  alternatives: string[]; // tool slugs
  courses: string[];
  privacyNote?: string;
  reviewedAt: string;
};

export type Playbook = {
  slug: string;
  title: string;
  subtitle: string;
  minutes: number;
  category: CourseCategory;
  outcome: string;
  prerequisites: string[];
  steps: Array<{ title: string; body: string; tip?: string }>;
  relatedCourse?: string;
  reviewedAt: string;
  pro?: boolean;
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: "uitleg" | "vindbaarheid" | "automatisering" | "content" | "strategie" | "bouwen" | "klantcontact";
  publishedAt: string;
  updatedAt: string;
  reviewedAt: string;
  words: number;
  relatedCourse?: string;
  relatedTerms?: string[];
  /** Short direct answer shown at the top and used for structured data. */
  directAnswer: string;
  status: ContentStatus;
  /** Flagship, link-worthy resources get a richer presentation on /guides. */
  flagship?: boolean;
};

export type Badge = {
  slug: string;
  name: string;
  description: string;
  /** How it is earned; evaluated by lib/achievements. */
  rule:
    | { kind: "first-lesson" }
    | { kind: "course-complete"; course: string }
    | { kind: "all-courses" }
    | { kind: "streak-days"; days: number }
    | { kind: "lessons-count"; count: number }
    | { kind: "founding-member" };
};
