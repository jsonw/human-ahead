import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { FAQ } from "@/components/marketing/FAQ";
import { FIRST_LESSON } from "@/components/marketing/funnel";
import { TeamVignette } from "@/components/marketing/Vignettes";
import { TeamsContactForm } from "@/components/marketing/TeamsContactForm";
import { Eyebrow } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { getPlan } from "@/config/pricing";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import { formatEuro } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Teams",
  description: "Human Ahead Teams: alle cursussen voor je team, leerroutes per rol, voortgang, certificaten en een AI-volwassenheidsscan. Eén prijs voor maximaal vijf gebruikers.",
  alternates: { canonical: "/teams" },
};

const teams = getPlan("teams");

// Alleen wat je nu kunt afnemen; geen lege "binnenkort"-rijen.
const tiers = [
  { seats: "Tot vijf gebruikers", label: `${formatEuro(teams.monthly!)} / maand, excl. btw` },
  { seats: "Meer dan vijf gebruikers", label: "Op aanvraag" },
];

const faq = [
  { q: "Kunnen teamleden hun eigen voortgang zien?", a: "Ja. Elk teamlid heeft een eigen Human Ahead-account met dashboard, voortgang, certificaten en notities. Notities zijn privé en nooit zichtbaar voor beheerders." },
  { q: "Wat ziet de beheerder?", a: "Afronding per cursus en per leerroute, certificaten en de AI-volwassenheidsscan. Geen individuele quizantwoorden, geen notities, geen minuten per les." },
  { q: "Kunnen we een plek overdragen als iemand vertrekt?", a: "Ja. Een plek hoort bij de organisatie, niet bij een persoon. Je wijst hem opnieuw toe." },
  { q: "Is incompany-training mogelijk?", a: "Ja, op aanvraag. Een live dag of dagdeel op locatie, gebouwd op jullie eigen situatie, als aanvulling op het platform." },
];

export default function TeamsPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Voor bedrijven", path: "/for-business" }, { name: "Teams", path: "/teams" }])} />

      <Section className="pb-12 pt-14 sm:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
        <Reveal>
          <SectionHeading eyebrow="Human Ahead Teams" title="Alle cursussen voor je hele team, met overzicht." intro="Eén werkruimte, leerroutes per rol, voortgang en certificaten. Eén gesprek van een half uur, daarna een voorstel; geen verkooptraject." as="h1" size="lg" />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#contact" size="lg">
              Plan een gesprek
              <ArrowRight className="size-4" aria-hidden />
            </Button>
            <Button href={FIRST_LESSON.href} variant="secondary" size="lg">
              {FIRST_LESSON.label}
            </Button>
          </div>
        </Reveal>
        <TeamVignette className="h-[22rem]" />
        </div>
      </Section>

      <Section tone="muted">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-card border border-edge bg-bg-elevated p-6 ring-1 ring-edge sm:p-8">
            <Eyebrow>Teams</Eyebrow>
            <p className="mt-3 font-display text-4xl font-bold">
              {formatEuro(teams.monthly!)}
              <span className="ml-1.5 text-base font-medium text-fg-muted">/ maand · {teams.perSeatsLabel}</span>
            </p>
            <p className="mt-1 text-sm text-fg-muted">
              Of {formatEuro(teams.yearly!)} per jaar, dat scheelt twee maanden. Prijzen exclusief btw.
            </p>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {teams.includes.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-fg-muted">
                  <Check className="mt-0.5 size-4 shrink-0 text-ok-text" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="surface p-6 sm:p-8">
            <Eyebrow>Teamgroottes</Eyebrow>
            <ul className="mt-4 divide-y divide-line">
              {tiers.map((t) => (
                <li key={t.seats} className="flex items-center justify-between py-3 text-sm">
                  <span className="font-medium">{t.seats}</span>
                  <span className="text-fg-muted">{t.label}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-ui text-fg-muted">Meer dan vijf gebruikers nodig? Vertel het ons via het formulier hieronder, dan maken we een voorstel.</p>
          </div>
        </div>
      </Section>

      <Section id="contact" className="scroll-mt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Plan een gesprek" title="Vertel kort over je team." intro="We reageren doorgaans binnen één werkdag, met een voorstel of een eerlijk 'dit past niet'." />
          </div>
          <TeamsContactForm />
        </div>
      </Section>

      <Section className="pt-0 sm:pt-0">
        <SectionHeading eyebrow="Veelgestelde vragen" title="Over Teams" />
        <div className="mt-10">
          <FAQ items={faq} />
        </div>
      </Section>
    </>
  );
}
