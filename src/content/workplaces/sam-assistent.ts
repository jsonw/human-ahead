import type { input } from "zod";
import type { workplaceSchema } from "@/engine/workplace/types";

/**
 * Werkplek bij cursus 2, "We bouwen een bedrijfsassistent", stap 5 (storyboard B uit
 * docs/human-ahead/visual-storytelling-2/11). Een klant stelt een vraag, de assistent van Sam zoekt in
 * zijn kennis en schrijft een concept, en de leerling beslist wat er met het concept gebeurt.
 * Namen en details zijn verzonnen.
 */
export const samAssistentWerkplek: input<typeof workplaceSchema> = {
  id: "sam-assistent",
  company: "Het bedrijf van Sam",
  stations: [
    {
      id: "klant",
      name: "Mevr. Peters",
      role: "klant, winkelpand",
      hue: "peach",
      app: "Mail",
      docs: [{ kind: "lines", id: "vraag", title: "Testvraag", tone: "sky", rows: ["Van: Mevr. Peters, winkelpand", "Kunnen jullie volgende week", "beginnen met de verbouwing?"] }],
    },
    {
      id: "assistent",
      name: "Assistent",
      role: "schrijft concepten voor Sam",
      hue: "lavender",
      figure: "none",
      app: "Project: klantcommunicatie",
      split: 140,
      docs: [
        { kind: "lines", id: "kennis", title: "Kennis", tone: "mint", rows: ["Opmeten: di 9u", "Geen garanties", "Kort, je-vorm", "Antwoord eerst"] },
        {
          kind: "fields",
          id: "concept",
          title: "Concept",
          rows: [
            { label: "Antwoord", value: "Volgende week kan" },
            { label: "Planning", value: "Di 9 uur opmeten" },
            { label: "Toezegging", value: "Winkel blijft open" },
            { label: "Aangenomen:", value: "start in de winkel" },
          ],
        },
      ],
    },
    {
      id: "sam",
      name: "Sam",
      role: "eigenaar, beslist",
      hue: "sky",
      app: "Mail",
      pile: "concepten",
      docs: [{ kind: "inbox", id: "controle", title: "Te controleren", tone: "lemon", rows: [{ from: "Assistent, concept", text: "Mail aan Mevr. Peters: volgende week" }] }],
    },
  ],
};
