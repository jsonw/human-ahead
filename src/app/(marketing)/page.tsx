import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Eye, Package, PenLine } from "lucide-react";
import { CourseCard } from "@/components/marketing/CourseCard";
import { CtaBand } from "@/components/marketing/CtaBand";
import { FIRST_LESSON } from "@/components/marketing/funnel";
import { CampaignHero, SectorTicker } from "@/components/marketing/CampaignHero";
import { PhotoSplit, photos } from "@/components/marketing/PhotoBlock";
import { PricingTeaser } from "@/components/marketing/PricingTeaser";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { lessonCount, publishedCourses } from "@/content/courses";
import { publishedArticles } from "@/content/articles";
import { JsonLd, organizationLd, websiteLd } from "@/lib/seo";
import { site } from "@/config/site";
import { countWord } from "@/lib/utils";

export const metadata: Metadata = {
  // Absoluut: anders zet het sjabloon van de root er nog een keer "· Human Ahead" achter.
  title: { absolute: `Human Ahead · ${site.proposition.replace(/\.$/, "")}` },
  description: `${site.proposition} Korte lessen waarin je stap voor stap ziet wat AI doet, daarna pas je het toe in je eigen bedrijf. ${countWord(publishedCourses.length, true)} cursussen voor ondernemers en MKB, elk met een eindproject. De eerste les is gratis.`,
  alternates: { canonical: "/" },
};

/** Zo werkt een les: drie stappen, elk met een klein fragment uit de les zelf. */
const lessonSteps = [
  {
    icon: Eye,
    tone: "bg-tint-sky text-ink-sky",
    title: "Kijk mee",
    body: "Een diagram bouwt zich stap voor stap op. Bij elke stap lees je in één zin wat er gebeurt. Jij bepaalt het tempo.",
    detail: (
      <div className="flex items-center gap-1.5" aria-hidden>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <span key={i} className={i < 3 ? "h-1 flex-1 rounded-full bg-edge" : "h-1 flex-1 rounded-full bg-line"} />
        ))}
        <span className="ml-2 font-mono text-label tabular-nums text-fg-muted">3 / 6</span>
      </div>
    ),
  },
  {
    icon: PenLine,
    tone: "bg-tint-peach text-ink-peach",
    title: "Doe het zelf",
    body: "Daarna pas je het toe, met je eigen bedrijf als voorbeeld: een korte opdracht, een template of een check van wat je net zag.",
    detail: <p className="rounded-field border border-line bg-bg px-3 py-2 font-mono text-label text-fg-muted">Mijn bedrijf: installatiebedrijf, 8 mensen</p>,
  },
  {
    icon: Package,
    tone: "bg-tint-mint text-ink-mint",
    title: "Hou het over",
    body: "Elke cursus eindigt in een eindproject dat in je bedrijf blijft staan: een assistent, een workflow, een plan.",
    detail: (
      <ul className="flex flex-wrap gap-1.5" aria-label="Voorbeelden van eindprojecten">
        {["Assistent", "Workflow", "Actieplan"].map((t) => (
          <li key={t} className="rounded-full border border-line bg-bg px-2.5 py-1 font-mono text-label text-fg-muted">
            {t}
          </li>
        ))}
      </ul>
    ),
  },
];

export default function HomePage() {
  // Startcursussen eerst: wie nog niets weet, ziet als eerste waar hij kan beginnen.
  const ordered = [...publishedCourses].sort((a, b) => Number(b.level === "beginner") - Number(a.level === "beginner"));
  const lessons = publishedCourses.reduce((n, c) => n + lessonCount(c), 0);

  return (
    <>
      <JsonLd data={[organizationLd(), websiteLd()]} />

      <CampaignHero
        facts={[
          [`${publishedCourses.length} cursussen`, "elk met een eindproject"],
          [`${lessons} lessen`, "kort en in beeld"],
          [`${publishedArticles.length} artikelen`, "vrij te lezen"],
        ]}
      />
      <SectorTicker />

      {/* --------------------------------------------------- zo werkt een les */}
      <Section>
        <SectionHeading
          eyebrow="Zo werkt een les"
          title="Eerst zien, dan doen, dan houden."
          intro="Elke les begint met een diagram dat zich stap voor stap opbouwt, met een korte uitleg bij elke stap. Wil je dieper, dan lees je verder onder het diagram."
          align="center"
          className="mx-auto max-w-3xl"
        />
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {lessonSteps.map((s, i) => (
            <li key={s.title} className="h-full">
              <Reveal delay={i * 80} className="h-full">
                <div className="surface flex h-full flex-col p-6">
                  <div className="flex items-center justify-between">
                    <span className={`grid size-10 place-items-center rounded-control ${s.tone}`}>
                      <s.icon className="size-5" aria-hidden />
                    </span>
                    <span className="font-mono text-label tabular-nums text-fg-muted">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-5 font-display text-h3 font-semibold">{s.title}</h3>
                  <p className="mt-2 text-copy text-fg-muted">{s.body}</p>
                  <div className="mt-auto pt-6">{s.detail}</div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-center">
          <Link href="/academy" className="inline-flex min-h-11 items-center gap-1.5 text-copy font-medium text-fg underline underline-offset-4 hover:no-underline">
            Meer over hoe je leert
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </p>
      </Section>

      {/* ------------------------------------------------------------ cursussen */}
      <Section className="pt-0 sm:pt-0">
        <SectionHeading
          eyebrow="Cursussen"
          title={`${countWord(publishedCourses.length, true)} cursussen. Begin bij wat jou nu het meest oplevert.`}
          action={
            <Button href="/courses" variant="secondary">
              Bekijk de cursussen
              <ArrowRight className="size-4" aria-hidden />
            </Button>
          }
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ordered.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 60}>
              <CourseCard course={c} />
            </Reveal>
          ))}
        </div>
        {/* AI Visibility als één regel: het hoort bij Ahead, het is geen tweede verhaal. */}
        <p className="surface mt-8 flex flex-col gap-2 px-5 py-4 text-copy text-fg-muted sm:flex-row sm:items-center sm:justify-between">
          <span>
            <span className="font-medium text-fg">Ook in Ahead: AI Visibility.</span> Zie of AI-assistenten je bedrijf noemen en welke pagina&apos;s ze als bron gebruiken.
          </span>
          <Link href="/membership#visibility" className="inline-flex min-h-11 shrink-0 items-center gap-1.5 font-medium text-fg underline underline-offset-4 hover:no-underline">
            Zo werkt AI Visibility
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </p>
      </Section>

      {/* ------------------------------------------------------------- voor wie */}
      <Section className="pt-0 sm:pt-0">
        <div className="surface p-5 sm:p-8 lg:p-10">
          <PhotoSplit photo={photos.desk} eyebrow="Voor wie" title="Voor wie zelf nog alles doet, en dat slimmer wil doen.">
            <p>Zzp&apos;ers, winkeliers, installateurs, bureaus, consultants en teams tot vijftig mensen. Geen IT-afdeling, wel een inbox die elke ochtend vol staat.</p>
            <p>Je hoeft niet te programmeren. Je leert welke taak je als eerste aanpakt, hoe je een assistent instrueert en waar een mens blijft beslissen.</p>
            <p className="border-t border-line pt-4 text-copy">
              Geschreven en gecontroleerd door de redactie van Human Ahead. Bij elke cursus staat wanneer hij voor het laatst is gecontroleerd. We beloven geen omzet of rankings.
            </p>
            <div className="pt-1">
              <Button href="/stories" variant="secondary">
                Bekijk drie voorbeeldtrajecten
                <ArrowRight className="size-4" aria-hidden />
              </Button>
            </div>
          </PhotoSplit>
        </div>
      </Section>

      {/* ------------------------------------------------------------- prijzen */}
      <Section id="pricing" className="pt-0 sm:pt-0">
        <PricingTeaser lessons={lessons} courses={publishedCourses.length} />
      </Section>

      <CtaBand
        title="Je eerste les duurt nog geen kwartier."
        follow="Kijk mee en beslis daarna."
        primary={{ label: FIRST_LESSON.label, href: FIRST_LESSON.href }}
        secondary={{ label: "Bekijk de prijzen", href: "/pricing" }}
      />
    </>
  );
}
