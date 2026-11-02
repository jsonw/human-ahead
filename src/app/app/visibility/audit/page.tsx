import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Check, X } from "lucide-react";
import { AuditForm } from "@/components/learn/AuditForm";
import { AutoAuditForm } from "@/components/learn/AutoAuditForm";
import { HBars } from "@/components/learn/charts";
import { Badge } from "@/components/ui/Badge";
import { getEntitlements } from "@/lib/entitlements";
import { DIMENSION_LABEL, type Dimension } from "@/lib/geo/audit";
import { requireSession } from "@/lib/session";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "GEO Readiness Audit", robots: { index: false } };

const dimensions: Array<{ key: Dimension; label: string; lesson: string; hint: string }> = [
  { key: "discoverability", label: "Vindbaarheid", lesson: "/app/courses/seo-geo-ai-search/crawlbaarheid-interne-links-en-paginakwaliteit", hint: "Crawlbaar, statuscodes, canonicals, sitemap, interne links." },
  { key: "entity", label: "Entiteitshelderheid", lesson: "/app/courses/seo-geo-ai-search/entiteitshelderheid-en-antwoordbaarheid", hint: "Wie je bent, wat je doet, voor wie, waar — overal hetzelfde." },
  { key: "answerability", label: "Antwoordbaarheid", lesson: "/app/courses/seo-geo-ai-search/directe-antwoordblokken-en-definities", hint: "Pagina's beantwoorden duidelijke vragen, bovenaan." },
  { key: "evidence", label: "Bewijs", lesson: "/app/courses/seo-geo-ai-search/bronkwaliteit-bewijs-en-originele-data", hint: "Eigen cijfers, bronnen, auteurs, voorbeelden, datums." },
  { key: "structure", label: "Structuur", lesson: "/app/courses/seo-geo-ai-search/wat-gestructureerde-data-is-en-waarom-het-helpt", hint: "Semantiek, schema, metadata, breadcrumbs." },
  { key: "topics", label: "Onderwerpdekking", lesson: "/app/courses/seo-geo-ai-search/topic-authority-opbouwen", hint: "Commerciële én informatieve vragen gedekt." },
  { key: "conversion", label: "Conversie", lesson: "/app/courses/seo-geo-ai-search/van-ai-bezoek-naar-conversie", hint: "Bellen, offerte, contact: binnen drie seconden duidelijk." },
];

const impactLabel = { high: "Hoogste impact", medium: "Medium impact", low: "Lage impact" } as const;
type Obs = { title?: string; wordCount?: number; jsonLdTypes?: string[]; links?: { internal: number; external: number }; redirects?: number; checks?: Array<{ id: string; label: string; pass: boolean; detail: string; dimension: Dimension }> };

export default async function AuditPage() {
  const { repo, profile, isDemo } = await requireSession("/app/visibility/audit");
  const ent = getEntitlements(profile);
  const [audits, business] = await Promise.all([repo.getAudits(), repo.getBusiness()]);
  const latest = audits[0] ?? null;
  const obs = (latest?.observations ?? {}) as Obs;
  const avg = (scores: Record<string, number>) => Math.round(Object.values(scores).reduce((s, v) => s + v, 0) / Math.max(1, Object.values(scores).length));

  return (
    <div className="space-y-8">
      <Link href="/app/visibility" className="inline-flex items-center gap-1.5 text-sm text-fg-subtle hover:text-fg"><ArrowLeft className="size-3.5" aria-hidden />AI Visibility</Link>
      <header>
        <h1 className="text-3xl font-bold sm:text-4xl">Human Ahead GEO Readiness Audit</h1>
        <p className="mt-2 max-w-2xl text-fg-muted">Leest een pagina zoals een crawler dat doet en toetst wat waarneembaar is: techniek, entiteit, antwoordbaarheid, bewijs, structuur, dekking en conversie. Geen rankingvoorspelling — een checklist met bewijs en een actieplan, gekoppeld aan de les die uitlegt hoe je verbetert.</p>
      </header>

      <section>
        <h2 className="font-display text-lg font-bold">Automatische audit</h2>
        <div className="mt-3"><AutoAuditForm perDay={ent.automatedAuditsPerDay} defaultUrl={business?.website || undefined} /></div>
      </section>

      {latest && (
        <section className="rounded-xl border border-line bg-bg-elevated p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs text-fg-subtle">Laatste audit · {formatDate(latest.createdAt)} · <Badge tone="outline">{latest.mode === "automated" ? "automatisch" : latest.mode === "demo" ? "demodata" : "zelfbeoordeling"}</Badge></p>
              <p className="mt-1 font-medium break-all">{latest.url}</p>
              {obs.title && <p className="mt-1 text-sm text-fg-muted">Titel: &ldquo;{obs.title}&rdquo;{obs.wordCount ? ` · ${obs.wordCount} woorden` : ""}{obs.links ? ` · ${obs.links.internal} interne / ${obs.links.external} externe links` : ""}{obs.jsonLdTypes?.length ? ` · schema: ${obs.jsonLdTypes.join(", ")}` : ""}</p>}
            </div>
            <p className="font-display text-4xl font-bold">{avg(latest.scores)}<span className="text-sm font-medium text-fg-subtle"> / 100</span></p>
          </div>
          <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
            <HBars rows={dimensions.map((d) => ({ name: d.label, value: latest.scores[d.key] ?? 0 }))} max={100} />
            <div>
              <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle">Actieplan</p>
              <ol className="mt-2 space-y-3">
                {latest.findings.length === 0 && <li className="text-sm text-fg-muted">Geen openstaande punten gevonden in de waarneembare checks.</li>}
                {latest.findings.map((f, i) => (
                  <li key={i} className={f.impact === "high" ? "rounded-lg border border-accent/40 bg-accent-soft/30 p-4" : "rounded-lg border border-line p-4"}>
                    <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-fg-subtle">{impactLabel[f.impact]}</p>
                    <p className="mt-1 font-medium">{f.title}</p>
                    {f.body && <p className="mt-1 text-sm text-fg-muted">{f.body}</p>}
                    {f.lesson && <Link href={f.lesson} className="mt-2 inline-block text-sm text-accent-text underline underline-offset-4">Bekijk hoe</Link>}
                  </li>
                ))}
              </ol>
            </div>
          </div>
          {obs.checks && obs.checks.length > 0 && (
            <details className="mt-6">
              <summary className="cursor-pointer text-sm font-medium">Alle {obs.checks.length} waarnemingen</summary>
              <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
                {obs.checks.map((c) => (
                  <li key={c.id} className="flex items-start gap-2 text-sm">
                    {c.pass ? <Check className="mt-0.5 size-4 shrink-0 text-accent-text" aria-label="geslaagd" /> : <X className="mt-0.5 size-4 shrink-0 text-coral-text" aria-label="niet geslaagd" />}
                    <span><span className="font-medium">{c.label}</span> <span className="text-fg-subtle">· {DIMENSION_LABEL[c.dimension]} · {c.detail}</span></span>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </section>
      )}

      <section>
        <h2 className="font-display text-lg font-bold">Zelfbeoordeling</h2>
        <p className="mt-1 text-sm text-fg-muted">Voor pagina&apos;s die de crawler niet kan lezen (staging, achter login) of om je eigen oordeel naast de meting te leggen. Scoor eerlijk; het is jouw meetlat.</p>
        <div className="mt-4"><AuditForm dimensions={dimensions} /></div>
      </section>

      {audits.length > 1 && (
        <section>
          <h2 className="font-display text-lg font-bold">Eerdere audits</h2>
          <ul className="mt-3 divide-y divide-line rounded-xl border border-line bg-bg-elevated">
            {audits.slice(1).map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-4 px-5 py-3 text-sm">
                <span className="min-w-0 truncate">{a.url} <span className="text-fg-subtle">· {formatDate(a.createdAt)} · {a.mode}</span></span>
                <span className="font-mono">{avg(a.scores)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="rounded-xl border border-line bg-bg-muted/50 p-5 text-sm text-fg-muted">
        <h2 className="font-display text-base font-bold text-fg">Wat deze audit wel en niet is</h2>
        <p className="mt-2">De audit toetst factoren die je op de pagina kunt zien en die bij alle AI-systemen terugkomen als voorwaarde om als bron gekozen te worden. Hij kent geen rankingalgoritme van ChatGPT, Perplexity of Google en voorspelt geen vermeldingen. Een hoge score betekent: je pagina is leesbaar, duidelijk, onderbouwd en vindbaar. Of je genoemd wordt, meet je met je monitorset op <Link href="/app/visibility" className="underline underline-offset-4">AI Visibility</Link>.</p>
        {isDemo && <p className="mt-2 text-xs">In de demo worden audits als demodata opgeslagen en na de sessie gewist.</p>}
      </section>
    </div>
  );
}
