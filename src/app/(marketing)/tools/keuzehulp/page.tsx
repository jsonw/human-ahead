import type { Metadata } from "next";
import { ToolMatrix } from "@/components/tools/ToolMatrix";
import { Section, SectionHeading } from "@/components/ui/Section";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import { ogMeta } from "@/lib/og";

export const metadata: Metadata = {
  title: "Keuzehulp voor AI-tools",
  description: "Interactieve keuzehulp: welke soort AI-tool past bij je doel, bedrijfsgrootte, technische kennis, privacy-eisen en budget. Zonder merkvoorkeur.",
  alternates: { canonical: "/tools/keuzehulp" },
  ...ogMeta({ title: "Keuzehulp voor AI-tools", sub: "Vijf vragen, soorten tools in plaats van merken", kind: "tool" }),
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Tools", path: "/tools" }, { name: "Keuzehulp voor AI-tools", path: "/tools/keuzehulp" }])} />
      <Section className="pb-8 pt-14 sm:pt-20">
        <SectionHeading eyebrow="Keuzehulp" title="Welke soort tool past bij jouw situatie?" intro="Vijf vragen: doel, bedrijfsgrootte, techniek, gevoeligheid van gegevens en budget. Je krijgt soorten tools met een reden en de cursus die erbij hoort. Geen merken en geen links waaraan wij verdienen." as="h1" size="lg" />
      </Section>
      <Section className="pt-0"><ToolMatrix /></Section>
    </>
  );
}
