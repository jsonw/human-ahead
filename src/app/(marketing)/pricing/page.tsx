import type { Metadata } from "next";
import { CtaBand } from "@/components/marketing/CtaBand";
import { FAQ } from "@/components/marketing/FAQ";
import { PricingSection } from "@/components/marketing/PricingSection";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { foundingOffer, getPlan } from "@/config/pricing";
import { JsonLd, breadcrumbLd, faqLd } from "@/lib/seo";
import { demoEnabled } from "@/lib/demo";
import { formatEuro } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Prijzen",
  description: "Explore gratis, Ahead vanaf € 349 per jaar, Ahead Pro voor doorlopende meting en implementatie, Teams voor organisaties. Transparant, zonder verborgen kosten.",
  alternates: { canonical: "/pricing" },
};

const ahead = getPlan("ahead");

const faq = [
  { q: "Kan ik Human Ahead maandelijks opzeggen?", a: "Ja. Maandabonnementen zijn maandelijks opzegbaar; jaarabonnementen lopen een jaar en worden niet stilzwijgend voor een nieuw jaar verlengd zonder bericht vooraf. De exacte voorwaarden staan in de algemene voorwaarden." },
  { q: "Blijf ik toegang houden tot cursussen?", a: "Zolang je lidmaatschap actief is. Certificaten die je hebt behaald en projecten die je hebt gedownload blijven van jou." },
  { q: "Zijn de prijzen inclusief btw?", a: "Voor particuliere leden (Explore, Ahead, Ahead Pro) zijn de getoonde prijzen inclusief btw. Voor Teams zijn de prijzen exclusief btw. Bij het afrekenen zie je altijd het exacte bedrag." },
  { q: "Wat is het verschil tussen Ahead en Ahead Pro?", a: "Ahead is het complete leer- en implementatieplatform. Pro voegt doorlopende meting en toegang toe: geavanceerde AI Visibility, concurrentievergelijking, diepere audits, maandelijkse Implementation Labs en live sessies. Pro is voor wie wil blijven meten en verbeteren, niet alleen leren." },
  { q: "Hoe vaak wordt de content bijgewerkt?", a: "Doorlopend. Elke les toont wanneer hij voor het laatst is gecontroleerd. We beloven geen vaste frequentie, wel dat tijdgevoelige vergelijkingen gedateerd zijn en worden herzien als tools of modellen veranderen." },
  { q: "Kan Human Ahead garanderen dat ik in ChatGPT genoemd word?", a: "Nee. Niemand kan dat. Human Ahead helpt je vindbaarheid optimaliseren en meet waarneembare zichtbaarheid, maar opname in AI-antwoorden is niet te garanderen." },
  { q: "Is er korting voor teams?", a: "Teams begint bij vijf gebruikers voor één prijs en is daarmee per persoon goedkoper dan losse Ahead-abonnementen. Jaarlijks betalen scheelt twee maanden." },
  { q: "Wat gebeurt er met de Founding Member-prijs na het eerste jaar?", a: "Founding Members houden het introductietarief voor een vooraf vastgelegd aantal verlengingsjaren. Daarna geldt het dan geldende Ahead-tarief. Dit is geen levenslange deal en dat zeggen we er eerlijk bij." },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd([{ name: "Home", path: "/" }, { name: "Prijzen", path: "/pricing" }]), faqLd(faq)]} />

      <Section className="pb-2 pt-14 sm:pt-20" spacing="flush">
        <Reveal>
          <SectionHeading
            eyebrow="Prijzen"
            title="Eén goed toegepaste les kan je abonnement al terugverdienen."
            intro="Human Ahead combineert praktische AI-cursussen met tools waarmee je verbeteringen daadwerkelijk uitvoert en volgt."
            as="h1" size="lg"
            align="center"
          />
        </Reveal>
      </Section>

      <Section className="pt-2" spacing="tight">
        <PricingSection showTeams showHeading={false} />
        {foundingOffer.active && (
          <div id="founding" className="mx-auto mt-10 max-w-3xl scroll-mt-24 rounded-[14px] border border-edge bg-bg-elevated p-7 text-center">
            <Badge tone="neutral">Founding Members</Badge>
            <h2 className="mt-4 font-display text-2xl font-semibold sm:text-3xl">Bouw vanaf het begin mee.</h2>
            <p className="mt-2 font-display text-xl font-semibold">
              {formatEuro(foundingOffer.yearly)} voor je eerste jaar <span className="text-fg-subtle">in plaats van {formatEuro(getPlan(foundingOffer.regularPlan).yearly!)}</span>
            </p>
            <p className="mt-2 text-sm text-fg-muted">Ahead, Founding-badge, eerste toegang tot nieuwe functies.{foundingOffer.maxMembers ? ` Voor de eerste ${foundingOffer.maxMembers} leden.` : ""}</p>
            <div className="mt-5">
              <Button href="/register?plan=founding">Word Founding Member</Button>
            </div>
            <p className="mt-3 text-xs text-fg-subtle">Geen aftelklok, geen verzonnen schaarste.</p>
          </div>
        )}
        {demoEnabled && (
          <p className="mt-8 text-center text-sm text-fg-muted">
            Eerst zien hoe het van binnen werkt? <a href="/demo" className="text-accent-text underline underline-offset-4">Bekijk Human Ahead van binnen</a> — als lid, met echte voortgang.
          </p>
        )}
      </Section>

      <Section tone="muted">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="Eerlijk over de prijs" title={`Is ${formatEuro(ahead.yearly!)} per jaar veel?`} intro="Dat hangt af van wat je ermee doet." />
          <div className="mt-8 space-y-4 text-lead leading-relaxed text-fg-muted">
            <p>Als Human Ahead je helpt om één uur per week te besparen, één belangrijke landingspagina te verbeteren, één herbruikbare workflow te bouwen, één onnodig software-abonnement te vermijden of één klantproces te verbeteren, dan kan de bedrijfswaarde de abonnementskosten snel overstijgen.</p>
            <p className="text-fg">We garanderen geen besparingen, rankings, omzet of leads. Human Ahead geeft je de kennis en tools. Wat het oplevert hangt af van hoe je ze toepast.</p>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Veelgestelde vragen" title="Wat mensen vragen vóór ze lid worden." />
        <div className="mt-10">
          <FAQ items={faq} />
        </div>
      </Section>

      <CtaBand title="Begin gratis." follow="Upgrade als het waarde oplevert." body="Explore kost niets en vraagt geen betaalgegevens. Je ziet zelf wanneer Ahead de volgende stap is." primary={{ label: "Start gratis", href: "/register" }} secondary={{ label: "Bekijk membership", href: "/membership" }} note={null} />
    </>
  );
}
