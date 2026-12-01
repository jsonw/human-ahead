import type { input } from "zod";
import type { workplaceSchema } from "@/engine/workplace/types";

/**
 * Werkplek bij cursus 8, "Antwoordsjablonen die meebewegen" (scène `kcc-agent-assist`), stappen
 * "concept" en "beslissen" (Visual Storytelling 2.0, 01-12-2026). Een klant belt over de monteur voor
 * zijn ketel, de assistent zet de vaste kern uit de kennisbank in een concept en voegt er één zin aan
 * toe die nergens staat, en medewerker Sanne beslist wat de klant hoort. Namen en details zijn verzonnen.
 */
export const kccMonteurWerkplek: input<typeof workplaceSchema> = {
  id: "kcc-monteur",
  company: "Het klantcontactcentrum",
  stations: [
    {
      id: "klant",
      name: "Klant",
      role: "belt over de ketel",
      hue: "peach",
      app: "Transcriptie",
      docs: [{ kind: "lines", id: "gesprek", title: "Het gesprek als tekst", tone: "sky", rows: ["Ik heb vorige week een afspraak gemaakt.", "Wanneer komt de monteur nou eigenlijk?", "Triage: toonstand wachtend"] }],
    },
    {
      id: "assistent",
      name: "Assistent",
      role: "stelt een concept voor",
      hue: "lavender",
      figure: "none",
      app: "Agent assist",
      split: 150,
      docs: [
        { kind: "lines", id: "kern", title: "Kern: monteur", tone: "mint", rows: ["Dag via planning", "Tussen 8 en 12 uur", "Belt bij uitstel"] },
        {
          kind: "fields",
          id: "concept",
          title: "Concept · wachtend",
          rows: [
            { label: "Schil", value: "Snap dat u wacht" },
            { label: "Kern: dag", value: "Uw dag, 8 tot 12 uur" },
            { label: "Kern: uitstel", value: "Uitstel? Wij bellen" },
            { label: "Toegevoegd", value: "Geen voorrijkosten" },
          ],
        },
      ],
    },
    {
      id: "medewerker",
      name: "Sanne",
      role: "KCC-medewerker, beslist",
      hue: "sky",
      app: "Gesprek en CRM",
      split: 160,
      docs: [
        { kind: "reply", id: "gezegd", title: "Sanne zegt", tone: "mint", text: "Ik zie uw afspraak van vorige week. De monteur komt op uw dag, tussen 8 en 12 uur.", source: "Bron: kern monteur" },
        {
          kind: "fields",
          id: "crm",
          title: "CRM-notitie",
          rows: [
            { label: "Vraag", value: "Monteur, ketel" },
            { label: "Toonstand", value: "Wachtend" },
            { label: "Aangepast", value: "Openingszin" },
            { label: "Geschrapt", value: "Zin over kosten" },
          ],
        },
      ],
    },
  ],
};
