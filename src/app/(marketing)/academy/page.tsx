import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, BookOpen, Download, Flame, ListChecks, Route } from "lucide-react";
import { CourseCard } from "@/components/marketing/CourseCard";
import { CtaBand } from "@/components/marketing/CtaBand";
import { PhotoBand, photos } from "@/components/marketing/PhotoBlock";
import { ProductShowcase } from "@/components/marketing/ProductShowcase";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { LEVEL_LABEL, publishedCourses } from "@/content/courses";
import { learningPaths } from "@/content/paths";
import { JsonLd, breadcrumbLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Academy",
  description:
    "Leer AI door ermee te werken. Human Ahead leert je begrijpen waarom iets werkt, wanneer je het gebruikt en hoe je het toepast in je eigen bedrijf.",
  alternates: { canonical: "/academy" },
};

const format = [
  { title: "Wat je leert", text: "Twee tot vier concrete uitkomsten per les." },
  { title: "Waarom dit belangrijk is", text: "De bedrijfscontext, niet de techniek om de techniek." },
  { title: "De kern", text: "Heldere uitleg, zonder jargon." },
  { title: "Zo werkt het", text: "Stap voor stap." },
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
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
          <Reveal>
            <SectionHeading
              eyebrow="Academy"
              title="Leer AI door ermee te werken."
              intro="Begrijp waarom iets werkt, wanneer je het gebruikt en hoe je het toepast — in je eigen bedrijf."
              as="h1" size="lg"
            />
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/register" size="lg">
                Start gratis
                <ArrowRight className="size-4" aria-hidden />
              </Button>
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

      <PhotoBand photo={photos.workshop} height="sm" caption={<span>Elke les eindigt met iets dat je zelf hebt gemaakt. Dat is de hele methode.</span>} />

      <Section tone="muted" id="paths">
        <SectionHeading eyebrow="Learning paths" title="Vijf routes, elk met een ander doel." intro="Kies de route die bij je vraag past. Elke route begint bij het fundament." />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {learningPaths.map((path, i) => (
            <Reveal key={path.slug} delay={i * 60}>
              <article className="h-full rounded-lg border border-line bg-bg-elevated p-6 shadow-card">
                <Route className="size-5 text-accent-text" aria-hidden />
                <p className="mt-4 font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-fg-subtle">{path.forWho}</p>
                <h3 className="mt-1.5 font-display text-lg font-bold">{path.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{path.description}</p>
                <ol className="mt-5 space-y-1.5">
                  {path.courses.map((slug, j) => {
                    const c = publishedCourses.find((x) => x.slug === slug);
                    if (!c) return null;
                    return (
                      <li key={slug} className="flex items-center gap-2.5 text-sm">
                        <span className="font-mono text-xs text-fg-subtle">{j + 1}</span>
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
            <li key={f.title} className="rounded-lg border border-line bg-bg-elevated p-4">
              <span className="font-mono text-xs text-accent-text">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-2 font-display text-sm font-semibold">{f.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-fg-subtle">{f.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="muted">
        <SectionHeading eyebrow="Niveaus en meer" title="Van beginner tot strategie, met alles erbij." />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: BookOpen, title: "Niveaus", text: `${Object.values(LEVEL_LABEL).slice(0, 2).join(" en ")}. Elke cursus zegt vooraf wat je nodig hebt.` },
            { icon: Flame, title: "Voortgang", text: "Lessen, modules, quizzen en projecten. Berekend uit wat je echt hebt gedaan — nooit nep." },
            { icon: Award, title: "Certificaten", text: "Na afronding van een cursus, met verificatielink die je zelf aan of uit zet." },
            { icon: Download, title: "Templates", text: "Canvassen, checklists, promptsets en werkboeken, per cursus." },
          ].map((item) => (
            <div key={item.title} className="rounded-lg border border-line bg-bg-elevated p-6">
              <item.icon className="size-5 text-accent-text" aria-hidden />
              <h3 className="mt-4 font-display text-base font-bold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Cursussen" title="Negen cursussen, negen eindprojecten." />
          <Button href="/courses" variant="secondary">
            <ListChecks className="size-4" aria-hidden />
            Alle cursussen
          </Button>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {publishedCourses.slice(0, 3).map((c) => (
            <CourseCard key={c.slug} course={c} />
          ))}
        </div>
      </Section>

      <CtaBand title="Begin met de eerste gratis les." body="Explore geeft toegang tot de introductielessen van elke cursus. Geen betaalgegevens nodig." primary={{ label: "Start gratis", href: "/register" }} secondary={{ label: "Bekijk membership", href: "/membership" }} />
    </>
  );
}
