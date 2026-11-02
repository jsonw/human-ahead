import type { Metadata } from "next";
import { ArrowRight, BarChart3, BookOpen, Building2, FileCheck, Route, Users } from "lucide-react";
import { CtaBand } from "@/components/marketing/CtaBand";
import { PhotoSplit, photos } from "@/components/marketing/PhotoBlock";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { getPlan } from "@/config/pricing";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import { formatEuro } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Voor bedrijven",
  description: "Maak AI-vaardigheid onderdeel van je bedrijf. Gedeelde learning paths, voortgang per medewerker, AI-geletterdheid die je kunt aantonen, en praktische projecten.",
  alternates: { canonical: "/for-business" },
};

const teams = getPlan("teams");

const features = [
  { icon: BookOpen, title: "Gedeeld leren", text: "Alle negen cursussen voor ieder teamlid, met dezelfde uitleg en dezelfde taal. Zo praat het team over hetzelfde." },
  { icon: Route, title: "Team learning paths", text: "Een route per rol: marketing, operations, klantcontact, directie. Iedereen leert wat voor zijn werk telt." },
  { icon: Users, title: "Voortgang per medewerker", text: "Wie heeft wat afgerond, wie loopt vast. Zonder te controleren op minuten — op resultaat." },
  { icon: FileCheck, title: "AI-geletterdheid die je kunt aantonen", text: "Toetsing, registratie en certificaten per persoon. Praktische invulling van wat de AI-verordening van werkgevers vraagt." },
  { icon: BarChart3, title: "Praktische projecten", text: "Elke cursus eindigt met iets voor jullie bedrijf: een beleid, een workflow, een kennisbank, een roadmap." },
  { icon: Building2, title: "Organisatie-assessment", text: "Waar staat de organisatie op AI-volwassenheid, en wat is de volgende stap? Eén meting, één plan." },
];

export default function ForBusinessPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Voor bedrijven", path: "/for-business" }])} />

      <Section className="pb-12 pt-14 sm:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <SectionHeading
              eyebrow="Voor bedrijven"
              title="Maak AI-vaardigheid onderdeel van je bedrijf."
              intro="Eén academy, routes per rol, voortgang per medewerker, AI-geletterdheid die je kunt aantonen."
              as="h1" size="lg"
            />
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/teams" size="lg">
                Bekijk Human Ahead Teams
                <ArrowRight className="size-4" aria-hidden />
              </Button>
              <Button href="/teams#contact" variant="secondary" size="lg">
                Plan een gesprek
              </Button>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <div className="rounded-xl border border-line bg-bg-elevated p-6 shadow-float">
              <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle">Teamoverzicht · voorbeelddata</p>
              <ul className="mt-4 divide-y divide-line">
                {[
                  { name: "Marketing (3)", path: "Groei & marketing", done: 72 },
                  { name: "Operations (2)", path: "Automatiseren", done: 45 },
                  { name: "Klantenservice (4)", path: "Klantcontact", done: 88 },
                  { name: "Directie (1)", path: "Start hier", done: 100 },
                ].map((row) => (
                  <li key={row.name} className="flex items-center justify-between py-3 text-sm">
                    <div>
                      <p className="font-medium">{row.name}</p>
                      <p className="text-xs text-fg-subtle">{row.path}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-1.5 w-24 overflow-hidden rounded-full bg-bg-muted">
                        <div className="h-full rounded-full bg-accent" style={{ width: `${row.done}%` }} />
                      </div>
                      <span className="w-10 text-right font-mono text-xs">{row.done}%</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section className="pt-0">
        <PhotoSplit photo={photos.team} eyebrow="Samen leren" title="Niet drie enthousiaste collega's die elk iets anders proberen.">
          <p>Eén academy, dezelfde taal, dezelfde afspraken. Routes per rol, voortgang per medewerker, en AI-geletterdheid die je kunt aantonen als iemand ernaar vraagt.</p>
        </PhotoSplit>
      </Section>

      <Section tone="muted">
        <SectionHeading eyebrow="Wat je krijgt" title="Zes dingen die een team verder brengen." />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 50}>
              <article className="h-full rounded-lg border border-line bg-bg-elevated p-6 shadow-card">
                <span className="grid size-10 place-items-center rounded-md bg-accent-soft text-accent-text">
                  <f.icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-base font-bold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{f.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <div className="rounded-xl border border-line bg-bg-elevated p-8 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">Human Ahead Teams</p>
              <h2 className="mt-3 text-3xl font-bold">
                Vanaf {formatEuro(teams.monthly!)} per maand voor {teams.perSeatsLabel}
              </h2>
              <p className="mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-fg-muted">
                Exclusief btw. Jaarlijks betalen scheelt twee maanden. Grotere teams en incompany-trajecten op aanvraag — zonder dat je voor een gewoon Teams-abonnement een verkoopgesprek hoeft te voeren.
              </p>
            </div>
            <Button href="/teams" size="lg" className="shrink-0">
              Bekijk Teams
              <ArrowRight className="size-4" aria-hidden />
            </Button>
          </div>
        </div>
      </Section>

      <CtaBand title="Niet alleen jij slimmer werken?" body="Plan een gesprek van een half uur. We kijken naar je team, je doelen en of Teams de juiste vorm is — of dat een incompany-traject beter past." primary={{ label: "Plan een gesprek", href: "/teams#contact" }} secondary={{ label: "Bekijk Teams", href: "/teams" }} note={null} />
    </>
  );
}
