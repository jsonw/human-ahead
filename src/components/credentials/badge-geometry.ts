import type { CredentialKind } from "@/content/credentials";

/** Vormen van de badges (viewBox 200 × 200), gedeeld door de badge op het scherm en het certificaat in pdf. */
export const OUTLINE: Record<CredentialKind, string> = {
  completion: "M100 14a86 86 0 1 1 0 172a86 86 0 1 1 0-172Z",
  assessed: "M100 12 176 56v88l-76 44-76-44V56Z",
  path: "M100 10 190 100 100 190 10 100Z",
  project: "M100 12 172 36v58c0 46-30 76-72 94-42-18-72-48-72-94V36Z",
};
export const INNER: Record<CredentialKind, string> = {
  completion: "M100 40a60 60 0 1 1 0 120a60 60 0 1 1 0-120Z",
  assessed: "M100 42 152 72v56l-52 30-52-30V72Z",
  path: "M100 44 156 100 100 156 44 100Z",
  project: "M100 40 148 56v38c0 30-20 50-48 62-28-12-48-32-48-62V56Z",
};
// Een eenvoudig symbool per soort in het midden: lijn, vinkje, route, gereedschap.
export const SYMBOL: Record<CredentialKind, string> = {
  completion: "M78 100h44M78 88h44M78 112h28",
  assessed: "M80 101l13 13 28-30",
  path: "M78 116c10-24 34-8 44-32M78 116h0M122 84h0",
  project: "M84 116l26-26m-4-10 14 14m-36 22-6 6",
};

