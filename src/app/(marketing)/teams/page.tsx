import type { Metadata } from "next";
import { Check } from "lucide-react";
import { FAQ } from "@/components/marketing/FAQ";
import { TeamsContactForm } from "@/components/marketing/TeamsContactForm";
import { Eyebrow } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { getPlan } from "@/config/pricing";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import { formatEuro } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Teams",
  description: "Human Ahead Teams: alle cursussen voor je team, learning paths per rol, voortgang, certificaten en een organisatie-assessment. Vanaf vijf gebruikers.",
  alternates: { canonical: "/teams" },
};

const teams = getPlan("teams");

const tiers = [
  { seats: "5 gebruikers", price: teams.monthly!, note: "Beschikbaar" },
  { seats: "10 gebruikers", price: null, note: "Binnenkort" },
  { seats: "25 gebruikers", price: null, note: "Binnenkort" },
  { seats: "Op maat", price: null, note: "Op aanvraag" },
];

const faq = [
  { q: "Kunnen teamleden hun eigen voortgang zien?", a: "Ja. Elk teamlid heeft een eigen Human Ahead-account met dashboard, voortgang, certificaten en notities. Notities zijn privé en nooit zichtbaar voor beheerders." },
  { q: "Wat ziet de beheerder?", a: "Afronding per cursus en per learning path, certificaten en het organisatie-assessment. Geen individuele quizantwoorden, geen notities, geen minuten per les." },
  { q: "Kunnen we seats verplaatsen als iemand vertrekt?", a: "Ja. Een seat is aan de organisatie gebonden, niet aan een persoon. Je wijst hem opnieuw toe." },
  { q: "Is incompany-training mogelijk?", a: "Ja, op aanvraag. Een live dag of dagdeel op locatie, gebouwd op jullie eigen situatie, als aanvulling op het platform." },
];

export default function TeamsPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Voor bedrijven", path: "/for-business" }, { name: "Teams", path: "/teams" }])} />

      <Section className="pb-12 pt-14 sm:pt-20">
        <Reveal>
          <SectionHeading eyebrow="Human Ahead Teams" title="Alle cursussen voor je hele team, met overzicht." intro="Eén werkruimte, learning paths per rol, voortgang en certificaten. Zonder verkoopgesprek voor een gewoon abonnement." as="h1" size="lg" />
        </Reveal>
      </Section>

      <Section tone="muted">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-xl border border-accent ring-1 ring-accent bg-bg-elevated p-8">
            <Eyebrow>Teams</Eyebrow>
            <p className="mt-3 font-display text-4xl font-bold">
              {formatEuro(teams.monthly!)}
              <span className="ml-1.5 text-base font-medium text-fg-subtle">/ maand · {teams.perSeatsLabel}</span>
            </p>
            <p className="mt-1 text-sm text-fg-muted">
              Of {formatEuro(teams.yearly!)} per jaar — twee maanden gratis. Exclusief btw.
            </p>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {teams.includes.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-fg-muted">
                  <Check className="mt-0.5 size-4 shrink-0 text-accent-text" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-line bg-bg-elevated p-8">
            <Eyebrow>Teamgroottes</Eyebrow>
            <ul className="mt-4 divide-y divide-line">
              {tiers.map((t) => (
                <li key={t.seats} className="flex items-center justify-between py-3 text-sm">
                  <span className="font-medium">{t.seats}</span>
                  <span className="text-fg-muted">{t.price ? `${formatEuro(t.price)} / maand` : t.note}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-fg-subtle">Grotere bundels volgen. Heb je nu meer dan vijf gebruikers nodig? Gebruik het formulier hieronder.</p>
          </div>
        </div>
      </Section>

      <Section id="contact">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Plan een gesprek" title="Vertel kort over je team." intro="We reageren binnen twee werkdagen met een voorstel of een eerlijk 'dit past niet'." />
          </div>
          <TeamsContactForm />
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading eyebrow="Veelgestelde vragen" title="Over Teams" />
        <div className="mt-10">
          <FAQ items={faq} />
        </div>
      </Section>
    </>
  );
}
