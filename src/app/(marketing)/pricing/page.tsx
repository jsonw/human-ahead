import type { Metadata } from "next";
import { sharedFaq } from "@/content/faq";
import Link from "next/link";
import { CtaBand } from "@/components/marketing/CtaBand";
import { FAQ } from "@/components/marketing/FAQ";
import { PricingSection } from "@/components/marketing/PricingSection";
import { FIRST_LESSON } from "@/components/marketing/funnel";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { getPlan, aheadOffer } from "@/config/pricing";
import { LIMITS } from "@/lib/entitlements";
import { lessonCount, publishedCourses } from "@/content/courses";
import { JsonLd, breadcrumbLd, faqLd } from "@/lib/seo";
import { demoEnabled } from "@/lib/demo";
import { formatEuro } from "@/lib/utils";

const ahead = getPlan("ahead");
const lessons = publishedCourses.reduce((n, c) => n + lessonCount(c), 0);

export const metadata: Metadata = {
  title: "Prijzen",
  description: `Twee keuzes: gratis beginnen, of lid worden voor ${aheadOffer().label} of ${formatEuro(ahead.monthly!)} per maand. Alle cursussen, oefeningen en eindprojecten. Geen verborgen kosten.`,
  alternates: { canonical: "/pricing" },
};

const faq = [
  sharedFaq.cancel,
  sharedFaq.access,
  { q: "Zijn de prijzen inclusief btw?", a: "Ja. Bij het afrekenen zie je altijd het exacte bedrag voordat je betaalt." },
  { q: "Wat is het verschil tussen gratis en lid?", a: "Gratis krijg je de eerste les van elke cursus en alle gidsen en artikelen. Als lid open je alle lessen, oefeningen en eindprojecten, en krijg je een certificaat bij elke cursus die je afrondt." },
  { q: "Hoe vaak wordt de content bijgewerkt?", a: "Doorlopend. Elke les toont wanneer hij voor het laatst is gecontroleerd. We beloven geen vaste frequentie, wel dat tijdgevoelige vergelijkingen gedateerd zijn en worden herzien als tools of modellen veranderen." },
  sharedFaq.guarantee,
  sharedFaq.tryFirst,
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Prijzen", path: "/pricing" }]), faqLd(faq)]} />

      <Section className="pb-2 pt-14 sm:pt-20" spacing="flush">
        <Reveal>
          <SectionHeading
            eyebrow="Prijzen"
            title="Begin gratis. Word lid als het je helpt."
            intro="Gratis kost niets en vraagt geen betaalgegevens. Als lid krijg je alle cursussen, oefeningen en eindprojecten. Jij bepaalt wanneer dat de volgende stap is."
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
        <PricingSection showHeading={false} />
        <p className="mt-6 text-center text-ui text-fg-muted">
          Alle prijzen zijn inclusief btw. Leren met je hele team?{" "}
          <Link href="/teams" className="text-fg underline underline-offset-4 hover:no-underline">
            Vraag een voorstel aan
          </Link>
          .
        </p>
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
          <SectionHeading eyebrow="Eerlijk over de prijs" title="Wat krijg je als lid?" />
          <ul className="mt-6 grid gap-x-8 gap-y-2.5 text-copy text-fg-muted sm:grid-cols-2">
            {[`Alle ${publishedCourses.length} cursussen, ${lessons} lessen`, "Een eindproject per cursus", "Templates, stappenplannen en werkboeken", `Zien of AI-assistenten je bedrijf noemen (tot ${LIMITS.visibilityQueries.ahead} vragen)`].map((item) => (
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
