import type { Metadata } from "next";
import { Eye, Hammer, Scale, Target } from "lucide-react";
import { HumanIcon } from "@/components/brand/HumanIcon";
import { CtaBand } from "@/components/marketing/CtaBand";
import { FIRST_LESSON } from "@/components/marketing/funnel";
import { Button } from "@/components/ui/Button";
import { PhotoBand, photos } from "@/components/marketing/PhotoBlock";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { site } from "@/config/site";
import { JsonLd, breadcrumbLd, organizationLd } from "@/lib/seo";
import { HeroPortrait } from "@/components/marketing/Vignettes";

export const metadata: Metadata = {
  title: "Over ons",
  description: "Human Ahead is er voor ondernemers die met AI willen beginnen. Je leert AI door te zien hoe het werkt en past het daarna toe in je eigen bedrijf.",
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
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <SectionHeading eyebrow="Over Human Ahead" title="Technologie hoort mensen vooruit te helpen." intro="Daarom leggen we AI uit door te laten zien wat er gebeurt, stap voor stap, en helpen we je het daarna toe te passen in je eigen bedrijf." as="h1" size="lg" />
          <div className="mt-8 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4">
            <Button href={FIRST_LESSON.href} size="lg">{FIRST_LESSON.label}</Button>
            <span className="text-ui text-fg-muted">{FIRST_LESSON.note}</span>
          </div>
        </Reveal>
        <HeroPortrait
          src="/photos/hero/bakker.jpg"
          alt="Bakker achter de toonbank bekijkt bestellingen op een tablet"
          a="peach"
          b="rose"
          priority
          className="mx-auto h-[28rem] w-full max-w-[24rem] sm:h-[32rem]"
          cards={[
            { icon: "file", title: "Bestellingen op een rij", sub: "AI zet ze klaar, jij checkt", hue: "peach" },
            { icon: "check", title: "Zelf gedaan", sub: "het eindproject van je cursus", hue: "mint" },
          ]}
        />
        </div>
      </Section>

      <PhotoBand photo={photos.shop} caption={<span>Onze lezer: iemand met een bedrijf, een inbox en te weinig tijd om alles over AI te lezen.</span>} />

      <Section>
        <div className="surface grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <h2 className="font-display text-h2 font-semibold sm:text-h1">Het probleem is niet een tekort aan informatie.</h2>
          <div className="space-y-4 text-lead leading-relaxed text-fg-muted">
            <p>AI ontwikkelt zich sneller dan de meeste ondernemers kunnen bijhouden. Het probleem is weten wat relevant is.</p>
            <p className="text-fg">Human Ahead vertaalt nieuwe technologie naar praktische kennis voor ondernemers.</p>
            <p>{site.entityDescription}</p>
          </div>
        </div>
      </Section>

      <Section className="pt-0 sm:pt-0">
        <div className="grid gap-4 md:grid-cols-2">
          {principles.map(([Icon, t, d], i) => (
            <Reveal key={t} delay={i * 60}>
              <article className="surface flex h-full gap-4 p-6">
                <HumanIcon icon={Icon} tone={i === 3 ? "coral" : i === 2 ? "accent" : "info"} />
                <div><h3 className="font-display text-lg font-bold">{t}</h3><p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{d}</p></div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="pt-0 sm:pt-0">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <SectionHeading eyebrow="Redactie" title="Wie dit schrijft en controleert" />
          <article className="surface p-7">
            <p className="font-display text-lg font-bold">{site.editorialAuthor.name}</p>
            <p className="mt-2 text-copy leading-relaxed text-fg-muted">{site.editorialAuthor.bio}</p>
            <p className="mt-4 text-copy text-fg-muted">Hoe we onderzoeken, bijwerken en AI inzetten: <a href="/redactie" className="font-medium text-fg underline underline-offset-4">onze werkwijze</a>. Fout gezien? <a href={`mailto:${site.email}`} className="underline underline-offset-4">{site.email}</a>.</p>
          </article>
        </div>
      </Section>

      <CtaBand title="Benieuwd of het bij je past?" body="Kijk mee met de eerste les. Gratis, zonder account." />
    </>
  );
}
