import { z } from "zod";

/**
 * Werkplek (Visual Storytelling 2.0, 01-12-2026): een tweede beeldvorm naast het diagram.
 *
 * Waar het diagram laat zien hoe iets in elkaar zit, laat de werkplek het werk zelf zien: mensen aan
 * een bureau, echte documenten, en een vaste set werkwoorden (dragen, schrijven, lezen, markeren,
 * stapelen, tellen) die elk één betekenis hebben (docs/human-ahead/visual-storytelling-2/10).
 *
 * Een werkplek is data: bureaus met documenten (de set), en per leermoment een paar werkwoorden. De
 * toestand is een zuivere functie van (momenten, moment, tijd, keuzes), net als de tijdlijn van het
 * diagram; springen, terugbladeren en "Nog eens" geven daardoor altijd exact hetzelfde beeld.
 */

export const WP_HUES = ["sky", "mint", "lavender", "lemon", "rose", "peach"] as const;
export type WpHue = (typeof WP_HUES)[number];
const hue = z.enum(WP_HUES);
const tone = z.enum([...WP_HUES, "paper"]).default("paper");

/** Een document op het scherm van een bureau. Vijf vormen die elk bedrijf kent. */
export const wpDocSchema = z.discriminatedUnion("kind", [
  /** Een bron: gewone regels tekst (een mail, een notitie). Regels kunnen worden gedragen. */
  z.object({ kind: z.literal("lines"), id: z.string(), title: z.string(), tone, rows: z.array(z.string().min(1)).min(1).max(4) }),
  /** Een formulier met velden die worden ingevuld (overtypen). `value` is wat er wordt getypt. */
  z.object({ kind: z.literal("fields"), id: z.string(), title: z.string(), tone, rows: z.array(z.object({ label: z.string(), value: z.string() })).min(1).max(4) }),
  /** Een lijst met artikel en aantal (bestelling, factuur): om regel voor regel te vergelijken. */
  z.object({ kind: z.literal("table"), id: z.string(), title: z.string(), tone, rows: z.array(z.object({ label: z.string(), value: z.string() })).min(1).max(4) }),
  /** Binnenkomende berichten die zich opstapelen. */
  z.object({ kind: z.literal("inbox"), id: z.string(), title: z.string(), tone, rows: z.array(z.object({ from: z.string(), text: z.string() })).min(1).max(4) }),
  /** Een antwoord dat wordt getypt; met een teller als hetzelfde antwoord steeds terugkomt, en optioneel een bron eronder. */
  z.object({ kind: z.literal("reply"), id: z.string(), title: z.string(), tone, text: z.string(), counter: z.string().optional(), source: z.string().optional() }),
]);
export type WpDoc = z.infer<typeof wpDocSchema>;

export const wpStationSchema = z.object({
  id: z.string(),
  name: z.string(),
  /** Wat deze persoon doet, in een paar woorden ("offertes maken"). */
  role: z.string(),
  hue,
  /** Titel op het scherm ("Mail en offertes"). */
  app: z.string(),
  /** Wat er op het bureau ligt ("aanvragen"). */
  pile: z.string().optional(),
  docs: z.array(wpDocSchema).min(1).max(2),
  /** Een persoon achter het bureau, of geen (een programma, zoals een assistent). */
  figure: z.enum(["person", "none"]).default("person"),
  /** Bij twee documenten: de breedte van het linker document (de rest is voor het rechter). */
  split: z.number().min(110).max(230).optional(),
  /** Meetweek (werkwoord "tellen"): keer per week, minuten per keer, wat er misging. Voorbeeldcijfers. */
  week: z.object({ times: z.number().int().min(0), minutes: z.number().min(0), errors: z.string() }).optional(),
  /** Het bewijs van eerder in één regel (overzicht en telefoon). */
  evidence: z.object({ text: z.string(), tone: hue }).optional(),
});
export type WpStation = z.infer<typeof wpStationSchema>;

export const workplaceSchema = z.object({
  id: z.string(),
  company: z.string(),
  stations: z.array(wpStationSchema).min(1).max(3),
});
export type Workplace = z.infer<typeof workplaceSchema>;

/** Adres van een regel: "document:regel" (vanaf 0). */
const rowRef = z.string().regex(/^[\w-]+:\d+$/);
const at = z.number().min(0).optional();

/** De werkwoorden. Elk met één betekenis en een vaste duur (10-bewegingsregie). */
export const wpVerbSchema = z.discriminatedUnion("v", [
  /** De werkplek verschijnt: mensen, bureaus, stapels. */
  z.object({ v: z.literal("people"), at }),
  /** Een document verschijnt op het scherm. */
  z.object({ v: z.literal("show"), doc: z.string(), at }),
  /** Dragen: een gegeven reist van een bron naar een veld, en wordt daar geschreven. */
  z.object({ v: z.literal("carry"), from: rowRef, to: rowRef, at }),
  /** Schrijven: een veld of een antwoord wordt getypt. Bij een antwoord: `to` is het aantal keer. */
  z.object({ v: z.literal("write"), target: z.string(), to: z.number().int().min(1).max(9).default(1), at }),
  /** Lezen: een leesband gaat regel voor regel over twee documenten tegelijk. `to` is het aantal gelezen regels. */
  z.object({ v: z.literal("scan"), a: z.string(), b: z.string(), to: z.number().int().min(1).max(4), at }),
  /** Markeren: het resultaat van een controle op een regel; met een korte notitie bij het document. */
  z.object({ v: z.literal("mark"), target: rowRef, tone: z.enum(["ok", "warn", "error"]), note: z.string().optional(), at }),
  /** Stapelen: berichten schuiven in de lijst. `to` is het aantal zichtbare berichten. */
  z.object({ v: z.literal("stack"), doc: z.string(), to: z.number().int().min(1).max(4), at }),
  /** Tellen: een week meten; streepjes per keer, een balk voor de tijd. */
  z.object({ v: z.literal("count"), at }),
]);
export type WpVerb = z.infer<typeof wpVerbSchema>;

/** Wat de leerling doet voordat het moment verder kan. */
export const wpWaitSchema = z.discriminatedUnion("kind", [
  /** Aanvinken: de goede set kiezen; elke keuze krijgt uitleg. */
  z.object({ kind: z.literal("check"), prompt: z.string(), hint: z.string().optional(), cta: z.string().optional(), options: z.array(z.object({ id: z.string(), label: z.string(), right: z.boolean(), why: z.string() })).min(2).max(5) }),
  /**
   * Kiezen. Met `station` kies je een bureau: dat blijft scherp, de andere wijken. Zonder `station`
   * kies je een handeling (versturen, doorsturen). Elke keuze krijgt uitleg en kan een eigen gevolg
   * afspelen (`do`), eventueel aan een ander bureau (`focus`). Opnieuw kiezen speelt het andere gevolg.
   */
  z.object({
    kind: z.literal("pick"),
    prompt: z.string(),
    options: z
      .array(
        z.object({
          station: z.string().optional(),
          label: z.string(),
          verdict: z.string(),
          /** Toon van het oordeel: goed, twijfel of niet doen. */
          tone: z.enum(["ok", "warn", "error"]).optional(),
          text: z.string(),
          do: z.array(wpVerbSchema).default([]),
          focus: z.string().optional(),
        }),
      )
      .min(2)
      .max(3),
  }),
]);
export type WpWait = z.infer<typeof wpWaitSchema>;

/** Het werkplekdeel van een leermoment. */
export const wpBeatSchema = z.object({
  /** Waar het om gaat: één bureau (ingezoomd) of het overzicht van alle taken. */
  focus: z.string(),
  do: z.array(wpVerbSchema).default([]),
  wait: wpWaitSchema.optional(),
});
export type WpBeat = z.infer<typeof wpBeatSchema>;
export type WpBeatInput = z.input<typeof wpBeatSchema>;
