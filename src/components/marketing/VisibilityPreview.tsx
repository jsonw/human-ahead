import { Badge } from "@/components/ui/Badge";

/**
 * The AI Visibility section visual: chart, sources, a monitored question
 * and the recommendation card. Dark container so it reads in both themes.
 * Fictional Studio Noord data, labelled.
 */
export function VisibilityPreview() {
  const series = [31, 38, 44, 52, 61, 74, 83, 94];
  const w = 320;
  const h = 90;
  const max = Math.max(...series);
  const pts = series.map((v, i) => `${6 + (i / (series.length - 1)) * (w - 12)},${h - 6 - (v / max) * (h - 12)}`);
  const sources = [["ChatGPT", 146], ["Perplexity", 83], ["Copilot", 41], ["Overig AI", 42]] as const;

  return (
    <div className="relative rounded-2xl border border-white/10 bg-ink p-5 text-paper sm:p-6">
      <span className="absolute -top-3 right-5"><Badge tone="outline" mono className="border-white/20 bg-ink text-paper/80">Voorbeelddata</Badge></span>
      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[0.6875rem] uppercase tracking-[0.12em] opacity-60">AI-verkeer · 30 dagen</p>
              <p className="mt-1 font-display text-4xl font-bold">312 <span className="text-base font-medium text-accent-bright">+22%</span></p>
            </div>
            <div className="text-right text-xs opacity-70">
              <p>Mentions <span className="font-mono text-paper">38%</span></p>
              <p>Citations <span className="font-mono text-paper">24%</span></p>
            </div>
          </div>
          <svg viewBox={`0 0 ${w} ${h}`} className="mt-3 h-24 w-full" role="img" aria-label="Wekelijkse AI-bezoeken, stijgend van 31 naar 94">
            <defs><linearGradient id="vp-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#7ab8ff" stopOpacity="0.35" /><stop offset="100%" stopColor="#7ab8ff" stopOpacity="0" /></linearGradient></defs>
            <path d={`M${pts.join(" L")} L${w - 6},${h - 6} L6,${h - 6} Z`} fill="url(#vp-fill)" />
            <path d={`M${pts.join(" L")}`} fill="none" stroke="#7ab8ff" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <ul className="mt-2 space-y-1.5">
            {sources.map(([n, v]) => (
              <li key={n} className="flex items-center gap-3 text-xs">
                <span className="w-16 opacity-70">{n}</span>
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10"><span className="block h-full rounded-full bg-accent-bright/80" style={{ width: `${(v / 146) * 100}%` }} /></span>
                <span className="w-8 text-right font-mono">{v}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-3">
          <div className="rounded-lg border border-white/10 bg-white/5 p-4 text-sm">
            <p className="text-[0.6875rem] uppercase tracking-[0.12em] opacity-60">Gemonitorde vraag</p>
            <p className="mt-1 font-medium leading-snug">&ldquo;Wat is een goed interieuradviesbureau voor een klein kantoor in Rotterdam?&rdquo;</p>
            <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-xs opacity-80">
              <li>Merk genoemd <span className="text-accent-bright">✓</span></li>
              <li>Domein geciteerd <span className="text-accent-bright">✓</span></li>
              <li>Bureau Linde <span className="text-accent-bright">✓</span></li>
              <li>Kantoor &amp; Co —</li>
            </ul>
          </div>
          <div className="rounded-lg border border-accent-bright/40 bg-accent-bright/10 p-4 text-sm">
            <p className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-accent-bright">Volgende kans · hoogste impact</p>
            <p className="mt-1 font-medium">Maak je expertise explicieter</p>
            <p className="mt-1 text-xs opacity-75">Koppel aan: SEO + GEO, module 4 → Start verbetering</p>
          </div>
        </div>
      </div>
    </div>
  );
}
