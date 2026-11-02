import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ARTICLE_CATEGORY_LABEL, publishedArticles } from "@/content/articles";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import { formatDate, readingTime } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog",
  description: "Wat verandert er in AI, en wat doe je ermee? Uitleg, vindbaarheid, automatisering, content en strategie voor ondernemers.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const [featured, ...rest] = publishedArticles;

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }])} />
      <Section className="pb-10 pt-14 sm:pt-20">
        <Reveal>
          <SectionHeading eyebrow="Blog" title="Wat verandert, en wat je ermee doet." intro="Geschreven voor ondernemers. Elk artikel begint met het antwoord, en eindigt met een stap die je kunt zetten." as="h1" size="lg" />
        </Reveal>
      </Section>

      {featured && (
        <Section className="pt-0">
          <Link href={`/blog/${featured.slug}`} className="group grid gap-8 rounded-xl border border-line bg-bg-elevated p-8 shadow-card transition-all hover:border-line-strong hover:shadow-float lg:grid-cols-[1.2fr_1fr]">
            <div>
              <Badge tone="accent">{ARTICLE_CATEGORY_LABEL[featured.category]}</Badge>
              <h2 className="mt-4 text-3xl font-bold leading-tight">{featured.title}</h2>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-fg-muted">{featured.description}</p>
              <p className="mt-5 text-xs text-fg-subtle">
                {formatDate(featured.publishedAt)} · {readingTime(featured.words)} min lezen
              </p>
            </div>
            <div className="rounded-lg bg-bg-muted p-6 text-sm leading-relaxed text-fg-muted">
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-fg-subtle">Direct antwoord</p>
              <p className="mt-2">{featured.directAnswer}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-accent-text transition-transform group-hover:translate-x-0.5">
                Lees verder
                <ArrowRight className="size-3.5" aria-hidden />
              </span>
            </div>
          </Link>
        </Section>
      )}

      <Section className="pt-0">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 50}>
              <Link href={`/blog/${a.slug}`} className="group flex h-full flex-col rounded-lg border border-line bg-bg-elevated p-6 shadow-card transition-all hover:-translate-y-0.5 hover:border-line-strong">
                <Badge tone="neutral">{ARTICLE_CATEGORY_LABEL[a.category]}</Badge>
                <h3 className="mt-4 font-display text-lg font-bold leading-snug">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{a.description}</p>
                <p className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs text-fg-subtle">
                  <Clock className="size-3" aria-hidden />
                  {readingTime(a.words)} min · {formatDate(a.publishedAt)}
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
