/**
 * Een speelgoedtaalmodel dat je kunt vastpakken.
 *
 * Geen neuraal netwerk, wel het mechanisme: tekst in stukjes hakken,
 * tellen wat er in de voorbeelden op wat volgde, en met een temperatuur
 * kiezen. Alles is een zuivere functie van de invoer, dus de labs zijn
 * deterministisch (met een zaadje) en testbaar. De les zegt het eerlijk:
 * dit is een model van tweehonderd zinnen, geen model van het internet;
 * de vorm van het gedrag is hetzelfde.
 */

export type Token = { text: string; id: number; piece: boolean };

/** Veelvoorkomende Nederlandse stukjes: eerst hele woorden, dan voor- en achtervoegsels. */
const PIECES = ["herinner", "factuur", "klant", "betaal", "offerte", "vriendelijk", "schrijf", "bericht", "bedrag", "tarief", "project", "manage", "ment", "ing", "ings", "heid", "lijk", "tie", "eren", "ver", "be", "ge", "ont", "en", "er", "de", "te", "s"];

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return (h >>> 0) % 50257;
}

/** Hak tekst in tokens: woorden blijven heel als ze kort zijn; lange woorden vallen in stukjes. */
export function tokenize(text: string): Token[] {
  const out: Token[] = [];
  const words = text.match(/\p{L}+|\d+|[^\s\p{L}\d]/gu) ?? [];
  for (const w of words) {
    if (!/\p{L}/u.test(w) || w.length <= 6) {
      out.push({ text: w, id: hash(w.toLowerCase()), piece: false });
      continue;
    }
    let rest = w.toLowerCase();
    let first = true;
    while (rest.length > 0) {
      const match = PIECES.filter((p) => rest.startsWith(p) && (p.length >= 3 || rest.length <= 4)).sort((a, b) => b.length - a.length)[0];
      const take = match ?? rest.slice(0, Math.min(4, rest.length));
      const original = first ? w.slice(0, take.length) : take;
      out.push({ text: original, id: hash(take), piece: !first });
      rest = rest.slice(take.length);
      first = false;
    }
  }
  return out;
}

/** De voorbeelden waar het speelgoedmodel van heeft geleerd: zakelijke zinnen uit een klein bedrijf. */
export const CORPUS: string[] = [
  "beste klant , uw factuur is nog niet betaald .",
  "beste klant , uw factuur is nog niet voldaan .",
  "beste klant , uw factuur is nog niet ontvangen .",
  "beste klant , uw factuur is nog niet betaald , wilt u dit alsnog doen ?",
  "beste heer jansen , uw factuur is nog niet betaald .",
  "geachte klant , uw betaling is nog niet ontvangen .",
  "uw factuur met nummer 2041 is nog niet betaald .",
  "wij zien dat uw factuur nog niet is betaald .",
  "wilt u het bedrag binnen zeven dagen overmaken ?",
  "wilt u het bedrag binnen veertien dagen overmaken ?",
  "mocht u al betaald hebben , dan kunt u dit bericht negeren .",
  "met vriendelijke groet , studio noord",
  "met vriendelijke groet , de administratie",
  "ons uurtarief voor projectmanagement is € 125 per uur .",
  "ons uurtarief voor advies is € 95 per uur .",
  "ons uurtarief voor ontwerp is € 110 per uur .",
  "ons uurtarief voor projectmanagement is € 140 per uur .",
  "het uurtarief voor projectmanagement is € 115 per uur .",
  "de hoofdstad van frankrijk is parijs .",
  "de hoofdstad van nederland is amsterdam .",
  "de hoofdstad van belgië is brussel .",
  "hierbij ontvangt u onze offerte voor de verbouwing .",
  "hierbij ontvangt u onze offerte voor het nieuwe kantoor .",
  "hierbij ontvangt u onze offerte voor de website .",
  "de offerte is geldig tot dertig dagen na dagtekening .",
  "de offerte is geldig tot veertien dagen na dagtekening .",
  "graag horen wij of de offerte akkoord is .",
  "bedankt voor uw bericht , wij nemen zo snel mogelijk contact op .",
  "bedankt voor uw bericht , wij reageren binnen een werkdag .",
  "kunt u mij laten weten of de levering is aangekomen ?",
  "kunt u mij laten weten of het bedrag is overgemaakt ?",
];

type Counts = Map<string, Map<string, number>>;

function words(s: string) {
  return s.trim().toLowerCase().split(/\s+/).filter(Boolean);
}

let cache: { bi: Counts; tri: Counts; uni: Map<string, number> } | null = null;

/** Telt in het corpus wat er op wat volgde (uni-, bi- en trigrammen). */
export function model() {
  if (cache) return cache;
  const bi: Counts = new Map();
  const tri: Counts = new Map();
  const uni = new Map<string, number>();
  const add = (m: Counts, key: string, next: string) => {
    const row = m.get(key) ?? new Map<string, number>();
    row.set(next, (row.get(next) ?? 0) + 1);
    m.set(key, row);
  };
  for (const s of CORPUS) {
    const w = ["<s>", "<s>", ...words(s), "</s>"];
    for (let i = 2; i < w.length; i++) {
      uni.set(w[i], (uni.get(w[i]) ?? 0) + 1);
      add(bi, w[i - 1], w[i]);
      add(tri, `${w[i - 2]} ${w[i - 1]}`, w[i]);
    }
  }
  cache = { bi, tri, uni };
  return cache;
}

export type Candidate = { token: string; count: number; p: number };

/** Kansverdeling voor het volgende woord bij een temperatuur; count^(1/T), genormaliseerd. Hoger T = vlakker. */
export function nextCandidates(context: string, temperature = 1, top = 6): Candidate[] {
  const { bi, tri, uni } = model();
  const w = words(context);
  const last2 = w.length >= 2 ? `${w[w.length - 2]} ${w[w.length - 1]}` : null;
  const last1 = w[w.length - 1] ?? "<s>";
  const row = (last2 && tri.get(last2)) || bi.get(last1) || uni;
  const t = Math.max(0.05, temperature);
  const entries = Array.from(row.entries()).map(([token, count]) => ({ token, count, w: Math.pow(count, 1 / t) }));
  const sum = entries.reduce((a, e) => a + e.w, 0);
  return entries
    .map((e) => ({ token: e.token, count: e.count, p: e.w / sum }))
    .sort((a, b) => b.p - a.p || a.token.localeCompare(b.token))
    .slice(0, top);
}

/** Deterministische toevalsgenerator (mulberry32), zodat "afspelen" herhaalbaar is. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Trek één woord uit de verdeling. */
export function sample(cands: Candidate[], r: number): Candidate {
  let acc = 0;
  for (const c of cands) {
    acc += c.p;
    if (r <= acc) return c;
  }
  return cands[cands.length - 1];
}

/** Woorden in een ruimte: dichtbij wat erbij hoort. Coördinaten zijn met de hand gezet, de groepen zijn de uitleg. */
export type Point = { word: string; group: "klantcontact" | "geld" | "techniek" | "dieren"; v: [number, number, number] };

export const EMBEDDINGS: Point[] = [
  { word: "factuur", group: "geld", v: [0.82, 0.78, 0.2] },
  { word: "betaling", group: "geld", v: [0.9, 0.7, 0.3] },
  { word: "bedrag", group: "geld", v: [0.75, 0.88, 0.1] },
  { word: "offerte", group: "geld", v: [0.68, 0.72, 0.35] },
  { word: "tarief", group: "geld", v: [0.85, 0.62, 0.25] },
  { word: "btw", group: "geld", v: [0.95, 0.85, 0.05] },
  { word: "herinnering", group: "klantcontact", v: [0.3, 0.8, 0.55] },
  { word: "klant", group: "klantcontact", v: [0.2, 0.68, 0.7] },
  { word: "bericht", group: "klantcontact", v: [0.12, 0.78, 0.6] },
  { word: "vriendelijk", group: "klantcontact", v: [0.05, 0.6, 0.8] },
  { word: "mail", group: "klantcontact", v: [0.18, 0.88, 0.5] },
  { word: "afspraak", group: "klantcontact", v: [0.3, 0.55, 0.75] },
  { word: "server", group: "techniek", v: [0.2, 0.12, 0.3] },
  { word: "database", group: "techniek", v: [0.28, 0.05, 0.4] },
  { word: "api", group: "techniek", v: [0.1, 0.18, 0.2] },
  { word: "webhook", group: "techniek", v: [0.15, 0.08, 0.15] },
  { word: "wachtwoord", group: "techniek", v: [0.35, 0.2, 0.25] },
  { word: "hond", group: "dieren", v: [0.75, 0.15, 0.85] },
  { word: "kat", group: "dieren", v: [0.8, 0.1, 0.9] },
  { word: "paard", group: "dieren", v: [0.68, 0.22, 0.8] },
  { word: "poes", group: "dieren", v: [0.84, 0.06, 0.92] },
  { word: "konijn", group: "dieren", v: [0.72, 0.08, 0.95] },
];

export function cosine(a: [number, number, number], b: [number, number, number]) {
  const dot = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const na = Math.hypot(...a);
  const nb = Math.hypot(...b);
  return na && nb ? dot / (na * nb) : 0;
}

export function neighbours(word: string, k = 3): Array<{ word: string; sim: number }> {
  const p = EMBEDDINGS.find((e) => e.word === word);
  if (!p) return [];
  return EMBEDDINGS.filter((e) => e.word !== word)
    .map((e) => ({ word: e.word, sim: cosine(p.v, e.v) }))
    .sort((a, b) => b.sim - a.sim)
    .slice(0, k);
}

/** Aandacht: voor elk woord, naar welke eerdere woorden het model kijkt (gewichten tellen op tot 1). */
export const ATTENTION_SENTENCE = ["De", "klant", "die", "gisteren", "belde", "heeft", "zijn", "factuur", "nog", "niet", "betaald"];
export const ATTENTION: Record<number, Array<[number, number]>> = {
  2: [[1, 0.8], [0, 0.2]],
  4: [[1, 0.55], [2, 0.3], [3, 0.15]],
  5: [[1, 0.7], [4, 0.2], [0, 0.1]],
  6: [[1, 0.75], [5, 0.15], [0, 0.1]],
  7: [[6, 0.45], [1, 0.4], [5, 0.15]],
  10: [[7, 0.5], [9, 0.25], [5, 0.15], [8, 0.1]],
};
