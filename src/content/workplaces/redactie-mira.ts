import type { input } from "zod";
import type { workplaceSchema } from "@/engine/workplace/types";

/**
 * Werkplek bij cursus 5, "Menselijke redactie en factcheck", stap 5 ("Mira: drie rondes op één
 * concept"). Mira leest het AI-concept in drie rondes en zet wat klopt in haar eigen stuk; voor het
 * cijfer zonder bron kiest de leerling: het model om de bron vragen, of zelf zoeken. Namen, het
 * onderzoek en de cijfers zijn verzonnen voorbeelden.
 */
export const redactieMiraWerkplek: input<typeof workplaceSchema> = {
  id: "redactie-mira",
  company: "De praktijk van Mira",
  stations: [
    {
      id: "assistent",
      name: "AI-assistent",
      role: "schreef het concept",
      hue: "lavender",
      figure: "none",
      app: "Chat",
      docs: [{ kind: "reply", id: "antwoord", title: "Mira vraagt: welke bron?", tone: "lavender", text: "Dat komt uit een onderzoek onder 1.200 managers uit 2023.", source: "Zelf geopend: nee" }],
    },
    {
      id: "mira",
      name: "Mira",
      role: "coach, redigeert",
      hue: "peach",
      app: "Redactie: artikel",
      pile: "concepten",
      split: 150,
      docs: [
        { kind: "lines", id: "concept", title: "AI-concept", tone: "lavender", rows: ["Belangrijke stap", "60% onvoorbereid", "Het is belangrijk", "Stop met zelf doen"] },
        {
          kind: "fields",
          id: "stuk",
          title: "Jouw stuk",
          tone: "peach",
          rows: [
            { label: "Bovenaan: de kern", value: "Stop met zelf doen" },
            { label: "Opening", value: "Cliënt na 3 maanden" },
            { label: "Wie dit herkent", value: "Bijna elke cliënt" },
          ],
        },
      ],
    },
    {
      id: "bron",
      name: "Zelf zoeken",
      role: "Mira zoekt de bron op",
      hue: "mint",
      figure: "none",
      app: "Zoeken",
      docs: [
        {
          kind: "fields",
          id: "zoek",
          title: "Waar komt dit cijfer vandaan?",
          tone: "mint",
          rows: [
            { label: "Zoekterm", value: "60% managers onvoorbereid" },
            { label: "Gezocht", value: "Vijf minuten, drie zoektermen" },
            { label: "Gevonden", value: "Geen onderzoek dat dit zegt" },
          ],
        },
      ],
    },
  ],
};
