import { Badge } from "@/components/ui/Badge";

/**
 * The AI Visibility section visual: chart, sources, a monitored question
 * and the recommendation card. Inverse surface so it reads in both themes;
 * the positive trend sits in `--ok-soft`, the light-on-dark counterpart of
 * ok. Fictional Studio Noord data, labelled. No gradients.
 */
export function VisibilityPreview() {
  const series = [31, 38, 44, 52, 61, 74, 83, 94];
  const w = 320;
  const h = 90;
  const max = Math.max(...series);
  const pts = series.map((v, i) => `${6 + (i / (series.length - 1)) * (w - 12)},${h - 6 - (v / max) * (h - 12)}`);
  const sources = [["ChatGPT", 146], ["Perplexity", 83], ["Copilot", 41], ["Overig AI", 42]] as const;

  return (
    <div className="surface-inverse relative border border-fg-inverse/15 p-5 sm:p-6">
      <span className="absolute -top-3 right-5"><Badge tone="outline" mono className="border-fg-inverse/20 bg-bg-inverse text-fg-inverse/80">Voorbeelddata</Badge></span>
      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <div className="flex items-end justify-between">
            <div>
              <p className="eyebrow text-fg-inverse/70">AI-verkeer · 30 dagen</p>
              <p className="mt-1 font-display text-h1 font-semibold tabular-nums">312 <span className="font-mono text-copy font-medium text-ok-soft">+22%</span></p>
            </div>
            <div className="text-right font-mono text-label text-fg-inverse/70">
              <p>Mentions <span className="text-fg-inverse">38%</span></p>
              <p>Citations <span className="text-fg-inverse">24%</span></p>
            </div>
          </div>
          <svg viewBox={`0 0 ${w} ${h}`} className="mt-3 h-24 w-full" role="img" aria-label="Wekelijkse AI-bezoeken, stijgend van 31 naar 94">
            <path d={`M${pts.join(" L")} L${w - 6},${h - 6} L6,${h - 6} Z`} fill="var(--ok-soft)" fillOpacity="0.18" />
            <path d={`M${pts.join(" L")}`} fill="none" stroke="var(--ok-soft)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <ul className="mt-2 space-y-1.5">
            {sources.map(([n, v]) => (
              <li key={n} className="flex items-center gap-3 font-mono text-label">
                <span className="w-16 text-fg-inverse/70">{n}</span>
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-fg-inverse/10"><span className="block h-full rounded-full bg-fg-inverse/80" style={{ width: `${(v / 146) * 100}%` }} /></span>
                <span className="w-8 text-right tabular-nums">{v}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-3">
          <div className="rounded-card border border-fg-inverse/15 bg-fg-inverse/10 p-4 text-ui">
            <p className="eyebrow text-fg-inverse/70">Gemonitorde vraag</p>
            <p className="mt-1 font-medium leading-snug">&ldquo;Wat is een goed interieuradviesbureau voor een klein kantoor in Rotterdam?&rdquo;</p>
            <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-label text-fg-inverse/80">
              <li>Merk genoemd <span className="text-ok-soft">✓</span></li>
              <li>Domein geciteerd <span className="text-ok-soft">✓</span></li>
              <li>Bureau Linde <span className="text-ok-soft">✓</span></li>
              <li>Kantoor &amp; Co —</li>
            </ul>
          </div>
          <div className="rounded-card border border-fg-inverse/15 bg-fg-inverse/10 p-4 text-ui">
            <p className="eyebrow text-fg-inverse/70">Volgende kans · hoogste impact</p>
            <p className="mt-1 font-medium">Maak je expertise explicieter</p>
            <p className="mt-1 text-label text-fg-inverse/75">Koppel aan: SEO + GEO, module 4 → Start verbetering</p>
          </div>
        </div>
      </div>
    </div>
  );
}
