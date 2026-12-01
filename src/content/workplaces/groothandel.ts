import type { input } from "zod";
import type { workplaceSchema } from "@/engine/workplace/types";

/**
 * Werkplek van de groothandel uit cursus 9, les 1 ("Eerst het probleem, dan de tool"), Visual
 * Storytelling 2.0 (01-12-2026). Drie collega's, drie soorten terugkerend werk: overtypen,
 * vergelijken en dezelfde vraag beantwoorden. Namen, artikelen en cijfers zijn verzonnen.
 */
export const groothandelWerkplek: input<typeof workplaceSchema> = {
  id: "groothandel",
  company: "De groothandel",
  stations: [
    {
      id: "binnendienst",
      name: "Anouk",
      role: "binnendienst",
      hue: "lavender",
      app: "Mail en offertesysteem",
      pile: "aanvragen",
      docs: [
        { kind: "lines", id: "mail", title: "Mail: aanvraag", tone: "sky", rows: ["Bouwbedrijf Smit", "Industrieweg 4", "3811 AB", "10× radiatorkraan"] },
        {
          kind: "fields",
          id: "offerte",
          title: "Offerte",
          rows: [
            { label: "Klant", value: "Bouwbedrijf Smit" },
            { label: "Adres", value: "Industrieweg 4" },
            { label: "Postcode", value: "3811 BA" },
            { label: "Artikel", value: "10× radiatorkraan" },
          ],
        },
      ],
      week: { times: 75, minutes: 7, errors: "2 tikfouten" },
      evidence: { text: "Postcode verkeerd overgetypt", tone: "lemon" },
    },
    {
      id: "boekhouding",
      name: "Ruud",
      role: "boekhouding",
      hue: "sky",
      app: "Inkoop en boekhouding",
      pile: "facturen",
      docs: [
        { kind: "table", id: "bestelling", title: "Bestelling", tone: "mint", rows: [{ label: "Koperbuis", value: "20" }, { label: "Knelkoppeling", value: "50" }, { label: "Afsluiter", value: "12" }, { label: "Radiatorkraan", value: "10" }] },
        { kind: "table", id: "factuur", title: "Factuur", tone: "lavender", rows: [{ label: "Koperbuis", value: "20" }, { label: "Knelkoppeling", value: "50" }, { label: "Afsluiter", value: "12" }, { label: "Radiatorkraan", value: "12" }] },
      ],
      week: { times: 25, minutes: 6, errors: "1 verschil, 2 kranen te veel betaald" },
      evidence: { text: "Regel 4: besteld 10, gefactureerd 12", tone: "rose" },
    },
    {
      id: "verkoop",
      name: "Sanne",
      role: "verkoop",
      hue: "mint",
      app: "Mail en klantvragen",
      pile: "vragen",
      docs: [
        { kind: "inbox", id: "inbox", title: "Inbox", tone: "sky", rows: ["Bouwbedrijf Smit", "Installatie Bos", "Kok Techniek", "Fa. de Wit"].map((from) => ({ from, text: "Wanneer leveren jullie?" })) },
        { kind: "reply", id: "antwoord", title: "Antwoord", text: "Uw bestelling wordt donderdag geleverd, tussen 8 en 12 uur.", counter: "Zelfde antwoord" },
      ],
      week: { times: 30, minutes: 4, errors: "geen fouten, wel steeds hetzelfde" },
      evidence: { text: "4× dezelfde vraag, 4× hetzelfde antwoord", tone: "sky" },
    },
  ],
};
