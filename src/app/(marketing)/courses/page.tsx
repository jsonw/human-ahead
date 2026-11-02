import type { Metadata } from "next";
import { SearchX } from "lucide-react";
import { CourseCard } from "@/components/marketing/CourseCard";
import { CtaBand } from "@/components/marketing/CtaBand";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/Nav";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CATEGORY_LABEL, publishedCourses } from "@/content/courses";
import { learningPaths } from "@/content/paths";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import { CourseFilters } from "./CourseFilters";

export const metadata: Metadata = {
  title: "Cursussen",
  description:
    "Negen AI-cursussen voor ondernemers: van AI begrijpen tot SEO + GEO, marketing, content, automatisering, bouwen, klantcontact en strategie. Elk met een eindproject voor je eigen bedrijf.",
  alternates: { canonical: "/courses" },
};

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
    level: Object.fromEntries(
      ["beginner", "intermediate"].map((k) => [k, publishedCourses.filter((c) => c.level === k && matches(c, "level")).length]),
    ),
  };

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Cursussen", path: "/courses" }])} />

      <Section className="pb-10 pt-14 sm:pb-12 sm:pt-20">
        <Reveal>
          <SectionHeading
            eyebrow="Cursussen"
            title="Negen systemen die je voor je bedrijf bouwt."
            intro="Elke cursus eindigt met iets dat in je bedrijf blijft staan."
            as="h1" size="lg"
          />
        </Reveal>
      </Section>

      <Section className="pt-0">
        <CourseFilters categories={Object.entries(CATEGORY_LABEL)} active={{ category, level, q }} counts={counts} total={publishedCourses.length} shown={filtered.length} />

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
        <SectionHeading eyebrow="Learning paths" title="Weet je niet waar te beginnen? Volg een route." intro="Vijf gecureerde volgordes, elk voor een ander doel." />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {learningPaths.map((path) => (
            <article key={path.slug} className="surface p-6">
              <p className="font-mono text-label uppercase tracking-[0.16em] text-fg-subtle">{path.forWho}</p>
              <h3 className="mt-2 font-display text-lg font-bold">{path.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{path.description}</p>
              <ol className="mt-4 flex flex-wrap items-center gap-1.5 text-xs">
                {path.courses.map((slug, i) => {
                  const c = publishedCourses.find((x) => x.slug === slug);
                  return (
                    <li key={slug} className="inline-flex items-center gap-1.5">
                      <span className="rounded-full bg-bg-muted px-2.5 py-1 font-medium">{c ? String(c.number).padStart(2, "0") : slug}</span>
                      {i < path.courses.length - 1 && <span className="text-fg-subtle">→</span>}
                    </li>
                  );
                })}
              </ol>
            </article>
          ))}
        </div>
      </Section>

      <CtaBand
        title="Alle negen cursussen in één membership."
        body="Ahead geeft toegang tot elke cursus, elk eindproject, alle templates en de tools om te meten wat het oplevert."
        primary={{ label: "Bekijk membership", href: "/membership" }}
        secondary={{ label: "Start gratis", href: "/register" }}
      />
    </>
  );
}
