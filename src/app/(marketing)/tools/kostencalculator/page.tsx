import type { Metadata } from "next";
import { CostCalculator } from "@/components/tools/CostCalculator";
import { Section, SectionHeading } from "@/components/ui/Section";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import { ogMeta } from "@/lib/og";

export const metadata: Metadata = {
  title: "AI-kostencalculator",
  description: "Reken uit wat het automatiseren van één taak met AI kost en oplevert: uren handwerk, wat realistisch wegvalt, softwarekosten en de tijd om het te bouwen.",
  alternates: { canonical: "/tools/kostencalculator" },
  ...ogMeta({ title: "AI-kostencalculator", sub: "Uren, waarde, kosten en terugverdientijd, met de aannames erbij", kind: "tool" }),
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Tools", path: "/tools" }, { name: "AI-kostencalculator", path: "/tools/kostencalculator" }])} />
      <Section className="pb-8 pt-14 sm:pt-20">
        <SectionHeading eyebrow="Calculator" title="Wat levert automatiseren van één taak op?" intro="Vul je eigen cijfers in: uren, mensen, uurtarief, wat realistisch wegvalt, software, bouw en onderhoud. Je ziet uren, waarde, kosten en terugverdientijd, met de aannames erbij. Een schatting, geen belofte." as="h1" size="lg" />
      </Section>
      <Section className="pt-0"><CostCalculator /></Section>
    </>
  );
}
