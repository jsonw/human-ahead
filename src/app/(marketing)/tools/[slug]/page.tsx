import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, ExternalLink, Minus, ShieldAlert } from "lucide-react";
import { Badge, Eyebrow } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { getCourse } from "@/content/courses";
import { TOOL_CATEGORY_LABEL, getTool, tools } from "@/content/tools";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/tools/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) return { title: "Tool niet gevonden" };
  return { title: `${tool.name} — wat het is en voor wie`, description: tool.what, alternates: { canonical: `/tools/${tool.slug}` } };
}

export default async function ToolPage({ params }: PageProps<"/tools/[slug]">) {
  const { slug } = await params;
  const tool = getTool(slug);
  if (!tool) notFound();

  const alternatives = tool.alternatives.map(getTool).filter((t) => t !== undefined);
  const courses = tool.courses.map(getCourse).filter((c) => c !== undefined);

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Tools", path: "/tools" }, { name: tool.name, path: `/tools/${tool.slug}` }])} />
      <Section width="narrow" className="pt-12 sm:pt-16">
        <nav aria-label="Kruimelpad" className="text-sm text-fg-subtle">
          <Link href="/tools" className="hover:text-fg">Tools</Link>
          <span aria-hidden className="mx-2">/</span>
          <span className="text-fg-muted">{TOOL_CATEGORY_LABEL[tool.category]}</span>
        </nav>
        <header className="mt-8">
          <Badge tone="neutral">{TOOL_CATEGORY_LABEL[tool.category]}</Badge>
          <h1 className="mt-4 text-4xl font-bold sm:text-5xl">{tool.name}</h1>
          <p className="mt-1 text-sm text-fg-subtle">{tool.vendor}</p>
          <p className="mt-5 text-lg leading-relaxed text-fg-muted">{tool.what}</p>
          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
            <a href={tool.website} rel="noopener nofollow" target="_blank" className="inline-flex items-center gap-1.5 text-accent-text underline underline-offset-4">
              Website
              <ExternalLink className="size-3.5" aria-hidden />
            </a>
            <span className="text-fg-subtle">Laatst gecontroleerd {formatDate(tool.reviewedAt)}</span>
          </div>
        </header>

        <div className="mt-10 space-y-8">
          <div>
            <Eyebrow>Voor wie</Eyebrow>
            <p className="mt-2 text-[1.0625rem] leading-relaxed text-fg-muted">{tool.forWho}</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-lg border border-line bg-bg-elevated p-6">
              <p className="font-display text-base font-semibold">Goed in</p>
              <ul className="mt-3 space-y-2">
                {tool.bestFor.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-fg-muted"><Check className="mt-0.5 size-4 shrink-0 text-accent-text" aria-hidden />{b}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-lg border border-line bg-bg-elevated p-6">
              <p className="font-display text-base font-semibold">Beperkingen</p>
              <ul className="mt-3 space-y-2">
                {tool.limitations.map((l) => (
                  <li key={l} className="flex items-start gap-2.5 text-sm text-fg-muted"><Minus className="mt-0.5 size-4 shrink-0 text-fg-subtle" aria-hidden />{l}</li>
                ))}
              </ul>
            </div>
          </div>
          {tool.privacyNote && (
            <div className="flex items-start gap-3 rounded-lg border border-coral/40 bg-coral-soft p-5 text-sm text-fg-muted">
              <ShieldAlert className="mt-0.5 size-4 shrink-0 text-coral-text" aria-hidden />
              {tool.privacyNote}
            </div>
          )}
          <div>
            <Eyebrow>Integraties</Eyebrow>
            <ul className="mt-3 flex flex-wrap gap-2">
              {tool.integrations.map((i) => (
                <li key={i} className="rounded-full border border-line px-3 py-1.5 text-sm">{i}</li>
              ))}
            </ul>
          </div>
          {alternatives.length > 0 && (
            <div>
              <Eyebrow>Alternatieven</Eyebrow>
              <ul className="mt-3 flex flex-wrap gap-2">
                {alternatives.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/tools/${a.slug}`} className="rounded-full border border-line px-3 py-1.5 text-sm hover:border-line-strong">{a.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {courses.length > 0 && (
            <aside className="rounded-xl border border-line bg-bg-muted/60 p-7">
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-accent-text">Leer het gebruiken</p>
              <ul className="mt-3 space-y-2">
                {courses.map((c) => (
                  <li key={c.slug}>
                    <Button href={`/courses/${c.slug}`} variant="secondary" size="sm">
                      {c.title}
                      <ArrowRight className="size-3.5" aria-hidden />
                    </Button>
                  </li>
                ))}
              </ul>
            </aside>
          )}
          <p className="text-xs text-fg-subtle">Human Ahead heeft geen commerciële relatie met {tool.vendor}. We vermelden bewust geen prijzen: die veranderen te vaak om betrouwbaar te zijn zonder dagelijkse controle.</p>
        </div>
      </Section>
    </>
  );
}
