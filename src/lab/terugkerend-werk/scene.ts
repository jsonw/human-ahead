/**
 * Referentiescène Visual Storytelling 2.0 (01-12-2026): "Drie terugkerende taken".
 *
 * Sinds de generalisatie (01-12-2026) is dit gewone data voor de werkplek in de engine
 * (src/engine/workplace): bureaus met documenten, en per moment een paar werkwoorden. De speler in
 * TerugkerendWerk.tsx en de les op het podium tekenen hem met dezelfde code.
 *
 * Bedrijf, namen en cijfers zijn een verzonnen voorbeeld (Van Dijk Installatie, uit de cursus).
 */

import { workplaceSchema, wpBeatSchema, type WpBeat, type WpBeatInput } from "@/engine/workplace/types";

export const WORKPLACE = workplaceSchema.parse({
  id: "van-dijk",
  company: "Van Dijk Installatie",
  stations: [
    {
      id: "anouk",
      name: "Anouk",
      role: "offertes maken",
      hue: "lavender",
      app: "Mail en offertes",
      pile: "aanvragen",
      docs: [
        { kind: "lines", id: "mail", title: "Mail: aanvraag", tone: "sky", rows: ["Fam. Jansen", "Kerkstraat 12", "3811 AB", "HR-ketel 28 kW"] },
        {
          kind: "fields",
          id: "offerte",
          title: "Offerte",
          rows: [
            { label: "Klant", value: "Fam. Jansen" },
            { label: "Adres", value: "Kerkstraat 12" },
            { label: "Postcode", value: "3811 BA" },
            { label: "Ketel", value: "HR-ketel 28 kW" },
          ],
        },
      ],
      week: { times: 12, minutes: 9, errors: "2 tikfouten" },
      evidence: { text: "Postcode verkeerd overgetypt", tone: "lemon" },
    },
    {
      id: "ruud",
      name: "Ruud",
      role: "facturen controleren",
      hue: "sky",
      app: "Inkoop en boekhouding",
      pile: "facturen",
      docs: [
        { kind: "table", id: "bestelling", title: "Bestelling", tone: "mint", rows: [{ label: "Ketel 28 kW", value: "1" }, { label: "Expansievat", value: "1" }, { label: "Flexslang", value: "4" }, { label: "Radiatorkraan", value: "10" }] },
        { kind: "table", id: "factuur", title: "Factuur", tone: "lavender", rows: [{ label: "Ketel 28 kW", value: "1" }, { label: "Expansievat", value: "1" }, { label: "Flexslang", value: "4" }, { label: "Radiatorkraan", value: "12" }] },
      ],
      week: { times: 25, minutes: 6, errors: "1 verschil, 2 kranen te veel betaald" },
      evidence: { text: "Regel 4: besteld 10, gefactureerd 12", tone: "rose" },
    },
    {
      id: "sanne",
      name: "Sanne",
      role: "klantvragen",
      hue: "mint",
      app: "Klantenservice",
      pile: "vragen",
      docs: [
        { kind: "inbox", id: "inbox", title: "Inbox", tone: "sky", rows: ["Fam. Jansen", "Dhr. Bos", "Mevr. Kok", "Fam. Smit"].map((from) => ({ from, text: "Wanneer komt de monteur?" })) },
        { kind: "reply", id: "antwoord", title: "Antwoord", text: "De monteur komt donderdag tussen 8 en 12 uur.", counter: "Zelfde antwoord" },
      ],
      week: { times: 30, minutes: 4, errors: "geen fouten, wel steeds hetzelfde" },
      evidence: { text: "4× dezelfde vraag, 4× hetzelfde antwoord", tone: "sky" },
    },
  ],
});

export type Beat = WpBeat & { say: string };
export type Step = { id: string; title: string; goal: string; beats: Beat[] };

const beat = (b: WpBeatInput & { say: string }): Beat => ({ ...wpBeatSchema.parse(b), say: b.say });
const carry = (i: number) => ({ v: "carry" as const, from: `mail:${i}`, to: `offerte:${i}` });

export const STEPS: Step[] = [
  {
    id: "werkplek",
    title: "Een gewone dinsdag",
    goal: "Je leert terugkerend werk zichtbaar maken: wat gebeurt er precies, hoe vaak, en wat gaat er mis.",
    beats: [
      beat({
        focus: "all",
        do: [{ v: "people" }],
        say: "Dit is Van Dijk Installatie, een installatiebedrijf met twaalf mensen. Drie collega's doen werk dat elke dag terugkomt. Voordat iemand aan AI denkt, kijken we eerst wat er echt gebeurt.",
      }),
    ],
  },
  {
    id: "overtypen",
    title: "Anouk typt over",
    goal: "Overtypen: hetzelfde gegeven staat al ergens, maar moet nog een keer met de hand worden ingevoerd.",
    beats: [
      beat({ focus: "anouk", do: [{ v: "show", doc: "mail" }, { v: "show", doc: "offerte", at: 0 }], say: "Anouk krijgt een aanvraag per mail. Alles wat ze nodig heeft staat erin: de naam, het adres, de postcode en het type ketel." }),
      beat({ focus: "anouk", do: [carry(0), carry(1), carry(2), carry(3)], say: "Ze typt elk gegeven over in de offerte, veld voor veld. Moeilijk is het niet, maar het gebeurt een paar keer per dag." }),
      beat({ focus: "anouk", do: [{ v: "mark", target: "mail:2", tone: "warn" }, { v: "mark", target: "offerte:2", tone: "warn", at: 0 }], say: "Bij de postcode gaat het mis: 3811 AB wordt 3811 BA. Zo'n fout zie je pas als de monteur op de verkeerde plek staat." }),
    ],
  },
  {
    id: "vergelijken",
    title: "Ruud vergelijkt",
    goal: "Vergelijken: twee documenten die hetzelfde zouden moeten zeggen, regel voor regel naast elkaar.",
    beats: [
      beat({ focus: "ruud", do: [{ v: "show", doc: "bestelling" }, { v: "show", doc: "factuur", at: 0 }], say: "Ruud legt elke factuur van de groothandel naast de bestelling die hij zelf heeft gedaan." }),
      beat({ focus: "ruud", do: [{ v: "scan", a: "bestelling", b: "factuur", to: 3 }], say: "Regel voor regel: artikel en aantal. De eerste drie regels kloppen." }),
      beat({
        focus: "ruud",
        do: [{ v: "scan", a: "bestelling", b: "factuur", to: 4 }, { v: "mark", target: "bestelling:3", tone: "error" }, { v: "mark", target: "factuur:3", tone: "error", note: "Besteld 10, gefactureerd 12", at: 800 }],
        say: "Regel vier niet: besteld zijn tien radiatorkranen, gefactureerd twaalf. Zonder deze controle betaalt het bedrijf twee kranen te veel.",
      }),
    ],
  },
  {
    id: "beantwoorden",
    title: "Sanne beantwoordt",
    goal: "Herhalen: dezelfde vraag, steeds opnieuw opgezocht en opnieuw getypt.",
    beats: [
      beat({ focus: "sanne", do: [{ v: "show", doc: "inbox" }, { v: "show", doc: "antwoord", at: 0 }, { v: "stack", doc: "inbox", to: 1, at: 0 }], say: "Sanne krijgt een vraag van een klant: wanneer komt de monteur?" }),
      beat({ focus: "sanne", do: [{ v: "write", target: "antwoord" }], say: "Ze zoekt de planning op en typt het antwoord: donderdag tussen acht en twaalf." }),
      beat({ focus: "sanne", do: [{ v: "stack", doc: "inbox", to: 4 }, { v: "write", target: "antwoord", to: 4, at: 600 }], say: "Daarna komt dezelfde vraag nog drie keer, van andere klanten. Elke keer zoekt ze de planning opnieuw op en typt ze bijna hetzelfde." }),
    ],
  },
  {
    id: "meten",
    title: "Wat meet je?",
    goal: "Meten vóór je automatiseert: aantal, tijd per keer en fouten.",
    beats: [
      beat({
        focus: "all",
        wait: {
          kind: "check",
          prompt: "Wat meet je per taak?",
          hint: "Kies de drie dingen die je over het werk zelf wilt weten.",
          cta: "Meet een week",
          options: [
            { id: "vaak", label: "Hoe vaak het per week gebeurt", right: true, why: "Klopt. Zonder aantal weet je niet of iets een uur per week kost of een uur per jaar." },
            { id: "duur", label: "Hoeveel minuten het per keer kost", right: true, why: "Klopt. Aantal keer de minuten is de tijd die het werk echt kost." },
            { id: "fout", label: "Hoe vaak het misgaat", right: true, why: "Klopt. Een fout kost vaak meer dan de tijd zelf: een verkeerde deur, te veel betaald." },
            { id: "tool", label: "Welke AI-tool we kunnen kopen", right: false, why: "Nog niet. Dat is de tool vóór het probleem. Eerst weet je wat het werk kost, dan pas kies je een oplossing." },
          ],
        },
        say: "Voordat je iets automatiseert, meet je. Kies hieronder wat je per taak wilt weten. Kies alles wat volgens jou nodig is.",
      }),
      beat({ focus: "all", do: [{ v: "count" }], say: "Een week meten. De streepjes tellen hoe vaak het gebeurt. De balk is de tijd: aantal keer de minuten per keer. De cijfers zijn een verzonnen voorbeeld." }),
    ],
  },
  {
    id: "kiezen",
    title: "Waar begin je?",
    goal: "Kiezen op basis van wat je hebt gemeten, niet op basis van een tool.",
    beats: [
      beat({
        focus: "all",
        wait: {
          kind: "pick",
          prompt: "Waar begin je?",
          options: [
            { station: "anouk", label: "Begin bij Anouk: offertes maken", verdict: "Goede kandidaat", text: "Veel herhaling en een duidelijke bron: de mail. Let op de tikfouten. Ook een assistent die overtypt, moet je controleren, dus meet straks of er minder fouten in de offertes komen." },
            { station: "ruud", label: "Begin bij Ruud: facturen controleren", verdict: "Sterkste start", text: "Dit kost de meeste tijd, fouten kosten echt geld, en de regel is helder: wat gefactureerd is, moet gelijk zijn aan wat besteld is. Dat kun je vóór en na meten." },
            { station: "sanne", label: "Begin bij Sanne: klantvragen", verdict: "Kijk eerst of dit AI nodig heeft", text: "Een automatische bevestiging met de geplande datum voorkomt de vraag misschien helemaal. Soms is de beste oplossing geen AI, maar een kleine aanpassing in het proces." },
          ],
        },
        say: "Waar begin je? Kies de taak die jij als eerste zou aanpakken. Kijk naar de tijd, de fouten en hoe duidelijk de regel is.",
      }),
      beat({ focus: "all", say: "Dit neem je mee: begin bij het werk, niet bij de tool. Meet hoe vaak, hoe lang en wat er misgaat. Dan weet je waar AI iets kan opleveren, en kun je dat daarna bewijzen." }),
    ],
  },
];

/** Alle momenten achter elkaar, en de plek van elke stap daarin. */
export const BEATS: Beat[] = STEPS.flatMap((s) => s.beats);
export const beatIndex = (step: number, beat: number) => STEPS.slice(0, step).reduce((n, s) => n + s.beats.length, 0) + beat;
