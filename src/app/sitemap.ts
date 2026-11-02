import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { publishedArticles } from "@/content/articles";
import { publishedCourses } from "@/content/courses";
import { glossary } from "@/content/glossary";
import { playbooks } from "@/content/playbooks";
import { tools } from "@/content/tools";

const guideCategories = new Set(["uitleg", "vindbaarheid", "bouwen"]);

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const now = new Date();

  const statics: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/membership`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/academy`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/courses`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/pricing`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/for-business`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/teams`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/redactie`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/stories`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/tools/keuzehulp`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/tools/geo-checklist`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/tools/use-cases`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/tools/kostencalculator`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/abonnementsvoorwaarden`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/disclaimer`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/blog`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/guides`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/tools`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/playbooks`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/glossary`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/cookies`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];

  const courseUrls: MetadataRoute.Sitemap = publishedCourses.flatMap((c) => [
    { url: `${base}/courses/${c.slug}`, lastModified: new Date(c.updatedAt), changeFrequency: "monthly" as const, priority: 0.85 },
    ...c.modules.flatMap((m) =>
      m.lessons.filter((l) => l.free).map((l) => ({ url: `${base}/courses/${c.slug}/preview/${l.slug}`, lastModified: new Date(c.updatedAt), changeFrequency: "monthly" as const, priority: 0.6 })),
    ),
  ]);

  // Guides are a filtered view of articles; the blog URL is canonical, so only blog URLs are listed.
  const articleUrls: MetadataRoute.Sitemap = publishedArticles.map((a) => ({ url: `${base}/blog/${a.slug}`, lastModified: new Date(a.updatedAt), changeFrequency: "monthly", priority: guideCategories.has(a.category) ? 0.7 : 0.6 }));
  const toolUrls: MetadataRoute.Sitemap = tools.map((t) => ({ url: `${base}/tools/${t.slug}`, lastModified: new Date(t.reviewedAt), changeFrequency: "monthly", priority: 0.5 }));
  const playbookUrls: MetadataRoute.Sitemap = playbooks.map((p) => ({ url: `${base}/playbooks/${p.slug}`, lastModified: new Date(p.reviewedAt), changeFrequency: "monthly", priority: 0.6 }));
  const termUrls: MetadataRoute.Sitemap = glossary.map((t) => ({ url: `${base}/glossary/${t.slug}`, lastModified: now, changeFrequency: "yearly", priority: 0.4 }));

  return [...statics, ...courseUrls, ...articleUrls, ...toolUrls, ...playbookUrls, ...termUrls];
}
