import type { Metadata } from "next";
import Link from "next/link";
import { Check, X } from "lucide-react";
import { AuditForm } from "@/components/learn/AuditForm";
import { AutoAuditForm } from "@/components/learn/AutoAuditForm";
import { HBars } from "@/components/learn/charts";
import { Breadcrumbs } from "@/components/ui/Nav";
import { Badge } from "@/components/ui/Badge";
import { getEntitlements } from "@/lib/entitlements";
import { DIMENSION_LABEL, type Dimension } from "@/lib/geo/audit";
import { requireSession } from "@/lib/session";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Vindbaarheidscheck", robots: { index: false } };

const dimensions: Array<{ key: Dimension; label: string; lesson: string; hint: string }> = [
  { key: "discoverability", label: "Vindbaarheid", lesson: "/app/courses/seo-geo-ai-search/crawlbaarheid-interne-links-en-paginakwaliteit", hint: "Zoekmachines kunnen de pagina lezen: statuscodes, canonicals, sitemap, interne links." },
  { key: "entity", label: "Entiteitshelderheid", lesson: "/app/courses/seo-geo-ai-search/entiteitshelderheid-en-antwoordbaarheid", hint: "Wie je bent, wat je doet, voor wie en waar. Overal hetzelfde." },
  { key: "answerability", label: "Antwoordbaarheid", lesson: "/app/courses/seo-geo-ai-search/directe-antwoordblokken-en-definities", hint: "Pagina's geven bovenaan antwoord op een duidelijke vraag." },
  { key: "evidence", label: "Bewijs", lesson: "/app/courses/seo-geo-ai-search/bronkwaliteit-bewijs-en-originele-data", hint: "Eigen cijfers, bronnen, auteurs, voorbeelden, datums." },
  { key: "structure", label: "Structuur", lesson: "/app/courses/seo-geo-ai-search/wat-gestructureerde-data-is-en-waarom-het-helpt", hint: "Koppen, schema, metadata en kruimelpad." },
  { key: "topics", label: "Onderwerpdekking", lesson: "/app/courses/seo-geo-ai-search/topic-authority-opbouwen", hint: "Je beantwoordt vragen van klanten die willen kopen én van klanten die zich oriënteren." },
  { key: "conversion", label: "Conversie", lesson: "/app/courses/seo-geo-ai-search/van-ai-bezoek-naar-conversie", hint: "Bellen, offerte aanvragen of contact opnemen: meteen duidelijk." },
];

const impactLabel = { high: "Veel effect", medium: "Gemiddeld effect", low: "Weinig effect" } as const;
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
      <Breadcrumbs items={[{ label: "AI-zichtbaarheid", href: "/app/visibility" }, { label: "Vindbaarheidscheck" }]} />
      <header>
        <h1 className="font-display text-h1 font-bold leading-[1.1] tracking-[-0.02em]">Vindbaarheidscheck</h1>
        <p className="mt-2 max-w-2xl text-fg-muted">Check of je website goed te vinden is in Google en AI-assistenten. De check leest een pagina zoals een zoekmachine dat doet en kijkt naar zeven onderdelen: techniek, wie je bent, duidelijke antwoorden, bewijs, structuur, onderwerpen en contact. Je krijgt geen voorspelling van je positie, wel een lijst met wat je kunt verbeteren. Bij elk punt staat de les die uitlegt hoe.</p>
      </header>

      <section>
        <h2 className="font-display text-lg font-bold">Automatische check</h2>
        <div className="mt-3"><AutoAuditForm perDay={ent.automatedAuditsPerDay} defaultUrl={business?.website || undefined} /></div>
      </section>

      {latest && (
        <section className="surface p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs text-fg-subtle">Laatste check · {formatDate(latest.createdAt)} · <Badge tone="outline">{latest.mode === "automated" ? "automatisch" : latest.mode === "demo" ? "demodata" : "zelfbeoordeling"}</Badge></p>
              <p className="mt-1 font-medium break-all">{latest.url}</p>
              {obs.title && <p className="mt-1 text-sm text-fg-muted">Titel: &ldquo;{obs.title}&rdquo;{obs.wordCount ? ` · ${obs.wordCount} woorden` : ""}{obs.links ? ` · ${obs.links.internal} interne / ${obs.links.external} externe links` : ""}{obs.jsonLdTypes?.length ? ` · schema: ${obs.jsonLdTypes.join(", ")}` : ""}</p>}
            </div>
            <p className="font-display text-4xl font-bold">{avg(latest.scores)}<span className="text-sm font-medium text-fg-subtle"> / 100</span></p>
          </div>
          <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
            <HBars rows={dimensions.map((d) => ({ name: d.label, value: latest.scores[d.key] ?? 0 }))} max={100} />
            <div>
              <p className="text-label font-medium text-fg-subtle">Wat je kunt verbeteren</p>
              <ol className="mt-2 space-y-3">
                {latest.findings.length === 0 && <li className="text-sm text-fg-muted">We vonden geen verbeterpunten in wat we konden controleren.</li>}
                {latest.findings.map((f, i) => (
                  <li key={i} className={f.impact === "high" ? "rounded-lg border border-accent/40 bg-accent-soft/30 p-4" : "rounded-lg p-4 bg-bg-muted"}>
                    <p className="text-label text-fg-subtle font-medium">{impactLabel[f.impact]}</p>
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
              <summary className="cursor-pointer text-sm font-medium">Alle {obs.checks.length} controles</summary>
              <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
                {obs.checks.map((c) => (
                  <li key={c.id} className="flex items-start gap-2 text-sm">
                    {c.pass ? <Check className="mt-0.5 size-4 shrink-0 text-accent-text" aria-label="geslaagd" /> : <X className="mt-0.5 size-4 shrink-0 text-error-text" aria-label="niet geslaagd" />}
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
        <p className="mt-1 text-sm text-fg-muted">Voor pagina&apos;s die de check niet kan lezen, bijvoorbeeld achter een inlog. Of om je eigen oordeel naast de meting te leggen. Geef eerlijke cijfers: het is jouw meetlat.</p>
        <div className="mt-4"><AuditForm dimensions={dimensions} /></div>
      </section>

      {audits.length > 1 && (
        <section>
          <h2 className="font-display text-lg font-bold">Eerdere checks</h2>
          <ul className="surface mt-3 divide-y divide-line">
            {audits.slice(1).map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-4 px-5 py-3 text-sm">
                <span className="min-w-0 truncate">{a.url} <span className="text-fg-subtle">· {formatDate(a.createdAt)} · {a.mode}</span></span>
                <span className="font-mono">{avg(a.scores)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="rounded-xl bg-bg-muted/50 p-5 text-sm text-fg-muted">
        <h2 className="font-display text-base font-bold text-fg">Wat deze check wel en niet doet</h2>
        <p className="mt-2">De check kijkt naar wat je op de pagina kunt zien en wat AI-assistenten nodig hebben om je als bron te kiezen. Hij kent de rekenregels van ChatGPT, Perplexity of Google niet en voorspelt niet of je genoemd wordt. Een hoge score betekent: je pagina is leesbaar, duidelijk, onderbouwd en vindbaar. Of je echt genoemd wordt, meet je met je vragen bij <Link href="/app/visibility" className="underline underline-offset-4">AI-zichtbaarheid</Link>.</p>
        {isDemo && <p className="mt-2 text-xs">In de demo worden checks als demodata bewaard en na de sessie gewist.</p>}
      </section>
    </div>
  );
}
