import type { Metadata } from "next";
import { Eye, Hammer, Scale, Target } from "lucide-react";
import { HumanIcon } from "@/components/brand/HumanIcon";
import { CtaBand } from "@/components/marketing/CtaBand";
import { PhotoBand, photos } from "@/components/marketing/PhotoBlock";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { site } from "@/config/site";
import { JsonLd, breadcrumbLd, organizationLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Over ons",
  description: "Technologie hoort mensen vooruit te helpen. Human Ahead vertaalt nieuwe technologie naar praktische kennis voor bedrijven.",
  alternates: { canonical: "/about" },
};

const principles = [
  [Eye, "We leggen uit wat iets is", "In gewone taal, met een voorbeeld uit een bedrijf dat op het jouwe lijkt."],
  [Target, "We laten zien wanneer het zinvol is", "En wanneer niet. 'Gebruik hier geen AI voor' is bij ons een volwaardige conclusie."],
  [Hammer, "We helpen je het toe te passen", "Elke cursus eindigt met iets dat je voor je eigen bedrijf hebt gemaakt."],
  [Scale, "We blijven eerlijk", "Geen verborgen rankingfactoren, geen gegarandeerde vermeldingen, geen percentages die niemand kan hardmaken."],
] as const;

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[organizationLd(), breadcrumbLd([{ name: "Home", path: "/" }, { name: "Over ons", path: "/about" }])]} />

      <Section className="pb-12 pt-14 sm:pt-20">
        <Reveal><SectionHeading eyebrow="Over Human Ahead" title="Technologie hoort mensen vooruit te helpen." as="h1" size="lg" /></Reveal>
      </Section>

      <PhotoBand photo={photos.shop} caption={<span>Onze lezer: iemand met een bedrijf, een inbox en te weinig tijd om alles over AI te lezen.</span>} />

      <Section tone="muted">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <h2 className="text-3xl font-bold leading-[1.1] sm:text-[2.25rem]">Het probleem is niet een tekort aan informatie.</h2>
          <div className="space-y-4 text-[1.0625rem] leading-relaxed text-fg-muted">
            <p>AI ontwikkelt zich sneller dan de meeste ondernemers kunnen bijhouden. Het probleem is weten wat relevant is.</p>
            <p className="text-fg">Human Ahead vertaalt nieuwe technologie naar praktische kennis voor bedrijven.</p>
            <p>{site.entityDescription}</p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-4 md:grid-cols-2">
          {principles.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={i * 60}>
              <article className="flex h-full gap-4 rounded-xl border border-line bg-bg-elevated p-6 shadow-card">
                <HumanIcon icon={Icon} tone={i === 3 ? "coral" : i === 2 ? "accent" : "info"} />
                <div><h3 className="font-display text-lg font-bold">{t}</h3><p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{d}</p></div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <SectionHeading eyebrow="Redactie" title="Wie dit schrijft en controleert" />
          <article className="rounded-xl border border-line bg-bg-elevated p-7">
            <p className="font-display text-lg font-bold">{site.editorialAuthor.name}</p>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-fg-muted">{site.editorialAuthor.bio}</p>
            <p className="mt-4 text-sm text-fg-subtle">Hoe we onderzoeken, bijwerken en AI inzetten: <a href="/redactie" className="text-accent-text underline underline-offset-4">onze werkwijze</a>. Fout gezien? <a href={`mailto:${site.email}`} className="underline underline-offset-4">{site.email}</a>.</p>
          </article>
        </div>
      </Section>

      <CtaBand eyebrow="Stay human. Stay ahead." title="Benieuwd of het bij je past?" body="Begin met een gratis account en de eerste les van elke cursus." primary={{ label: "Start gratis", href: "/register" }} secondary={{ label: "Bekijk de cursussen", href: "/courses" }} note={null} />
    </>
  );
}
