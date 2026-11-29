import type { Metadata } from "next";
import { GeoChecklist } from "@/components/tools/GeoChecklist";
import { Section, SectionHeading } from "@/components/ui/Section";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import { ogMeta } from "@/lib/og";

export const metadata: Metadata = {
  title: "Checklist voor AI-zoeken",
  description: "Interactieve checklist: 21 punten die je zelf kunt controleren, in zeven onderdelen: vindbaarheid, entiteit, antwoordbaarheid, bewijs, structuur, dekking en conversie. Je kunt het resultaat delen.",
  alternates: { canonical: "/tools/geo-checklist" },
  ...ogMeta({ title: "Checklist voor AI-zoeken", sub: "21 punten in zeven onderdelen, met een resultaat dat je kunt delen", kind: "tool" }),
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Tools", path: "/tools" }, { name: "Checklist voor AI-zoeken", path: "/tools/geo-checklist" }])} />
      <Section className="pb-8 pt-14 sm:pt-20">
        <SectionHeading eyebrow="Checklist" title="Hoe klaar is je pagina voor AI-zoeken?" intro="Eenentwintig punten die je zelf kunt controleren, verdeeld over zeven onderdelen. Vink af wat klopt op je belangrijkste dienstenpagina. Het resultaat zit in de link, zodat je het kunt delen met wie je website bijhoudt." as="h1" size="lg" />
      </Section>
      <Section className="pt-0"><GeoChecklist /></Section>
    </>
  );
}
