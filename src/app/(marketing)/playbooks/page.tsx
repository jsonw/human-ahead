import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ListChecks } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { LessonNudge } from "@/components/marketing/funnel";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CATEGORY_LABEL } from "@/content/courses";
import { playbooks } from "@/content/playbooks";
import { JsonLd, breadcrumbLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Playbooks",
  description: "Stappenplannen die je in één werksessie uitvoert: een contentworkflow, een check van je website, leads automatisch verwerken, klantmails, concurrentieonderzoek, een AI-tool kiezen en AI-beleid.",
  alternates: { canonical: "/playbooks" },
};

export default function PlaybooksPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Playbooks", path: "/playbooks" }])} />
      <Section className="pb-10 pt-14 sm:pt-20">
        <Reveal>
          <SectionHeading eyebrow="Playbooks" title="Weet je niet waar je moet beginnen? Kies een stappenplan." intro="Elk stappenplan voer je in één werksessie uit. Aan het eind heb je een concreet resultaat." as="h1" size="lg" />
          <LessonNudge className="mt-5" />
        </Reveal>
      </Section>
      <Section className="pt-0">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {playbooks.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 50}>
              <Link href={`/playbooks/${p.slug}`} className="surface group flex h-full flex-col p-6 transition-all hover:-translate-y-0.5 hover:border-line-strong">
                <div className="flex items-center justify-between">
                  <Badge tone="neutral">{CATEGORY_LABEL[p.category]}</Badge>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-fg-subtle"><Clock className="size-3" aria-hidden />{p.minutes} min</span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold leading-snug">{p.title}</h3>
                <p className="mt-1 text-sm text-fg-muted">{p.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-fg-subtle">{p.outcome}</p>
                <p className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs text-fg-subtle"><ListChecks className="size-3.5" aria-hidden />{p.steps.length} stappen</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
