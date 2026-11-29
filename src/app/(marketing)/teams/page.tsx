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

export const metadata: Metadata = {
  title: "Met je team leren",
  description: "Met je team AI leren: alle cursussen voor ieder teamlid, leerroutes per rol, voortgang en certificaten. Na een kort gesprek krijg je een voorstel.",
  alternates: { canonical: "/teams" },
};

const teams = getPlan("teams");

// Teams staat niet als vaste prijs in het aanbod (zie config/pricing.ts): na een gesprek volgt een voorstel.
const steps = [
  { step: "Gesprek", label: "Een half uur over je team en wat jullie willen leren" },
  { step: "Voorstel", label: "Met een prijs voor jullie teamgrootte" },
  { step: "Start", label: "Ieder teamlid een eigen account, jij het overzicht" },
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
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Met je team leren", path: "/teams" }])} />

      <Section className="pb-12 pt-14 sm:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
        <Reveal>
          <SectionHeading eyebrow="Met je team leren" title="Alle cursussen voor je hele team, met overzicht." intro="Eén werkruimte, leerroutes per rol, voortgang en certificaten. Na een gesprek van een half uur krijg je een voorstel. Geen verkooptraject." as="h1" size="lg" />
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
            <Eyebrow>Wat je team krijgt</Eyebrow>
            <p className="mt-3 font-display text-h2 font-semibold">Eén werkruimte voor het hele team.</p>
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
            <Eyebrow>Zo werkt het</Eyebrow>
            <ul className="mt-4 divide-y divide-line">
              {steps.map((t) => (
                <li key={t.step} className="flex items-center justify-between gap-4 py-3 text-sm">
                  <span className="font-medium">{t.step}</span>
                  <span className="text-right text-fg-muted">{t.label}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-ui text-fg-muted">Vertel via het formulier hieronder hoe groot je team is, dan maken we een voorstel.</p>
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
        <SectionHeading eyebrow="Veelgestelde vragen" title="Over leren met je team" />
        <div className="mt-10">
          <FAQ items={faq} />
        </div>
      </Section>
    </>
  );
}
