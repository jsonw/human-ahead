import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { LessonNudge } from "@/components/marketing/funnel";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { TOOL_CATEGORY_LABEL, tools } from "@/content/tools";
import type { ToolCategory } from "@/content/types";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Tools",
  description: "Een overzicht van AI-tools voor ondernemers, door onze redactie: wat een tool is, voor wie, waar hij goed in is, waar niet, en welke cursus erbij hoort. Zonder prijzen die volgende maand al verouderd zijn.",
  alternates: { canonical: "/tools" },
};

export default function ToolsPage() {
  const categories = Object.keys(TOOL_CATEGORY_LABEL) as ToolCategory[];

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Tools", path: "/tools" }])} />
      <Section className="pb-10 pt-14 sm:pt-20">
        <Reveal>
          <SectionHeading eyebrow="Toolgids" title="Welke tool voor welk werk." intro="Redactioneel, niet gesponsord. Per tool: wat het is, voor wie, waar het goed in is, waar het tegenvalt en welke cursus erbij hoort. Elke beoordeling heeft een datum." as="h1" size="lg" />
          <LessonNudge className="mt-5" />
        </Reveal>
      </Section>

      <Section className="pt-0">
        <h2 className="font-display text-xl font-bold">Interactieve hulpmiddelen</h2>
        <p className="mt-1 text-sm text-fg-muted">Vier hulpmiddelen die je meteen kunt gebruiken, zonder account.</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            ["/tools/keuzehulp", "Keuzehulp voor AI-tools", "Vijf vragen. Je krijgt soorten tools, zonder merkvoorkeur."],
            ["/tools/geo-checklist", "Checklist voor AI-zoeken", "21 punten in zeven onderdelen. Je kunt het resultaat delen."],
            ["/tools/use-cases", "Voorbeelden van AI-toepassingen", "Twintig toepassingen, te filteren op sector en risico."],
            ["/tools/kostencalculator", "AI-kostencalculator", "Uren, waarde, kosten en terugverdientijd."],
          ].map(([href, title, text]) => (
            <Link key={href} href={href} className="group flex h-full flex-col rounded-xl border border-accent/50 bg-bg-elevated p-6 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-float">
              <Badge tone="accent">Interactief</Badge>
              <p className="mt-3 font-display text-lg font-bold">{title}</p>
              <p className="mt-1.5 text-sm text-fg-muted">{text}</p>
            </Link>
          ))}
        </div>
      </Section>

      {categories.map((cat) => {
        const list = tools.filter((t) => t.category === cat);
        if (list.length === 0) return null;
        return (
          <Section key={cat} className="pt-0">
            <h2 className="font-display text-xl font-bold">{TOOL_CATEGORY_LABEL[cat]}</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {list.map((t) => (
                <Link key={t.slug} href={`/tools/${t.slug}`} className="surface group flex h-full flex-col p-6 transition-all hover:-translate-y-0.5 hover:border-line-strong">
                  <div className="flex items-center justify-between">
                    <p className="font-display text-lg font-bold">{t.name}</p>
                    <span className="text-xs text-fg-subtle">{t.vendor}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">{t.what}</p>
                  <div className="mt-auto flex items-center justify-between pt-4">
                    <Badge tone="neutral">{t.bestFor[0]}</Badge>
                    <span className="text-label text-fg-subtle">Gecontroleerd {formatDate(t.reviewedAt)}</span>
                  </div>
                </Link>
              ))}
            </div>
          </Section>
        );
      })}
    </>
  );
}
