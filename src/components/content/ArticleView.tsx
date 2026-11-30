import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { ArticleToc } from "@/components/content/ArticleToc";
import { CorrectionNote } from "@/components/content/CorrectionNote";
import { CourseVisual } from "@/components/brand/CourseVisual";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { site } from "@/config/site";
import { ARTICLE_CATEGORY_LABEL, publishedArticles } from "@/content/articles";
import { freeLessons, getCourse } from "@/content/courses";
import { FIRST_LESSON } from "@/components/marketing/funnel";
import { getTerm } from "@/content/glossary";
import type { Article } from "@/content/types";
import { JsonLd, articleLd, breadcrumbLd } from "@/lib/seo";
import { formatDate, readingTime } from "@/lib/utils";

async function currentTime() {
  return Date.now();
}

/** Loads the MDX body for an article; null when it hasn't been written yet. */
async function loadBody(slug: string) {
  try {
    const mod = await import(`@/content/articles/${slug}.mdx`);
    return mod.default as React.ComponentType;
  } catch {
    return null;
  }
}

/** Headings for the table of contents are read from the compiled MDX source text. */
async function loadHeadings(slug: string): Promise<Array<{ id: string; text: string }>> {
  try {
    const fs = await import("node:fs/promises");
    const path = await import("node:path");
    const raw = await fs.readFile(path.join(process.cwd(), "src/content/articles", `${slug}.mdx`), "utf8");
    const { slugify } = await import("@/lib/utils");
    return [...raw.matchAll(/^## (.+)$/gm)].map((m) => ({ id: slugify(m[1]), text: m[1] }));
  } catch {
    return [];
  }
}

export async function ArticleView({ article, basePath }: { article: Article; basePath: "/blog" | "/guides" }) {
  const [Body, headings] = await Promise.all([loadBody(article.slug), loadHeadings(article.slug)]);
  // Server component: reading the clock here is fine, but keep it out of the render body for the compiler.
  const now = await currentTime();
  const course = article.relatedCourse ? getCourse(article.relatedCourse) : null;
  // Wil je dit toepassen? Naar de gratis les van de gekoppelde cursus, niet naar registratie (audit 30-11-2026).
  const firstFree = course ? freeLessons(course)[0] : null;
  const freeHref = course && firstFree ? `/courses/${course.slug}/preview/${firstFree.slug}` : FIRST_LESSON.href;
  const terms = (article.relatedTerms ?? []).map(getTerm).filter((t) => t !== undefined);
  const related = publishedArticles.filter((a) => a.slug !== article.slug && (a.category === article.category || a.relatedCourse === article.relatedCourse)).slice(0, 3);
  const path = `${basePath}/${article.slug}`;
  const label = basePath === "/blog" ? "Blog" : "Gidsen";
  const needsReview = now - new Date(article.reviewedAt).getTime() > 1000 * 60 * 60 * 24 * 180;

  return (
    <>
      <JsonLd data={[articleLd(article, path), breadcrumbLd([{ name: "Home", path: "/" }, { name: label, path: basePath }, { name: article.title, path }])]} />

      {/* Hero */}
      <section className="border-b border-line bg-bg-elevated/40">
        <div className="mx-auto max-w-6xl px-5 pb-10 pt-12 sm:px-8 sm:pt-16">
          <nav aria-label="Kruimelpad" className="text-sm text-fg-subtle">
            <Link href={basePath} className="hover:text-fg">{label}</Link>
            <span aria-hidden className="mx-2">/</span>
            <span className="text-fg-muted">{ARTICLE_CATEGORY_LABEL[article.category]}</span>
          </nav>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <Badge tone="accent">{ARTICLE_CATEGORY_LABEL[article.category]}</Badge>
              <h1 className="mt-4 text-4xl font-bold leading-[1.06] sm:text-5xl">{article.title}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-fg-muted">{article.description}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-fg-subtle">
                <span>{site.editorialAuthor.name}</span>
                <span>Gepubliceerd {formatDate(article.publishedAt)}</span>
                {article.updatedAt !== article.publishedAt && <span>Bijgewerkt {formatDate(article.updatedAt)}</span>}
                <span className={needsReview ? "text-error-text" : ""}>Gecontroleerd {formatDate(article.reviewedAt)}</span>
                <span className="inline-flex items-center gap-1"><Clock className="size-3.5" aria-hidden />{readingTime(article.words)} min</span>
              </div>
            </div>
            <div className="rounded-xl border border-accent/40 bg-accent-soft/30 p-5">
              <p className="text-label text-accent-text font-medium">Direct antwoord</p>
              <p className="mt-2 text-lead leading-relaxed">{article.directAnswer}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:grid lg:grid-cols-[1fr_15rem] lg:gap-14">
        <div className="min-w-0">
          {Body ? (
            <article className="measure">
              <Body />
              <CorrectionNote path={path} />
            </article>
          ) : (
            <div className="rounded-lg border border-dashed border-line-strong p-8">
              <p className="font-display text-lg font-semibold">Dit artikel wordt nog geschreven.</p>
              <p className="mt-2 text-sm text-fg-muted">Het directe antwoord hierboven is de kern. De uitgewerkte versie volgt.</p>
            </div>
          )}

          {course && (
            <aside className="mt-14 flex flex-col gap-5 rounded-xl bg-bg-muted/60 p-6 sm:flex-row sm:items-center">
              <CourseVisual slug={course.slug} className="size-20 shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-label text-accent-text font-medium">Leer dit toepassen</p>
                <p className="mt-1 font-display text-xl font-bold">{course.title}</p>
                <p className="mt-1 text-sm text-fg-muted">Je bouwt: {course.builds}.</p>
              </div>
              <Button href={`/courses/${course.slug}`} className="shrink-0">Bekijk de cursus<ArrowRight className="size-4" aria-hidden /></Button>
            </aside>
          )}

          {related.length > 0 && (
            <section className="mt-12">
              <p className="text-label text-fg-subtle font-medium">Lees ook</p>
              <ul className="mt-3 grid gap-3 sm:grid-cols-3">
                {related.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/blog/${a.slug}`} className="surface block h-full p-4 transition-colors hover:border-line-strong">
                      <span className="block text-sm font-semibold leading-snug">{a.title}</span>
                      <span className="mt-1 block text-xs text-fg-subtle">{readingTime(a.words)} min</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="mt-12 lg:mt-0">
          <div className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
            {headings.length > 2 && <ArticleToc headings={headings} />}
            {terms.length > 0 && (
              <div className="mt-8">
                <p className="text-label text-fg-subtle font-medium">Begrippen</p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {terms.map((t) => (
                    <li key={t.slug}><Link href={`/glossary/${t.slug}`} className="rounded-full px-2.5 py-1 text-xs bg-bg-muted">{t.term}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="surface mt-8 p-4 text-sm">
              <p className="font-display font-semibold">Wil je dit toepassen?</p>
              <p className="mt-1 text-xs text-fg-muted">Begin met een gratis les, zonder account. In elke cursus is minstens één les gratis.</p>
              <Button href={freeHref} size="sm" className="mt-3 w-full">Start de gratis les</Button>
            </div>
            <p className="mt-6 text-xs text-fg-subtle">Over onze werkwijze: <Link href="/redactie" className="underline underline-offset-4">redactie</Link>.</p>
          </div>
        </aside>
      </div>
    </>
  );
}
