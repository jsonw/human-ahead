import type { input } from "zod";
import type { workplaceSchema } from "@/engine/workplace/types";

/**
 * Werkplek bij cursus 3, "Van gemiddelde dienstenpagina naar sterke bronpagina" (Visual Storytelling
 * 2.0, 01-12-2026), stap 1 (de vraag en de tweeminutentest) en stap 2 (het antwoordblok uit eigen
 * kernpunten). Sam van Studio Noord leest zijn aanvraagmails, meet de huidige pagina door en laat een
 * taalmodel alleen uit zijn kernpunten schrijven. Klanten, kernpunten en zinnen zijn verzonnen.
 */
export const studioNoordPaginaWerkplek: input<typeof workplaceSchema> = {
  id: "studio-noord-pagina",
  company: "Studio Noord",
  stations: [
    {
      id: "sam",
      name: "Sam",
      role: "eigenaar, herschrijft",
      hue: "sky",
      app: "Mail",
      pile: "aanvragen",
      split: 180,
      docs: [
        {
          kind: "inbox",
          id: "mails",
          title: "Aanvraagmails",
          tone: "sky",
          rows: [
            { from: "Accountant, 6 plekken", text: "Wat kost herinrichten?" },
            { from: "Notaris, 10 plekken", text: "Houden we onze bureaus?" },
            { from: "Reisbureau, 4 plekken", text: "Kosten, met onze stoelen?" },
          ],
        },
        { kind: "reply", id: "kop", title: "Nieuwe hoofdkop", tone: "mint", text: "Wat kost het om een klein kantoor opnieuw in te richten?", source: "Uit de mails" },
      ],
    },
    {
      id: "pagina",
      name: "Dienstenpagina",
      role: "Kantoorinrichting, nu",
      hue: "peach",
      figure: "none",
      app: "Website Studio Noord",
      split: 170,
      docs: [
        { kind: "lines", id: "oud", title: "Huidige pagina", tone: "peach", rows: ["Kantoorinrichting", "Onze visie", "Onze diensten", "Zes foto's"] },
        {
          kind: "fields",
          id: "test",
          title: "Tweeminutentest",
          rows: [
            { label: "Herkenbare vraag?", value: "Nee" },
            { label: "Antwoord bovenaan?", value: "Nee" },
            { label: "Kop klopt los?", value: "Nee" },
          ],
        },
      ],
    },
    {
      id: "model",
      name: "Taalmodel",
      role: "schrijft uit de kernpunten",
      hue: "lavender",
      figure: "none",
      app: "Chat met een taalmodel",
      split: 160,
      docs: [
        { kind: "lines", id: "kernpunten", title: "Prompt: kernpunten", tone: "mint", rows: ["Advies: per plek", "Totaal: bandbreedte", "Hergebruik: helft", "Voeg niets toe"] },
        {
          kind: "fields",
          id: "blok",
          title: "Antwoordblok",
          rows: [
            { label: "Zin 1, antwoord", value: "Advies per werkplek" },
            { label: "Zin 2, totaal", value: "Binnen bandbreedte" },
            { label: "Zin 3, hergebruik", value: "Helft blijft staan" },
            { label: "Zin 4", value: "10 jaar ervaring" },
          ],
        },
      ],
    },
  ],
};
