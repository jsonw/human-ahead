import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CourseVisual } from "@/components/brand/CourseVisual";
import { CtaBand } from "@/components/marketing/CtaBand";
import { examplePhotos } from "@/components/marketing/PhotoBlock";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { JsonLd, breadcrumbLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Voorbeeldtrajecten",
  description: "Drie fictieve, consistente voorbeeldbedrijven — Studio Noord, Van Dijk Installatie en Mira Coaching — laten zien hoe een traject bij Human Ahead eruitziet: probleem, route, wat ze bouwen, wat ze meten.",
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
    built: ["Een bedrijfsassistent met stemprofiel die voorstellen schrijft uit een gedicteerde briefing", "Drie dienstenpagina's herschreven als antwoord op een echte klantvraag", "Een monitorset van tien vragen, maandelijks gemeten"],
    measured: "Voorstel van drie uur naar één. Vermelding in gemonitorde antwoorden van 20% naar 38% na drie maanden; AI-verkeer een vijfde van het organische verkeer.",
    quote: "Het verschil zat niet in de tool, maar in dat we eindelijk opschreven hoe we klinken.",
  },
  {
    id: "van-dijk" as const,
    name: "Van Dijk Installatie",
    who: "Installatiebedrijf, acht monteurs en één kantoormedewerker, Amersfoort",
    problem: "Elke ochtend een volle inbox met dezelfde twintig vragen over warmtepompen, subsidies en onderhoud. De eigenaar wilde ‘de administratie automatiseren’.",
    path: ["ai-voor-ondernemers", "ai-automatiseren", "ai-klantcontact"],
    built: ["Mailtriage: binnenkomende vragen gesorteerd en doorgestuurd, urgent gemarkeerd", "Conceptantwoorden uit een kennisbank van dertig vragen; de medewerker leest en verstuurt", "Een niet-lijst: offertebedragen en klachten blijven bij mensen"],
    measured: "Van anderhalf uur mailen naar twintig minuten per dag. Na zes weken past de medewerker nog één op de tien concepten aan — het signaal om de drie simpelste vragen naar zelfservice te brengen.",
    quote: "Twee dingen geautomatiseerd, twee dingen bewust niet. Dat is een plan.",
  },
  {
    id: "mira" as const,
    name: "Mira Coaching",
    who: "Solo-ondernemer, loopbaancoach, Utrecht",
    problem: "Een wekelijkse nieuwsbrief die steeds oversloeg, intakemails van twintig minuten, en vier AI-abonnementen waarvan er één werd gebruikt.",
    path: ["ai-voor-ondernemers", "ai-content", "ai-operating-system"],
    built: ["Eén zakelijke assistent met vijf eigen nieuwsbrieven als stemvoorbeeld en één harde regel", "De maandmiddag: één kernidee, één kernstuk, vier posts en een nieuwsbrief", "Een A4-beleid met een rode categorie: niets uit een sessie in een AI-tool"],
    measured: "Nieuwsbrief van twee uur naar twintig minuten, elke maand verschenen. Van vier abonnementen naar één. Intakemails van twintig naar vijf minuten.",
    quote: "Ik dacht dat ik een tool miste. Ik miste een werkwijze.",
  },
];

export default function StoriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Voorbeeldtrajecten", path: "/stories" }])} />
      <Section className="pb-10 pt-14 sm:pt-20">
        <Reveal>
          <SectionHeading eyebrow="Voorbeeldtrajecten" title="Zo ziet een traject eruit." intro="Drie bedrijven die door de hele site terugkomen: wat het probleem was, welke route ze volgden, wat ze bouwden en wat ze meten. Fictief maar consistent — echte ledenverhalen publiceren we alleen met toestemming en met de cijfers erbij." as="h1" size="lg" />
        </Reveal>
      </Section>
      <Section className="pt-0">
        <div className="space-y-16">
          {stories.map((s, i) => (
            <Reveal key={s.id}>
              <article className={`grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-14 ${i % 2 ? "lg:[&>figure]:order-2" : ""}`}>
                <figure className="relative overflow-hidden rounded-2xl">
                  <Image src={examplePhotos[s.id].src} alt={examplePhotos[s.id].alt} width={1800} height={1200} sizes="(min-width: 1024px) 45vw, 100vw" className="aspect-[4/3] h-auto w-full object-cover" />
                  <figcaption className="absolute left-4 top-4"><Badge tone="outline" mono className="bg-white/90 text-ink">Voorbeeldbedrijf</Badge></figcaption>
                </figure>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-text">{s.who}</p>
                  <h2 className="mt-2 text-3xl font-bold">{s.name}</h2>
                  <p className="mt-4 text-[1.0625rem] leading-relaxed text-fg-muted"><strong className="text-fg">Het probleem.</strong> {s.problem}</p>
                  <div className="mt-5 flex items-center gap-2">
                    {s.path.map((slug) => <Link key={slug} href={`/courses/${slug}`} title={slug}><CourseVisual slug={slug} className="size-11" /></Link>)}
                    <span className="ml-1 text-xs text-fg-subtle">De route</span>
                  </div>
                  <ul className="mt-5 space-y-2">
                    {s.built.map((b) => <li key={b} className="flex gap-3 text-sm text-fg-muted"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />{b}</li>)}
                  </ul>
                  <p className="mt-5 rounded-lg border border-line bg-bg-elevated p-4 text-sm"><strong>Gemeten.</strong> {s.measured}</p>
                  <p className="mt-4 font-display text-lg font-semibold">&ldquo;{s.quote}&rdquo;</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>
      <CtaBand eyebrow="Jouw traject" title="Welke van de drie lijkt op jou?" body="Begin met de AI Opportunity Scan: in vijf minuten zie je waar AI in jouw bedrijf het meeste verschil maakt." primary={{ label: "Start gratis", href: "/register" }} secondary={{ label: "Bekijk de cursussen", href: "/courses" }} note={null} />
      <p className="sr-only">Volgende stap <ArrowRight className="inline size-3" /></p>
    </>
  );
}
