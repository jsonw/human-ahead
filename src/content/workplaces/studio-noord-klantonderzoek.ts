import type { input } from "zod";
import type { workplaceSchema } from "@/engine/workplace/types";

/**
 * Werkplek bij cursus 4, "Onderzoek je eigen klanten", stap "citaten" en "tellen" (Visual
 * Storytelling 2.0, 01-12-2026). Het model heeft de uitingen van Studio Noord geclassificeerd; Sam legt
 * een citaat naast de bron, en daarna worden de thema's op twee manieren gesorteerd. Namen, uitingen
 * en cijfers zijn verzonnen voorbeelden.
 */
export const studioNoordKlantonderzoekWerkplek: input<typeof workplaceSchema> = {
  id: "studio-noord-klantonderzoek",
  company: "Studio Noord",
  stations: [
    {
      id: "model",
      name: "AI-tool",
      role: "classificeert de uitingen",
      hue: "lavender",
      figure: "none",
      app: "Review mining",
      docs: [
        {
          kind: "lines",
          id: "tabel",
          title: "Tabel van het model",
          tone: "lavender",
          rows: ["1 kosten: 'vloer kwam er later nog bij'", "2 kosten: 'De kosten waren onduidelijk'", "3 voor wie: 'alleen voor grote kantoren'", "4 ontwerp: 'Mooi ontwerp'"],
        },
      ],
    },
    {
      id: "sam",
      name: "Sam",
      role: "eigenaar, controleert",
      hue: "sky",
      app: "Bronbestand en tabel",
      pile: "uitingen",
      docs: [
        { kind: "lines", id: "bron", title: "uitingen.txt", tone: "mint", rows: ["2 april, mail", "'Ik wist niet wat", "het uiteindelijk", "zou kosten.'"] },
        { kind: "lines", id: "rij2", title: "Tabel, rij 2", tone: "lavender", rows: ["kosten, negatief", "'De kosten waren", "onduidelijk.'"] },
      ],
    },
    {
      id: "telling",
      name: "Spreadsheet",
      role: "telt per thema",
      hue: "mint",
      figure: "none",
      app: "Telling per thema",
      docs: [
        { kind: "table", id: "aantal", title: "Op aantal", tone: "sky", rows: [{ label: "ontwerp", value: "14" }, { label: "kosten", value: "11" }, { label: "planning", value: "6" }, { label: "voor wie", value: "3" }] },
        { kind: "table", id: "negatief", title: "Aandeel negatief", tone: "rose", rows: [{ label: "voor wie", value: "100%" }, { label: "kosten", value: "91%" }, { label: "planning", value: "50%" }, { label: "ontwerp", value: "7%" }] },
      ],
    },
  ],
};
