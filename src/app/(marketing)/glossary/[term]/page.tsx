import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { publishedArticles } from "@/content/articles";
import { getCourse } from "@/content/courses";
import { getTerm, glossary } from "@/content/glossary";
import { JsonLd, breadcrumbLd, definedTermLd } from "@/lib/seo";

export function generateStaticParams() {
  return glossary.map((t) => ({ term: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/glossary/[term]">): Promise<Metadata> {
  const { term } = await params;
  const t = getTerm(term);
  if (!t) return { title: "Begrip niet gevonden" };
  return { title: `${t.term} — betekenis en voorbeeld`, description: t.short, alternates: { canonical: `/glossary/${t.slug}` } };
}

export default async function TermPage({ params }: PageProps<"/glossary/[term]">) {
  const { term } = await params;
  const t = getTerm(term);
  if (!t) notFound();

  const related = t.related.map(getTerm).filter((x) => x !== undefined);
  const courses = (t.courses ?? []).map(getCourse).filter((c) => c !== undefined);
  const articles = publishedArticles.filter((a) => a.relatedTerms?.includes(t.slug)).slice(0, 3);

  return (
    <>
      <JsonLd data={[definedTermLd(t), breadcrumbLd([{ name: "Home", path: "/" }, { name: "Begrippen", path: "/glossary" }, { name: t.term, path: `/glossary/${t.slug}` }])]} />
      <Section width="narrow" className="pt-12 sm:pt-16">
        <nav aria-label="Kruimelpad" className="text-sm text-fg-subtle">
          <Link href="/glossary" className="hover:text-fg">Begrippen</Link>
        </nav>
        <h1 className="mt-6 text-4xl font-bold sm:text-5xl">{t.term}</h1>
        <p className="mt-5 text-xl leading-relaxed">{t.short}</p>

        <div className="mt-10">
          <Eyebrow>Uitleg</Eyebrow>
          <p className="mt-2 text-[1.0625rem] leading-[1.75] text-fg-muted">{t.long}</p>
        </div>
        <div className="mt-8 rounded-lg border border-line bg-bg-elevated p-5">
          <Eyebrow>Voorbeeld</Eyebrow>
          <p className="mt-2 text-[0.9375rem] leading-relaxed">{t.example}</p>
        </div>

        {related.length > 0 && (
          <div className="mt-10">
            <Eyebrow>Hangt samen met</Eyebrow>
            <ul className="mt-3 flex flex-wrap gap-2">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/glossary/${r.slug}`} className="rounded-full border border-line px-3 py-1.5 text-sm hover:border-line-strong">{r.term}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {articles.length > 0 && (
          <div className="mt-10">
            <Eyebrow>Lees verder</Eyebrow>
            <ul className="mt-3 space-y-2">
              {articles.map((a) => (
                <li key={a.slug}>
                  <Link href={`/blog/${a.slug}`} className="text-[0.9375rem] text-accent-text underline underline-offset-4">{a.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {courses.length > 0 && (
          <aside className="mt-10 rounded-xl border border-line bg-bg-muted/60 p-7">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-accent-text">Leer het toepassen</p>
            <ul className="mt-3 space-y-2">
              {courses.map((c) => (
                <li key={c.slug}>
                  <Button href={`/courses/${c.slug}`} variant="secondary" size="sm">{c.title}<ArrowRight className="size-3.5" aria-hidden /></Button>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </Section>
    </>
  );
}
