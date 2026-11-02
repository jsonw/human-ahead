import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { HBars, ShareBar, Stat, TrendLine } from "@/components/learn/charts";
import { VisibilityQueries } from "@/components/learn/VisibilityQueries";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { getEntitlements } from "@/lib/entitlements";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = { title: "AI Visibility", robots: { index: false } };

/**
 * AI Visibility. Two things, deliberately apart:
 * 1. AI referral traffic — visits technically attributable to an AI service.
 * 2. AI answer visibility — whether the business appears when relevant
 *    questions are asked. Manual (or demo) measurements in V1.
 */
export default async function VisibilityPage() {
  const { repo, profile, isDemo } = await requireSession("/app/visibility");
  const paid = getEntitlements(profile).paid;
  const [queries, measurements, referral, audits] = await Promise.all([repo.getQueries(), repo.getMeasurements(), repo.getReferralSummary(), repo.getAudits()]);

  const total = measurements.length;
  const mentioned = measurements.filter((m) => m.brandMentioned).length;
  const cited = measurements.filter((m) => m.domainCited).length;
  const limit = getEntitlements(profile).visibilityQueryLimit;
  const latestAudit = audits[0] ?? null;
  const auditAvg = latestAudit ? Math.round(Object.values(latestAudit.scores).reduce((s, v) => s + v, 0) / Math.max(1, Object.values(latestAudit.scores).length)) : null;
  const topFinding = latestAudit?.findings[0] ?? null;

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold sm:text-4xl">Zie waar AI je bedrijf vindt.</h1>
          <p className="mt-2 text-fg-muted">Verkeer, vermeldingen en citaties — apart gemeten, samen gelezen.</p>
        </div>
        <Button href="/app/visibility/audit" variant="secondary">GEO-audit<ArrowRight className="size-4" aria-hidden /></Button>
      </header>

      {isDemo && <Badge tone="outline" mono>Demodata · Studio Noord · gesimuleerd, geen echte metingen</Badge>}

      {/* Three cards: traffic, mentions, citations */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Traffic" value={referral ? String(referral.visits) : "—"} sub={referral ? `Bezoek vanuit herkenbare AI-bronnen · +${referral.trendPct}%` : "Geen analytics gekoppeld"} tone={referral ? "accent" : "default"} />
        <Stat label="Mentions" value={total ? `${Math.round((mentioned / total) * 100)}%` : "—"} sub={`Hoe vaak je merk voorkomt in ${total} gemonitorde antwoorden`} />
        <Stat label="Citations" value={total ? `${Math.round((cited / total) * 100)}%` : "—"} sub="Hoe vaak je domein als bron wordt genoemd" />
      </div>

      {/* Referral traffic */}
      <section className="rounded-xl border border-line bg-bg-elevated p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold">AI referral-verkeer</h2>
          {referral ? <span className="text-xs text-fg-subtle">{referral.period}</span> : <Badge tone="outline">Nog niet gekoppeld</Badge>}
        </div>
        {referral ? (
          <div className="mt-5 grid gap-6 lg:grid-cols-[1.2fr_1fr_1fr]">
            <div>
              <p className="text-xs text-fg-subtle">Bezoeken per week</p>
              <TrendLine series={referral.series} className="mt-2" label="AI-bezoeken per week" />
              <p className="mt-2 text-sm"><span className="font-display text-xl font-bold">{referral.conversions}</span> <span className="text-fg-muted">conversies uit AI-verkeer</span></p>
            </div>
            <div>
              <p className="text-xs text-fg-subtle">Bronnen</p>
              <HBars rows={referral.sources.map((s) => ({ name: s.name, value: s.visits }))} className="mt-3" />
            </div>
            <div>
              <p className="text-xs text-fg-subtle">Landingspagina&apos;s</p>
              <HBars rows={referral.landingPages.map((p) => ({ name: p.path, value: p.visits }))} className="mt-3" />
            </div>
          </div>
        ) : (
          <div className="mt-4 rounded-lg border border-dashed border-line-strong p-5">
            <p className="font-medium">Nog geen AI-verkeer gemeten</p>
            <p className="mt-1 text-sm text-fg-muted">Plaats de Human Ahead-snippet op je website (twee minuten, geen cookies) en bezoeken vanuit ChatGPT, Perplexity, Copilot en Gemini verschijnen hier. Of lees eerst hoe je het in je eigen analytics herkent.</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <Button href="/app/visibility/setup" size="sm">Koppel je website</Button>
              <Link href="/app/courses/seo-geo-ai-search/ai-verkeer-herkennen-in-analytics" className="self-center text-sm text-accent-text underline underline-offset-4">Naar de les</Link>
            </div>
          </div>
        )}
        <p className="mt-4 flex items-start gap-2 text-xs text-fg-subtle"><Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />Niet iedere AI-interactie geeft een verwijzing door. Dit is altijd een ondergrens, nooit het hele plaatje.</p>
      </section>

      {/* Competitive share + audit summary */}
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="rounded-xl border border-line bg-bg-elevated p-6">
          <h2 className="font-display text-lg font-bold">Aandeel in gemonitorde antwoorden</h2>
          <p className="mt-1 text-xs text-fg-subtle">Hoe vaak jij versus de concurrenten uit je monitorset wordt genoemd.</p>
          {referral?.competitorShare ? (
            <ShareBar parts={referral.competitorShare} className="mt-5" />
          ) : (
            <p className="mt-4 text-sm text-fg-muted">Voeg concurrenten toe aan je gemonitorde vragen; na een paar metingen verschijnt hier de verhouding.</p>
          )}
        </section>
        <section className="rounded-xl border border-line bg-bg-elevated p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold">GEO-audit</h2>
              <p className="mt-1 text-xs text-fg-subtle">Zeven dimensies, eigen meetlat.</p>
            </div>
            {auditAvg !== null && <p className="font-display text-3xl font-bold">{auditAvg}<span className="text-sm font-medium text-fg-subtle"> / 100</span></p>}
          </div>
          {topFinding ? (
            <div className="mt-4 rounded-lg border border-accent/40 bg-accent-soft/30 p-4">
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-accent-text">Volgende kans · {topFinding.impact === "high" ? "hoge impact" : "impact"}</p>
              <p className="mt-1 font-medium">{topFinding.title}</p>
              {topFinding.body && <p className="mt-1 text-sm text-fg-muted">{topFinding.body}</p>}
              <div className="mt-3 flex flex-wrap gap-3 text-sm">
                {topFinding.lesson && <Link href={topFinding.lesson} className="text-accent-text underline underline-offset-4">Bekijk hoe</Link>}
                <Link href="/app/visibility/audit" className="text-fg-muted underline underline-offset-4">Alle bevindingen</Link>
              </div>
            </div>
          ) : (
            <div className="mt-4"><Button href="/app/visibility/audit" variant="secondary" size="sm">Doe je eerste audit</Button></div>
          )}
        </section>
      </div>

      {/* Monitored questions */}
      <section>
        <h2 className="font-display text-lg font-bold">Gemonitorde vragen</h2>
        <p className="mt-1 text-sm text-fg-muted">{queries.length} van {limit}. De commerciële vragen die voor jou tellen; per vraag of je merk genoemd en je domein geciteerd wordt.</p>
        <div className="mt-5">
          <VisibilityQueries
            paid={paid}
            limit={limit}
            queries={queries.map((q) => ({ id: q.id, query: q.query, topic: q.topic, location: q.location, competitors: q.competitors }))}
            measurements={measurements.map((m) => ({ queryId: m.queryId, mentioned: m.brandMentioned, cited: m.domainCited, competitors: m.competitorsMentioned, at: m.measuredAt, notes: m.notes }))}
          />
        </div>
        <p className="mt-4 text-xs text-fg-subtle">Methode: {isDemo ? "gesimuleerde metingen voor Studio Noord." : "handmatige metingen in V1 — stel de vraag in een AI-assistent en leg vast wat je ziet."} Rapporteer als aandeel, niet als ja/nee; antwoorden variëren. Dit meet waarneembare signalen, niet alle AI-antwoorden op internet.</p>
      </section>
    </div>
  );
}
