import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Search, SearchX } from "lucide-react";
import { CourseCard } from "@/components/marketing/CourseCard";
import { CtaBand } from "@/components/marketing/CtaBand";
import { FIRST_LESSON } from "@/components/marketing/funnel";
import { Button } from "@/components/ui/Button";
import { EmptyState, FilterPills } from "@/components/ui/Nav";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CATEGORY_LABEL, publishedCourses } from "@/content/courses";
import { countWord } from "@/lib/utils";
import { learningPaths } from "@/content/paths";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import { HeroPortrait } from "@/components/marketing/Vignettes";

export const metadata: Metadata = {
  title: "Cursussen",
  description:
    `${countWord(publishedCourses.length, true)} AI-cursussen voor ondernemers die met AI willen beginnen: van AI begrijpen tot vindbaarheid, marketing, content, automatisering, bouwen, klantcontact en strategie. Elk met een eindproject voor je eigen bedrijf.`,
  alternates: { canonical: "/courses" },
};

const LEVELS: Array<[string, string]> = [
  ["beginner", "Beginner"],
  ["intermediate", "Gevorderd"],
];

export default async function CoursesPage({ searchParams }: PageProps<"/courses">) {
  const params = await searchParams;
  const category = typeof params.categorie === "string" ? params.categorie : "";
  const level = typeof params.niveau === "string" ? params.niveau : "";
  const q = typeof params.q === "string" ? params.q.toLowerCase() : "";

  const matches = (c: (typeof publishedCourses)[number], skip?: "category" | "level") => {
    if (skip !== "category" && category && c.category !== category) return false;
    if (skip !== "level" && level && c.level !== level) return false;
    if (q && !`${c.title} ${c.subtitle} ${c.topics.join(" ")}`.toLowerCase().includes(q)) return false;
    return true;
  };
  const filtered = publishedCourses.filter((c) => matches(c));

  // Aantallen per pil tellen de overige actieve filters mee, zodat het getal
  // klopt met wat je krijgt als je erop klikt.
  const counts = {
    category: Object.fromEntries(
      Object.keys(CATEGORY_LABEL).map((k) => [k, publishedCourses.filter((c) => c.category === k && matches(c, "category")).length]),
    ),
    level: Object.fromEntries(LEVELS.map(([k]) => [k, publishedCourses.filter((c) => c.level === k && matches(c, "level")).length])),
  };

  // Filters als links: de URL is de staat, dus deelbaar en zonder script.
  const hrefWith = (next: { categorie?: string; niveau?: string; q?: string }) => {
    const sp = new URLSearchParams();
    const cat = next.categorie ?? category;
    const lvl = next.niveau ?? level;
    const term = next.q ?? q;
    if (cat) sp.set("categorie", cat);
    if (lvl) sp.set("niveau", lvl);
    if (term) sp.set("q", term);
    const s = sp.toString();
    return s ? `/courses?${s}` : "/courses";
  };
  const currentHref = hrefWith({});
  const hasFilters = Boolean(category || level || q);

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Cursussen", path: "/courses" }])} />

      <Section className="pb-10 pt-14 sm:pb-12 sm:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <SectionHeading
            eyebrow="Cursussen"
            title={`${countWord(publishedCourses.length, true)} cursussen, elk met een eindproject voor je bedrijf.`}
            intro="Korte lessen waarin je ziet hoe AI werkt. Daarna pas je het toe in je eigen bedrijf. Begin je net met AI? Start dan bij AI voor ondernemers."
            as="h1" size="lg"
          />
          <div className="mt-7 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-4">
            <Button href={FIRST_LESSON.href} size="lg">
              {FIRST_LESSON.label}
              <ArrowRight className="size-4" aria-hidden />
            </Button>
            <span className="text-ui text-fg-muted">{FIRST_LESSON.note}</span>
          </div>
        </Reveal>
        <HeroPortrait
          src="/photos/hero/installateur.jpg"
          alt="Installateur zit in de zijdeur van zijn bus en leest een bericht op zijn telefoon"
          a="sky"
          b="lavender"
          priority
          className="mx-auto hidden h-[28rem] w-full max-w-[24rem] lg:block"
          cards={[
            { icon: "mail", title: "Storingsmail beantwoord", sub: "jij leest mee en verstuurt", hue: "sky" },
            { icon: "spark", title: "Volgende les", sub: "AI zonder jargon · 12 minuten", hue: "lavender" },
          ]}
        />
        </div>
      </Section>

      <Section className="pt-0">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="eyebrow w-20">Onderwerp</span>
            <FilterPills
              ariaLabel="Filter op onderwerp"
              active={currentHref}
              items={[
                { label: "Alles", href: hrefWith({ categorie: "" }), count: publishedCourses.filter((c) => matches(c, "category")).length },
                ...Object.entries(CATEGORY_LABEL).map(([value, label]) => ({ label, href: hrefWith({ categorie: value }), count: counts.category[value] ?? 0 })),
              ]}
            />
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="eyebrow w-20">Niveau</span>
            <FilterPills
              ariaLabel="Filter op niveau"
              active={currentHref}
              items={[
                { label: "Alles", href: hrefWith({ niveau: "" }), count: publishedCourses.filter((c) => matches(c, "level")).length },
                ...LEVELS.map(([value, label]) => ({ label, href: hrefWith({ niveau: value }), count: counts.level[value] ?? 0 })),
              ]}
            />

            <form method="get" action="/courses" className="relative ml-auto w-full sm:w-64" role="search">
              {category && <input type="hidden" name="categorie" value={category} />}
              {level && <input type="hidden" name="niveau" value={level} />}
              <label>
                <span className="sr-only">Zoek cursus</span>
                <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-fg-subtle" aria-hidden />
                <input type="search" name="q" defaultValue={q} placeholder="Zoek in cursussen" className="field pl-10" />
              </label>
            </form>
          </div>

          {/* Altijd zichtbaar hoeveel er overblijft. */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-3">
            <p className="text-copy text-fg-muted">
              {hasFilters ? (
                <>
                  <span className="font-mono font-medium tabular-nums text-fg">{filtered.length}</span> van {publishedCourses.length} cursussen
                </>
              ) : (
                <>
                  Alle <span className="font-mono font-medium tabular-nums text-fg">{publishedCourses.length}</span> cursussen
                </>
              )}
            </p>
            {hasFilters && (
              <Link href="/courses" className="text-copy text-fg-subtle underline underline-offset-4 transition-colors hover:text-fg">
                Wis filters
              </Link>
            )}
          </div>
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            className="mt-10"
            icon={SearchX}
            title="Geen cursus gevonden"
            body="Geen enkele cursus past bij deze combinatie van filters. Wis een filter of zoek op een ander woord."
            action={
              <Button href="/courses" variant="secondary">
                Wis alle filters
              </Button>
            }
          />
        ) : (
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((course, i) => (
              <Reveal key={course.slug} delay={(i % 3) * 60}>
                <CourseCard course={course} />
              </Reveal>
            ))}
          </div>
        )}
      </Section>

      <Section id="paths" tone="muted">
        <SectionHeading eyebrow="Leerroutes" title="Kies een route op je doel." intro="Vijf vaste volgordes van cursussen, elk voor een ander doel." />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {learningPaths.map((path) => (
            <article key={path.slug} className="surface p-6">
              <p className="eyebrow">{path.forWho}</p>
              <h3 className="mt-2 font-display text-h3 font-semibold">{path.title}</h3>
              <p className="mt-2 text-copy text-fg-muted">{path.description}</p>
              <ol className="mt-4 flex flex-wrap items-center gap-1.5 font-mono text-label">
                {path.courses.map((slug, i) => {
                  const c = publishedCourses.find((x) => x.slug === slug);
                  return (
                    <li key={slug} className="inline-flex items-center gap-1.5">
                      <span className="surface rounded-full px-2.5 py-1 tabular-nums">{c ? String(c.number).padStart(2, "0") : slug}</span>
                      {i < path.courses.length - 1 && <span aria-hidden className="text-fg-muted">→</span>}
                    </li>
                  );
                })}
              </ol>
            </article>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Twijfel je waar je begint?"
        follow="Begin bij de eerste les."
        body={`AI voor ondernemers legt de basis voor alle andere cursussen. Alle ${publishedCourses.length} cursussen zitten in het lidmaatschap.`}
        secondary={{ label: "Bekijk het lidmaatschap", href: "/membership" }}
      />
    </>
  );
}
