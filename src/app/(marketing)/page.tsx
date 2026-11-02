import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Bot, Hammer, Headset, Megaphone, PenTool, Plug, Search, ShieldCheck, Workflow } from "lucide-react";
import { HumanIcon } from "@/components/brand/HumanIcon";
import { AheadPath } from "@/components/brand/AheadPath";
import { AheadField } from "@/components/marketing/AheadField";
import { JourneyPath } from "@/components/marketing/JourneyPath";
import { PhotoSplit, photos } from "@/components/marketing/PhotoBlock";
import { AssetStack } from "@/components/marketing/AssetStack";
import { ChaosToClarity } from "@/components/marketing/ChaosToClarity";
import { CourseCard } from "@/components/marketing/CourseCard";
import { CtaBand } from "@/components/marketing/CtaBand";
import { HandsOnPreview } from "@/components/marketing/HandsOnPreview";
import { PricingSection } from "@/components/marketing/PricingSection";
import { ProductShowcase } from "@/components/marketing/ProductShowcase";
import { VisibilityPreview } from "@/components/marketing/VisibilityPreview";
import { Eyebrow } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import BlurText from "@/components/vendor/BlurText";
import { publishedCourses } from "@/content/courses";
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
  { icon: Plug, title: "Verbinden", href: "/courses/bouwen-met-ai" },
  { icon: Headset, title: "Klantcontact", href: "/courses/ai-klantcontact" },
  { icon: ShieldCheck, title: "AI-strategie", href: "/courses/ai-operating-system" },
];

export default function HomePage() {
  const flagship = publishedCourses.find((c) => c.flagship)!;
  const rest = publishedCourses.filter((c) => !c.flagship);

  return (
    <>
      <JsonLd data={[organizationLd(), websiteLd()]} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <AheadField className="absolute inset-0 -z-10 h-[52rem] opacity-70" />
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[52rem] bg-gradient-to-b from-bg/20 via-bg/60 to-bg" />
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:pb-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-10">
            <div>
              <Reveal><Eyebrow>AI voor ondernemers</Eyebrow></Reveal>
              <h1 className="sr-only">AI verandert hoe bedrijven gevonden worden, werken en groeien. Zorg dat jij voorop blijft.</h1>
              <div aria-hidden className="mt-5 font-display text-[2.75rem] font-bold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-[4.25rem]">
                <BlurText text="AI verandert hoe bedrijven gevonden worden, werken en groeien." delay={45} className="text-fg" />
                <BlurText text="Zorg dat jij voorop blijft." delay={45} className="mt-1 text-accent-text" />
              </div>
              <Reveal delay={200}>
                <p className="mt-7 max-w-lg text-lg leading-relaxed text-fg-muted">Je leert het. Je bouwt het voor je eigen bedrijf. Je ziet wat het oplevert.</p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href="/register" size="lg">Start gratis<ArrowRight className="size-4" aria-hidden /></Button>
                  <Button href={demoEnabled ? "/demo" : "/membership"} variant="secondary" size="lg">{demoEnabled ? "Bekijk de demo" : "Bekijk membership"}</Button>
                </div>
                <p className="mt-5 text-sm text-fg-subtle">Van ChatGPT en Claude tot GEO, agents, MCP, n8n en Lovable.</p>
              </Reveal>
            </div>
            <Reveal delay={300} distance={32}><ProductShowcase /></Reveal>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 sm:px-8"><AheadPath className="h-10 opacity-80" /></div>

      {/* 2 — Chaos → order */}
      <Section>
        <SectionHeading title={<>Je hoeft niet alles te leren.<br /><span className="text-fg-subtle">Je moet weten wat jouw bedrijf vooruithelpt.</span></>} size="lg" align="center" />
        <div className="mt-14"><ChaosToClarity /></div>
      </Section>

      {/* 2b — Who this is for (photography with a job: recognition) */}
      <Section>
        <PhotoSplit photo={photos.desk} eyebrow="Voor wie" title="Voor wie zelf nog alles doet — en dat slimmer wil doen.">
          <p>Zzp&apos;ers, winkeliers, installateurs, bureaus, consultants en teams tot vijftig mensen. Geen IT-afdeling, wel een inbox die elke ochtend vol staat.</p>
          <p>Je hoeft niet te programmeren. Je moet weten welke taak je als eerste aanpakt, hoe je een assistent instrueert en waar een mens blijft beslissen.</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button href="/stories" variant="secondary">Bekijk drie voorbeeldtrajecten<ArrowRight className="size-4" aria-hidden /></Button>
          </div>
        </PhotoSplit>
      </Section>

      {/* 3 — The product: the journey */}
      <Section tone="muted">
        <SectionHeading eyebrow="Het product" title="Eén lidmaatschap, vier bewegingen." intro="Een idee gaat door vier stappen en laat bij elke stap iets achter: een beslisregel, een workflow, een meting, een actieplan." align="center" />
        <div className="mt-12"><JourneyPath /></div>
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <h3 className="text-2xl font-bold">Zo ziet dat eruit in de leeromgeving.</h3>
            <p className="mt-3 text-fg-muted">Dashboard, les, project en AI Visibility — dezelfde schermen die leden dagelijks gebruiken.</p>
            <div className="mt-6"><Button href={demoEnabled ? "/demo" : "/membership"} variant="secondary">{demoEnabled ? "Loop door de demo" : "Ontdek het membership"}<ArrowRight className="size-4" aria-hidden /></Button></div>
          </div>
          <Reveal distance={28}><ProductShowcase initial="build" /></Reveal>
        </div>
      </Section>

      {/* 4 — Courses, visually */}
      <Section>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Negen cursussen" title="Begin waar jij het verschil kunt maken." />
          <Button href="/courses" variant="secondary" className="shrink-0">Alle cursussen</Button>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Reveal className="sm:col-span-2"><CourseCard course={flagship} size="lg" /></Reveal>
          {rest.map((c, i) => (
            <Reveal key={c.slug} delay={((i + 1) % 3) * 60}><CourseCard course={c} /></Reveal>
          ))}
        </div>
        <ul className="mt-10 flex flex-wrap justify-center gap-2">
          {topics.map((t) => (
            <li key={t.title}>
              <Link href={t.href} className="group inline-flex items-center gap-2 rounded-full border border-line bg-bg-elevated py-1.5 pl-1.5 pr-3.5 text-sm transition-colors hover:border-line-strong">
                <HumanIcon icon={t.icon} size="sm" tone="neutral" />{t.title}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* 5 — Hands-on lesson */}
      <Section tone="muted">
        <SectionHeading eyebrow="Zo leer je hier" title="Kijk niet alleen hoe het moet. Bouw mee." align="center" />
        <div className="mt-12"><Reveal distance={28}><HandsOnPreview /></Reveal></div>
      </Section>

      {/* 6 — AI Visibility */}
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="AI Visibility" title="Zie waar AI je bedrijf vindt." intro="Verkeer, vermeldingen en citaties — apart gemeten. Elke bevinding wijst naar de les die het oplost." />
            <ul className="mt-6 grid gap-3">
              {[["Traffic", "Bezoek vanuit herkenbare AI-bronnen."], ["Mentions", "Hoe vaak je merk voorkomt in gemonitorde antwoorden."], ["Citations", "Welke pagina's als bron worden gebruikt."]].map(([t, d]) => (
                <li key={t} className="flex gap-3 rounded-lg border border-line bg-bg-elevated p-3.5"><span className="w-20 shrink-0 font-display text-sm font-semibold">{t}</span><span className="text-sm text-fg-muted">{d}</span></li>
              ))}
            </ul>
          </div>
          <Reveal distance={28}><VisibilityPreview /></Reveal>
        </div>
      </Section>

      {/* 7 — Assets */}
      <Section tone="muted">
        <SectionHeading eyebrow="Wat je overhoudt" title="Negen dingen die in je bedrijf blijven staan." align="center" />
        <div className="mt-12"><AssetStack /></div>
      </Section>

      {/* Pricing */}
      <Section id="pricing"><PricingSection compact /></Section>

      <CtaBand eyebrow="Blijf mens. Blijf voor." title="AI neemt je bedrijf niet over." follow="Iemand die AI slimmer gebruikt misschien wel." primary={{ label: "Begin vandaag", href: "/register" }} secondary={{ label: "Bekijk alle cursussen", href: "/courses" }} />
    </>
  );
}
