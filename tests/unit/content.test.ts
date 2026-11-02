import { describe, expect, it } from "vitest";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { articles } from "@/content/articles";
import { courses, flatLessons } from "@/content/courses";
import { glossary } from "@/content/glossary";
import { learningPaths } from "@/content/paths";
import { playbooks } from "@/content/playbooks";
import { tools } from "@/content/tools";

const root = process.cwd();

describe("content integrity", () => {
  it("every lesson of every published course has an MDX body", () => {
    const missing: string[] = [];
    for (const c of courses.filter((c) => c.status === "published")) for (const l of flatLessons(c)) if (!existsSync(path.join(root, "src/content/lessons", c.slug, `${l.slug}.mdx`))) missing.push(`${c.slug}/${l.slug}`);
    expect(missing).toEqual([]);
  });
  it("every published article has an MDX body", () => {
    const missing = articles.filter((a) => a.status === "published" && !existsSync(path.join(root, "src/content/articles", `${a.slug}.mdx`))).map((a) => a.slug);
    expect(missing).toEqual([]);
  });
  it("slugs are unique per collection", () => {
    const uniq = (xs: string[]) => expect(new Set(xs).size).toBe(xs.length);
    uniq(courses.map((c) => c.slug));
    uniq(articles.map((a) => a.slug));
    uniq(tools.map((t) => t.slug));
    uniq(playbooks.map((p) => p.slug));
    uniq(glossary.map((g) => g.slug));
    for (const c of courses) uniq(flatLessons(c).map((l) => l.slug));
  });
  it("learning paths and relations reference existing courses/terms", () => {
    const courseSlugs = new Set(courses.map((c) => c.slug));
    const termSlugs = new Set(glossary.map((g) => g.slug));
    for (const p of learningPaths) for (const s of p.courses) expect(courseSlugs.has(s), `${p.slug} → ${s}`).toBe(true);
    for (const a of articles) {
      if (a.relatedCourse) expect(courseSlugs.has(a.relatedCourse), `${a.slug} → ${a.relatedCourse}`).toBe(true);
      for (const t of a.relatedTerms ?? []) expect(termSlugs.has(t), `${a.slug} → ${t}`).toBe(true);
    }
    for (const t of tools) for (const c of t.courses) expect(courseSlugs.has(c), `${t.slug} → ${c}`).toBe(true);
  });
  it("every course has a final project with deliverables and review dates", () => {
    for (const c of courses) {
      expect(c.finalProject.deliverables.length).toBeGreaterThan(0);
      expect(c.reviewedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(c.description.length).toBeGreaterThan(40);
    }
  });
  it("no placeholder copy in content files", () => {
    const bad: string[] = [];
    const re = /wordt nog geschreven|coming soon|lorem ipsum|\bTODO\b|\bFIXME\b|placeholder tekst|dummy/i;
    const walk = (dir: string) => {
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(p);
        else if (p.endsWith(".mdx") && re.test(readFileSync(p, "utf8"))) bad.push(path.relative(root, p));
      }
    };
    walk(path.join(root, "src/content/lessons"));
    walk(path.join(root, "src/content/articles"));
    expect(bad).toEqual([]);
  });
});
