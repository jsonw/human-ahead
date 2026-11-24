import { cn } from "@/lib/utils";

/**
 * Small, dependency-free SVG charts for AI Visibility. One visual system
 * (bord 2b, "Bouwen / Meten"): mono axes and labels, lines in `--edge`,
 * areas in a flat pigment tint, "you" in lavender ink, the rest in
 * `--line-strong`. No gradients. All values are also present as text so the
 * numbers survive without the picture.
 */

export function TrendLine({ series, className, label = "Trend" }: { series: Array<{ label: string; visits: number }>; className?: string; label?: string }) {
  const w = 320;
  const h = 96;
  const pad = 6;
  const max = Math.max(...series.map((s) => s.visits), 1);
  const min = Math.min(...series.map((s) => s.visits), 0);
  const x = (i: number) => pad + (i / Math.max(1, series.length - 1)) * (w - pad * 2);
  const y = (v: number) => h - pad - ((v - min) / Math.max(1, max - min)) * (h - pad * 2);
  const path = series.map((s, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(s.visits).toFixed(1)}`).join(" ");
  const area = `${path} L${x(series.length - 1).toFixed(1)},${h - pad} L${x(0).toFixed(1)},${h - pad} Z`;
  const last = series[series.length - 1];

  return (
    <figure className={cn("w-full", className)}>
      <svg viewBox={`0 0 ${w} ${h}`} className="h-24 w-full" role="img" aria-label={`${label}: ${series.map((s) => `${s.label} ${s.visits}`).join(", ")}`}>
        <line x1={pad} x2={w - pad} y1={h - pad} y2={h - pad} stroke="var(--line)" strokeWidth="1" />
        <path d={area} fill="var(--tint-lavender)" />
        <path d={path} fill="none" stroke="var(--edge)" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" className="chart-line" />
        <circle cx={x(series.length - 1)} cy={y(last.visits)} r="3.5" fill="var(--ink-lavender)" stroke="var(--bg-elevated)" strokeWidth="2" />
      </svg>
      <figcaption className="mt-1 flex justify-between font-mono text-micro uppercase text-fg-subtle">
        <span>{series[0].label}</span>
        <span>{last.label}</span>
      </figcaption>
    </figure>
  );
}

export function HBars({ rows, max, className, youName }: { rows: Array<{ name: string; value: number; you?: boolean }>; max?: number; className?: string; youName?: string }) {
  const top = max ?? Math.max(...rows.map((r) => r.value), 1);
  return (
    <ul className={cn("space-y-2.5", className)}>
      {rows.map((r) => {
        const isYou = r.you || (youName && r.name === youName);
        return (
          <li key={r.name}>
            <div className="mb-1 flex items-center justify-between font-mono text-label uppercase tracking-[0.08em]">
              <span className={isYou ? "text-fg" : "text-fg-subtle"}>{r.name}</span>
              <span className={cn("tabular-nums", isYou ? "text-fg" : "text-fg-subtle")}>{r.value}{max === 100 ? "%" : ""}</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-line">
              <div className={cn("h-full rounded-full transition-[width] duration-700 ease-out", isYou ? "bg-ink-lavender" : "bg-line-strong")} style={{ width: `${Math.min(100, (r.value / top) * 100)}%` }} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function ShareBar({ parts, className }: { parts: Array<{ name: string; share: number; you?: boolean }>; className?: string }) {
  const swatch = (p: { you?: boolean }, i: number) => (p.you ? "bg-ink-lavender" : i % 2 === 0 ? "bg-line-strong" : "bg-line-strong/55");
  return (
    <figure className={className}>
      <div className="flex h-2 w-full overflow-hidden rounded-full bg-line" role="img" aria-label={parts.map((p) => `${p.name} ${p.share}%`).join(", ")}>
        {parts.map((p, i) => (
          <div key={p.name} className={cn("h-full", swatch(p, i))} style={{ width: `${p.share}%` }} />
        ))}
      </div>
      <figcaption className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-label uppercase tracking-[0.08em]">
        {parts.map((p, i) => (
          <span key={p.name} className="inline-flex items-center gap-1.5">
            <span className={cn("size-2 rounded-[2px]", swatch(p, i))} aria-hidden />
            <span className={p.you ? "text-fg" : "text-fg-subtle"}>{p.name}</span>
            <span className="tabular-nums text-fg-subtle">{p.share}%</span>
          </span>
        ))}
      </figcaption>
    </figure>
  );
}

export function Stat({ label, value, sub, tone = "default" }: { label: string; value: string; sub?: string; tone?: "default" | "accent" }) {
  return (
    <div className="surface p-4">
      <p className="eyebrow">{label}</p>
      <p className={cn("mt-1 font-display text-h2 font-semibold tabular-nums", tone === "accent" && "text-ink-lavender")}>{value}</p>
      {sub && <p className="mt-1 font-mono text-label text-fg-subtle">{sub}</p>}
    </div>
  );
}
