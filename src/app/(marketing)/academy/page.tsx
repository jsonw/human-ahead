import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, BookOpen, Download, Flame, Route } from "lucide-react";
import { CtaBand } from "@/components/marketing/CtaBand";
import { FIRST_LESSON } from "@/components/marketing/funnel";
import { PhotoBand, photos } from "@/components/marketing/PhotoBlock";
import { ProductShowcase } from "@/components/marketing/ProductShowcase";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { LEVEL_LABEL, publishedCourses } from "@/content/courses";
import { countWord } from "@/lib/utils";
import { learningPaths } from "@/content/paths";
import { JsonLd, breadcrumbLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Academy",
  description:
    "Zo werkt leren bij Human Ahead: elke les laat in een diagram stap voor stap zien wat er gebeurt. Daarna pas je het toe in je eigen bedrijf.",
  alternates: { canonical: "/academy" },
};

const format = [
  { title: "Kijk mee", text: "Een diagram bouwt zich stap voor stap op, met een korte uitleg per stap." },
  { title: "Wat je leert", text: "Twee tot vier concrete uitkomsten per les." },
  { title: "Waarom dit belangrijk is", text: "De bedrijfscontext, niet de techniek om de techniek." },
  { title: "De kern", text: "Heldere uitleg, zonder jargon." },
  { title: "Voorbeeld", text: "Een realistisch MKB-scenario." },
  { title: "Zelf doen", text: "Een praktische opdracht voor je eigen bedrijf." },
  { title: "Human Ahead template", text: "Een herbruikbare prompt, checklist of workflow." },
  { title: "Controleer jezelf", text: "Twee tot vijf vragen, met uitleg waarom." },
  { title: "Samengevat", text: "Drie tot vijf punten om te onthouden." },
  { title: "Volgende les", text: "Een duidelijke overgang." },
];

export default function AcademyPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Academy", path: "/academy" }])} />

      <Section className="pb-12 pt-14 sm:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] [&>*]:min-w-0">
          <Reveal>
            <SectionHeading
              eyebrow="Academy"
              title="Leer AI door te zien hoe het werkt."
              intro="Elke les laat stap voor stap zien wat er gebeurt. Daarna doe je het zelf, met je eigen bedrijf als voorbeeld."
              as="h1" size="lg"
            />
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-start">
              <div className="flex flex-col">
                <Button href={FIRST_LESSON.href} size="lg">
                  {FIRST_LESSON.label}
                  <ArrowRight className="size-4" aria-hidden />
                </Button>
                <span className="mt-2 text-ui text-fg-muted">{FIRST_LESSON.note}</span>
              </div>
              <Button href="/courses" variant="secondary" size="lg">
                Bekijk de cursussen
              </Button>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <ProductShowcase />
          </Reveal>
        </div>
      </Section>

      <PhotoBand photo={photos.workshop} height="sm" caption={<span>Eerst zien, dan zelf doen. Elke cursus eindigt met iets dat je zelf hebt gemaakt.</span>} />

      <Section tone="muted" id="paths">
        <SectionHeading eyebrow="Leerroutes" title="Vijf routes, elk met een ander doel." intro="Kies de route die bij je vraag past. Elke route begint bij het fundament." />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {learningPaths.map((path, i) => (
            <Reveal key={path.slug} delay={i * 60}>
              <article className="surface h-full p-6">
                <Route className="size-5 text-accent-text" aria-hidden />
                <p className="mt-4 font-mono text-label uppercase tracking-[0.16em] text-fg-muted">{path.forWho}</p>
                <h3 className="mt-1.5 font-display text-lg font-bold">{path.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{path.description}</p>
                <ol className="mt-5 space-y-1.5">
                  {path.courses.map((slug, j) => {
                    const c = publishedCourses.find((x) => x.slug === slug);
                    if (!c) return null;
                    return (
                      <li key={slug} className="flex items-center gap-2.5 text-sm">
                        <span className="font-mono text-xs text-fg-muted">{j + 1}</span>
                        <Link href={`/courses/${c.slug}`} className="text-fg-muted hover:text-fg">
                          {c.title}
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Lesopbouw" title="Elke les heeft dezelfde ruggengraat." intro="Zodat je nooit hoeft te zoeken naar wat je ermee moet." />
        <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {format.map((f, i) => (
            <li key={f.title} className="surface p-4">
              <span className="font-mono text-xs text-accent-text">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-2 font-display text-sm font-semibold">{f.title}</p>
              <p className="mt-1 text-ui text-fg-muted">{f.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="muted">
        <SectionHeading eyebrow="Niveaus en meer" title="Van beginner tot strategie, met alles erbij." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: BookOpen, title: "Niveaus", text: `${Object.values(LEVEL_LABEL).slice(0, 2).join(" en ")}. Elke cursus zegt vooraf wat je nodig hebt.` },
            { icon: Flame, title: "Voortgang", text: "Lessen, modules, quizzen en projecten. Berekend uit wat je echt hebt gedaan, nooit nep." },
            { icon: Award, title: "Certificaten", text: "Na afronding van een cursus, met verificatielink die je zelf aan of uit zet." },
            { icon: Download, title: "Templates", text: "Canvassen, checklists, promptsets en werkboeken, per cursus." },
          ].map((item) => (
            <div key={item.title} className="surface p-6">
              <item.icon className="size-5 text-accent-text" aria-hidden />
              <h3 className="mt-4 font-display text-base font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Cursussen" title={`${countWord(publishedCourses.length, true)} cursussen, ${countWord(publishedCourses.length)} eindprojecten.`} intro="Van AI voor ondernemers tot een AI-operating-system voor je bedrijf; elke cursus met een gratis eerste les." />
          <Button href="/courses" variant="secondary" className="shrink-0">
            Bekijk de cursussen
            <ArrowRight className="size-4" aria-hidden />
          </Button>
        </div>
      </Section>

      <CtaBand title="Kijk mee met de eerste les." body="De eerste les van elke cursus is gratis en werkt zonder account." secondary={{ label: "Word Ahead", href: "/membership" }} />
    </>
  );
}
