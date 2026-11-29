import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { HBars, ShareBar, Stat, TrendLine } from "@/components/learn/charts";
import { VisibilityQueries } from "@/components/learn/VisibilityQueries";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { getEntitlements } from "@/lib/entitlements";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = { title: "AI-zichtbaarheid", robots: { index: false } };

/**
 * AI-zichtbaarheid (AI visibility). Two things, deliberately apart:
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
          <h1 className="font-display text-h1 font-bold leading-[1.1] tracking-[-0.02em]">AI-zichtbaarheid</h1>
          <p className="mt-2 max-w-2xl text-lead text-fg-muted">Zie of AI-assistenten je bedrijf noemen, en hoeveel bezoek dat oplevert.</p>
        </div>
        <Button href="/app/visibility/audit" variant="secondary">Vindbaarheidscheck<ArrowRight className="size-4" aria-hidden /></Button>
      </header>

      {isDemo && <Badge tone="outline" mono>Demodata · Studio Noord · gesimuleerd, geen echte metingen</Badge>}

      {/* Three cards: traffic, mentions, citations */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Bezoek" value={referral ? String(referral.visits) : "—"} sub={referral ? `Bezoek vanuit herkenbare AI-bronnen · +${referral.trendPct}%` : "Je website is nog niet gekoppeld"} tone={referral ? "accent" : "default"} />
        <Stat label="Genoemd" value={total ? `${Math.round((mentioned / total) * 100)}%` : "—"} sub={`Hoe vaak je bedrijf genoemd wordt in ${total} gemeten antwoorden`} />
        <Stat label="Als bron" value={total ? `${Math.round((cited / total) * 100)}%` : "—"} sub="Hoe vaak je website als bron wordt genoemd" />
      </div>

      {/* Referral traffic */}
      <section className="surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold">Bezoek vanuit AI-assistenten</h2>
          {referral ? <span className="text-xs text-fg-subtle">{referral.period}</span> : <Badge tone="outline">Nog niet gekoppeld</Badge>}
        </div>
        {referral ? (
          <div className="mt-5 grid gap-6 lg:grid-cols-[1.2fr_1fr_1fr]">
            <div>
              <p className="text-xs text-fg-subtle">Bezoeken per week</p>
              <TrendLine series={referral.series} className="mt-2" label="AI-bezoeken per week" />
              <p className="mt-2 text-sm"><span className="font-display text-xl font-bold">{referral.conversions}</span> <span className="text-fg-muted">aanvragen of aankopen uit dit bezoek</span></p>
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
            <p className="mt-1 text-sm text-fg-muted">Zet één regel code van Human Ahead op je website. Dat is zo gedaan en gebruikt geen cookies. Daarna zie je hier bezoek vanuit ChatGPT, Perplexity, Copilot en Gemini. Of lees eerst hoe je dat bezoek in je eigen statistieken herkent.</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <Button href="/app/visibility/setup" size="sm">Koppel je website</Button>
              <Link href="/app/courses/seo-geo-ai-search/ai-verkeer-herkennen-in-analytics" className="self-center text-sm text-accent-text underline underline-offset-4">Naar de les</Link>
            </div>
          </div>
        )}
        <p className="mt-4 flex items-start gap-2 text-xs text-fg-subtle"><Info className="mt-0.5 size-3.5 shrink-0" aria-hidden />Niet elke AI-assistent geeft door waar een bezoeker vandaan komt. Het echte aantal is dus altijd hoger dan wat je hier ziet.</p>
      </section>

      {/* Competitive share + audit summary */}
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="surface p-6">
          <h2 className="font-display text-lg font-bold">Jij en je concurrenten</h2>
          <p className="mt-1 text-xs text-fg-subtle">Hoe vaak jij wordt genoemd, en hoe vaak de concurrenten bij je vragen.</p>
          {referral?.competitorShare ? (
            <ShareBar parts={referral.competitorShare} className="mt-5" />
          ) : (
            <p className="mt-4 text-sm text-fg-muted">Voeg concurrenten toe aan je vragen. Na een paar metingen zie je hier de verhouding.</p>
          )}
        </section>
        <section className="surface p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold">Vindbaarheidscheck</h2>
              <p className="mt-1 text-xs text-fg-subtle">Check of je website goed te vinden is in Google en AI-assistenten. We kijken naar zeven onderdelen.</p>
            </div>
            {auditAvg !== null && <p className="font-display text-3xl font-bold">{auditAvg}<span className="text-sm font-medium text-fg-subtle"> / 100</span></p>}
          </div>
          {topFinding ? (
            <div className="mt-4 rounded-lg border border-accent/40 bg-accent-soft/30 p-4">
              <p className="text-label text-accent-text font-medium">Eerst verbeteren · {topFinding.impact === "high" ? "veel effect" : "effect"}</p>
              <p className="mt-1 font-medium">{topFinding.title}</p>
              {topFinding.body && <p className="mt-1 text-sm text-fg-muted">{topFinding.body}</p>}
              <div className="mt-3 flex flex-wrap gap-3 text-sm">
                {topFinding.lesson && <Link href={topFinding.lesson} className="text-accent-text underline underline-offset-4">Bekijk hoe</Link>}
                <Link href="/app/visibility/audit" className="text-fg-muted underline underline-offset-4">Alle bevindingen</Link>
              </div>
            </div>
          ) : (
            <div className="mt-4"><Button href="/app/visibility/audit" variant="secondary" size="sm">Doe je eerste check</Button></div>
          )}
        </section>
      </div>

      {/* Monitored questions */}
      <section>
        <h2 className="font-display text-lg font-bold">Je vragen</h2>
        <p className="mt-1 text-sm text-fg-muted">{queries.length} van {limit}. De vragen die klanten aan AI stellen. Per vraag zie je of je bedrijf genoemd wordt en of je website als bron staat.</p>
        <div className="mt-5">
          <VisibilityQueries
            paid={paid}
            limit={limit}
            queries={queries.map((q) => ({ id: q.id, query: q.query, topic: q.topic, location: q.location, competitors: q.competitors }))}
            measurements={measurements.map((m) => ({ queryId: m.queryId, mentioned: m.brandMentioned, cited: m.domainCited, competitors: m.competitorsMentioned, at: m.measuredAt, notes: m.notes }))}
          />
        </div>
        <p className="mt-4 text-xs text-fg-subtle">Zo meet je: {isDemo ? "dit zijn nagebootste metingen voor Studio Noord." : "stel de vraag zelf in een AI-assistent en leg vast wat je ziet."} Antwoorden wisselen, dus kijk naar hoe vaak je genoemd wordt en niet naar één keer ja of nee. Je meet wat je zelf ziet, niet alle AI-antwoorden die er bestaan.</p>
      </section>
    </div>
  );
}
