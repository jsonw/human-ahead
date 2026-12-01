import type { input } from "zod";
import type { workplaceSchema } from "@/engine/workplace/types";

/**
 * Werkplek bij cursus 6, "Van formulier naar leadopvolging", stap 4 (het concept) en stap 5
 * (melding, taak en het uitzonderingspad), Visual Storytelling 2.0 (01-12-2026). De workflow schrijft
 * een concept met vaste regels naast een concept zonder regels, Sam leest en verstuurt zelf, en een
 * aanvraag zonder e-mailadres wordt een melding in plaats van een contact in het CRM.
 * Namen, nummers en bedragen zijn verzonnen.
 */
export const studioNoordLeadsWerkplek: input<typeof workplaceSchema> = {
  id: "studio-noord-leads",
  company: "Studio Noord",
  stations: [
    {
      id: "workflow",
      name: "Leadopvolging",
      role: "workflow, schrijft concepten",
      hue: "lavender",
      figure: "none",
      app: "Workflow: tweede AI-stap",
      split: 160,
      docs: [
        { kind: "lines", id: "zonder", title: "Zonder regels", tone: "rose", rows: ["Beste klant,", "Dank voor uw mail.", "Binnen zes weken.", "Rond € 15.000."] },
        {
          kind: "fields",
          id: "concept",
          title: "Met regels",
          rows: [
            { label: "Aanhef", value: "Hoi Lotte," },
            { label: "Uit de aanvraag", value: "20 mensen, Zwolle" },
            { label: "Eén vraag", value: "Vast of flexibel?" },
            { label: "Groet", value: "Groet, Sam" },
          ],
        },
      ],
    },
    {
      id: "sam",
      name: "Sam",
      role: "eigenaar, verstuurt zelf",
      hue: "sky",
      app: "Teamkanaal en mail",
      pile: "leads",
      docs: [
        {
          kind: "inbox",
          id: "kanaal",
          title: "Teamkanaal",
          tone: "sky",
          rows: [
            { from: "OFFERTE: Lotte Visser", text: "Links: CRM, concept" },
            { from: "Taak voor Sam", text: "Lotte opvolgen, morgen" },
            { from: "Onvolledige lead", text: "E-mail leeg, niet in CRM" },
          ],
        },
        { kind: "reply", id: "mail", title: "Aan Lotte", text: "Hoi Lotte, twintig plekken in Zwolle: leuk! Vast of flexibel? Groet, Sam", source: "Verstuurd door Sam" },
      ],
    },
    {
      id: "crm",
      name: "CRM",
      role: "contacten en taken",
      hue: "mint",
      figure: "none",
      app: "CRM: contacten",
      docs: [
        {
          kind: "fields",
          id: "contacten",
          title: "Nieuwe contacten",
          tone: "mint",
          rows: [
            { label: "Lotte Visser", value: "OFFERTE, taak voor morgen" },
            { label: "Inzending 8815", value: "E-mailadres: leeg" },
          ],
        },
      ],
    },
  ],
};
