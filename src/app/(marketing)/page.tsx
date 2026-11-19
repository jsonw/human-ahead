import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, Hammer, Headset, Megaphone, PenTool, Search, ShieldCheck, Workflow } from "lucide-react";
import { AheadPath } from "@/components/brand/AheadPath";
import { AheadField } from "@/components/marketing/AheadField";
import { AssetStack } from "@/components/marketing/AssetStack";
import { ChaosToClarity } from "@/components/marketing/ChaosToClarity";
import { CourseCard } from "@/components/marketing/CourseCard";
import { CtaBand } from "@/components/marketing/CtaBand";
import { JourneyPath } from "@/components/marketing/JourneyPath";
import { PhotoSplit, photos } from "@/components/marketing/PhotoBlock";
import { PricingSection } from "@/components/marketing/PricingSection";
import { HeroScene } from "@/components/marketing/HeroScene";
import { VisibilityPreview } from "@/components/marketing/VisibilityPreview";
import { Eyebrow } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import BlurText from "@/components/vendor/BlurText";
import { lessonCount, publishedCourses } from "@/content/courses";
import { publishedArticles } from "@/content/articles";
import { demoEnabled } from "@/lib/demo";
import { JsonLd, organizationLd, websiteLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Human Ahead — AI leren en toepassen voor ondernemers",
  description: "Leer hoe je AI inzet voor marketing, SEO, GEO, content, automatisering, software en klantcontact. Praktische cursussen, guides en tools voor ondernemers en MKB.",
  alternates: { canonical: "/" },
};

const topics = [
  { icon: Bot, title: "AI begrijpen", href: "/courses/ai-voor-ondernemers" },
  { icon: Search, title: "Vindbaarheid", href: "/courses/seo-geo-ai-search" },
  { icon: Megaphone, title: "Marketing", href: "/courses/ai-marketing" },
  { icon: PenTool, title: "Content", href: "/courses/ai-content" },
  { icon: Workflow, title: "Automatiseren", href: "/courses/ai-automatiseren" },
  { icon: Hammer, title: "Bouwen", href: "/courses/bouwen-met-ai" },
  { icon: Headset, title: "Klantcontact", href: "/courses/ai-klantcontact" },
  { icon: ShieldCheck, title: "AI-strategie", href: "/courses/ai-operating-system" },
];

export default function HomePage() {
  const flagship = publishedCourses.find((c) => c.flagship)!;
  const rest = publishedCourses.filter((c) => !c.flagship);
  const lessons = publishedCourses.reduce((n, c) => n + lessonCount(c), 0);

  return (
    <>
      <JsonLd data={[organizationLd(), websiteLd()]} />

      {/* ------------------------------------------------------------- hero */}
      <section className="relative isolate overflow-hidden">
        <AheadField className="absolute inset-0 -z-10 h-[44rem] opacity-60" />
        <div aria-hidden className="wash absolute inset-x-0 top-0 -z-20 h-[46rem]" />
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[44rem] bg-gradient-to-b from-bg/10 via-bg/60 to-bg" />
        <div className="mx-auto max-w-6xl px-5 pb-14 pt-12 sm:px-8 sm:pt-16">
          {/* De kop loopt over de volle breedte: één uitspraak in vier regels
              leest sterker dan dezelfde zin in zes smalle regels. */}
          <Reveal>
            <Eyebrow>AI voor ondernemers</Eyebrow>
          </Reveal>
          <h1 className="sr-only">AI verandert hoe bedrijven gevonden worden, werken en groeien. Zorg dat jij voorop blijft.</h1>
          <div aria-hidden className="mt-5 max-w-4xl font-display text-[2.35rem] font-bold leading-[1.05] tracking-[-0.03em] sm:text-[3rem] lg:text-[3.5rem]">
            <BlurText text="AI verandert hoe bedrijven gevonden worden, werken en groeien." delay={45} className="text-fg" />
            <BlurText text="Zorg dat jij voorop blijft." delay={45} className="mt-1 text-accent-text" />
          </div>

          <div className="mt-12 grid items-end gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <Reveal delay={200}>
              <p className="max-w-lg text-lead text-fg-muted">Leer AI door te zien hoe het werkt. Stap voor stap, in beeld, en daarna voor je eigen bedrijf.</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button href="/courses/ai-assistenten/preview/hoe-werkt-een-ai-assistent" size="lg">
                    Probeer een interactieve les
                    <ArrowRight className="size-4" aria-hidden />
                  </Button>
                <Button href={demoEnabled ? "/demo" : "/courses"} variant="secondary" size="lg">
                    {demoEnabled ? "Bekijk de demo" : "Bekijk de Academy"}
                  </Button>
              </div>
              {/* Alleen natrekbare feiten; geen verzonnen gebruikersaantallen. */}
              <dl className="mt-9 grid grid-cols-3 gap-x-5 border-t border-line pt-6 text-copy">
                {[
                  [`${publishedCourses.length} cursussen`, "elk met een eindproject"],
                  [`${lessons} lessen`, "volledig uitgeschreven"],
                  [`${publishedArticles.length} artikelen`, "vrij te lezen"],
                ].map(([value, label]) => (
                  <div key={value}>
                    <dt className="font-display font-bold">{value}</dt>
                    <dd className="text-fg-subtle">{label}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={300} distance={32}>
              <HeroScene />
            </Reveal>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <AheadPath className="h-10 opacity-70" />
      </div>

      {/* --------------------------------------------- focus boven volledigheid */}
      <Section>
        <SectionHeading
          title={
            <>
              Je hoeft niet alles te leren.
              <br />
              <span className="text-fg-subtle">Je moet weten wat jouw bedrijf vooruithelpt.</span>
            </>
          }
          size="lg"
          align="center"
        />
        <div className="mt-12">
          <ChaosToClarity />
        </div>
      </Section>

      {/* ------------------------------------------------------ vier bewegingen */}
      <Section tone="wash">
        <SectionHeading
          eyebrow="Hoe het werkt"
          title="Eén lidmaatschap, vier bewegingen."
          intro="Een idee gaat door vier stappen en laat bij elke stap iets achter: een beslisregel, een workflow, een meting, een actieplan."
          align="center"
        />
        <div className="mt-12">
          <JourneyPath />
        </div>
      </Section>

      {/* ------------------------------------------------------------ cursussen */}
      <Section>
        <SectionHeading
          eyebrow="Negen cursussen"
          title="Begin waar jij het verschil kunt maken."
          action={
            <Button href="/courses" variant="secondary">
              Alle cursussen
              <ArrowRight className="size-4" aria-hidden />
            </Button>
          }
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Reveal className="sm:col-span-2">
            <CourseCard course={flagship} size="lg" />
          </Reveal>
          {rest.map((c, i) => (
            <Reveal key={c.slug} delay={((i + 1) % 3) * 60}>
              <CourseCard course={c} />
            </Reveal>
          ))}
        </div>
        <ul className="mt-10 flex flex-wrap justify-center gap-2">
          {topics.map((t) => (
            <li key={t.title}>
              <Link
                href={t.href}
                className="inline-flex items-center gap-2 rounded-full bg-bg-elevated px-4 py-2 text-copy text-fg-muted ring-1 ring-inset ring-line transition-colors hover:text-fg hover:ring-line-strong"
              >
                <t.icon className="size-3.5 text-fg-subtle" aria-hidden />
                {t.title}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* ------------------------------------------------------- voor wie / bewijs */}
      <Section tone="muted">
        <PhotoSplit photo={photos.desk} eyebrow="Voor wie" title="Voor wie zelf nog alles doet — en dat slimmer wil doen.">
          <p>Zzp&apos;ers, winkeliers, installateurs, bureaus, consultants en teams tot vijftig mensen. Geen IT-afdeling, wel een inbox die elke ochtend vol staat.</p>
          <p>Je hoeft niet te programmeren. Je moet weten welke taak je als eerste aanpakt, hoe je een assistent instrueert en waar een mens blijft beslissen.</p>
          <div className="pt-2">
            <Button href="/stories" variant="secondary">
              Bekijk drie voorbeeldtrajecten
              <ArrowRight className="size-4" aria-hidden />
            </Button>
          </div>
        </PhotoSplit>
      </Section>

      {/* ------------------------------------------------------- wat je overhoudt */}
      <Section>
        <SectionHeading eyebrow="Wat je overhoudt" title="Negen dingen die in je bedrijf blijven staan." align="center" />
        <div className="mt-12">
          <AssetStack />
        </div>
      </Section>

      {/* ---------------------------------------------------------- AI Visibility */}
      <Section tone="surface">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="AI Visibility" title="Zie waar AI je bedrijf vindt." intro="Verkeer, vermeldingen en citaties — apart gemeten. Elke bevinding wijst naar de les die het oplost." />
            <dl className="mt-8 space-y-4">
              {[
                ["Traffic", "Bezoek vanuit herkenbare AI-bronnen."],
                ["Mentions", "Hoe vaak je merk voorkomt in gemonitorde antwoorden."],
                ["Citations", "Welke pagina's als bron worden gebruikt."],
              ].map(([t, d]) => (
                <div key={t} className="flex gap-4 border-l-2 border-line pl-4">
                  <dt className="w-20 shrink-0 font-display text-copy font-semibold">{t}</dt>
                  <dd className="text-copy text-fg-muted">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Reveal distance={28}>
            <VisibilityPreview />
          </Reveal>
        </div>
      </Section>

      <Section id="pricing">
        <PricingSection compact />
      </Section>

      <CtaBand
        eyebrow="Blijf mens. Blijf voor."
        title="AI neemt je bedrijf niet over."
        follow="Iemand die AI slimmer gebruikt misschien wel."
        primary={{ label: "Begin vandaag", href: "/register" }}
        secondary={{ label: "Bekijk alle cursussen", href: "/courses" }}
      />
    </>
  );
}
