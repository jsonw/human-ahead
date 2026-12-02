import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CourseCard } from "@/components/marketing/CourseCard";
import { CtaBand } from "@/components/marketing/CtaBand";
import { FIRST_LESSON } from "@/components/marketing/funnel";
import { CampaignHero } from "@/components/marketing/CampaignHero";
import { PracticeVignette, ProjectVignette, StageVignette } from "@/components/marketing/Vignettes";
import { PricingTeaser } from "@/components/marketing/PricingTeaser";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { lessonCount, publishedCourses } from "@/content/courses";
import { JsonLd, organizationLd, websiteLd } from "@/lib/seo";
import { site } from "@/config/site";
import { countWord } from "@/lib/utils";

export const metadata: Metadata = {
  // Absoluut: anders zet het sjabloon van de root er nog een keer "· Human Ahead" achter.
  title: { absolute: `Human Ahead · ${site.proposition.replace(/\.$/, "")}` },
  description: `${site.proposition} Korte lessen waarin je stap voor stap ziet wat AI doet, daarna pas je het toe in je eigen bedrijf. ${countWord(publishedCourses.length, true)} cursussen voor ondernemers die met AI willen beginnen, elk met een eindproject. De eerste les is gratis.`,
  alternates: { canonical: "/" },
};

/** Zo werkt een les: drie stappen, elk met een bewegend fragment uit het product. */
const lessonSteps = [
  {
    title: "Kijk mee",
    body: "Een diagram bouwt zich stap voor stap op. Bij elke stap lees je in één zin wat er gebeurt. Jij bepaalt het tempo.",
    visual: <StageVignette className="h-52" />,
  },
  {
    title: "Doe het zelf",
    body: "Daarna pas je het toe, met je eigen bedrijf als voorbeeld: een korte opdracht, een template of een check van wat je net zag.",
    visual: <PracticeVignette className="h-52" />,
  },
  {
    title: "Bouw iets dat blijft",
    body: "Elke cursus eindigt met een eindproject dat je in je bedrijf blijft gebruiken: een assistent, een workflow of een plan.",
    visual: <ProjectVignette className="h-52" />,
  },
];

export default function HomePage() {
  // Startcursussen eerst: wie nog niets weet, ziet als eerste waar hij kan beginnen.
  const ordered = [...publishedCourses].sort((a, b) => Number(b.level === "beginner") - Number(a.level === "beginner"));
  const lessons = publishedCourses.reduce((n, c) => n + lessonCount(c), 0);
  const templates = new Set(publishedCourses.flatMap((c) => c.resources.map((r) => r.file ?? r.title))).size;

  return (
    <>
      <JsonLd data={[organizationLd(), websiteLd()]} />

      <CampaignHero
        facts={[
          [String(publishedCourses.length), "Cursussen", "Elk met een eindproject dat je blijft gebruiken"],
          [String(lessons), "Lessen", "Kort, in beeld, met een quiz om af te ronden"],
          [String(templates), "Werkbladen", "Invulbaar in Word, Excel en pdf"],
          ["1", "Gratis les", "Zonder account, klaar in een kwartier"],
        ]}
      />

      {/* --------------------------------------------------- zo werkt een les */}
      <Section>
        <SectionHeading
          eyebrow="Zo werkt een les"
          title="Eerst zien, dan zelf doen."
          intro="Elke les begint met een diagram dat zich stap voor stap opbouwt, met een korte uitleg bij elke stap. Wil je dieper, dan lees je verder onder het diagram."
          align="center"
          className="mx-auto max-w-3xl"
        />
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {lessonSteps.map((s, i) => (
            <li key={s.title} className="h-full">
              <Reveal delay={i * 80} className="h-full">
                <div className="surface flex h-full flex-col p-3">
                  {s.visual}
                  <div className="px-3 pb-3 pt-5">
                    <p className="text-[13px] font-medium tabular-nums text-fg-muted">Stap {i + 1}</p>
                    <h3 className="mt-1 font-display text-h3 font-semibold">{s.title}</h3>
                    <p className="mt-2 text-copy text-fg-muted">{s.body}</p>
                  </div>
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
          title={`${countWord(publishedCourses.length, true)} cursussen. Begin bij wat jij nu nodig hebt.`}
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
