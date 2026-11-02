import type { Metadata } from "next";
import { UseCaseLibrary } from "@/components/tools/UseCaseLibrary";
import { Section, SectionHeading } from "@/components/ui/Section";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import { ogMeta } from "@/lib/og";

export const metadata: Metadata = {
  title: "AI Use Case Library",
  description: "Doorzoekbare bibliotheek van AI-toepassingen voor het MKB, gefilterd op sector, team, functie, complexiteit en risico — met de menselijke controle die erbij hoort.",
  alternates: { canonical: "/tools/use-cases" },
  ...ogMeta({ title: "AI Use Case Library", sub: "Filter op sector, team, functie, complexiteit en risico", kind: "tool" }),
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Tools", path: "/tools" }, { name: "AI Use Case Library", path: "/tools/use-cases" }])} />
      <Section className="pb-8 pt-14 sm:pt-20">
        <SectionHeading eyebrow="Bibliotheek" title="Twintig toepassingen die in een klein bedrijf werken." intro="Filter op sector, teamgrootte, functie, complexiteit en risico. Per toepassing: wat het is, welke menselijke controle erbij hoort en welke cursus het leert." as="h1" size="lg" />
      </Section>
      <Section className="pt-0"><UseCaseLibrary /></Section>
    </>
  );
}
