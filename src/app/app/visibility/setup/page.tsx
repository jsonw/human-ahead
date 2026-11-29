import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Nav";
import { Badge } from "@/components/ui/Badge";
import { aiReferrerLimitations, aiReferrerSources } from "@/config/ai-referrers";
import { site } from "@/config/site";
import { getEntitlements } from "@/lib/entitlements";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = { title: "AI-verkeer koppelen", robots: { index: false } };

/**
 * Three honest paths to AI referral data: the first-party snippet (works
 * today), GA4 (needs Google OAuth credentials — see README), and manual
 * reading in any analytics tool (the lesson).
 */
export default async function VisibilitySetupPage() {
  const { repo, profile, isDemo } = await requireSession("/app/visibility/setup");
  const ent = getEntitlements(profile);
  const key = ent.canUseVisibility ? await repo.ensureSiteKey() : null;
  const snippet = key ? `<script src="${site.url}/ha-visibility.js" data-key="${key}" defer></script>` : null;
  const ga4Ready = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <Breadcrumbs items={[{ label: "AI-zichtbaarheid", href: "/app/visibility" }, { label: "Bezoek uit AI meten" }]} />
      <header>
        <h1 className="font-display text-h1 font-bold leading-[1.1] tracking-[-0.02em]">Bezoek uit AI meten</h1>
        <p className="mt-2 max-w-2xl text-lead text-fg-muted">Kies wat bij je website past. Niet elke AI-assistent geeft door waar een bezoeker vandaan komt. Het echte aantal is dus altijd hoger dan wat je meet.</p>
      </header>

      <section className="rounded-xl border border-accent/40 bg-bg-elevated p-6">
        <div className="flex items-center gap-2"><h2 className="font-display text-lg font-bold">1. Code van Human Ahead</h2><Badge tone="accent">Werkt direct</Badge></div>
        <p className="mt-1 text-sm text-fg-muted">Eén regel in de &lt;head&gt; van je website. Alleen bij een bezoek vanuit een bekende AI-bron stuurt die regel drie dingen naar Human Ahead: de bron, de verwijzende website en de pagina waarop iemand binnenkomt. Geen cookies, geen IP-adressen en geen bezoekersprofielen. Je hebt dus geen toestemming nodig volgens de cookieregels.</p>
        {snippet ? (
          <>
            <pre className="mt-4 overflow-x-auto rounded-md bg-bg p-4 text-xs"><code>{snippet}</code></pre>
            <ol className="mt-4 list-decimal space-y-1 pl-5 text-sm text-fg-muted">
              <li>Plak de regel in de &lt;head&gt; van elke pagina (of in de template van je CMS of tagmanager).</li>
              <li>Test het: open je website via een link uit ChatGPT of Perplexity. Binnen een minuut zie je het bezoek bij AI-zichtbaarheid.</li>
              <li>Wil je conversies tellen? Voeg op je bedankpagina toe: <code className="text-xs">navigator.sendBeacon(&quot;{site.url}/api/visibility/collect&quot;, JSON.stringify(&#123;key:&quot;{key}&quot;,referrer:document.referrer,path:location.pathname,converted:true&#125;))</code>.</li>
            </ol>
            {isDemo && <p className="mt-3 text-xs text-fg-subtle">Demo: de sleutel hierboven is een voorbeeld en slaat niets op.</p>}
          </>
        ) : (
          <p className="mt-4 text-sm text-fg-muted">Deze code is voor leden. <Link href="/app/billing?plan=ahead" className="text-accent-text underline underline-offset-4">Bekijk het lidmaatschap</Link>.</p>
        )}
      </section>

      <section className="surface p-6">
        <div className="flex items-center gap-2"><h2 className="font-display text-lg font-bold">2. Google Analytics 4 importeren</h2><Badge tone={ga4Ready ? "accent" : "outline"}>{ga4Ready ? "Beschikbaar" : "Nog niet ingericht"}</Badge></div>
        <p className="mt-1 text-sm text-fg-muted">Haalt via de officiële koppeling van Google Analytics je bezoeken per bron op en sorteert ze met dezelfde lijst met AI-bronnen. Je logt in met Google en kiest je property. We vragen alleen toestemming om rapporten te lezen. We zien geen wachtwoorden en kunnen niets wijzigen.</p>
        {ga4Ready ? (
          <div className="mt-4"><Link href="/api/integrations/ga4/start" className="inline-flex items-center rounded-full bg-bg-inverse px-4 py-2 text-sm font-medium text-fg-inverse">Verbind Google Analytics</Link></div>
        ) : (
          <p className="mt-3 text-xs text-fg-subtle">De beheerder moet GOOGLE_CLIENT_ID en GOOGLE_CLIENT_SECRET instellen (zie README → Analytics). Daarna verschijnt hier de knop.</p>
        )}
      </section>

      <section className="surface p-6">
        <h2 className="font-display text-lg font-bold">3. Zelf aflezen in je analytics</h2>
        <p className="mt-1 text-sm text-fg-muted">Plausible, Matomo, GA4 of iets anders: filter op verwijzende bron en zoek de websites hieronder. De les laat stap voor stap zien hoe. <Link href="/app/courses/seo-geo-ai-search/ai-verkeer-herkennen-in-analytics" className="text-accent-text underline underline-offset-4">Naar de les</Link></p>
        <table className="mt-4 w-full text-sm">
          <thead className="text-left text-xs text-fg-subtle font-medium"><tr><th className="py-1">Bron</th><th>Verwijzende websites</th></tr></thead>
          <tbody className="divide-y divide-line">{aiReferrerSources.map((s) => <tr key={s.id}><td className="py-1.5">{s.name}</td><td className="font-mono text-xs text-fg-muted">{s.hosts.join(", ")}</td></tr>)}</tbody>
        </table>
      </section>

      <section className="rounded-xl bg-bg-muted/50 p-5 text-sm">
        <h2 className="font-display text-base font-bold">Wat je niet kunt zien</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-fg-muted">{aiReferrerLimitations.map((l) => <li key={l}>{l}</li>)}</ul>
      </section>
    </div>
  );
}
