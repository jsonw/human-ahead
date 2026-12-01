import type { input } from "zod";
import type { workplaceSchema } from "@/engine/workplace/types";

/**
 * Werkplek bij cursus 7, "Van prompt naar werkende app", stap "De tweede afkeuring: de URL van een
 * collega" (Visual Storytelling 2.0, 01-12-2026). De negatieve test zelf in beeld: monteur A maakt
 * een aanvraag, monteur B ziet hem niet in zijn lijst maar opent hem wel via de URL, en de database
 * laat zien wie er controleert en wie niet. Klus, materiaal en nummers zijn verzonnen.
 */
export const vanDijkAanvragenWerkplek: input<typeof workplaceSchema> = {
  id: "van-dijk-aanvragen",
  company: "Van Dijk Installatie",
  stations: [
    {
      id: "monteur-a",
      name: "Monteur A",
      role: "testaccount, maakt #62",
      hue: "peach",
      app: "Aanvragen-app",
      docs: [
        {
          kind: "fields",
          id: "nieuw",
          title: "Nieuwe aanvraag #62",
          tone: "sky",
          rows: [
            { label: "Klus", value: "Dorpsstraat 12" },
            { label: "Materiaal", value: "4× radiatorkraan" },
            { label: "Urgentie", value: "normaal" },
            { label: "URL", value: "/aanvraag/62" },
          ],
        },
      ],
    },
    {
      id: "monteur-b",
      name: "Monteur B",
      role: "testaccount, probeert",
      hue: "mint",
      app: "Aanvragen-app",
      split: 156,
      docs: [
        { kind: "lines", id: "lijst", title: "Mijn aanvragen", tone: "mint", rows: ["#61 Knelkoppeling", "#64 Expansievat"] },
        {
          kind: "fields",
          id: "detail",
          title: "Geplakte URL",
          rows: [
            { label: "URL", value: "/aanvraag/62" },
            { label: "Aanvrager", value: "Monteur A" },
            { label: "Klus", value: "Dorpsstraat 12" },
            { label: "Materiaal", value: "4× radiatorkraan" },
          ],
        },
      ],
    },
    {
      id: "database",
      name: "Database",
      role: "slaat alle aanvragen op",
      hue: "lavender",
      figure: "none",
      app: "Tabel aanvragen",
      split: 150,
      docs: [
        {
          kind: "table",
          id: "tabel",
          title: "Aanvragen",
          tone: "lavender",
          rows: [
            { label: "#61 aanvrager", value: "B" },
            { label: "#62 aanvrager", value: "A" },
            { label: "#64 aanvrager", value: "B" },
          ],
        },
        {
          kind: "fields",
          id: "controle",
          title: "Wie controleert?",
          rows: [
            { label: "Lijst", value: "filter in de app" },
            { label: "Detailscherm", value: "geen controle" },
            { label: "Database", value: "geen regel" },
            { label: "Nodig", value: "policy voor lezen" },
          ],
        },
      ],
    },
  ],
};
