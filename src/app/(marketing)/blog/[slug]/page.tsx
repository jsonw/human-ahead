import type { Metadata } from "next";
import { ogImage } from "@/lib/og";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/content/ArticleView";
import { getArticle, publishedArticles } from "@/content/articles";

export function generateStaticParams() {
  return publishedArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Artikel niet gevonden" };
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: { type: "article", title: article.title, description: article.description, publishedTime: article.publishedAt, modifiedTime: article.updatedAt, images: [{ url: ogImage({ title: article.title, sub: article.description, kind: article.flagship ? "guide" : "article" }), width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", images: [ogImage({ title: article.title, kind: "article" })] },
  };
}

export default async function BlogArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article || article.status !== "published") notFound();
  return <ArticleView article={article} basePath="/blog" />;
}
