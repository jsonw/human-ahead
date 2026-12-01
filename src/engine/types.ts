import { z } from "zod";

/**
 * Scène-schema van de animatie-engine.
 *
 * Een les-scène is data, geen code. Zeven lagen, bewust gescheiden zodat een
 * nieuwe les geschreven kan worden zonder de engine aan te raken:
 *
 *   1. objecten      wat er op het podium staat (soort, plek, label)
 *   2. verbindingen  welke objecten met elkaar praten
 *   3. stappen       de uitleg per stap: titel, soort, tekst, notitie
 *   4. choreografie  per stap een tijdlijn van gebeurtenissen in ms
 *   5. camera        waar de camera per stap naar kijkt
 *   6. meetwaarden   wat er per stap bijkomt op het dashboard
 *   7. toegankelijk  een tekstuele samenvatting van wat er gebeurt
 *
 * Milliseconden zijn de eenheid van de configuratie, niet een belofte van
 * frame-exacte weergave: de engine rekent op de klok van de browser.
 */

import { KIND_ALIASES, LIBRARY_KINDS } from "./visuals/library";
import { workplaceSchema, wpBeatSchema } from "./workplace/types";

/** Alle soorten uit de bibliotheek, plus de oudere namen die bestaande scènes gebruiken. */
export const PRIMITIVE_KINDS = [...LIBRARY_KINDS, ...Object.keys(KIND_ALIASES)] as [string, ...string[]];
export type PrimitiveKind = string;

export const EASINGS = ["linear", "easeOutCubic", "easeInOutCubic", "easeOutQuint", "easeInOutSine"] as const;
export type EasingName = (typeof EASINGS)[number];

const vec3 = z.object({ x: z.number(), y: z.number(), z: z.number().default(0) });

export const objectDefSchema = z.object({
  id: z.string().min(1),
  kind: z.enum(PRIMITIVE_KINDS),
  label: z.string().optional(),
  sub: z.string().optional(),
  /** Inhoud óp het object (diagram): een waarde of kort woord ("15/dag", "7 min") in plaats van een icoon. */
  face: z.string().max(10).optional(),
  at: vec3,
  size: z.number().positive().default(1),
  /** Afwijkende footprint in eenheden, voor rekbare soorten (contextvenster, plateau, grens). */
  footprint: z.tuple([z.number().positive(), z.number().positive()]).optional(),
  /** Pigment uit het ontwerpsysteem; standaard de kleur van de familie van de soort. */
  hue: z.enum(["sky", "peach", "mint", "lavender", "lemon", "rose", "clay", "ink", "paper"]).optional(),
  /** Objectinspector: wat het is en wat erin zit (een of twee zinnen). */
  about: z.string().optional(),
  /** Objectinspector: een concreet voorbeeld uit de les. */
  example: z.string().optional(),
  /** Objecten die bij de start van de scène al zichtbaar zijn. */
  visible: z.boolean().default(false),
});
export type ObjectDef = z.infer<typeof objectDefSchema>;

export const connectionDefSchema = z.object({
  id: z.string().min(1),
  from: z.string().min(1),
  to: z.string().min(1),
  /** Rechte lijn, een zachte boog, of een route langs de rasterassen (eerst x, dan y) met ronde hoek. */
  shape: z.enum(["straight", "arc", "route"]).default("straight"),
  /** Gestippeld voor optionele of asynchrone verbindingen. */
  style: z.enum(["solid", "dashed"]).default("solid"),
  /**
   * Betekenis van de verbinding (motion-semantics.md):
   *  flow        er wordt iets overgedragen: pakketjes reizen, pijlpunt aan het einde
   *  arrow       richting, volgorde of oorzaak zonder overdracht: lijn met pijlpunt
   *  exchange    twee kanten wisselen uit: pijlpunten aan beide uiteinden
   *  dependency  hoort bij elkaar of is een voorwaarde, er beweegt niets: gestippeld met stippen aan de uiteinden
   *  possible    kan gebeuren, hoeft niet: gestippeld met pijlpunt, er reist niets
   */
  kind: z.enum(["flow", "arrow", "exchange", "dependency", "possible"]).default("flow"),
  /** Extra pijlpunt afdwingen (standaard volgt hij uit `kind`). */
  arrow: z.boolean().default(false),
  /** Korte betekenis op de lijn ("vraag", "context"). Verschijnt als de lijn volledig getekend is. */
  label: z.string().optional(),
  visible: z.boolean().default(false),
});
export type ConnectionDef = z.infer<typeof connectionDefSchema>;

/** Eén gebeurtenis op de tijdlijn. `start` en `duration` in ms vanaf het begin van de stap. */
export const timelineEventSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("enter"), target: z.string(), start: z.number().min(0), duration: z.number().min(0).default(480), easing: z.enum(EASINGS).default("easeOutCubic"), from: z.enum(["below", "above", "left", "right", "scale"]).default("below") }),
  z.object({ action: z.literal("exit"), target: z.string(), start: z.number().min(0), duration: z.number().min(0).default(360), easing: z.enum(EASINGS).default("easeInOutCubic") }),
  z.object({ action: z.literal("move"), target: z.string(), start: z.number().min(0), duration: z.number().min(0).default(600), easing: z.enum(EASINGS).default("easeInOutCubic"), to: vec3 }),
  z.object({ action: z.literal("highlight"), target: z.string(), start: z.number().min(0), duration: z.number().min(0).default(320), easing: z.enum(EASINGS).default("easeOutCubic"), on: z.boolean().default(true) }),
  z.object({ action: z.literal("pulse"), target: z.string(), start: z.number().min(0), duration: z.number().min(0).default(900), easing: z.enum(EASINGS).default("easeInOutSine") }),
  z.object({ action: z.literal("state"), target: z.string(), start: z.number().min(0), duration: z.number().min(0).default(0), easing: z.enum(EASINGS).default("linear"), state: z.enum(["idle", "busy", "ok", "warn", "error", "waiting"]) }),
  z.object({ action: z.literal("draw"), target: z.string(), start: z.number().min(0), duration: z.number().min(0).default(440), easing: z.enum(EASINGS).default("easeInOutCubic") }),
  z.object({ action: z.literal("undraw"), target: z.string(), start: z.number().min(0), duration: z.number().min(0).default(300), easing: z.enum(EASINGS).default("easeInOutCubic") }),
  z.object({
    action: z.literal("travel"),
    target: z.string(),
    start: z.number().min(0),
    duration: z.number().min(0).default(850),
    easing: z.enum(EASINGS).default("easeInOutSine"),
    /** Aantal pakketjes, en de tussenafstand in ms. */
    count: z.number().int().min(1).max(12).default(1),
    stagger: z.number().min(0).default(140),
    direction: z.enum(["forward", "back"]).default("forward"),
    tone: z.enum(["request", "response", "data", "ok", "error", "event"]).default("request"),
  }),
  z.object({ action: z.literal("focus"), target: z.literal("camera"), start: z.number().min(0), duration: z.number().min(0).default(650), easing: z.enum(EASINGS).default("easeInOutCubic"), on: z.array(z.string()).min(1), padding: z.number().min(0).default(1) }),
]);
export type TimelineEvent = z.infer<typeof timelineEventSchema>;

export const metricSchema = z.object({ id: z.string(), label: z.string(), value: z.string() });

/**
 * Een keuze in een stap. De lezer kiest, de scène speelt het gevolg. Dient
 * voor simulaties ("wat gebeurt er als…"), vergelijkingen (variant A/B),
 * beslisbomen (welke tak) en kennischecks (`correct`). Een keuze verandert
 * de scène niet blijvend: de volgende stap begint vanuit de basistoestand
 * van deze stap, zodat de les deterministisch blijft.
 */
export const choiceOptionSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  /** Bij een kennischeck: is dit het juiste antwoord? */
  correct: z.boolean().optional(),
  /** Uitleg bij deze keuze, zichtbaar na het kiezen. */
  note: z.string().min(1),
  timeline: z.array(timelineEventSchema).default([]),
  metrics: z.array(metricSchema).default([]),
});
export const choiceSchema = z.object({
  prompt: z.string().min(1),
  options: z.array(choiceOptionSchema).min(2).max(4),
});
export type ChoiceOption = z.infer<typeof choiceOptionSchema>;
export type Choice = z.infer<typeof choiceSchema>;

/**
 * Voorbeeldkaart naast het model (canvasweergave): een concreet voorbeeld bij de stap, als data.
 * Vijf vormen die een klein bedrijf herkent: een gesprek, een vergelijking, een document, een
 * lijst en een tabel. Plus een notitie (gebruikt voor een callout zonder eigen voorbeeld).
 * Namen en bedragen in voorbeelden zijn verzonnen; de kaart zegt dat zelf.
 */
const exampleBase = {
  /** Kop van de kaart, concreet: "Mail van Sanne over de cv-ketel". */
  title: z.string().min(1),
  /** Object op het canvas waar de kaart met een lijntje aan vastzit. Zonder: de focus van de stap. */
  at: z.string().optional(),
  /** Wat je aan het voorbeeld ziet, in één zin (onderaan de kaart). */
  takeaway: z.string().optional(),
};
const exampleTone = z.enum(["ok", "warn", "error", "info", "todo"]);
const exampleSide = z.object({ label: z.string().min(1), lines: z.array(z.string().min(1)).min(1).max(8), tone: z.enum(["weak", "strong", "neutral"]).default("neutral") });
export const stepExampleSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("chat"),
    ...exampleBase,
    messages: z
      .array(z.object({ who: z.string().min(1), role: z.enum(["user", "ai", "customer", "team", "system"]).default("user"), text: z.string().min(1), mark: exampleTone.optional(), note: z.string().optional() }))
      .min(1)
      .max(6),
  }),
  z.object({ kind: z.literal("compare"), ...exampleBase, a: exampleSide, b: exampleSide }),
  z.object({
    kind: z.literal("doc"),
    ...exampleBase,
    /** Soort of bestandsnaam: "Prompt", "offerte-2026-118.pdf", "Instructie". */
    name: z.string().optional(),
    lines: z.array(z.string().min(1)).min(1).max(12),
    /** Regels (index) die het voorbeeld aanwijst. */
    highlight: z.array(z.number().int().min(0)).default([]),
    note: z.string().optional(),
  }),
  z.object({ kind: z.literal("list"), ...exampleBase, numbered: z.boolean().default(false), items: z.array(z.object({ text: z.string().min(1), state: exampleTone.optional(), note: z.string().optional() })).min(2).max(8) }),
  z.object({ kind: z.literal("table"), ...exampleBase, head: z.array(z.string()).min(2).max(4).optional(), rows: z.array(z.array(z.string()).min(2).max(4)).min(1).max(8) }),
  z.object({ kind: z.literal("note"), ...exampleBase, text: z.string().min(1) }),
]);
export type StepExample = z.infer<typeof stepExampleSchema>;

/**
 * Oefening op het podium (walkthrough, 27-11-2026): de leerling stelt iets samen, één onderdeel
 * tegelijk. Elk onderdeel hoort bij een object op het podium; de gekozen bouwsteen schuift dat object
 * in. Aan het eind komen de onderdelen samen in het resultaatobject, met feedback. Herbruikbaar per les.
 */
const practiceTone = z.enum(["ok", "warn", "weak"]);
const practiceResult = z.object({
  /** Feedback als alle keuzes sterk zijn, en als er een zwakke tussen zit. */
  strong: z.string().min(1),
  weak: z.string().min(1),
  /** Wat de leerling na deze oefening nog moet controleren. */
  verify: z.string().optional(),
});

/**
 * Vergelijken (walkthrough, tweede leerhandeling): kies een uitspraak, zie per tegenpartij of die
 * hetzelfde kan zeggen, lees wat je daaruit leert, en beslis wat je daarna controleert.
 */
export const practiceCompareSchema = z.object({
  kind: z.literal("compare"),
  task: z.string().min(1),
  /** Object waar de gekozen uitspraak in schuift (bijvoorbeeld de positionering). */
  subject: z.string().min(1),
  /** Object van de tegenpartijen (bijvoorbeeld de concurrenten). */
  against: z.string().min(1),
  question: z.string().min(1),
  hint: z.string().optional(),
  rivals: z.array(z.object({ name: z.string().min(1), says: z.string().min(1) })).min(2).max(4),
  candidates: z
    .array(
      z.object({
        id: z.string().min(1),
        text: z.string().min(1),
        short: z.string().min(1),
        tone: practiceTone,
        /**
         * Per tegenpartij: wat hun homepage zegt. Alleen wat de getoonde bron laat zien, geen oordeel
         * over hun aanbod: "same" (zelfde bewoording), "similar" (vergelijkbare claim), "absent" (niet op de homepage).
         */
        seen: z.array(z.enum(["same", "similar", "absent"])),
        /** "Wat leer je hieruit?" bij deze uitspraak. */
        meaning: z.string().min(1),
      }),
    )
    .min(2)
    .max(4),
  /** De vervolgvraag: van een eerste indruk naar een onderbouwde conclusie. */
  followup: z.object({
    question: z.string().min(1),
    hint: z.string().optional(),
    options: z.array(z.object({ id: z.string().min(1), text: z.string().min(1), tone: practiceTone, why: z.string().min(1) })).min(2).max(4),
  }),
  result: practiceResult,
});

/**
 * Indelen (walkthrough, derde leerhandeling): de leerling deelt een paar uitspraken of situaties één
 * voor één in (onderwerp, afspraak, kanaal), ziet daarna het patroon, en kiest wat eruit volgt.
 * Een categorie kan bij een object op het podium horen; dat object licht op als je hem kiest.
 */
export const practiceClassifySchema = z.object({
  kind: z.literal("classify"),
  task: z.string().min(1),
  /** Namen van de fasen in de kop (standaard: Deel in, Patroon, Kies, Conclusie). */
  stages: z.array(z.string().min(1)).length(4).optional(),
  question: z.string().min(1),
  hint: z.string().optional(),
  /** Object waar de indeling bij hoort (bijvoorbeeld de klantmails). */
  target: z.string().min(1),
  /** Object waar de conclusie in schuift (bijvoorbeeld de positionering). */
  resultObject: z.string().optional(),
  categories: z.array(z.object({ id: z.string().min(1), label: z.string().min(1), object: z.string().optional() })).min(2).max(4),
  items: z.array(z.object({ id: z.string().min(1), text: z.string().min(1), source: z.string().optional(), answer: z.string().min(1), why: z.string().min(1) })).min(2).max(6),
  /** Het patroon na het indelen: de vraag en wat het laat zien. */
  pattern: z.object({ question: z.string().min(1), text: z.string().min(1) }),
  decide: z.object({
    question: z.string().min(1),
    hint: z.string().optional(),
    options: z.array(z.object({ id: z.string().min(1), text: z.string().min(1), tone: practiceTone, why: z.string().min(1) })).min(2).max(4),
    /** Woorden voor het oordeel bij deze vraag (standaard die van TONE). */
    labels: z.object({ ok: z.string().optional(), warn: z.string().optional(), weak: z.string().optional() }).optional(),
  }),
  result: practiceResult,
});

export const practiceComposeSchema = z.object({
  kind: z.literal("compose"),
  /** De opdracht in één zin ("Bouw de positionering van Van Dijk"). */
  task: z.string().min(1),
  parts: z
    .array(
      z.object({
        id: z.string().min(1),
        /** Object op het podium waar de keuze in schuift. */
        object: z.string().min(1),
        question: z.string().min(1),
        /** Wat de leerling bij deze keuze moet afwegen, in één zin (onder de vraag). */
        hint: z.string().optional(),
        options: z
          .array(
            z.object({
              id: z.string().min(1),
              text: z.string().min(1),
              /** Korte vorm voor op het podium (onder het object). */
              short: z.string().min(1),
              /** ok: goed onderbouwd in deze casus; warn: kan werken, vraagt extra onderbouwing; weak: nog te algemeen. */
              tone: z.enum(["ok", "warn", "weak"]),
              /** Het effect van deze keuze (niet alleen het oordeel). */
              why: z.string().min(1),
            }),
          )
          .min(2)
          .max(4),
      }),
    )
    .min(1)
    .max(5),
  result: z.object({
    object: z.string().min(1),
    /** Zin met {onderdeel-id} als plekken voor de keuzes. */
    template: z.string().min(1),
    /** Feedback als alle keuzes sterk zijn, en als er een zwakke tussen zit. */
    strong: z.string().min(1),
    weak: z.string().min(1),
    /** Wat de leerling na deze oefening nog moet controleren (een goede zin is nog geen gevalideerde strategie). */
    verify: z.string().optional(),
  }),
  /** Bewaar de keuzes in deze browser onder deze sleutel (voor een latere kaart in de les). */
  store: z.string().optional(),
});
/**
 * Zelf formuleren (masterrework 28-11-2026): de leerling beschrijft een eigen situatie in een paar
 * velden (bijvoorbeeld een probleemkaart). Geen goed of fout antwoord; wel feedback per veld op wat
 * meetbaar of concreet genoeg is. Het resultaat is een kaart die je bewaart (in deze browser) en
 * downloadt. Niets wordt naar een server gestuurd.
 */
export const practiceDefineSchema = z.object({
  kind: z.literal("define"),
  task: z.string().min(1),
  /** Kop van de kaart die de leerling maakt ("Mijn probleemkaart"). */
  title: z.string().min(1),
  /** Object op het podium dat de kaart wordt. */
  object: z.string().min(1),
  fields: z
    .array(
      z.object({
        id: z.string().min(1),
        /** Korte naam op de kaart ("Taak"). */
        label: z.string().min(1),
        question: z.string().min(1),
        hint: z.string().optional(),
        placeholder: z.string().optional(),
        /** Object dat oplicht als dit veld ingevuld is. */
        object: z.string().optional(),
        /** Waar de feedback op let: concreet (tekst), hoe vaak (frequentie), meetbaar (getal), of open (wat je nog niet weet). */
        check: z.enum(["concrete", "frequency", "measure", "open"]).default("concrete"),
      }),
    )
    .min(2)
    .max(6),
  /** Een uitgewerkt voorbeeld uit de les, per veld; de leerling kan het naast de eigen kaart leggen. */
  sample: z.object({ name: z.string().min(1), values: z.record(z.string(), z.string()) }).optional(),
  /** Wat de leerling hierna nog moet doen (een kaart is nog geen meting). */
  verify: z.string().optional(),
  /** Bewaar de kaart in deze browser onder deze sleutel. */
  store: z.string().min(1),
});
export const practiceSchema = z.discriminatedUnion("kind", [practiceComposeSchema, practiceCompareSchema, practiceClassifySchema, practiceDefineSchema]);
export type PracticeDefine = z.infer<typeof practiceDefineSchema>;
export type Practice = z.infer<typeof practiceSchema>;
export type PracticeCompose = z.infer<typeof practiceComposeSchema>;
export type PracticeCompare = z.infer<typeof practiceCompareSchema>;
export type PracticeClassify = z.infer<typeof practiceClassifySchema>;

export const stepDefSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  /** Soort stap, voor het kompas: Probleem, Techniek, Voorbeeld, Check, Samenvatting. */
  badge: z.enum(["probleem", "idee", "techniek", "voorbeeld", "check", "samenvatting"]).default("idee"),
  /** Alinea's uitleg. Kort: de scène vertelt het meeste. */
  body: z.array(z.string()).min(1),
  callout: z.object({ title: z.string(), body: z.string() }).optional(),
  /** Wat er in deze stap bijkomt of verandert. */
  changes: z.array(z.string()).default([]),
  metrics: z.array(metricSchema).default([]),
  timeline: z.array(timelineEventSchema).default([]),
  /** Optionele keuze ná de tijdlijn van de stap. */
  choice: choiceSchema.optional(),
  /** Tekstalternatief voor wie de animatie niet ziet. */
  alt: z.string().min(1),
  /** Korte naam voor de stappenbalk. Zonder: de titel. */
  short: z.string().optional(),
  /** Het leerdoel waar deze stap aan werkt (één zin, bovenaan het paneel). */
  goal: z.string().optional(),
  /** Eigen kijkwijzer: wat je op het podium moet zien. Zonder: afgeleid uit de tijdlijn. */
  guide: z.array(z.string()).optional(),
  /** Een interactieve podiumkaart naast het diagram (id uit het register in components/learn/exhibits). */
  exhibit: z.string().optional(),
  /** Een voorbeeldkaart als data (zie stepExampleSchema). Een `exhibit` gaat voor. */
  example: stepExampleSchema.optional(),
  /** Oefening op het podium; de stap wordt dan één opdracht (geen kaart, geen kijkwijzer-ondertitel). */
  practice: practiceSchema.optional(),
  /** Walkthrough: wat je in deze stap gaat zien, in één zin (bovenaan het podium, onder de titel). */
  lead: z.string().optional(),
  /**
   * Openingsdia van de stap (feedback 30-11-2026: "begin met het probleem, goed uitgelegd"): één tot drie
   * alinea's lopende tekst die de lezer leest vóór het model begint. Bij de eerste stap valt de speler
   * terug op de eerste alinea's van `body`.
   */
  intro: z.array(z.string().min(1)).max(3).optional(),
  /** Walkthrough: wat je meeneemt, in één zin; verschijnt pas als de stap uitgespeeld is. */
  takeaway: z.string().optional(),
  /** Bij "Dit neem je mee": één tot drie zinnen die uitleggen waarom het ertoe doet en hoe je het toepast. */
  takeawayNote: z.string().optional(),
  /** Paneel tijdens een oefening: korte inzichten ("Het inzicht", "Let op") in plaats van de hele uitleg. */
  insights: z.array(z.object({ label: z.string().min(1), text: z.string().min(1) })).max(3).optional(),
  /** Canvasweergave: het object waar de podiumkaart met een lijntje aan vastzit. */
  anchor: z.string().optional(),
  /** Canvasweergave: per zin van de kijkwijzer het object dat dat nummer krijgt ("" = geen). */
  marks: z.array(z.string()).optional(),
  /** Objectinspector: wat een object in déze stap doet, per object-id. */
  roles: z.record(z.string(), z.string()).optional(),
  /** Canvasweergave: eerst voorspellen, dan het voorbeeld zien (predict, then reveal). */
  predict: z
    .object({
      prompt: z.string().min(1),
      options: z.array(z.object({ id: z.string().min(1), label: z.string().min(1) })).min(2).max(4),
      answer: z.string().min(1),
      /** Wat het voorbeeld laat zien, in één of twee zinnen; staat er na de keuze. */
      explain: z.string().min(1),
    })
    .optional(),
  /** Verdieping: ingeklapt onder de uitleg (techniek, uitzonderingen, bronnen). */
  more: z.object({ title: z.string(), body: z.array(z.string()).min(1) }).optional(),
  /**
   * De les op het podium (masterrework 28-11-2026): de stap als een reeks leermomenten. Elk moment
   * hoort bij één object, verschijnt naast dat object, en blijft staan tot de leerling verder gaat.
   * `say` is de uitleg (één of twee korte zinnen), `lines` het concrete materiaal (citaat, meting,
   * definitie). De kijkwijzer en de nummers volgen hieruit.
   */
  story: z
    .array(
      z.object({
        say: z.string().min(1),
        at: z.string().optional(),
        lines: z.array(z.string().min(1)).max(4).optional(),
        /** Soort materiaal, in woorden bij de tekst (niet alleen kleur). */
        tag: z.enum(["voorbeeld", "definitie", "let-op", "vraag", "meting"]).optional(),
        /** Gezet door buildScene: het begin van dit moment op de tijdlijn (ms); daar wacht de speler. */
        t: z.number().min(0).optional(),
        /**
         * Werkplek (Visual Storytelling 2.0, 01-12-2026): dit moment speelt op de werkplek van de scène in
         * plaats van op het diagram. Een stap met werkplekmomenten toont de werkplek; de rest van de les
         * (opening, "Dit neem je mee", werkstuk, oefeningen) blijft hetzelfde.
         */
        wp: wpBeatSchema.optional(),
      }),
    )
    .max(6)
    .optional(),
});
export type StepDef = z.infer<typeof stepDefSchema>;
export type StoryBeat = NonNullable<StepDef["story"]>[number];

/**
 * Werkstuk (feedback 29-11-2026): één bestand dat de les stap voor stap opbouwt, zoals een prompt,
 * een dienstenpagina, een workflow of een plan. Per stap staat de volledige versie na die stap.
 * Nieuw en gewijzigd zijn gemarkeerd; `**zo**` in een regel zet een kernbegrip vet.
 * Het werkstuk verschijnt aan het eind van een stap naast het object waar het bij hoort.
 */
export const workLineSchema = z.object({
  text: z.string().min(1),
  /** new: in deze stap toegevoegd; changed: in deze stap aangepast (`was` = de oude tekst); key: kernonderdeel. */
  mark: z.enum(["new", "changed", "key"]).optional(),
  was: z.string().min(1).optional(),
  /** Een kopje in het document (bijvoorbeeld "Rol", "Context", "Opdracht"). */
  head: z.boolean().optional(),
});
export const workSchema = z.object({
  /** Wat je opbouwt, concreet: "Prompt voor de offertemail van Studio Noord". */
  title: z.string().min(1),
  /** Bestandsnaam of soort, voor de kop: "prompt.txt", "dienstenpagina.md", "workflow". */
  name: z.string().min(1),
  kind: z.enum(["prompt", "content", "plan", "workflow", "checklist", "message", "data"]).default("prompt"),
  versions: z
    .array(
      z.object({
        /** Id van de stap waarna deze versie geldt. */
        step: z.string().min(1),
        /** Object op het podium dat het werkstuk in deze stap raakt (wordt uitgelicht). */
        at: z.string().optional(),
        /** Wat er veranderde en waarom, in één zin. */
        say: z.string().min(1).max(200),
        lines: z.array(workLineSchema).min(1).max(20),
      }),
    )
    .min(1)
    .max(10),
});
export type Work = z.infer<typeof workSchema>;
export type WorkInput = z.input<typeof workSchema>;
export type WorkVersion = Work["versions"][number];

export const sceneDefSchema = z
  .object({
    id: z.string().min(1),
    title: z.string().min(1),
    objects: z.array(objectDefSchema).min(1),
    connections: z.array(connectionDefSchema).default([]),
    steps: z.array(stepDefSchema).min(1),
    /** Wat je na afloop kunt. Vinkt af bij de samenvattingsstap. */
    outcomes: z.array(z.string()).default([]),
    /** Het doel in één zin, linksboven op het podium. Zonder: de eerste uitkomst. */
    objective: z.string().min(1).optional(),
    /** Ondertitels: alleen bij een actieve toestand (standaard) of altijd. */
    subs: z.enum(["active", "all"]).default("active"),
    /** Lay-outuitzonderingen: paren die bewust dezelfde plek delen omdat ze elkaar afwisselen. */
    layout: z.object({ allowOverlap: z.array(z.tuple([z.string(), z.string()])).default([]), /** Gezet door toDiagram: de scène staat al als diagram (overleeft serialisatie naar de browser). */ diagram: z.boolean().optional(), /** Vaste diagramindeling per object: [kolom, rij]. Zonder: toDiagram leidt hem af. */ grid: z.record(z.string(), z.tuple([z.number().int().min(0), z.number().int().min(0)])).optional() }).default({ allowOverlap: [] }),
    /** Bronnen waarop de uitleg in de scène leunt, met controledatum. */
    sources: z.array(z.object({ title: z.string(), url: z.string().url(), accessed: z.string(), note: z.string().optional() })).default([]),
    version: z.number().int().positive().default(1),
    reviewedAt: z.string().optional(),
    /** Een label op het podium dat zegt wat voor model dit is ("Vereenvoudigd model"). */
    model: z.string().optional(),
    /**
     * Hoe de les eindigt. "inline" (standaard sinds 27-11-2026): de laatste scènestap ís de
     * afronding, met recap en vervolg in het paneel. "dialog": een extra stap met afrondvenster.
     */
    ending: z.enum(["dialog", "inline"]).default("inline"),
    /**
     * Indeling van het podium. "stack": model met de kaart eronder. "canvas": het model over de volle
     * hoogte, de kaart ernaast met een lijntje aan haar object, genummerde markeringen en focus per stap.
     * Standaard "canvas" sinds 27-11-2026 (doorgevoerd na de GEO-referentieles).
     */
    presentation: z.enum(["stack", "canvas"]).default("canvas"),
    /**
     * Walkthrough (28-11-2026): de les wordt op het podium verteld. Bovenaan de stap: titel en wat je
     * gaat zien; daarna de beweging; daarna het inzicht met "Bekijk opnieuw" en "Volgende stap". Het
     * paneel rechts is een verdieping die je zelf opent. Eerst in twee referentielessen.
     */
    walkthrough: z.boolean().default(true),
    /**
     * Tempo (masterrework 28-11-2026): "user" laat elk leermoment staan tot de leerling verder gaat;
     * "auto" gaat door na een leestijd. Eerst in de referentieles.
     */
    pace: z.enum(["auto", "user"]).default("user"),
    /**
     * Opening van de les (rework 4.0): een rustige staat op het podium vóór de eerste beweging.
     * Geeft de directe context (niet het kader van de cursus, niet de vraag van stap 1).
     */
    /** Het werkstuk van de les (zie workSchema); gekoppeld vanuit src/content/work. */
    /** Werkplek (Visual Storytelling 2.0): bureaus en documenten voor de stappen met werkplekmomenten. */
    workplace: workplaceSchema.optional(),
    work: workSchema.optional(),
    opening: z
      .object({
        /** Waar de les over gaat, in één zin. */
        about: z.string().min(1),
        /** Waarom dit belangrijk is, en waarom deze les nu komt. */
        why: z.string().min(1).optional(),
        learn: z.array(z.string().min(1)).min(1).max(4),
        /** Wat de cursist zelf doet. */
        doing: z.string().min(1).optional(),
        /** Wat de cursist meeneemt naar de volgende les. */
        takeaway: z.string().min(1).optional(),
      })
      .optional(),
  })
  .superRefine((scene, ctx) => {
    const ids = new Set(scene.objects.map((o) => o.id));
    const conns = new Set(scene.connections.map((c) => c.id));
    for (const c of scene.connections) {
      if (!ids.has(c.from) || !ids.has(c.to)) ctx.addIssue({ code: "custom", message: `verbinding ${c.id} wijst naar een onbekend object` });
    }
    scene.steps.forEach((s, i) => {
      const events = [...s.timeline, ...(s.choice?.options.flatMap((o) => o.timeline) ?? [])];
      for (const e of events) {
        if (e.action === "focus") {
          for (const id of e.on) if (!ids.has(id)) ctx.addIssue({ code: "custom", message: `stap ${i + 1}: camera focust op onbekend object ${id}` });
        } else if (e.action === "draw" || e.action === "undraw" || e.action === "travel") {
          if (!conns.has(e.target)) ctx.addIssue({ code: "custom", message: `stap ${i + 1}: ${e.action} op onbekende verbinding ${e.target}` });
        } else if (!ids.has(e.target)) {
          ctx.addIssue({ code: "custom", message: `stap ${i + 1}: ${e.action} op onbekend object ${e.target}` });
        }
      }
      const pr = s.practice;
      if (pr?.kind === "classify") {
        const cats = new Set(pr.categories.map((c) => c.id));
        for (const o of [pr.target, pr.resultObject, ...pr.categories.map((c) => c.object)]) if (o && !ids.has(o)) ctx.addIssue({ code: "custom", message: `stap ${i + 1}: indeling wijst naar onbekend object ${o}` });
        for (const it of pr.items) if (!cats.has(it.answer)) ctx.addIssue({ code: "custom", message: `stap ${i + 1}: ${it.id} heeft een antwoord dat geen categorie is` });
      } else if (pr?.kind === "compare") {
        if (!ids.has(pr.subject) || !ids.has(pr.against)) ctx.addIssue({ code: "custom", message: `stap ${i + 1}: vergelijking wijst naar een onbekend object` });
        for (const c of pr.candidates) if (c.seen.length !== pr.rivals.length) ctx.addIssue({ code: "custom", message: `stap ${i + 1}: uitspraak ${c.id} heeft niet voor elke tegenpartij een oordeel` });
      } else if (pr?.kind === "define") {
        for (const o of [pr.object, ...pr.fields.map((f) => f.object)]) if (o && !ids.has(o)) ctx.addIssue({ code: "custom", message: `stap ${i + 1}: kaart wijst naar onbekend object ${o}` });
      } else if (pr) {
        for (const p of pr.parts) if (!ids.has(p.object)) ctx.addIssue({ code: "custom", message: `stap ${i + 1}: oefening wijst naar onbekend object ${p.object}` });
        if (!ids.has(pr.result.object)) ctx.addIssue({ code: "custom", message: `stap ${i + 1}: oefening heeft onbekend resultaatobject ${pr.result.object}` });
        for (const p of pr.parts) if (!pr.result.template.includes(`{${p.id}}`)) ctx.addIssue({ code: "custom", message: `stap ${i + 1}: de zin mist de plek {${p.id}}` });
      }
      for (const b of s.story ?? []) if (b.at && !ids.has(b.at)) ctx.addIssue({ code: "custom", message: `stap ${i + 1}: leermoment hoort bij onbekend object ${b.at}` });
      const ex = s.example;
      if (ex?.at && !ids.has(ex.at)) ctx.addIssue({ code: "custom", message: `stap ${i + 1}: voorbeeld hangt aan onbekend object ${ex.at}` });
      if (ex?.kind === "doc") for (const h of ex.highlight) if (h >= ex.lines.length) ctx.addIssue({ code: "custom", message: `stap ${i + 1}: voorbeeld markeert regel ${h}, die bestaat niet` });
      if (ex?.kind === "table" && ex.head && ex.rows.some((r) => r.length !== ex.head!.length)) ctx.addIssue({ code: "custom", message: `stap ${i + 1}: tabelrij met een ander aantal kolommen dan de kop` });
    });
  });
export type SceneDef = z.infer<typeof sceneDefSchema>;
export type SceneInput = z.input<typeof sceneDefSchema>;

/** Valideert en vult standaardwaarden in. Gooit bij een fout, met de reden. */
export function defineScene(input: SceneInput): SceneDef {
  const result = sceneDefSchema.safeParse(input);
  if (!result.success) {
    throw new Error(`Scène "${input.id}" is ongeldig:\n${result.error.issues.map((i) => `  - ${i.path.join(".")}: ${i.message}`).join("\n")}`);
  }
  return result.data;
}

/** Toestand van één object op een moment in de tijd. */
export type ObjectState = {
  x: number;
  y: number;
  z: number;
  opacity: number;
  scale: number;
  lift: number;
  highlight: number;
  pulse: number;
  status: "idle" | "busy" | "ok" | "warn" | "error" | "waiting";
};

export type ConnectionState = { drawn: number; active: number };

export type Particle = { id: string; connection: string; progress: number; tone: "request" | "response" | "data" | "ok" | "error" | "event"; direction: "forward" | "back" };

export type CameraState = { cx: number; cy: number; w: number; /** Hoogte van het kader; de camera verbreedt zodat ook die past. */ h?: number; /** Past het kader niet (leesbaarheid), houd dan de linkerrand vast in plaats van het midden (canvas met een kaart rechts). */ left?: boolean; /** Alleen voor dit kader een lagere minimale schaal dan de leesbaarheid (vertelkaart naast een breed model op een smalle laptop). */ minScale?: number };

export type SceneState = {
  objects: Record<string, ObjectState>;
  connections: Record<string, ConnectionState>;
  particles: Particle[];
  camera: CameraState | null;
};
