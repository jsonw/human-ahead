/**
 * Mirrors catalog content from src/content into Supabase.
 * Requires SUPABASE_URL (or NEXT_PUBLIC_SUPABASE_URL) and SUPABASE_SERVICE_ROLE_KEY.
 * Idempotent: upserts by slug/id.
 *
 *   npm run seed
 */
import { createClient } from "@supabase/supabase-js";
import { articles } from "../src/content/articles";
import { courses } from "../src/content/courses";
import { badges } from "../src/content/gamification";
import { glossary } from "../src/content/glossary";
import { learningPaths } from "../src/content/paths";
import { playbooks } from "../src/content/playbooks";
import { tools } from "../src/content/tools";

const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Zet SUPABASE_URL (of NEXT_PUBLIC_SUPABASE_URL) en SUPABASE_SERVICE_ROLE_KEY.");
  process.exit(1);
}
const db = createClient(url, key, { auth: { persistSession: false } });

async function upsert(table: string, rows: object[], onConflict: string) {
  if (!rows.length) return;
  const { error } = await db.from(table).upsert(rows, { onConflict });
  if (error) throw new Error(`${table}: ${error.message}`);
  console.log(`✓ ${table}: ${rows.length}`);
}

async function main() {
  await upsert(
    "courses",
    courses.map((c) => ({ slug: c.slug, number: c.number, title: c.title, subtitle: c.subtitle, category: c.category, level: c.level, outcome: c.outcome, builds: c.builds, status: c.status, published_at: c.publishedAt, updated_at: c.updatedAt, reviewed_at: c.reviewedAt, content_version: c.contentVersion })),
    "slug",
  );

  const modules = courses.flatMap((c) => c.modules.map((m, i) => ({ id: `${c.slug}/${m.slug}`, course_slug: c.slug, slug: m.slug, position: i, title: m.title, promise: m.promise })));
  await upsert("course_modules", modules, "id");

  const lessons = courses.flatMap((c) =>
    c.modules.flatMap((m) => m.lessons.map((l, i) => ({ id: `${c.slug}/${l.slug}`, course_slug: c.slug, module_id: `${c.slug}/${m.slug}`, slug: l.slug, position: i, title: l.title, kind: l.kind, minutes: l.minutes, summary: l.summary, free: Boolean(l.free), xp: l.xp ?? (l.kind === "project" ? 150 : l.kind === "exercise" || l.kind === "build-with-me" ? 40 : 20), reviewed_at: l.reviewedAt ?? c.reviewedAt }))),
  );
  await upsert("lessons", lessons, "id");

  const questions = courses.flatMap((c) => c.modules.flatMap((m) => (m.quiz ?? []).map((q, i) => ({ id: `${c.slug}/${m.slug}/${q.id}`, module_id: `${c.slug}/${m.slug}`, kind: q.kind, prompt: q.prompt, explanation: q.explanation, position: i }))));
  await upsert("quiz_questions", questions, "id");
  const options = courses.flatMap((c) => c.modules.flatMap((m) => (m.quiz ?? []).flatMap((q) => (q.options ?? []).map((o, i) => ({ id: `${c.slug}/${m.slug}/${q.id}/${o.id}`, question_id: `${c.slug}/${m.slug}/${q.id}`, text: o.text, correct: Boolean(o.correct), position: i })))));
  await upsert("quiz_options", options, "id");

  const resources = courses.flatMap((c) => c.resources.map((r) => ({ course_slug: c.slug, title: r.title, kind: r.kind, description: r.description, storage_path: r.file ?? null })));
  // lesson_resources has a uuid pk; replace per course to stay idempotent.
  for (const c of courses) await db.from("lesson_resources").delete().eq("course_slug", c.slug);
  const { error: rErr } = await db.from("lesson_resources").insert(resources);
  if (rErr) throw new Error(`lesson_resources: ${rErr.message}`);
  console.log(`✓ lesson_resources: ${resources.length}`);

  await upsert("learning_paths", learningPaths.map((p) => ({ slug: p.slug, title: p.title, description: p.description, for_who: p.forWho })), "slug");
  await upsert("learning_path_courses", learningPaths.flatMap((p) => p.courses.map((slug, i) => ({ path_slug: p.slug, course_slug: slug, position: i }))), "path_slug,course_slug");

  await upsert("articles", articles.map((a) => ({ slug: a.slug, title: a.title, description: a.description, category: a.category, direct_answer: a.directAnswer, status: a.status, published_at: a.publishedAt, updated_at: a.updatedAt, reviewed_at: a.reviewedAt })), "slug");
  await upsert("glossary_terms", glossary.map((t) => ({ slug: t.slug, term: t.term, short: t.short })), "slug");
  await upsert("tools", tools.map((t) => ({ slug: t.slug, name: t.name, vendor: t.vendor, category: t.category, what: t.what, reviewed_at: t.reviewedAt })), "slug");
  await upsert("playbooks", playbooks.map((p) => ({ slug: p.slug, title: p.title, subtitle: p.subtitle, category: p.category, minutes: p.minutes, outcome: p.outcome, pro: Boolean(p.pro) })), "slug");
  await upsert("badges", badges.map((b) => ({ slug: b.slug, name: b.name, description: b.description })), "slug");

  const relations = [
    ...articles.filter((a) => a.relatedCourse).map((a) => ({ from_kind: "article", from_slug: a.slug, to_kind: "course", to_slug: a.relatedCourse!, relation: "related" })),
    ...articles.flatMap((a) => (a.relatedTerms ?? []).map((t) => ({ from_kind: "article", from_slug: a.slug, to_kind: "glossary", to_slug: t, relation: "mentions" }))),
    ...tools.flatMap((t) => t.courses.map((c) => ({ from_kind: "tool", from_slug: t.slug, to_kind: "course", to_slug: c, relation: "taught-in" }))),
    ...glossary.flatMap((g) => (g.courses ?? []).map((c) => ({ from_kind: "glossary", from_slug: g.slug, to_kind: "course", to_slug: c, relation: "taught-in" }))),
    ...playbooks.filter((p) => p.relatedCourse).map((p) => ({ from_kind: "playbook", from_slug: p.slug, to_kind: "course", to_slug: p.relatedCourse!, relation: "from" })),
  ];
  await upsert("content_relations", relations, "from_kind,from_slug,to_kind,to_slug");

  console.log("Klaar.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
