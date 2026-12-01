import type { input } from "zod";
import type { workplaceSchema } from "@/engine/workplace/types";

/**
 * Werkplek bij cursus 1, "Bedrijfsvoering, administratie en onderzoek", stap 3 en 4 (Visual
 * Storytelling 2.0, 01-12-2026). Het kantoor van Van Dijk Installatie: de assistent maakt een werkbon
 * uit een spraakbericht (lezen kan, wat ontbreekt blijft leeg), en de koppeling van facturen aan
 * betalingen gaat mis op vijf cent (narekenen hoort bij het boekhoudpakket). Namen, leveranciers en
 * bedragen zijn verzonnen voorbeelden.
 */
export const vanDijkKantoorWerkplek: input<typeof workplaceSchema> = {
  id: "van-dijk-kantoor",
  company: "Van Dijk Installatie",
  stations: [
    {
      id: "werkbon",
      name: "Assistent",
      role: "maakt werkbonnen",
      hue: "lavender",
      figure: "none",
      app: "Werkbon uit spraakbericht",
      split: 136,
      docs: [
        { kind: "lines", id: "bericht", title: "Spraakbericht", tone: "sky", rows: ["Bakker, Leusden", "Ketel vervangen", "HR 28, denk ik", "Klant was weg"] },
        {
          kind: "fields",
          id: "werkbon",
          title: "Werkbon 2026-0412",
          rows: [
            { label: "Klant", value: "Fam. Bakker, Leusden" },
            { label: "Werk", value: "Cv-ketel vervangen" },
            { label: "Ketel", value: "HR 28 [controleer]" },
            { label: "Handtekening", value: "(leeg)" },
          ],
        },
      ],
    },
    {
      id: "kantoor",
      name: "Kantoormedewerker",
      role: "leest koppelingen na",
      hue: "sky",
      app: "Koppelingen van de assistent",
      pile: "facturen",
      split: 160,
      docs: [
        { kind: "table", id: "facturen", title: "Inkoopfacturen", tone: "lavender", rows: [{ label: "Brink, okt", value: "1.248,50" }, { label: "Sanitair Oost", value: "612,00" }, { label: "Warmtelink", value: "310,00" }, { label: "Brink, nov", value: "845,20" }] },
        { kind: "table", id: "bank", title: "Bankafschrift", tone: "mint", rows: [{ label: "Brink", value: "1.248,50" }, { label: "Sanitair Oost", value: "612,00" }, { label: "Warmtelink", value: "310,00" }, { label: "Technoparts", value: "845,25" }] },
      ],
    },
    {
      id: "pakket",
      name: "Boekhoudpakket",
      role: "rekent exact",
      hue: "mint",
      figure: "none",
      app: "Afletteren",
      docs: [
        {
          kind: "table",
          id: "gekoppeld",
          title: "Factuur gekoppeld aan betaling?",
          tone: "mint",
          rows: [
            { label: "Brink, € 1.248,50", value: "ja" },
            { label: "Sanitair Oost, € 612,00", value: "ja" },
            { label: "Warmtelink, € 310,00", value: "ja" },
            { label: "Brink, € 845,20", value: "open" },
          ],
        },
      ],
    },
  ],
};
