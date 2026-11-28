/**
 * Objectbibliotheek: elk object is opgebouwd uit drie primitieven (box,
 * cilinder, bol) plus een vloervorm, op hetzelfde raster. Maten, vormen en
 * materialen volgen het ontwerpbord (1b). Een object krijgt zijn kleur van
 * zijn familie, niet van de les: `fam` is het pigment van het object; vaste
 * materialen (paper, ink, skin, een pigment) staan er letterlijk.
 *
 * Coördinaten per onderdeel zijn relatief aan de linkerachterhoek van de
 * footprint (fp), in eenheden; de scène zet het object met zijn middelpunt
 * op `at`.
 */
import type { Glyph } from "./glyphs";

/** Materiaalsleutel: het familiepigment (`fam`) of een vaste kleur. */
export type Mat = "fam" | "paper" | "ink" | "skin" | "peach" | "lavender" | "sky" | "mint" | "lemon" | "rose" | "clay" | "error";
export type GlyphRef = string | Glyph;
export type FaceGlyphs = Partial<Record<"top" | "left" | "right", GlyphRef | null>>;

export type Part =
  | { k: "box"; x: number; y: number; z: number; w: number; d: number; h: number; m: Mat; g?: FaceGlyphs; flat?: boolean }
  | { k: "cyl"; x: number; y: number; z: number; r: number; h: number; m: Mat; g?: FaceGlyphs }
  | { k: "sph"; x: number; y: number; z: number; r: number; m: Mat }
  | { k: "ground"; x: number; y: number; z: number; w: number; d: number; m: Mat };

export type Family = "people" | "ai" | "data" | "apps" | "auto" | "infra" | "gov" | "design";

export type LibEntry = {
  fam: Family;
  /** Nederlandse standaardnaam. */
  name: string;
  /** Icoon voor pil, legenda en catalogus. */
  glyph: string;
  /** Footprint in eenheden [breedte, diepte]. */
  fp: [number, number];
  build: (o: { size?: [number, number] }) => Part[];
};

const B = (x: number, y: number, z: number, w: number, d: number, h: number, m: Mat, g?: FaceGlyphs): Part => ({ k: "box", x, y, z, w, d, h, m, g });
const Cy = (x: number, y: number, z: number, r: number, h: number, m: Mat, g?: FaceGlyphs): Part => ({ k: "cyl", x, y, z, r, h, m, g });
const Sp = (x: number, y: number, z: number, r: number, m: Mat): Part => ({ k: "sph", x, y, z, r, m });
const G = (x: number, y: number, w: number, d: number, m: Mat): Part => ({ k: "ground", x, y, z: 0.01, w, d, m });
/** Figuur: romp, schouders en een hoofd in huidtint. De rol blijkt uit een accessoire, nooit uit een gezicht. */
const pawn = (cx: number, cy: number, z: number, m: Mat, s = 1): Part[] => [Cy(cx, cy, z, 0.46 * s, 0.62 * s, m), Sp(cx, cy, z + 0.62 * s, 0.46 * s, m), Sp(cx, cy, z + 1.46 * s, 0.3 * s, "skin")];
const segX = (x: number, y: number, z: number, w: number, d: number, h: number, m: Mat): Part[] => {
  const n = Math.max(1, Math.round(w));
  return Array.from({ length: n }, (_, i) => B(x + (i * w) / n, y, z, w / n, d, h, m));
};
/** Papieren kaart met een strip aan de linkerrand die de herkomst toont. */
const card = (strip: Mat, glyph: string): Part[] => [B(0, 0, 0, 2, 2.6, 0.16, "paper", { top: glyph }), B(0, 0, 0.16, 0.32, 2.6, 0.05, strip)];
const P: Mat = "paper";

export const LIBRARY: Record<string, LibEntry> = {
  // Mensen & klantcontact
  user: { fam: "people", name: "Mens", glyph: "person", fp: [2, 2], build: () => [Cy(1, 1, 0, 0.85, 0.16, P), ...pawn(1, 1, 0.16, "fam")] },
  employee: { fam: "people", name: "Medewerker", glyph: "person", fp: [2, 2], build: () => [Cy(1, 1, 0, 0.85, 0.16, P), ...pawn(1, 1, 0.16, "fam"), B(0.8, 1.44, 0.5, 0.4, 0.1, 0.32, "lavender")] },
  customer: { fam: "people", name: "Klant", glyph: "person", fp: [2, 2], build: () => [Cy(1, 1, 0, 0.85, 0.16, P), ...pawn(0.9, 0.9, 0.16, "fam"), B(1.35, 1.3, 0.16, 0.6, 0.6, 0.5, P, { top: "tape" })] },
  caller: { fam: "people", name: "Klantvraag", glyph: "qmark", fp: [2, 2], build: () => [Cy(1, 1, 0, 0.85, 0.16, P), ...pawn(1, 1, 0.16, "fam"), B(1.0, -0.6, 2.15, 1.5, 1.1, 0.14, P, { top: "qmark" })] },
  crowd: { fam: "people", name: "Klanten", glyph: "person", fp: [5, 1.8], build: () => [B(0, 0, 0, 5, 1.8, 0.14, P), ...pawn(0.8, 0.9, 0.14, "fam", 0.8), ...pawn(2.4, 0.9, 0.14, "fam", 0.8), ...pawn(4, 0.9, 0.14, "fam", 0.8), B(0.4, 1.35, 0.14, 0.8, 0.3, 0.05, "sky"), B(2, 1.35, 0.14, 0.8, 0.3, 0.05, "sky"), B(3.6, 1.35, 0.14, 0.8, 0.3, 0.05, "sky")] },
  "kcc-agent": { fam: "people", name: "KCC-medewerker", glyph: "headset", fp: [2, 2], build: () => [Cy(1, 1, 0, 0.85, 0.16, P), ...pawn(1, 1, 0.16, "fam"), Sp(1.3, 1.02, 1.62, 0.11, "ink"), Sp(0.7, 0.98, 1.62, 0.11, "ink"), B(0.7, 0.96, 1.9, 0.6, 0.08, 0.05, "ink"), B(1.3, 1.1, 1.5, 0.06, 0.38, 0.05, "ink")] },
  "kcc-desk": { fam: "people", name: "Werkplek", glyph: "headset", fp: [3, 3.2], build: () => [B(0, 0, 0, 3, 1.5, 0.62, P), B(0.6, 0.15, 0.62, 1.8, 0.14, 1.05, "mint", { left: "window" }), B(0.2, 0.9, 0.62, 0.8, 0.45, 0.05, "ink"), Cy(1.5, 2.4, 0, 0.7, 0.14, P), ...pawn(1.5, 2.4, 0.14, "fam"), Sp(1.8, 2.42, 1.6, 0.11, "ink"), Sp(1.2, 2.38, 1.6, 0.11, "ink"), B(1.2, 2.36, 1.88, 0.6, 0.08, 0.05, "ink")] },
  owner: { fam: "people", name: "Ondernemer", glyph: "star", fp: [2, 2], build: () => [B(0, 0, 0, 2, 2, 0.5, "ink", { top: "star" }), ...pawn(1, 1, 0.5, "fam")] },
  learner: { fam: "people", name: "Deelnemer", glyph: "person", fp: [2.6, 2], build: () => [Cy(1, 1, 0, 0.85, 0.16, P), ...pawn(1, 1, 0.16, "fam"), B(1.6, 0.7, 0, 0.9, 0.7, 0.06, P), B(1.6, 0.7, 0.06, 0.9, 0.06, 0.55, "ink", { left: "chat" })] },
  coach: { fam: "people", name: "Expert", glyph: "star", fp: [2, 2], build: () => [Cy(1, 1, 0, 0.85, 0.16, P), ...pawn(1, 1, 0.16, "fam"), Cy(1.75, 0.35, 0.16, 0.3, 0.1, "peach", { top: "star" })] },
  team: { fam: "people", name: "Team", glyph: "person", fp: [4, 2.2], build: () => [B(0, 0, 0, 4, 2.2, 0.18, P), ...pawn(0.8, 1.1, 0.18, "fam", 0.78), ...pawn(2, 1.1, 0.18, "fam", 0.78), ...pawn(3.2, 1.1, 0.18, "fam", 0.78)] },
  meeting: { fam: "people", name: "Overleg", glyph: "person", fp: [3.4, 3.4], build: () => [...pawn(1.7, 0.3, 0, "fam", 0.7), ...pawn(0.3, 1.7, 0, "fam", 0.7), Cy(1.7, 1.7, 0, 1, 0.5, P, { top: "lines" }), ...pawn(3.1, 1.7, 0, "fam", 0.7), ...pawn(1.7, 3.1, 0, "fam", 0.7)] },
  org: { fam: "people", name: "Organisatie", glyph: "building", fp: [3, 3], build: () => [B(0, 0, 0, 3, 3, 2.4, "fam", { left: "windows", right: "windows" }), B(0.3, 0.3, 2.4, 2.4, 2.4, 0.22, P)] },
  // AI
  "ai-model": { fam: "ai", name: "Taalmodel", glyph: "neural", fp: [3, 3], build: () => [B(0, 0, 0, 3, 3, 1.1, "fam"), B(0.4, 0.4, 1.1, 2.2, 2.2, 0.22, "fam", { top: "neural" })] },
  assistant: { fam: "ai", name: "AI-assistent", glyph: "chat", fp: [2.6, 2.6], build: () => [B(0, 0, 0, 2.6, 2.6, 1, "fam"), B(0.35, 0.35, 1, 1.9, 1.9, 0.2, "fam", { top: "neural" }), B(0.7, -0.3, 2.0, 1.9, 1.3, 0.16, P, { top: "chat" })] },
  agent: { fam: "ai", name: "AI-agent", glyph: "target", fp: [3, 3], build: () => [B(0, 0, 0, 3, 3, 0.9, "fam"), B(0.2, 0.2, 0.9, 0.55, 0.55, 0.35, P), B(2.25, 0.2, 0.9, 0.55, 0.55, 0.35, P), B(0.2, 2.25, 0.9, 0.55, 0.55, 0.35, P), B(2.25, 2.25, 0.9, 0.55, 0.55, 0.35, P), Cy(1.5, 1.5, 0.9, 0.75, 0.75, "fam", { top: "target" })] },
  prompt: { fam: "ai", name: "Prompt", glyph: "caret", fp: [2, 2.6], build: () => card("peach", "caret") },
  "context-window": { fam: "ai", name: "Contextvenster", glyph: "ctx", fp: [4, 2.4], build: (o) => { const [w, d] = o.size ?? [4, 2.4]; return [B(0, 0, 0, w, d, 0.14, P, { top: "ticks" }), ...segX(0, 0, 0.14, w, 0.14, 0.42, "fam"), ...segX(0, d - 0.14, 0.14, w, 0.14, 0.42, "fam"), B(0, 0.14, 0.14, 0.14, d - 0.28, 0.42, "fam"), B(w - 0.14, 0.14, 0.14, 0.14, d - 0.28, 0.42, "fam")]; } },
  memory: { fam: "ai", name: "Geheugen", glyph: "clock", fp: [2.4, 2.4], build: () => [0, 0.42, 0.84].map((z, i) => B(0, 0, z, 2.4, 2.4, 0.28, "fam", { top: i === 2 ? "clock" : null })) },
  decision: { fam: "ai", name: "Beslissing", glyph: "fork", fp: [2.4, 2.4], build: () => [B(0, 0, 0, 2.4, 2.4, 0.5, "fam"), B(0.5, 0.5, 0.5, 1.4, 1.4, 0.45, "fam", { top: "fork" })] },
  classifier: { fam: "ai", name: "Triage", glyph: "triage", fp: [3.4, 1.8], build: () => [B(0, 0, 0, 3.4, 1.8, 0.16, "fam"), ...[0, 1, 2].map((i) => B(0.2 + i * 1.05, 0.25, 0.16, 0.9, 1.3, 0.32, P)), B(0.45, 0.6, 0.48, 0.4, 0.4, 0.3, "peach"), B(1.5, 0.6, 0.48, 0.4, 0.4, 0.3, "sky"), B(2.55, 0.6, 0.48, 0.4, 0.4, 0.3, "error")] },
  output: { fam: "ai", name: "Antwoord", glyph: "answer", fp: [2, 2.6], build: () => card("lavender", "answer") },
  summary: { fam: "ai", name: "Samenvatting", glyph: "summary", fp: [2.6, 3], build: () => [B(0, 0, 0, 2, 2.6, 0.16, P, { top: "lines" }), B(1.1, 1.7, 0.16, 1.5, 1.2, 0.16, P, { top: "twoLines" }), B(1.1, 1.7, 0.32, 0.25, 1.2, 0.05, "fam")] },
  token: { fam: "ai", name: "Token", glyph: "hash", fp: [0.8, 0.8], build: () => [B(0, 0, 0, 0.8, 0.8, 0.5, "fam")] },
  // Kennis, documenten & archief
  // Rework 4.0: objecten waarvan de vorm zegt wat ze zijn (niet alleen het label).
  "quote-form": { fam: "data", name: "Offerte", glyph: "form", fp: [2.4, 2.6], build: () => [B(0.4, 0, 0, 2, 2.6, 0.12, "paper"), B(0, 0, 0.12, 2, 2.6, 0.16, "paper", { top: "form" }), B(0, 0, 0.28, 0.32, 2.6, 0.05, "fam")] },
  "invoice-match": { fam: "data", name: "Factuurcontrole", glyph: "mismatch", fp: [3, 2.4], build: () => [B(0, 0, 0, 1.4, 2.4, 0.16, "paper", { top: "lines" }), B(1.6, 0, 0, 1.4, 2.4, 0.16, "paper", { top: "lines" }), B(0.9, 0.5, 0.16, 1.2, 1.4, 0.1, "fam", { top: "mismatch" })] },
  "repeat-question": { fam: "apps", name: "Herhaalde vraag", glyph: "again", fp: [2.6, 2], build: () => [B(0.8, 0, 0, 1.8, 1.2, 0.12, P), B(0.4, 0.4, 0.12, 1.8, 1.2, 0.12, P), B(0, 0.8, 0.24, 1.8, 1.2, 0.14, "fam", { top: "again" })] },
  "time-meter": { fam: "data", name: "Tijdmeting", glyph: "stopwatch", fp: [2.2, 2.2], build: () => [Cy(1.1, 1.1, 0, 1.1, 0.18, P), Cy(1.1, 1.1, 0.18, 0.95, 0.1, "fam", { top: "stopwatch" })] },
  document: { fam: "data", name: "Document", glyph: "lines", fp: [2, 2.6], build: () => card("sky", "lines") },
  "doc-stack": { fam: "data", name: "Documenten", glyph: "lines", fp: [2.4, 3], build: () => [B(0.3, 0, 0, 2, 2.6, 0.1, P), B(0.15, 0.2, 0.16, 2, 2.6, 0.1, P), B(0, 0.4, 0.32, 2, 2.6, 0.12, P, { top: "lines" }), B(0, 0.4, 0.44, 0.32, 2.6, 0.05, "fam")] },
  chunks: { fam: "data", name: "Fragmenten", glyph: "chunks", fp: [2, 2.6], build: () => [...[0, 0.95, 1.9].map((y) => B(0, y, 0, 2, 0.7, 0.14, P, { top: "mid" })), ...[0, 0.95, 1.9].map((y) => B(0, y, 0.14, 0.3, 0.7, 0.05, "fam"))] },
  "knowledge-base": { fam: "data", name: "Kennisbank", glyph: "book", fp: [3.4, 2], build: () => [B(0, 0, 0, 3.4, 2, 0.45, "fam"), ...[0, 1, 2, 3, 4].map((i) => B(0.25 + i * 0.6, 0.2, 0.45, 0.42, 1.6, i % 2 ? 0.85 : 1.05, i % 2 ? P : "fam", { left: "spine" }))] },
  database: { fam: "data", name: "Database", glyph: "disc", fp: [2.2, 2.2], build: () => [0, 0.54, 1.08].map((z, i) => Cy(1.1, 1.1, z, 1.05, 0.42, "fam", { top: i === 2 ? "disc" : null })) },
  retrieval: { fam: "data", name: "Ophalen", glyph: "magnifier", fp: [2.6, 2.6], build: () => [B(0, 0, 0, 2.6, 2.6, 0.8, "fam"), Cy(1.3, 1.3, 0.8, 0.75, 0.16, P, { top: "magnifier" })] },
  embedding: { fam: "data", name: "Vector", glyph: "scatter", fp: [2.42, 2.42], build: () => [0.5, 0.9, 0.35, 1.1, 0.6, 0.8, 0.3, 0.7, 1.0].map((h, i) => B((i % 3) * 0.88, Math.floor(i / 3) * 0.88, 0, 0.66, 0.66, h, i === 4 ? "lavender" : "fam")) },
  reranker: { fam: "data", name: "Rangschikking", glyph: "rank", fp: [2.6, 2], build: () => [B(0, 0, 0, 2.6, 2, 0.14, P), B(0.2, 0.2, 0.14, 2.2, 0.42, 0.3, "lavender"), B(0.2, 0.8, 0.14, 1.6, 0.42, 0.3, "fam"), B(0.2, 1.4, 0.14, 1, 0.42, 0.3, "fam")] },
  archive: { fam: "data", name: "Archief", glyph: "drawers", fp: [1.8, 1.6], build: () => [B(0, 0, 0, 1.8, 1.6, 2.1, "fam", { left: "drawers" })] },
  "archive-box": { fam: "data", name: "Archiefdoos", glyph: "tape", fp: [2.2, 1.6], build: () => [B(0, 0, 0, 2.2, 1.6, 0.9, P, { left: "slot" }), B(-0.06, -0.06, 0.9, 2.32, 1.72, 0.2, "fam")] },
  folder: { fam: "data", name: "Map", glyph: "folder", fp: [2.4, 1.9], build: () => [B(0, 0.1, 0, 2.4, 1.8, 0.12, "fam"), B(0.1, 0, 0.12, 2.2, 1.7, 0.08, P, { top: "lines" }), B(0, 0.3, 0.2, 2.4, 1.6, 0.08, "fam"), B(0, 0.3, 0.28, 0.9, 0.3, 0.04, "fam")] },
  calendar: { fam: "data", name: "Agenda", glyph: "calendar", fp: [2.2, 2.2], build: () => [B(0, 0, 0, 2.2, 2.2, 0.24, P, { top: "calendar" }), B(0, 0, 0.24, 2.2, 0.4, 0.06, "fam")] },
  report: { fam: "data", name: "Rapport", glyph: "bars", fp: [2.6, 2], build: () => [B(0, 0, 0, 2.6, 2, 0.14, P), B(0.3, 0.6, 0.14, 0.45, 0.8, 0.4, "fam"), B(1.05, 0.6, 0.14, 0.45, 0.8, 0.8, "fam"), B(1.8, 0.6, 0.14, 0.45, 0.8, 1.2, "lavender")] },
  package: { fam: "data", name: "Datapakket", glyph: "tape", fp: [1.4, 1.4], build: () => [B(0, 0, 0, 1.4, 1.4, 1, "fam", { top: "tape", left: "tapeV", right: "tapeV" })] },
  // Apps & kanalen
  email: { fam: "apps", name: "E-mail", glyph: "envelope", fp: [2.6, 2.2], build: () => [B(0, 0, 0, 2.6, 2.2, 0.8, "fam"), B(0.3, 0.3, 0.8, 2, 1.6, 0.08, P, { top: "envelope" })] },
  chat: { fam: "apps", name: "Chat", glyph: "chat", fp: [2.4, 1.8], build: () => [B(0, 0.6, 0, 1.8, 1.2, 0.14, P, { top: "chat" }), B(0.6, 0, 0.42, 1.8, 1.1, 0.14, "fam", { top: "chat" })] },
  phone: { fam: "apps", name: "Telefoon", glyph: "keypad", fp: [1.8, 1.6], build: () => [B(0, 0, 0, 1.8, 1.6, 0.4, "fam"), B(0.25, 0.55, 0.4, 1.3, 0.9, 0.04, P, { top: "keypad" }), B(0.1, 0.05, 0.4, 1.6, 0.4, 0.22, P)] },
  voice: { fam: "apps", name: "Transcript", glyph: "wave", fp: [2.6, 1.2], build: () => [B(0, 0, 0, 2.6, 1.2, 0.14, P), ...[0.3, 0.55, 0.9, 0.6, 0.35, 0.75, 0.4].map((h, i) => B(0.2 + i * 0.32, 0.45, 0.14, 0.18, 0.3, h, "fam"))] },
  ticket: { fam: "apps", name: "Ticket", glyph: "ticket", fp: [2.4, 1.6], build: () => [B(0, 0, 0, 2.4, 1.6, 0.16, P, { top: "ticket" }), B(0, 0, 0.16, 0.55, 1.6, 0.05, "fam"), Cy(2.05, 0.35, 0.16, 0.16, 0.1, "error")] },
  csat: { fam: "apps", name: "Beoordeling", glyph: "rating", fp: [2.2, 1.4], build: () => [B(0, 0, 0, 2.2, 1.4, 0.16, P, { top: "rating" }), B(0, 0, 0.16, 0.3, 1.4, 0.05, "peach")] },
  crm: { fam: "apps", name: "CRM", glyph: "contacts", fp: [3, 2.4], build: () => [B(0, 0, 0, 3, 2.4, 0.8, "fam"), B(0.3, 0.3, 0.8, 2.4, 1.8, 0.08, P, { top: "contacts" })] },
  spreadsheet: { fam: "apps", name: "Spreadsheet", glyph: "grid", fp: [2.6, 2.6], build: () => [B(0, 0, 0, 2.6, 2.6, 0.3, "fam"), B(0.2, 0.2, 0.3, 2.2, 2.2, 0.06, P, { top: "grid" })] },
  browser: { fam: "apps", name: "Website", glyph: "window", fp: [2.8, 1.6], build: () => [B(0.9, 0.5, 0, 1, 0.7, 0.18, P), B(1.25, 0.72, 0.18, 0.3, 0.2, 0.3, P), B(0, 0.7, 0.48, 2.8, 0.25, 1.7, "fam", { left: "window" })] },
  api: { fam: "apps", name: "API", glyph: "brackets", fp: [3.1, 1.2], build: () => [B(0, 0, 0, 1.2, 1.2, 0.9, "fam", { top: "brackets" }), B(1.2, 0.33, 0.3, 0.7, 0.16, 0.16, "ink"), B(1.2, 0.71, 0.3, 0.7, 0.16, 0.16, "ink"), B(1.9, 0, 0, 1.2, 1.2, 0.9, P, { top: "brackets" })] },
  tool: { fam: "apps", name: "App", glyph: "gear", fp: [2.4, 2.4], build: () => [B(0, 0, 0, 2.4, 2.4, 0.6, "fam"), Cy(1.2, 1.2, 0.6, 0.85, 0.28, P, { top: "gear" })] },
  // Architectuur & infrastructuur (papier: neutraal)
  server: { fam: "infra", name: "Server", glyph: "slots", fp: [1.6, 1.6], build: () => [B(0, 0, 0, 1.6, 1.6, 2.4, P, { left: "slots", right: "slots" }), B(0, 0, 2.4, 1.6, 1.6, 0.08, "ink")] },
  cloud: { fam: "infra", name: "Cloud", glyph: "cloud", fp: [3.2, 2.6], build: () => [B(0.2, 0.4, 0, 2.8, 2, 0.12, P), Cy(1, 1.2, 0.12, 0.8, 0.45, "sky"), Cy(2.1, 0.9, 0.12, 0.85, 0.7, P), Cy(2.4, 1.85, 0.12, 0.6, 0.35, "sky")] },
  cluster: { fam: "infra", name: "Services", glyph: "grid9", fp: [3, 3], build: () => [B(0, 0, 0, 3, 3, 0.16, P), ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => B(0.2 + (i % 3) * 0.95, 0.2 + Math.floor(i / 3) * 0.95, 0.16, 0.7, 0.7, 0.6, ([P, "sky", P, "lavender", P, "mint", P, "sky", P] as Mat[])[i]))] },
  gateway: { fam: "infra", name: "Gateway", glyph: "route", fp: [2.4, 2.4], build: () => [B(0, 0, 0, 2.4, 2.4, 0.6, "fam"), Cy(1.2, 1.2, 0.6, 0.62, 0.3, "ink", { top: "route" })] },
  "mcp-hub": { fam: "infra", name: "Integratiehub", glyph: "plug", fp: [3, 3], build: () => [B(1.3, 0.2, 0, 0.4, 2.6, 0.12, P), B(0.2, 1.3, 0, 2.6, 0.4, 0.12, P), B(1.2, 0, 0.12, 0.6, 0.6, 0.5, "mint"), B(0, 1.2, 0.12, 0.6, 0.6, 0.5, "sky"), B(2.4, 1.2, 0.12, 0.6, 0.6, 0.5, "lavender"), B(1.2, 2.4, 0.12, 0.6, 0.6, 0.5, "peach"), Cy(1.5, 1.5, 0, 0.7, 0.7, "ink", { top: "plug" })] },
  monitor: { fam: "infra", name: "Dashboard", glyph: "bars", fp: [2.8, 1.6], build: () => [B(0.9, 0.5, 0, 1, 0.7, 0.18, P), B(1.25, 0.72, 0.18, 0.3, 0.2, 0.3, P), B(0, 0.7, 0.48, 2.8, 0.25, 1.7, "ink", { left: "bars" })] },
  eval: { fam: "infra", name: "Test", glyph: "clip", fp: [2, 2.6], build: () => [B(0, 0, 0, 2, 2.6, 0.16, P, { top: "clip" }), B(0.7, -0.05, 0.16, 0.6, 0.3, 0.14, "ink")] },
  "api-key": { fam: "infra", name: "Sleutel", glyph: "keyhole", fp: [2.8, 1.2], build: () => [Cy(0.6, 0.6, 0, 0.55, 0.26, "peach", { top: "dot" }), B(1.1, 0.48, 0, 1.6, 0.24, 0.26, "peach"), B(2.3, 0.72, 0, 0.18, 0.28, 0.26, "peach"), B(1.9, 0.72, 0, 0.18, 0.2, 0.26, "peach")] },
  // Design & content
  canvas: { fam: "design", name: "Canvas", glyph: "shapes", fp: [3, 2.2], build: () => [B(0, 0, 0, 3, 2.2, 0.14, P, { top: "shapes" }), B(0, 0, 0.14, 3, 0.3, 0.05, "fam")] },
  palette: { fam: "design", name: "Palet", glyph: "palette", fp: [3.2, 1.2], build: () => [B(0, 0, 0, 3.2, 1.2, 0.14, P), ...(["peach", "lavender", "sky", "mint"] as Mat[]).map((k, i) => B(0.2 + i * 0.75, 0.3, 0.14, 0.6, 0.6, 0.5 + (i % 2) * 0.2, k))] },
  layers: { fam: "design", name: "Componenten", glyph: "layers", fp: [2.8, 2.8], build: () => [B(0.8, 0.8, 0, 2, 2, 0.12, P), B(0.4, 0.4, 0.45, 2, 2, 0.12, "sky"), B(0, 0, 0.9, 2, 2, 0.12, "fam", { top: "shapes" })] },
  wireframe: { fam: "design", name: "Wireframe", glyph: "wire", fp: [2.8, 1.6], build: () => [B(0.9, 0.5, 0, 1, 0.7, 0.18, P), B(1.25, 0.72, 0.18, 0.3, 0.2, 0.3, P), B(0, 0.7, 0.48, 2.8, 0.25, 1.7, P, { left: "wire" })] },
  article: { fam: "design", name: "Artikel", glyph: "article", fp: [2, 2.6], build: () => [B(0, 0, 0, 2, 2.6, 0.16, P, { top: "article" }), B(0, 0, 0.16, 0.32, 2.6, 0.05, "fam")] },
  image: { fam: "design", name: "Beeld", glyph: "image", fp: [2.4, 1.8], build: () => [B(0, 0, 0, 2.4, 1.8, 0.16, P, { top: "image" }), B(0, 0, 0.16, 0.3, 1.8, 0.05, "fam")] },
  video: { fam: "design", name: "Video", glyph: "play", fp: [2.4, 1.8], build: () => [B(0, 0, 0, 2.4, 1.8, 0.16, "ink", { top: "play" }), B(0, 0, 0.16, 0.3, 1.8, 0.05, "fam")] },
  // Automatisering & governance
  trigger: { fam: "auto", name: "Trigger", glyph: "lightning", fp: [1.8, 1.8], build: () => [B(0, 0, 0, 1.8, 1.8, 0.7, "fam"), Cy(0.9, 0.9, 0.7, 0.55, 0.22, "ink", { top: "lightning" })] },
  workflow: { fam: "auto", name: "Workflow", glyph: "flow", fp: [5.2, 1.4], build: () => [B(0, 0, 0, 5.2, 1.4, 0.18, P), ...[0, 1, 2].map((i) => B(0.3 + i * 1.8, 0.25, 0.18, 0.9, 0.9, 0.7, i === 1 ? "lavender" : "fam", { top: "arrow" }))] },
  queue: { fam: "auto", name: "Wachtrij", glyph: "queue", fp: [4.6, 1.6], build: () => [B(0, 0, 0, 4.6, 1.6, 0.14, P), ...segX(0, 0, 0.14, 4.6, 0.14, 0.35, "fam"), ...segX(0, 1.46, 0.14, 4.6, 0.14, 0.35, "fam"), ...[0, 1, 2, 3].map((i) => B(0.35 + i * 1.05, 0.4, 0.14, 0.8, 0.8, 0.6, "sky", { top: "tape" }))] },
  approval: { fam: "gov", name: "Goedkeuring", glyph: "stamp", fp: [2.2, 2.2], build: () => [B(0.2, 0.2, 0, 1.8, 1.8, 0.35, "fam"), Cy(1.1, 1.1, 0.35, 0.32, 0.6, "fam"), Cy(1.1, 1.1, 0.95, 0.6, 0.28, "fam", { top: "check" })] },
  guardrail: { fam: "gov", name: "Grens", glyph: "funnel", fp: [2.2, 2.2], build: () => [Cy(1.1, 1.1, 0, 0.35, 0.5, "fam"), Cy(1.1, 1.1, 0.5, 0.68, 0.4, "fam"), Cy(1.1, 1.1, 0.9, 1.05, 0.3, "fam", { top: "dot" })] },
  vault: { fam: "gov", name: "Kluis", glyph: "keyhole", fp: [2, 2], build: () => [B(0, 0, 0, 2, 2, 1.6, "fam", { left: "keyhole" }), B(0.15, 0.15, 1.6, 1.7, 1.7, 0.1, P)] },
  boundary: { fam: "gov", name: "Permissiegrens", glyph: "shield", fp: [6, 4], build: (o) => { const [w, d] = o.size ?? [6, 4]; return [G(0, 0, w, d, "fam"), B(0, 0, 0, 0.3, 0.3, 0.9, "fam"), B(w - 0.3, 0, 0, 0.3, 0.3, 0.9, "fam"), B(0, d - 0.3, 0, 0.3, 0.3, 0.9, "fam"), B(w - 0.3, d - 0.3, 0, 0.3, 0.3, 0.9, "fam")]; } },
  warning: { fam: "gov", name: "Waarschuwing", glyph: "alert", fp: [1.8, 1.8], build: () => [B(0, 0, 0, 1.8, 1.8, 0.3, P), B(0.4, 0.4, 0.3, 1, 1, 1, "error", { top: "alert", left: "alert", right: "alert" })] },
  // Hulpvormen en merk
  platform: { fam: "infra", name: "Plateau", glyph: "mid", fp: [4, 4], build: (o) => { const [w, d] = o.size ?? [4, 4]; return [B(0, 0, 0, w, d, 0.2, P)]; } },
  logo: { fam: "infra", name: "Human Ahead", glyph: "star", fp: [3.5, 0.9], build: () => [B(0, 0, 0, 0.9, 0.9, 2.6, "ink"), B(0.9, 0.15, 1.0, 1.7, 0.6, 0.6, "lavender"), B(2.6, 0, 0, 0.9, 0.9, 2.6, "ink"), Sp(3.05, 0.45, 3.3, 0.45, "peach")] },
};

/** Familie → pigment. Infrastructuur is papier (neutraal) en heeft geen pigment. */
export const FAMILY_HUE: Record<Family, "peach" | "lavender" | "sky" | "mint" | "lemon" | "rose" | "clay" | "paper"> = {
  people: "peach",
  ai: "lavender",
  data: "sky",
  apps: "mint",
  auto: "lemon",
  infra: "paper",
  gov: "clay",
  design: "rose",
};

export const FAMILY_LABEL: Record<Family, string> = {
  people: "Mensen & klantcontact",
  ai: "AI",
  data: "Kennis, documenten & archief",
  apps: "Apps & kanalen",
  auto: "Automatisering",
  infra: "Infrastructuur",
  gov: "Governance",
  design: "Design & content",
};

/** Oudere soortnamen uit bestaande scènes. */
export const KIND_ALIASES: Record<string, string> = {
  human: "user",
  app: "tool",
  website: "browser",
  result: "output",
  security: "guardrail",
  kb: "knowledge-base",
  model: "ai-model",
  sheet: "spreadsheet",
  context: "context-window",
};

export const LIBRARY_KINDS = Object.keys(LIBRARY);
