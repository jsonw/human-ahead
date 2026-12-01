/**
 * Referentiescène Visual Storytelling 2.0 (01-12-2026): "Drie terugkerende taken".
 *
 * Eén vaste werkplek met drie bureaus. Er gebeurt echt werk: gegevens worden overgetypt, regels
 * vergeleken, dezelfde vraag beantwoord. De scène is een zuivere functie van (stap, moment, tijd):
 * elk moment tweent een paar benoemde parameters (0 tot 1, of een teller). Springen naar een stap
 * is deterministisch: alle eerdere momenten staan op hun eindwaarde.
 *
 * Bedrijf, namen en cijfers zijn een verzonnen voorbeeld (Van Dijk Installatie, uit de cursus).
 */

export type Params = Record<string, number>;
/** Eén beweging: parameter `p` gaat in `dur` ms naar `to`, beginnend op `at` ms na de start van het moment. */
export type Act = { p: string; to: number; dur: number; at?: number };
/** Waar de tekst van een moment staat: boven een bureau (0, 1, 2) of boven de hele werkplek (3). */
export type Focus = 0 | 1 | 2 | 3;
export type Beat = { say: string; acts: Act[]; focus: Focus; wait?: "measure" | "choose" };
export type Step = { id: string; title: string; goal: string; beats: Beat[] };

export const STATIONS = [
  { id: "anouk", name: "Anouk", task: "offertes maken", x: 30 },
  { id: "ruud", name: "Ruud", task: "facturen controleren", x: 420 },
  { id: "sanne", name: "Sanne", task: "klantvragen", x: 810 },
] as const;

/** Voorbeeldcijfers voor de meetweek. Minuten per week = keer x minuten. */
export const WEEK = [
  { times: 12, minutes: 9, errors: 2, errorLabel: "2 tikfouten" },
  { times: 25, minutes: 6, errors: 1, errorLabel: "1 verschil, 2 kranen te veel betaald" },
  { times: 30, minutes: 4, errors: 0, errorLabel: "geen fouten, wel steeds hetzelfde" },
] as const;

export const MEASURES = [
  { id: "vaak", label: "Hoe vaak het per week gebeurt", right: true, why: "Klopt. Zonder aantal weet je niet of iets een uur per week kost of een uur per jaar." },
  { id: "duur", label: "Hoeveel minuten het per keer kost", right: true, why: "Klopt. Aantal keer de minuten is de tijd die het werk echt kost." },
  { id: "fout", label: "Hoe vaak het misgaat", right: true, why: "Klopt. Een fout kost vaak meer dan de tijd zelf: een verkeerde deur, te veel betaald." },
  { id: "tool", label: "Welke AI-tool we kunnen kopen", right: false, why: "Nog niet. Dat is de tool vóór het probleem. Eerst weet je wat het werk kost, dan pas kies je een oplossing." },
] as const;

export const CHOICES = [
  { station: 0, verdict: "Goede kandidaat", text: "Veel herhaling en een duidelijke bron: de mail. Let op de tikfouten. Ook een assistent die overtypt, moet je controleren, dus meet straks of er minder fouten in de offertes komen." },
  { station: 1, verdict: "Sterkste start", text: "Dit kost de meeste tijd, fouten kosten echt geld, en de regel is helder: wat gefactureerd is, moet gelijk zijn aan wat besteld is. Dat kun je vóór en na meten." },
  { station: 2, verdict: "Kijk eerst of dit AI nodig heeft", text: "Een automatische bevestiging met de geplande datum voorkomt de vraag misschien helemaal. Soms is de beste oplossing geen AI, maar een kleine aanpassing in het proces." },
] as const;

export const INITIAL: Params = {
  people: 0,
  "a.mail": 0, "a.c1": 0, "a.f1": 0, "a.c2": 0, "a.f2": 0, "a.c3": 0, "a.f3": 0, "a.c4": 0, "a.f4": 0, "a.typo": 0,
  "r.docs": 0, "r.scan": 0, "r.diff": 0,
  "s.msgs": 0, "s.reply": 0,
  panel: 0, week: 0, choose: 0, end: 0,
};

/** Overtypen: per gegeven eerst de beweging van mail naar offerte, dan het schrijven in het veld. */
const carry = (n: number, at: number): Act[] => [
  { p: `a.c${n}`, to: 1, dur: 760, at },
  { p: `a.f${n}`, to: 1, dur: 520, at: at + 700 },
];

export const STEPS: Step[] = [
  {
    id: "werkplek",
    title: "Een gewone dinsdag",
    goal: "Je leert terugkerend werk zichtbaar maken: wat gebeurt er precies, hoe vaak, en wat gaat er mis.",
    beats: [
      {
        focus: 3,
        acts: [{ p: "people", to: 1, dur: 900 }],
        say: "Dit is Van Dijk Installatie, een installatiebedrijf met twaalf mensen. Drie collega's doen werk dat elke dag terugkomt. Voordat iemand aan AI denkt, kijken we eerst wat er echt gebeurt.",
      },
    ],
  },
  {
    id: "overtypen",
    title: "Anouk typt over",
    goal: "Overtypen: hetzelfde gegeven staat al ergens, maar moet nog een keer met de hand worden ingevoerd.",
    beats: [
      { focus: 0, acts: [{ p: "a.mail", to: 1, dur: 700 }], say: "Anouk krijgt een aanvraag per mail. Alles wat ze nodig heeft staat erin: de naam, het adres, de postcode en het type ketel." },
      { focus: 0, acts: [...carry(1, 0), ...carry(2, 1500), ...carry(3, 3000), ...carry(4, 4500)], say: "Ze typt elk gegeven over in de offerte, veld voor veld. Moeilijk is het niet, maar het gebeurt een paar keer per dag." },
      { focus: 0, acts: [{ p: "a.typo", to: 1, dur: 600 }], say: "Bij de postcode gaat het mis: 3811 AB wordt 3811 BA. Zo'n fout zie je pas als de monteur op de verkeerde plek staat." },
    ],
  },
  {
    id: "vergelijken",
    title: "Ruud vergelijkt",
    goal: "Vergelijken: twee documenten die hetzelfde zouden moeten zeggen, regel voor regel naast elkaar.",
    beats: [
      { focus: 1, acts: [{ p: "r.docs", to: 1, dur: 700 }], say: "Ruud legt elke factuur van de groothandel naast de bestelling die hij zelf heeft gedaan." },
      { focus: 1, acts: [{ p: "r.scan", to: 3, dur: 2400 }], say: "Regel voor regel: artikel en aantal. De eerste drie regels kloppen." },
      { focus: 1, acts: [{ p: "r.scan", to: 4, dur: 800 }, { p: "r.diff", to: 1, dur: 500, at: 800 }], say: "Regel vier niet: besteld zijn tien radiatorkranen, gefactureerd twaalf. Zonder deze controle betaalt het bedrijf twee kranen te veel." },
    ],
  },
  {
    id: "beantwoorden",
    title: "Sanne beantwoordt",
    goal: "Herhalen: dezelfde vraag, steeds opnieuw opgezocht en opnieuw getypt.",
    beats: [
      { focus: 2, acts: [{ p: "s.msgs", to: 1, dur: 600 }], say: "Sanne krijgt een vraag van een klant: wanneer komt de monteur?" },
      { focus: 2, acts: [{ p: "s.reply", to: 1, dur: 1200 }], say: "Ze zoekt de planning op en typt het antwoord: donderdag tussen acht en twaalf." },
      { focus: 2, acts: [{ p: "s.msgs", to: 4, dur: 1800 }, { p: "s.reply", to: 4, dur: 2400, at: 600 }], say: "Daarna komt dezelfde vraag nog drie keer, van andere klanten. Elke keer zoekt ze de planning opnieuw op en typt ze bijna hetzelfde." },
    ],
  },
  {
    id: "meten",
    title: "Wat meet je?",
    goal: "Meten vóór je automatiseert: aantal, tijd per keer en fouten.",
    beats: [
      { focus: 3, acts: [{ p: "panel", to: 1, dur: 500 }], wait: "measure", say: "Voordat je iets automatiseert, meet je. Kies hieronder wat je per taak wilt weten. Kies alles wat volgens jou nodig is." },
      { focus: 3, acts: [{ p: "panel", to: 0, dur: 300 }, { p: "week", to: 5, dur: 5000, at: 300 }], say: "Een week meten. De streepjes tellen hoe vaak het gebeurt. De balk is de tijd: aantal keer de minuten per keer. De cijfers zijn een verzonnen voorbeeld." },
    ],
  },
  {
    id: "kiezen",
    title: "Waar begin je?",
    goal: "Kiezen op basis van wat je hebt gemeten, niet op basis van een tool.",
    beats: [
      { focus: 3, acts: [{ p: "choose", to: 1, dur: 400 }], wait: "choose", say: "Waar begin je? Kies de taak die jij als eerste zou aanpakken. Kijk naar de tijd, de fouten en hoe duidelijk de regel is." },
      { focus: 3, acts: [{ p: "end", to: 1, dur: 500 }], say: "Dit neem je mee: begin bij het werk, niet bij de tool. Meet hoe vaak, hoe lang en wat er misgaat. Dan weet je waar AI iets kan opleveren, en kun je dat daarna bewijzen." },
    ],
  },
];

/** Eindtijd van een moment in ms. */
export function beatDuration(b: Beat) {
  return b.acts.reduce((m, a) => Math.max(m, (a.at ?? 0) + a.dur), 0);
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** De parameters bij het begin van moment (step, beat): alle eerdere momenten op hun eindwaarde. */
export function paramsAt(step: number, beat: number): Params {
  const p: Params = { ...INITIAL };
  STEPS.forEach((s, si) =>
    s.beats.forEach((b, bi) => {
      if (si < step || (si === step && bi < beat)) for (const a of b.acts) p[a.p] = a.to;
    }),
  );
  return p;
}

/** De parameters op tijd `t` (ms) binnen moment (step, beat). Zuiver en deterministisch. */
export function evaluate(step: number, beat: number, t: number): Params {
  const base = paramsAt(step, beat);
  const out = { ...base };
  const b = STEPS[step]?.beats[beat];
  if (!b) return out;
  for (const a of b.acts) {
    const from = out[a.p] ?? base[a.p] ?? 0;
    const k = Math.min(1, Math.max(0, (t - (a.at ?? 0)) / a.dur));
    // Meerdere bewegingen op dezelfde parameter: de latere begint waar de vorige eindigt.
    if (t >= (a.at ?? 0)) out[a.p] = from + (a.to - from) * ease(k);
  }
  return out;
}

/** Leestijd voor een tekst: ongeveer 200 woorden per minuut, minimaal 4 seconden. */
export function readMs(text: string) {
  return Math.max(4000, Math.round((text.split(/\s+/).length / 200) * 60000));
}
