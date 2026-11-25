/**
 * Content validation — fails the build on launch-critical gaps.
 *   npm run validate:content
 *
 * Checks: lesson/article bodies exist, no placeholder strings, unescaped
 * braces in MDX prose, duplicate slugs, required metadata (title,
 * description, reviewedAt), unresolved relations, final projects, video
 * blueprints for planned videos, Checklist id uniqueness, photo licenses.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { articles } from "../src/content/articles";
import { courses, flatLessons } from "../src/content/courses";
import { glossary } from "../src/content/glossary";
import { learningPaths } from "../src/content/paths";
import { playbooks } from "../src/content/playbooks";
import { tools } from "../src/content/tools";

const root = process.cwd();
const errors: string[] = [];
const warnings: string[] = [];
const err = (m: string) => errors.push(m);
const warn = (m: string) => warnings.push(m);

const PLACEHOLDER = /wordt nog geschreven|coming soon|lorem ipsum|\bTODO\b|\bFIXME\b|\bTBD\b|replace me|placeholder tekst|dummy content|example\.com/i;
const UNESCAPED = /(^|[^\\])\{[a-zA-Z][a-zA-Z0-9_]*\}/m;

function mdxChecks(file: string, label: string) {
  const raw = readFileSync(file, "utf8");
  if (PLACEHOLDER.test(raw)) err(`${label}: placeholder copy`);
  // Strip fenced code and JSX prop expressions before checking prose braces.
  const prose = raw.replace(/```[\s\S]*?```/g, "").replace(/=\{[\s\S]*?\}\s*(?=[a-zA-Z/>])/g, "").replace(/\{\[[\s\S]*?\]\}/g, "").replace(/\{\{[\s\S]*?\}\}/g, "");
  if (UNESCAPED.test(prose)) err(`${label}: unescaped {variable} in prose`);
  const words = raw.split(/\s+/).length;
  if (words < 250) warn(`${label}: only ${words} words`);
  return raw;
}

// Courses & lessons
const checklistIds = new Map<string, string>();
const slugsSeen = new Set<string>();
for (const c of courses) {
  if (slugsSeen.has(c.slug)) err(`duplicate course slug ${c.slug}`);
  slugsSeen.add(c.slug);
  if (!c.title || !c.description || !c.reviewedAt) err(`course ${c.slug}: missing title/description/reviewedAt`);
  if (!c.finalProject?.deliverables?.length) err(`course ${c.slug}: no final project deliverables`);
  // Materiaal: elke bron in src/content/resources moet gebouwd zijn (PDF + DOCX + MD in public/templates).
  for (const r of c.resources) {
    if (!r.file) {
      if (c.status === "published") warn(`course ${c.slug}: resource "${r.title}" has no file yet`);
      continue;
    }
    const base = r.file.replace(/\.md$/, "");
    if (!existsSync(path.join(root, "src/content/resources", r.file))) err(`course ${c.slug}: resource source missing src/content/resources/${r.file}`);
    for (const ext of ["pdf", "docx", "md"]) {
      if (!existsSync(path.join(root, "public/templates", `${base}.${ext}`))) err(`course ${c.slug}: resource "${r.title}" not built: public/templates/${base}.${ext} (run npx tsx scripts/build-resources.ts)`);
    }
  }
  const lessonSlugs = new Set<string>();
  for (const l of flatLessons(c)) {
    if (lessonSlugs.has(l.slug)) err(`course ${c.slug}: duplicate lesson slug ${l.slug}`);
    lessonSlugs.add(l.slug);
    const file = path.join(root, "src/content/lessons", c.slug, `${l.slug}.mdx`);
    if (c.status === "published" && !existsSync(file)) {
      err(`lesson ${c.slug}/${l.slug}: missing MDX body`);
      continue;
    }
    if (!existsSync(file)) continue;
    const raw = mdxChecks(file, `lesson ${c.slug}/${l.slug}`);
    for (const m of raw.matchAll(/<Checklist[^>]*\sid="([^"]+)"/g)) {
      if (checklistIds.has(m[1])) err(`checklist id "${m[1]}" used in ${checklistIds.get(m[1])} and ${c.slug}/${l.slug}`);
      checklistIds.set(m[1], `${c.slug}/${l.slug}`);
    }
    if (l.video && !existsSync(path.join(root, "src/content/video-production", c.slug, `${l.slug}.md`))) warn(`lesson ${c.slug}/${l.slug}: planned video without production blueprint`);
  }
}

// Articles
for (const a of articles) {
  if (!a.title || !a.description || !a.reviewedAt || !a.directAnswer) err(`article ${a.slug}: missing metadata`);
  const file = path.join(root, "src/content/articles", `${a.slug}.mdx`);
  if (a.status === "published" && !existsSync(file)) err(`article ${a.slug}: missing MDX body`);
  else if (existsSync(file)) {
    const raw = mdxChecks(file, `article ${a.slug}`);
    const words = raw.split(/\s+/).length;
    if (Math.abs(words - a.words) > Math.max(150, a.words * 0.2)) warn(`article ${a.slug}: words=${a.words} but body has ${words}`);
  }
}

// Relations
const courseSlugs = new Set(courses.map((c) => c.slug));
const termSlugs = new Set(glossary.map((g) => g.slug));
for (const p of learningPaths) for (const s of p.courses) if (!courseSlugs.has(s)) err(`path ${p.slug}: unknown course ${s}`);
for (const a of articles) {
  if (a.relatedCourse && !courseSlugs.has(a.relatedCourse)) err(`article ${a.slug}: unknown course ${a.relatedCourse}`);
  for (const t of a.relatedTerms ?? []) if (!termSlugs.has(t)) err(`article ${a.slug}: unknown term ${t}`);
}
for (const t of tools) {
  if (!t.reviewedAt) err(`tool ${t.slug}: missing reviewedAt`);
  for (const c of t.courses) if (!courseSlugs.has(c)) err(`tool ${t.slug}: unknown course ${c}`);
}
for (const p of playbooks) if (!p.reviewedAt) err(`playbook ${p.slug}: missing reviewedAt`);
for (const g of glossary) for (const r of g.related) if (!termSlugs.has(r)) err(`term ${g.slug}: unknown related term ${r}`);

// Photos must be documented
const photoDir = path.join(root, "public/photos");
if (existsSync(photoDir)) {
  const licenses = readFileSync(path.join(root, "docs/image-licenses.md"), "utf8");
  for (const f of readdirSync(photoDir)) if (!licenses.includes(f)) err(`photo ${f}: not documented in docs/image-licenses.md`);
}

for (const w of warnings) console.warn(`warn  ${w}`);
for (const e of errors) console.error(`error ${e}`);
console.log(`\n${errors.length} error(s), ${warnings.length} warning(s) · ${courses.length} courses, ${courses.reduce((n, c) => n + flatLessons(c).length, 0)} lessons, ${articles.length} articles`);
process.exit(errors.length ? 1 : 0);
