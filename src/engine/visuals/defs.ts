import { TILE } from "../iso";

/**
 * Gedeelde definities van het podium: verlopen per pigment, glans,
 * schaduwvervaging, pijlpunten en het rastermotief. Eén keer in de SVG,
 * daarna verwijst elke vorm met een id. Kleuren zijn CSS-variabelen, dus
 * het donkere thema werkt zonder tweede set.
 */
export const HUES = ["sky", "peach", "mint", "lavender", "lemon", "rose"] as const;
export type VisualHue = (typeof HUES)[number] | "ink" | "neutral";

function gradientPair(hue: string, top: [string, string], side: [string, string]) {
  return `
    <linearGradient id="hv-top-${hue}" x1="0" y1="0" x2="0.35" y2="1">
      <stop offset="0" style="stop-color:${top[0]}"/><stop offset="1" style="stop-color:${top[1]}"/>
    </linearGradient>
    <linearGradient id="hv-side-${hue}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" style="stop-color:${side[0]}"/><stop offset="1" style="stop-color:${side[1]}"/>
    </linearGradient>`;
}

export function sceneDefs(): string {
  const W = 2 * Math.cos(Math.PI / 6) * TILE;
  const cellW = W / 2;
  const cellH = TILE / 2;
  const hues = HUES.map((h) =>
    gradientPair(
      h,
      [`color-mix(in oklab, var(--tint-${h}) 55%, var(--bg-elevated))`, `var(--tint-${h})`],
      [`color-mix(in oklab, var(--tint-${h}) 82%, var(--ink-${h}))`, `color-mix(in oklab, var(--tint-${h}) 66%, var(--ink-${h}))`],
    ),
  ).join("");
  return `
    ${hues}
    ${gradientPair("ink", ["#4a4744", "#3a3733"], ["#2d2b28", "#1d1b18"])}
    ${gradientPair("neutral", ["color-mix(in oklab, var(--bg-elevated) 70%, var(--line))", "var(--line)"], ["var(--line)", "var(--line-strong)"])}
    <linearGradient id="hv-sheen" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.35" stop-color="#fff" stop-opacity="0.28"/><stop offset="0.6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.08"/>
    </linearGradient>
    <radialGradient id="hv-shadow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" style="stop-color:var(--edge)" stop-opacity="0.26"/><stop offset="0.6" style="stop-color:var(--edge)" stop-opacity="0.14"/><stop offset="1" style="stop-color:var(--edge)" stop-opacity="0"/>
    </radialGradient>
    <marker id="hv-arrow" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse" markerUnits="userSpaceOnUse">
      <path d="M1,1.2 L9,5 L1,8.8 Z" style="fill:var(--edge);stroke:var(--edge)" stroke-width="1" stroke-linejoin="round"/>
    </marker>
    <marker id="hv-arrow-muted" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="9" markerHeight="9" orient="auto-start-reverse" markerUnits="userSpaceOnUse">
      <path d="M1,1.2 L9,5 L1,8.8 Z" style="fill:var(--fg-subtle);stroke:var(--fg-subtle)" stroke-width="1" stroke-linejoin="round"/>
    </marker>
    <pattern id="hv-grid" x="0" y="${-cellH / 2}" width="${cellW.toFixed(2)}" height="${cellH}" patternUnits="userSpaceOnUse">
      <path d="M0 ${cellH / 2} L${(cellW / 2).toFixed(2)} 0 L${cellW.toFixed(2)} ${cellH / 2} L${(cellW / 2).toFixed(2)} ${cellH} Z" fill="none" style="stroke:var(--line-strong)" stroke-width="0.8"/>
    </pattern>
    <radialGradient id="hv-grid-fade" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="720">
      <stop offset="0" stop-color="#fff" stop-opacity="0.55"/><stop offset="0.55" stop-color="#fff" stop-opacity="0.35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
    </radialGradient>
    <mask id="hv-grid-mask" maskUnits="userSpaceOnUse" x="-5000" y="-5000" width="10000" height="10000">
      <rect x="-5000" y="-5000" width="10000" height="10000" fill="url(#hv-grid-fade)"/>
    </mask>`;
}
