import type { Metadata } from "next";
import { GeoChecklist } from "@/components/tools/GeoChecklist";
import { Section, SectionHeading } from "@/components/ui/Section";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import { ogMeta } from "@/lib/og";

export const metadata: Metadata = {
  title: "GEO Readiness Checklist",
  description: "Publieke, interactieve GEO Readiness Checklist: 21 waarneembare punten in zeven dimensies — vindbaarheid, entiteit, antwoordbaarheid, bewijs, structuur, dekking, conversie. Deelbaar resultaat.",
  alternates: { canonical: "/tools/geo-checklist" },
  ...ogMeta({ title: "GEO Readiness Checklist", sub: "21 waarneembare punten in zeven dimensies, deelbaar resultaat", kind: "tool" }),
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Tools", path: "/tools" }, { name: "GEO Readiness Checklist", path: "/tools/geo-checklist" }])} />
      <Section className="pb-8 pt-14 sm:pt-20">
        <SectionHeading eyebrow="Checklist" title="Hoe klaar is je pagina voor AI-zoeken?" intro="Eenentwintig waarneembare punten in de zeven dimensies van het Human Ahead GEO-framework. Vink af wat op je belangrijkste dienstenpagina klopt; het resultaat zit in de link, zodat je het kunt delen met je team of bureau." as="h1" size="lg" />
      </Section>
      <Section className="pt-0"><GeoChecklist /></Section>
    </>
  );
}
