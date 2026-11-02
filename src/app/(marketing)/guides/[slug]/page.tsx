import type { Metadata } from "next";
import { ogImage } from "@/lib/og";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/content/ArticleView";
import { getArticle, publishedArticles } from "@/content/articles";

const guideCategories = new Set(["uitleg", "vindbaarheid", "bouwen"]);

export function generateStaticParams() {
  return publishedArticles.filter((a) => a.flagship || guideCategories.has(a.category)).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Guide niet gevonden" };
  return {
    title: article.title,
    description: article.description,
    // Canonical always points at the blog URL to avoid duplicate content.
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: { title: article.title, description: article.description, images: [{ url: ogImage({ title: article.title, sub: article.description, kind: "guide" }), width: 1200, height: 630 }] },
  };
}

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article || article.status !== "published" || !(article.flagship || guideCategories.has(article.category))) notFound();
  return <ArticleView article={article} basePath="/guides" />;
}
