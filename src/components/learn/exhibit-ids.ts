/**
 * Alle podiumkaarten die een scène mag noemen (`exhibit`). Los van het register, zodat tests en
 * inhoudscontroles ze kunnen lezen zonder de kaarten zelf te laden.
 */
export const EXHIBIT_IDS = [
  "pos-bouwer",
  "pos-test",
  "pos-bewijs",
  "pos-waarmaken",
  "pos-kanaal",
  "pos-kaart",
  "bouw-doel",
  "bouw-nulmeting",
  "bouw-kennis",
  "bouw-instructie",
  "bouw-test",
  "bouw-regel",
  "bouw-retest",
  "bouw-recap",
  "jargon-claims",
  "jargon-regels",
  "jargon-ml",
  "jargon-genai",
  "jargon-agent",
  "jargon-sort",
  "jargon-recap",
  "geo-vraag",
  "geo-definitie",
  "geo-overlap",
  "geo-trechter",
  "geo-passage",
  "geo-vergelijk",
  "geo-verbeter",
  "geo-onzeker",
  "geo-meten",
  "geo-lab",
  "geo-recap",
] as const;
export type ExhibitId = (typeof EXHIBIT_IDS)[number];
