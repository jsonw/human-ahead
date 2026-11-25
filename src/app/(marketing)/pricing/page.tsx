import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/marketing/CtaBand";
import { FAQ } from "@/components/marketing/FAQ";
import { PricingSection } from "@/components/marketing/PricingSection";
import { FIRST_LESSON } from "@/components/marketing/funnel";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { getPlan } from "@/config/pricing";
import { lessonCount, publishedCourses } from "@/content/courses";
import { JsonLd, breadcrumbLd, faqLd } from "@/lib/seo";
import { demoEnabled } from "@/lib/demo";
import { formatEuro } from "@/lib/utils";

const ahead = getPlan("ahead");
const teams = getPlan("teams");
const lessons = publishedCourses.reduce((n, c) => n + lessonCount(c), 0);

export const metadata: Metadata = {
  title: "Prijzen",
  description: `Explore is gratis, Ahead kost ${formatEuro(ahead.yearly!)} per jaar of ${formatEuro(ahead.monthly!)} per maand. Ahead Pro voor doorlopende meting, Teams voor organisaties. Zonder verborgen kosten.`,
  alternates: { canonical: "/pricing" },
};

const faq = [
  { q: "Kan ik Human Ahead maandelijks opzeggen?", a: "Ja. Maandabonnementen zijn maandelijks opzegbaar; jaarabonnementen lopen een jaar en worden niet stilzwijgend voor een nieuw jaar verlengd zonder bericht vooraf. De exacte voorwaarden staan in de algemene voorwaarden." },
  { q: "Blijf ik toegang houden tot cursussen?", a: "Zolang je lidmaatschap actief is. Certificaten die je hebt behaald en projecten die je hebt gedownload blijven van jou." },
  { q: "Zijn de prijzen inclusief btw?", a: "Voor particuliere leden (Explore, Ahead, Ahead Pro) zijn de getoonde prijzen inclusief btw. Voor Teams zijn de prijzen exclusief btw. Bij het afrekenen zie je altijd het exacte bedrag." },
  { q: "Wat is het verschil tussen Ahead en Ahead Pro?", a: "Ahead is het complete leer- en implementatieplatform. Pro voegt doorlopende meting toe: geavanceerde AI Visibility, concurrentievergelijking en diepere audits. Maandelijkse Implementation Labs en live sessies komen er binnenkort bij. Pro is voor wie wil blijven meten en verbeteren, niet alleen leren." },
  { q: "Hoe vaak wordt de content bijgewerkt?", a: "Doorlopend. Elke les toont wanneer hij voor het laatst is gecontroleerd. We beloven geen vaste frequentie, wel dat tijdgevoelige vergelijkingen gedateerd zijn en worden herzien als tools of modellen veranderen." },
  { q: "Kan Human Ahead garanderen dat ik in ChatGPT genoemd word?", a: "Nee. Niemand kan dat. Human Ahead helpt je vindbaarheid optimaliseren en meet waarneembare zichtbaarheid, maar opname in AI-antwoorden is niet te garanderen." },
  { q: "Hoe werkt de prijs voor teams?", a: `Teams is er vanaf vijf gebruikers voor één prijs: ${formatEuro(teams.monthly!)} per maand of ${formatEuro(teams.yearly!)} per jaar, exclusief btw. Daarvoor krijgt ieder teamlid alle Ahead-content, en jij een beheeromgeving met voortgang, certificaten en gedeelde bedrijfscontext. Jaarlijks betalen scheelt twee maanden.` },
  { q: "Wat gebeurt er met de Founding Member-prijs na het eerste jaar?", a: "Founding Members houden het introductietarief voor een vooraf vastgelegd aantal verlengingsjaren. Daarna geldt het dan geldende Ahead-tarief. Dit is geen levenslange deal en dat zeggen we er eerlijk bij." },
  { q: "Kan ik eerst een les proberen?", a: "Ja. De eerste les van elke cursus is gratis en werkt zonder account. Zo zie je hoe een les werkt voordat je iets beslist." },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Prijzen", path: "/pricing" }]), faqLd(faq)]} />

      <Section className="pb-2 pt-14 sm:pt-20" spacing="flush">
        <Reveal>
          <SectionHeading
            eyebrow="Prijzen"
            title="Begin gratis. Betaal pas als je meer wilt."
            intro="Explore kost niets en vraagt geen betaalgegevens. Ahead geeft je alle cursussen, eindprojecten en templates. Je ziet zelf wanneer dat de volgende stap is."
            as="h1"
            size="lg"
            align="center"
          />
          <p className="mt-5 text-center text-copy text-fg-muted">
            Eerst zien hoe een les werkt?{" "}
            <Link href={FIRST_LESSON.href} className="font-medium text-fg underline underline-offset-4 hover:no-underline">
              {FIRST_LESSON.label}
            </Link>
            , zonder account.
          </p>
        </Reveal>
      </Section>

      <Section className="pt-2" spacing="tight">
        <PricingSection showTeams showHeading={false} />
        <p className="mt-6 text-center text-ui text-fg-muted">Explore, Ahead en Ahead Pro zijn inclusief btw. Teams is exclusief btw.</p>
        {demoEnabled && (
          <p className="mt-4 text-center text-copy text-fg-muted">
            Eerst zien hoe het er als lid uitziet?{" "}
            <Link href="/demo" className="font-medium text-fg underline underline-offset-4 hover:no-underline">
              Bekijk de demo
            </Link>
            , met echte voortgang.
          </p>
        )}
      </Section>

      <Section>
        <div className="surface mx-auto max-w-3xl p-6 sm:p-10">
          <SectionHeading eyebrow="Eerlijk over de prijs" title={`Wat krijg je voor ${formatEuro(ahead.yearly!)} per jaar?`} />
          <ul className="mt-6 grid gap-x-8 gap-y-2.5 text-copy text-fg-muted sm:grid-cols-2">
            {[`Alle ${publishedCourses.length} cursussen, ${lessons} lessen`, "Een eindproject per cursus", "Templates, playbooks en werkboeken", "Basis AI Visibility en GEO-audits"].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-edge" />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-line pt-5 text-copy text-fg">
            We garanderen geen besparingen, rankings, omzet of leads. Human Ahead geeft je de kennis en de hulpmiddelen. Wat het oplevert, hangt af van hoe je ze toepast.
          </p>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Veelgestelde vragen" title="Wat mensen vragen vóór ze lid worden." />
        <div className="mt-10">
          <FAQ items={faq} />
        </div>
      </Section>

      <CtaBand title="Kijk eerst mee." follow="Beslis daarna." body="De eerste les van elke cursus is gratis en werkt zonder account." secondary={{ label: "Bekijk de cursussen", href: "/courses" }} />
    </>
  );
}
