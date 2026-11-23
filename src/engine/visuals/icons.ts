import type { PrimitiveKind } from "../types";

/**
 * Iconen van de visuele bibliotheek: lijntekeningen op een raster van 24,
 * gecentreerd op de oorsprong, in de inkt van het ontwerpsysteem. Eigen
 * tekeningen, dezelfde lijndikte en ronde uiteinden overal, zodat een
 * icoon op een blok, in een pil en in de legenda hetzelfde leest.
 */
const S = `fill="none" stroke="var(--fg)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"`;

function wrap(inner: string) {
  return `<g transform="translate(-12 -12)" ${S}>${inner}</g>`;
}

export const ICONS: Record<PrimitiveKind, string> = {
  human: wrap(`<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>`),
  crowd: wrap(`<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20v-1a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v1"/><circle cx="17" cy="9" r="3"/><path d="M17 15.5a4.5 4.5 0 0 1 4.5 4.5"/>`),
  "ai-model": wrap(`<path d="M12 3l2.1 5.4L19.5 10.5l-5.4 2.1L12 18l-2.1-5.4L4.5 10.5l5.4-2.1z"/><path d="M19 17l.8 2.2L22 20l-2.2.8L19 23l-.8-2.2L16 20l2.2-.8z" stroke-width="1.5"/>`),
  agent: wrap(`<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 8V5M10 5h4"/><circle cx="9.5" cy="13.5" r="1" fill="var(--fg)"/><circle cx="14.5" cy="13.5" r="1" fill="var(--fg)"/><path d="M9.5 17h5"/>`),
  chat: wrap(`<path d="M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-4 4v-4H6a2 2 0 0 1-2-2z"/><path d="M8 8.5h8M8 11.5h5"/>`),
  document: wrap(`<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h6"/>`),
  email: wrap(`<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>`),
  spreadsheet: wrap(`<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9.5h16M4 14.5h16M9.5 4v16"/>`),
  "knowledge-base": wrap(`<path d="M4 5.5a2 2 0 0 1 2-2h5v15H6a2 2 0 0 0-2 2z"/><path d="M20 5.5a2 2 0 0 0-2-2h-5v15h5a2 2 0 0 1 2 2z"/>`),
  database: wrap(`<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>`),
  api: wrap(`<path d="M8 7l-4.5 5L8 17M16 7l4.5 5L16 17M13.5 5l-3 14"/>`),
  app: wrap(`<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>`),
  website: wrap(`<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/><circle cx="6.5" cy="6.5" r=".6" fill="var(--fg)"/><circle cx="9" cy="6.5" r=".6" fill="var(--fg)"/><path d="M7 13h6M7 16h9"/>`),
  workflow: wrap(`<circle cx="5" cy="12" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="19" cy="12" r="2.2"/><path d="M7.2 12h2.6M14.2 12h2.6"/>`),
  trigger: wrap(`<path d="M13 2L5 13.5h6L10 22l9-11.5h-6z"/>`),
  decision: wrap(`<path d="M12 3l9 9-9 9-9-9z"/><path d="M12 8.5v4l2.5 2.5"/>`),
  memory: wrap(`<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3"/>`),
  result: wrap(`<circle cx="12" cy="12" r="8.5"/><path d="M8 12.5l2.7 2.7L16.5 9"/>`),
  security: wrap(`<path d="M12 3l7.5 3v6c0 4.5-3.2 7.8-7.5 9-4.3-1.2-7.5-4.5-7.5-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>`),
  approval: wrap(`<circle cx="10" cy="8" r="4"/><path d="M3 21v-1a6 6 0 0 1 6-6h2"/><path d="M14.5 17.5l2.2 2.2L21 15.5"/>`),
  server: wrap(`<rect x="4" y="4" width="16" height="6" rx="1.5"/><rect x="4" y="14" width="16" height="6" rx="1.5"/><circle cx="7.5" cy="7" r=".9" fill="var(--fg)"/><circle cx="7.5" cy="17" r=".9" fill="var(--fg)"/>`),
};

/** Kleine badge met vinkje, rechtsboven een figuur (goedkeuring). */
export const CHECK_BADGE = `<g transform="translate(15 -44)"><circle r="7.5" fill="var(--pkt-response)" stroke="var(--edge)" stroke-width="1.5"/><path d="M-3 0l2 2 4-4.5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>`;
