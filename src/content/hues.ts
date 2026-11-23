import type { CSSProperties } from "react";

/**
 * Kleurtoekenning per cursus.
 *
 * Elke cursus heeft één eigen pigment. Dat pigment keert overal terug waar
 * die cursus voorkomt: het beeldmerk, de kaart, de voortgangsring, de
 * modulenummers. Kleur is daarmee een hulpmiddel om je te oriënteren —
 * "ik ben in de blauwe cursus" — en niet alleen versiering.
 *
 * Bij elke wassing hoort een inkt met voldoende contrast voor tekst.
 */
export type Hue = "sky" | "peach" | "mint" | "lavender" | "lemon" | "rose" | "clay";

export const COURSE_HUE: Record<string, Hue> = {
  "ai-voor-ondernemers": "sky",
  "ai-assistenten": "lavender",
  "seo-geo-ai-search": "mint",
  "ai-marketing": "peach",
  "ai-content": "lemon",
  "ai-automatiseren": "sky",
  "bouwen-met-ai": "lavender",
  "ai-klantcontact": "peach",
  "ai-operating-system": "clay",
};

export function courseHue(slug: string): Hue {
  return COURSE_HUE[slug] ?? "sky";
}

/**
 * Inline-variabelen voor een gekleurd blok. Geen dynamische klassenamen,
 * want die overleven het opschonen van Tailwind niet.
 */
export function hueStyle(hue: Hue): CSSProperties {
  return {
    "--rule": `var(--ink-${hue})`,
    "--hue-tint": `var(--tint-${hue})`,
    "--hue-ink": `var(--ink-${hue})`,
    "--hue-line": `var(--line-${hue})`,
    "--hue-mat-top": `var(--mat-${hue}-top)`,
    "--hue-mat-left": `var(--mat-${hue}-left)`,
    "--hue-mat-right": `var(--mat-${hue}-right)`,
  } as CSSProperties;
}

export function courseStyle(slug: string): CSSProperties {
  return hueStyle(courseHue(slug));
}
