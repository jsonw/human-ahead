import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CourseVisual } from "@/components/brand/CourseVisual";
import { CtaBand } from "@/components/marketing/CtaBand";
import { FIRST_LESSON } from "@/components/marketing/funnel";
import { examplePhotos } from "@/components/marketing/PhotoBlock";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { getCourse } from "@/content/courses";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import { HeroPortrait } from "@/components/marketing/Vignettes";

export const metadata: Metadata = {
  title: "Voorbeeldtrajecten",
  description: "Drie fictieve voorbeeldbedrijven (Studio Noord, Van Dijk Installatie en Mira Coaching) laten zien hoe een traject bij Human Ahead eruit kan zien: probleem, route, wat ze bouwen, wat ze meten.",
  alternates: { canonical: "/stories" },
};

/**
 * Scenario stories. Honest framing: these are the three fictional example
 * businesses used across the whole platform — not customers, not
 * testimonials. Real member stories are published only with consent and
 * with the numbers attached.
 */
const stories = [
  {
    id: "studio-noord" as const,
    name: "Studio Noord",
    who: "Interieurontwerpstudio, vijf mensen, Rotterdam",
    problem: "Voorstellen kostten drie uur per stuk en klanten vonden de studio niet als ze een AI-assistent vroegen om een interieurbureau voor een klein kantoor.",
    path: ["ai-voor-ondernemers", "ai-assistenten", "seo-geo-ai-search"],
    built: ["Een bedrijfsassistent die klinkt als de studio en voorstellen schrijft uit een ingesproken briefing", "Drie dienstenpagina's herschreven als antwoord op een echte klantvraag", "Tien vaste vragen aan AI-assistenten, elke maand opnieuw gesteld"],
    measured: "Hoe lang een voorstel kost, en of de studio genoemd wordt in de antwoorden op die tien vragen.",
    quote: "Het verschil zat niet in de tool. Het zat erin dat we eindelijk opschreven hoe we klinken.",
  },
  {
    id: "van-dijk" as const,
    name: "Van Dijk Installatie",
    who: "Installatiebedrijf, acht monteurs en één kantoormedewerker, Amersfoort",
    problem: "Elke ochtend een volle inbox met dezelfde twintig vragen over warmtepompen, subsidies en onderhoud. De eigenaar wilde ‘de administratie automatiseren’.",
    path: ["ai-voor-ondernemers", "ai-automatiseren", "ai-klantcontact"],
    built: ["Mail sorteren: binnenkomende vragen gesorteerd en doorgestuurd, spoed gemarkeerd", "Conceptantwoorden uit een kennisbank van dertig vragen; de medewerker leest en verstuurt", "Een niet-lijst: offertebedragen en klachten blijven bij mensen"],
    measured: "Hoeveel tijd het mailen per dag kost, en hoe vaak de medewerker een concept moet aanpassen. Gebeurt dat zelden, dan kunnen de simpelste vragen naar zelfservice.",
    quote: "Twee dingen geautomatiseerd, twee dingen bewust niet. Dat is een plan.",
  },
  {
    id: "mira" as const,
    name: "Mira Coaching",
    who: "Solo-ondernemer, loopbaancoach, Utrecht",
    problem: "Een wekelijkse nieuwsbrief die steeds oversloeg, intakemails van twintig minuten, en vier AI-abonnementen waarvan er één werd gebruikt.",
    path: ["ai-voor-ondernemers", "ai-content", "ai-operating-system"],
    built: ["Eén zakelijke assistent met vijf eigen nieuwsbrieven als stemvoorbeeld en één harde regel", "De maandmiddag: één kernidee, één kernstuk, vier posts en een nieuwsbrief", "Een A4-beleid met een rode categorie: niets uit een sessie in een AI-tool"],
    measured: "Hoe lang de nieuwsbrief en een intakemail kosten, of de nieuwsbrief elke maand verschijnt, en welke abonnementen ze echt gebruikt.",
    quote: "Ik dacht dat ik een tool miste. Ik miste een werkwijze.",
  },
];

export default function StoriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Voorbeeldtrajecten", path: "/stories" }])} />
      <Section className="pb-10 pt-14 sm:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <SectionHeading eyebrow="Voorbeeldtrajecten" title="Zo ziet een traject eruit." intro="Drie voorbeeldbedrijven die door de hele site terugkomen: wat het probleem was, welke route ze volgden, wat ze bouwden en wat ze meten. De bedrijven, citaten en details zijn verzonnen om te laten zien hoe het werkt. Echte ledenverhalen publiceren we alleen met toestemming en met de cijfers erbij." as="h1" size="lg" />
          <div className="mt-8 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4">
            <Button href={FIRST_LESSON.href} size="lg">{FIRST_LESSON.label}</Button>
            <span className="text-ui text-fg-muted">Alle drie begonnen hier. {FIRST_LESSON.note}.</span>
          </div>
        </Reveal>
        <HeroPortrait
          src="/photos/hero/kapper.jpg"
          alt="Kapper zit tussen twee afspraken aan de receptie met een laptop"
          a="mint"
          b="sky"
          priority
          className="mx-auto hidden h-[28rem] w-full max-w-[24rem] lg:block"
          cards={[
            { icon: "mail", title: "Afspraak bevestigd", sub: "bericht in opzet, jij verstuurt", hue: "mint" },
            { icon: "chart", title: "Wat ze bijhouden", sub: "hoe lang de inbox duurt", hue: "lemon" },
          ]}
        />
        </div>
      </Section>
      <Section className="pt-0">
        <div className="space-y-16">
          {stories.map((s, i) => (
            <Reveal key={s.id}>
              <article className={`grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14 ${i % 2 ? "lg:[&>figure]:order-2" : ""}`}>
                <figure className="relative overflow-hidden rounded-2xl">
                  <Image src={examplePhotos[s.id].src} alt={examplePhotos[s.id].alt} width={1800} height={1200} sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[4/3] h-auto w-full object-cover" />
                  <figcaption className="absolute left-4 top-4"><Badge tone="outline" mono className="bg-bg-elevated text-fg">Voorbeeld</Badge></figcaption>
                </figure>
                <div>
                  <p className="eyebrow">Voorbeeldbedrijf · {s.who}</p>
                  <h2 className="mt-2 text-3xl font-bold">{s.name}</h2>
                  <p className="mt-4 text-lead leading-relaxed text-fg-muted"><strong className="text-fg">Het probleem.</strong> {s.problem}</p>
                  <div className="mt-5 flex items-center gap-2">
                    <span className="mr-1 text-ui text-fg-muted">De route</span>
                    {s.path.map((slug) => {
                      const title = getCourse(slug)?.title ?? slug;
                      return (
                        <Link key={slug} href={`/courses/${slug}`} aria-label={title} title={title} className="rounded-md">
                          <CourseVisual slug={slug} className="size-11" />
                        </Link>
                      );
                    })}
                  </div>
                  <ul className="mt-5 space-y-2">
                    {s.built.map((b) => <li key={b} className="flex gap-3 text-sm text-fg-muted"><span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-edge" />{b}</li>)}
                  </ul>
                  <div className="surface mt-5 p-4 text-copy">
                    <Badge tone="outline" mono>Voorbeeld</Badge>
                    <p className="mt-2"><strong>Wat ze meten.</strong> {s.measured}</p>
                  </div>
                  <figure className="mt-4">
                    <blockquote className="font-display text-lg font-semibold">&ldquo;{s.quote}&rdquo;</blockquote>
                    <figcaption className="mt-1 text-ui text-fg-muted">Voorbeeldcitaat, {s.name}</figcaption>
                  </figure>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>
      <CtaBand eyebrow="Jouw traject" title="Welke van de drie lijkt op jou?" body="Alle drie begonnen bij AI voor ondernemers. De eerste les is gratis en werkt zonder account." secondary={{ label: "Bekijk de cursussen", href: "/courses" }} />
    </>
  );
}
