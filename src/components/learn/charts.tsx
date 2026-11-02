import { cn } from "@/lib/utils";

/**
 * Small, dependency-free SVG charts for AI Visibility. One visual system:
 * accent for "you", info for context, muted for the rest. All values are
 * also present as text so the numbers survive without the picture.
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
        <defs>
          <linearGradient id="trend-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#trend-fill)" />
        <path d={path} fill="none" stroke="var(--accent-text)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" className="chart-line" />
        <circle cx={x(series.length - 1)} cy={y(last.visits)} r="3.5" fill="var(--accent)" stroke="var(--bg-elevated)" strokeWidth="2" />
      </svg>
      <figcaption className="mt-1 flex justify-between font-mono text-[0.625rem] text-fg-subtle">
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
            <div className="mb-1 flex items-center justify-between text-xs">
              <span className={isYou ? "font-semibold" : "text-fg-muted"}>{r.name}</span>
              <span className="font-mono">{r.value}{max === 100 ? "%" : ""}</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-bg-muted">
              <div className={cn("h-full rounded-full transition-[width] duration-700 ease-out", isYou ? "bg-accent" : "bg-fg-subtle/40")} style={{ width: `${Math.min(100, (r.value / top) * 100)}%` }} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function ShareBar({ parts, className }: { parts: Array<{ name: string; share: number; you?: boolean }>; className?: string }) {
  return (
    <figure className={className}>
      <div className="flex h-3 w-full overflow-hidden rounded-full bg-bg-muted" role="img" aria-label={parts.map((p) => `${p.name} ${p.share}%`).join(", ")}>
        {parts.map((p, i) => (
          <div key={p.name} className={cn("h-full", p.you ? "bg-accent" : i % 2 === 0 ? "bg-info/60" : "bg-fg-subtle/40")} style={{ width: `${p.share}%` }} />
        ))}
      </div>
      <figcaption className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs">
        {parts.map((p, i) => (
          <span key={p.name} className="inline-flex items-center gap-1.5">
            <span className={cn("size-2 rounded-full", p.you ? "bg-accent" : i % 2 === 0 ? "bg-info/60" : "bg-fg-subtle/40")} aria-hidden />
            <span className={p.you ? "font-semibold" : "text-fg-muted"}>{p.name}</span>
            <span className="font-mono text-fg-subtle">{p.share}%</span>
          </span>
        ))}
      </figcaption>
    </figure>
  );
}

export function Stat({ label, value, sub, tone = "default" }: { label: string; value: string; sub?: string; tone?: "default" | "accent" }) {
  return (
    <div className="rounded-lg border border-line bg-bg-elevated p-4">
      <p className="text-xs text-fg-subtle">{label}</p>
      <p className={cn("mt-1 font-display text-2xl font-bold", tone === "accent" && "text-accent-text")}>{value}</p>
      {sub && <p className="text-xs text-fg-subtle">{sub}</p>}
    </div>
  );
}
