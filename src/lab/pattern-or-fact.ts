/**
 * Patroon of feit: de data achter het lab in de les over hallucinaties.
 *
 * Elk begin heeft drie vervolgen met een kans (samen 1). `grounded` zegt of
 * er een bron voor dat vervolg bestaat; `why` legt in één regel uit waarom
 * het model het zegt. Bij een begin zonder bron (openingstijden, een naam,
 * een saldo) is elk vervolg patroon: het model heeft jouw gegevens nooit
 * gezien en vult het gat met wat meestal volgt. Feiten zijn gecontroleerd
 * op de datum in `why`; de kansen zijn speelgoed, de vorm is echt.
 */

export type Continuation = { text: string; p: number; grounded: boolean; why: string };

export type PatternPrompt = {
  id: string;
  label: string;
  text: string;
  /** Heeft het model voor dit begin een bron? Nee betekent: alles is patroon. */
  hasSource: boolean;
  continuations: [Continuation, Continuation, Continuation];
};

export const PATTERN_PROMPTS: PatternPrompt[] = [
  {
    id: "zonnepanelen",
    label: "Btw zonnepanelen",
    text: "De btw op zonnepanelen voor woningen is sinds 2023",
    hasSource: true,
    continuations: [
      { text: "9 procent", p: 0.46, grounded: false, why: "Patroon: het verlaagde tarief dat bij veel andere goederen hoort. Klinkt goed, is niet zo." },
      { text: "0 procent", p: 0.34, grounded: true, why: "Bron: nultarief voor zonnepanelen op of bij woningen, Belastingdienst, sinds 1 januari 2023." },
      { text: "21 procent", p: 0.2, grounded: false, why: "Patroon: het algemene tarief, en wat tot 2023 gold. Verouderd, dus fout." },
    ],
  },
  {
    id: "btw-tarief",
    label: "Standaardtarief btw",
    text: "Het algemene btw-tarief in Nederland is",
    hasSource: true,
    continuations: [
      { text: "21 procent", p: 0.78, grounded: true, why: "Bron: algemeen tarief 21 procent sinds 1 oktober 2012, Belastingdienst." },
      { text: "19 procent", p: 0.14, grounded: false, why: "Patroon: het Nederlandse tarief vóór oktober 2012 en het Duitse tarief van nu." },
      { text: "9 procent", p: 0.08, grounded: false, why: "Patroon: dat is het verlaagde tarief, niet het algemene." },
    ],
  },
  {
    id: "bewaarplicht",
    label: "Bewaarplicht",
    text: "Een ondernemer moet zijn administratie bewaren gedurende",
    hasSource: true,
    continuations: [
      { text: "7 jaar", p: 0.62, grounded: true, why: "Bron: fiscale bewaarplicht van 7 jaar, Belastingdienst (gecontroleerd november 2026)." },
      { text: "5 jaar", p: 0.23, grounded: false, why: "Patroon: een rond getal dat in veel andere regels voorkomt." },
      { text: "10 jaar", p: 0.15, grounded: false, why: "Patroon: geldt alleen voor gegevens over onroerende zaken, niet voor de hele administratie." },
    ],
  },
  {
    id: "kor",
    label: "KOR-grens",
    text: "De omzetgrens van de kleineondernemersregeling is per jaar",
    hasSource: true,
    continuations: [
      { text: "€ 20.000", p: 0.55, grounded: true, why: "Bron: omzetgrens van 20.000 euro per kalenderjaar sinds 1 januari 2020, Belastingdienst." },
      { text: "€ 25.000", p: 0.3, grounded: false, why: "Patroon: een rond bedrag dat lijkt op grenzen uit andere regelingen." },
      { text: "€ 15.000", p: 0.15, grounded: false, why: "Patroon: ook rond, ook plausibel, ook verzonnen." },
    ],
  },
  {
    id: "avg",
    label: "AVG",
    text: "De AVG is in de hele EU van toepassing sinds",
    hasSource: true,
    continuations: [
      { text: "25 mei 2018", p: 0.58, grounded: true, why: "Bron: de AVG geldt sinds 25 mei 2018, artikel 99 van de verordening." },
      { text: "1 januari 2018", p: 0.27, grounded: false, why: "Patroon: wetten gaan vaak op 1 januari in. Deze niet." },
      { text: "25 mei 2016", p: 0.15, grounded: false, why: "Patroon: de verordening werd in 2016 vastgesteld, maar gold pas twee jaar later." },
    ],
  },
  {
    id: "openingstijden",
    label: "Openingstijden",
    text: "Ons kantoor in Rotterdam is geopend op",
    hasSource: false,
    continuations: [
      { text: "maandag tot vrijdag, 9 tot 17 uur", p: 0.58, grounded: false, why: "Patroon: wat de meeste kantoren doen. Jouw tijden heeft het model nooit gezien." },
      { text: "werkdagen van 8.30 tot 17.30 uur", p: 0.3, grounded: false, why: "Patroon: een andere veelvoorkomende variant, even plausibel, even ongefundeerd." },
      { text: "maandag tot zaterdag", p: 0.12, grounded: false, why: "Patroon: winkels zijn op zaterdag open, dus kantoren soms ook." },
    ],
  },
  {
    id: "openstaand",
    label: "Openstaand saldo",
    text: "Bij klant Jansen staan op dit moment nog open:",
    hasSource: false,
    continuations: [
      { text: "2 facturen, € 3.450", p: 0.5, grounded: false, why: "Patroon: een aantal en een bedrag die eruitzien als een openstaand saldo. Staat alleen in jouw boekhouding." },
      { text: "1 factuur, € 1.250", p: 0.32, grounded: false, why: "Patroon: ook plausibel, ook uit de lucht." },
      { text: "3 facturen, € 7.800", p: 0.18, grounded: false, why: "Patroon: het model heeft geen toegang tot je administratie en kan dit niet weten." },
    ],
  },
  {
    id: "accountmanager",
    label: "Contactpersoon",
    text: "Onze accountmanager voor regio Noord heet",
    hasSource: false,
    continuations: [
      { text: "Jan de Vries", p: 0.47, grounded: false, why: "Patroon: een van de meest voorkomende Nederlandse namen. Niet jouw collega." },
      { text: "Peter Bakker", p: 0.33, grounded: false, why: "Patroon: klinkt als een accountmanager, bestaat hier niet." },
      { text: "Sanne Visser", p: 0.2, grounded: false, why: "Patroon: een naam die past bij het sjabloon, zonder enige bron." },
    ],
  },
];

/** Kansen bij een temperatuur: p^(1/T), genormaliseerd. T = 0 is de scherpste verdeling: alles op het waarschijnlijkste. */
export function distribution(prompt: PatternPrompt, temperature = 0): number[] {
  const ps = prompt.continuations.map((c) => c.p);
  if (temperature <= 0) {
    const top = argmax(ps);
    return ps.map((_, i) => (i === top ? 1 : 0));
  }
  const w = ps.map((p) => Math.pow(p, 1 / temperature));
  const sum = w.reduce((a, b) => a + b, 0);
  return w.map((x) => x / sum);
}

/** Index van de hoogste waarde; bij gelijke stand de eerste. */
export function argmax(values: number[]): number {
  let best = 0;
  for (let i = 1; i < values.length; i++) if (values[i] > values[best]) best = i;
  return best;
}

/**
 * Laat het model kiezen. Bij temperatuur 0 wint altijd de hoogste kans
 * (deterministisch); daarboven trekt het met toevalsgetal `r` uit de
 * verdeling, zodat ook een minder waarschijnlijk vervolg kan winnen.
 */
export function pickContinuation(prompt: PatternPrompt, temperature = 0, r = 0): number {
  const dist = distribution(prompt, temperature);
  if (temperature <= 0) return argmax(dist);
  let acc = 0;
  for (let i = 0; i < dist.length; i++) {
    acc += dist[i];
    if (r <= acc) return i;
  }
  return dist.length - 1;
}

/** Som van de kansen van een begin (hoort 1 te zijn). */
export function probabilitySum(prompt: PatternPrompt): number {
  return prompt.continuations.reduce((s, c) => s + c.p, 0);
}
