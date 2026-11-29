import type { Metadata } from "next";
import Link from "next/link";
import { Clock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { LessonNudge } from "@/components/marketing/funnel";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ARTICLE_CATEGORY_LABEL, publishedArticles } from "@/content/articles";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import { readingTime } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Gidsen",
  description: "Uitleg die je kunt gebruiken: wat iets is, waarom het ertoe doet, wanneer je het gebruikt en hoe. Blijvend bruikbaar, gedateerd en gecontroleerd.",
  alternates: { canonical: "/guides" },
};

/** Guides are the evergreen explainers; the blog carries everything else. */
const flagships = publishedArticles.filter((a) => a.flagship);
const guides = publishedArticles.filter((a) => !a.flagship && (a.category === "uitleg" || a.category === "vindbaarheid" || a.category === "bouwen"));

export default function GuidesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Gidsen", path: "/guides" }])} />
      <Section className="pb-10 pt-14 sm:pt-20">
        <Reveal>
          <SectionHeading eyebrow="Gidsen" title="Uitleg die je kunt gebruiken." intro="Wat is het? Waarom doet het ertoe? Wanneer gebruik je het? Hoe? Wat kan er misgaan? Elke gids beantwoordt die vragen in die volgorde." as="h1" size="lg" />
          <LessonNudge className="mt-5" />
        </Reveal>
      </Section>
      <Section className="pt-0">
        <h2 className="font-display text-xl font-bold">Drie om te bewaren</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {flagships.map((a) => (
            <Link key={a.slug} href={`/guides/${a.slug}`} className="group flex h-full flex-col rounded-xl border border-accent/60 bg-bg-elevated p-6 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-float">
              <Badge tone="accent">Uitgelicht</Badge>
              <h3 className="mt-4 font-display text-xl font-bold leading-snug">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{a.description}</p>
              <p className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs text-fg-subtle"><Clock className="size-3" aria-hidden />{readingTime(a.words)} min lezen</p>
            </Link>
          ))}
        </div>
        <h2 className="mt-14 font-display text-xl font-bold">Uitleg die je kunt gebruiken</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 50}>
              <Link href={`/guides/${a.slug}`} className="surface group flex h-full flex-col p-6 transition-all hover:-translate-y-0.5 hover:border-line-strong">
                <Badge tone="info">{ARTICLE_CATEGORY_LABEL[a.category]}</Badge>
                <h3 className="mt-4 font-display text-lg font-bold leading-snug">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{a.directAnswer}</p>
                <p className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs text-fg-subtle">
                  <Clock className="size-3" aria-hidden />
                  {readingTime(a.words)} min lezen
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
