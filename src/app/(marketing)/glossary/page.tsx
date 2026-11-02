import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { glossarySorted } from "@/content/glossary";
import { JsonLd, breadcrumbLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Begrippen",
  description: "AI uitgelegd zonder jargon: LLM, token, context window, prompt, hallucinatie, RAG, agent, MCP, SEO, GEO, AI Search en meer. Kort antwoord, uitleg, voorbeeld.",
  alternates: { canonical: "/glossary" },
};

export default function GlossaryPage() {
  const letters = Array.from(new Set(glossarySorted.map((t) => t.term[0].toUpperCase())));

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Begrippen", path: "/glossary" }])} />
      <Section className="pb-10 pt-14 sm:pt-20">
        <Reveal>
          <SectionHeading eyebrow="Begrippen" title="AI uitgelegd zonder jargon." intro="Elk begrip: een kort antwoord, een langere uitleg, een voorbeeld uit de praktijk en de begrippen die ermee samenhangen." as="h1" size="lg" />
        </Reveal>
        <nav aria-label="Letters" className="mt-8 flex flex-wrap gap-1.5">
          {letters.map((l) => (
            <a key={l} href={`#letter-${l}`} className="grid size-9 place-items-center rounded-full border border-line text-sm font-medium hover:border-line-strong">{l}</a>
          ))}
        </nav>
      </Section>
      <Section className="pt-0">
        <dl className="divide-y divide-line">
          {glossarySorted.map((t, i) => {
            const letter = t.term[0].toUpperCase();
            const first = i === 0 || glossarySorted[i - 1].term[0].toUpperCase() !== letter;
            return (
              <div key={t.slug} id={first ? `letter-${letter}` : undefined} className="grid gap-2 py-6 scroll-mt-28 sm:grid-cols-[1fr_2fr] sm:gap-8">
                <dt>
                  <Link href={`/glossary/${t.slug}`} className="font-display text-lg font-bold hover:text-accent-text">{t.term}</Link>
                </dt>
                <dd className="text-[0.9375rem] leading-relaxed text-fg-muted">{t.short}</dd>
              </div>
            );
          })}
        </dl>
      </Section>
    </>
  );
}
