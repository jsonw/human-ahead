import type { Metadata } from "next";
import { Eyebrow } from "@/components/ui/Badge";
import { Section, SectionHeading } from "@/components/ui/Section";
import { site } from "@/config/site";
import { JsonLd, breadcrumbLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Redactie en werkwijze",
  description: "Hoe Human Ahead onderwerpen onderzoekt, artikelen bijwerkt, bronnen gebruikt en AI inzet in het redactieproces — met menselijke eindcontrole.",
  alternates: { canonical: "/redactie" },
};

const principles = [
  ["Primaire bronnen eerst", "Bij feitelijke claims gaan we naar de bron: documentatie van de leverancier, wetteksten, officiële richtlijnen, eigen metingen. Secundaire bronnen gebruiken we voor context, niet als bewijs."],
  ["Gedateerd en gecontroleerd", "Elk artikel, elke les en elke toolbeschrijving toont wanneer hij is gepubliceerd, bijgewerkt en voor het laatst gecontroleerd. Vergelijkingen van tools en modellen zijn altijd gedateerd; na zes maanden markeren we ze als 'controle nodig'."],
  ["Eigen bijdrage of niets", "We publiceren geen samenvattingen van wat elders al staat. Een stuk bestaat alleen als het een raamwerk, voorbeeld, meting of inzicht toevoegt dat je nergens anders vindt."],
  ["AI in het proces, mens aan het eind", "We gebruiken AI-assistenten bij onderzoek, structuur en eerste concepten — zoals we onze leden leren. Elk stuk wordt door een mens herschreven, gecontroleerd op de vijf plekken waar modellen verzinnen (bronnen, cijfers, regels, citaten, lokale details) en pas dan gepubliceerd."],
  ["Geen verzonnen mensen", "Tot individuele auteurs zijn ingericht, publiceren we onder 'Human Ahead Redactie'. We voeren geen namen, functies of ervaringen op die niet echt zijn."],
  ["Fouten herstellen we zichtbaar", "Een inhoudelijke correctie krijgt een nieuwe 'bijgewerkt'-datum en, bij een wezenlijke wijziging, een korte vermelding onderaan het stuk."],
];

export default function EditorialPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Redactie", path: "/redactie" }])} />
      <Section width="narrow" className="pt-14 sm:pt-20">
        <SectionHeading eyebrow="Redactie" title="Hoe we werken." intro="Zodat je weet wat je leest — en waarom je het kunt vertrouwen." as="h1" size="lg" />
      </Section>
      <Section width="narrow" className="pt-0">
        <div className="rounded-xl border border-line bg-bg-elevated p-6">
          <Eyebrow>Auteur</Eyebrow>
          <p className="mt-2 font-display text-lg font-bold">{site.editorialAuthor.name}</p>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-fg-muted">{site.editorialAuthor.bio}</p>
        </div>
        <ol className="mt-10 space-y-6">
          {principles.map(([t, d], i) => (
            <li key={t} className="grid gap-2 sm:grid-cols-[3rem_1fr]">
              <span className="font-mono text-sm text-accent-text">{String(i + 1).padStart(2, "0")}</span>
              <div><h2 className="font-display text-lg font-bold">{t}</h2><p className="mt-1.5 text-[0.9375rem] leading-relaxed text-fg-muted">{d}</p></div>
            </li>
          ))}
        </ol>
        <p className="mt-12 text-sm text-fg-subtle">Zie je iets dat niet klopt of verouderd is? Mail <a href={`mailto:${site.email}`} className="text-accent-text underline underline-offset-4">{site.email}</a>. We reageren binnen twee werkdagen.</p>
      </Section>
    </>
  );
}
