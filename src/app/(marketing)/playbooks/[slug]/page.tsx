import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock, Lightbulb } from "lucide-react";
import { Badge, Eyebrow } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { CATEGORY_LABEL, getCourse } from "@/content/courses";
import { getPlaybook, playbooks } from "@/content/playbooks";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return playbooks.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/playbooks/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getPlaybook(slug);
  if (!p) return { title: "Playbook niet gevonden" };
  return { title: p.title, description: p.outcome, alternates: { canonical: `/playbooks/${p.slug}` } };
}

export default async function PlaybookPage({ params }: PageProps<"/playbooks/[slug]">) {
  const { slug } = await params;
  const p = getPlaybook(slug);
  if (!p) notFound();
  const course = p.relatedCourse ? getCourse(p.relatedCourse) : null;

  return (
    <>
      <JsonLd data={[
        breadcrumbLd([{ name: "Home", path: "/" }, { name: "Playbooks", path: "/playbooks" }, { name: p.title, path: `/playbooks/${p.slug}` }]),
        {
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: p.title,
          description: p.outcome,
          totalTime: `PT${p.minutes}M`,
          step: p.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.body })),
        },
      ]} />
      <Section width="narrow" className="pt-12 sm:pt-16">
        <nav aria-label="Kruimelpad" className="text-sm text-fg-subtle">
          <Link href="/playbooks" className="hover:text-fg">Playbooks</Link>
          <span aria-hidden className="mx-2">/</span>
          <span className="text-fg-muted">{CATEGORY_LABEL[p.category]}</span>
        </nav>
        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="neutral">{CATEGORY_LABEL[p.category]}</Badge>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-fg-subtle"><Clock className="size-3" aria-hidden />{p.minutes} min</span>
          </div>
          <h1 className="mt-4 text-4xl font-bold leading-[1.08] sm:text-5xl">{p.title}</h1>
          <p className="mt-2 font-display text-lg text-fg-muted">{p.subtitle}</p>
          <div className="mt-6 rounded-lg border border-accent/40 bg-accent-soft/30 p-5">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-accent-text">Resultaat</p>
            <p className="mt-2 text-[1.0625rem] leading-relaxed">{p.outcome}</p>
          </div>
          <div className="mt-6">
            <Eyebrow>Wat je nodig hebt</Eyebrow>
            <ul className="mt-2 space-y-1.5 text-sm text-fg-muted">
              {p.prerequisites.map((r) => (
                <li key={r} className="flex items-start gap-2"><span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-subtle" />{r}</li>
              ))}
            </ul>
          </div>
        </header>

        <ol className="mt-12 space-y-4">
          {p.steps.map((s, i) => (
            <li key={s.title} className="rounded-xl border border-line bg-bg-elevated p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-bg-inverse font-mono text-xs font-bold text-fg-inverse">{i + 1}</span>
                <div className="min-w-0">
                  <h2 className="font-display text-lg font-bold">{s.title}</h2>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-fg-muted">{s.body}</p>
                  {s.tip && (
                    <p className="mt-3 flex items-start gap-2 rounded-md bg-bg-muted px-3.5 py-2.5 text-sm text-fg-muted">
                      <Lightbulb className="mt-0.5 size-4 shrink-0 text-accent-text" aria-hidden />
                      {s.tip}
                    </p>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-8 text-xs text-fg-subtle">Laatst gecontroleerd {formatDate(p.reviewedAt)}</p>

        {course && (
          <aside className="mt-10 rounded-xl border border-line bg-bg-muted/60 p-7">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-accent-text">Dieper</p>
            <h2 className="mt-2 text-2xl font-bold">Dit playbook komt uit {course.title}</h2>
            <p className="mt-2 text-[0.9375rem] text-fg-muted">Daar leer je het waarom achter elke stap, en bouw je je eigen {course.builds}.</p>
            <div className="mt-5">
              <Button href={`/courses/${course.slug}`}>Bekijk de cursus<ArrowRight className="size-4" aria-hidden /></Button>
            </div>
          </aside>
        )}
      </Section>
    </>
  );
}
