"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type Level = 1 | 2 | 3;
type Task = { task: string; automation: Level; suitability: Level; risk: Level; oversight: string };
type Area = { key: string; name: string; tasks: Task[] };

const areas: Area[] = [
  { key: "marketing", name: "Marketing", tasks: [
    { task: "Eerste concepten voor posts en nieuwsbrieven", automation: 2, suitability: 3, risk: 1, oversight: "Mens redigeert en publiceert" },
    { task: "Reviews en klantuitingen clusteren tot thema's", automation: 2, suitability: 3, risk: 1, oversight: "Steekproef lezen" },
    { task: "Campagnevarianten per kanaal uit één briefing", automation: 2, suitability: 3, risk: 1, oversight: "Mens kiest op criteria" },
    { task: "Advertentiebudget automatisch verdelen", automation: 3, suitability: 2, risk: 2, oversight: "Grenzen en wekelijkse controle" },
  ]},
  { key: "sales", name: "Sales", tasks: [
    { task: "Leads classificeren en routeren", automation: 3, suitability: 3, risk: 1, oversight: "Logging; wekelijks foutpercentage" },
    { task: "Gespreksvoorbereiding uit openbare bronnen", automation: 2, suitability: 3, risk: 1, oversight: "Mens leest vóór het gesprek" },
    { task: "Offertes opstellen uit een vast skelet", automation: 2, suitability: 2, risk: 2, oversight: "Bedragen handmatig gecontroleerd" },
    { task: "Follow-upmails versturen", automation: 2, suitability: 2, risk: 2, oversight: "Concept, mens verstuurt" },
  ]},
  { key: "service", name: "Service", tasks: [
    { task: "Triage van binnenkomende vragen", automation: 3, suitability: 3, risk: 1, oversight: "Foutlabels wekelijks bekeken" },
    { task: "Conceptantwoorden op basis van kennisbank", automation: 2, suitability: 3, risk: 2, oversight: "Medewerker controleert en verstuurt" },
    { task: "Zelfservice-assistent voor klanten", automation: 3, suitability: 2, risk: 3, oversight: "Escalatie naar mens; steekproeven" },
    { task: "Klachten en gevoelige zaken afhandelen", automation: 1, suitability: 1, risk: 3, oversight: "Altijd een mens" },
  ]},
  { key: "finance", name: "Finance", tasks: [
    { task: "Gegevens uit inkoopfacturen halen", automation: 3, suitability: 2, risk: 2, oversight: "Bevestiging vóór boeking" },
    { task: "Managementtoelichting bij cijfers schrijven", automation: 2, suitability: 3, risk: 1, oversight: "Cijfers uit het systeem, tekst door mens gelezen" },
    { task: "Rekenen, afletteren, btw bepalen", automation: 1, suitability: 1, risk: 3, oversight: "Niet met een taalmodel; software rekent" },
    { task: "Betalingsherinneringen plannen", automation: 3, suitability: 2, risk: 2, oversight: "Uitzonderingen naar mens" },
  ]},
  { key: "operations", name: "Operations", tasks: [
    { task: "Afspraakbevestigingen en herinneringen", automation: 3, suitability: 3, risk: 1, oversight: "Ontdubbeling; logging" },
    { task: "Interne meldingen bij gebeurtenissen", automation: 3, suitability: 3, risk: 1, oversight: "Noodstop" },
    { task: "Processen documenteren uit gesprekken", automation: 2, suitability: 3, risk: 1, oversight: "Eigenaar keurt goed" },
    { task: "Planning en roostering", automation: 2, suitability: 2, risk: 2, oversight: "Mens beslist bij conflicten" },
  ]},
  { key: "hr", name: "HR", tasks: [
    { task: "Vacatureteksten verbeteren", automation: 2, suitability: 3, risk: 1, oversight: "Mens publiceert" },
    { task: "Gespreksverslagen uit aantekeningen", automation: 2, suitability: 3, risk: 2, oversight: "Medewerker leest mee vóór opslag" },
    { task: "Onboarding-informatie beantwoorden", automation: 2, suitability: 2, risk: 1, oversight: "Kennisbank up-to-date" },
    { task: "Kandidaten beoordelen of rangschikken", automation: 1, suitability: 1, risk: 3, oversight: "Niet doen; hoog-risicotoepassing" },
  ]},
  { key: "knowledge", name: "Kennis", tasks: [
    { task: "Zoeken in eigen documentatie", automation: 3, suitability: 3, risk: 1, oversight: "Bron altijd zichtbaar" },
    { task: "Vergaderingen samenvatten en acties eruit halen", automation: 2, suitability: 3, risk: 1, oversight: "Deelnemers controleren acties" },
    { task: "Lange rapporten samenvatten", automation: 2, suitability: 3, risk: 2, oversight: "Cijfers nalopen in origineel" },
    { task: "Kennisbank actueel houden", automation: 2, suitability: 2, risk: 2, oversight: "Eigenaar per onderwerp" },
  ]},
  { key: "it", name: "IT", tasks: [
    { task: "Interne tools en dashboards bouwen", automation: 2, suitability: 2, risk: 2, oversight: "Beveiligingscheck vóór echte data" },
    { task: "Systemen koppelen via workflows", automation: 3, suitability: 3, risk: 2, oversight: "Retries, logging, noodstop" },
    { task: "Code uitleggen en kleine aanpassingen", automation: 2, suitability: 2, risk: 2, oversight: "Iemand die het kan beoordelen" },
    { task: "Toegangsrechten beheren", automation: 1, suitability: 1, risk: 3, oversight: "Mens; least privilege" },
  ]},
];

const levelLabel: Record<Level, string> = { 1: "laag", 2: "middel", 3: "hoog" };
const Dots = ({ n, tone }: { n: Level; tone: "accent" | "info" | "coral" }) => (
  <span className="inline-flex gap-0.5" aria-label={levelLabel[n]}>
    {[1, 2, 3].map((i) => (
      <span key={i} className={cn("size-2 rounded-full", i <= n ? (tone === "accent" ? "bg-accent" : tone === "info" ? "bg-info" : "bg-coral") : "bg-bg-muted")} />
    ))}
  </span>
);

/** Interactive map: pick a business function, see candidate tasks with automation level, AI suitability, risk and oversight. */
export function AutomationMap() {
  const [active, setActive] = useState(areas[0].key);
  const area = areas.find((a) => a.key === active)!;

  return (
    <div className="my-8 overflow-hidden rounded-xl border border-line bg-bg-elevated">
      <div role="tablist" aria-label="Bedrijfsfuncties" className="flex flex-wrap gap-1 border-b border-line p-2">
        {areas.map((a) => (
          <button key={a.key} role="tab" type="button" aria-selected={active === a.key} onClick={() => setActive(a.key)} className={cn("rounded-full px-3.5 py-1.5 text-sm transition-colors", active === a.key ? "bg-bg-inverse text-fg-inverse" : "text-fg-muted hover:bg-bg-muted hover:text-fg")}>{a.name}</button>
        ))}
      </div>
      <div role="tabpanel" className="p-4 sm:p-5">
        <div className="hidden grid-cols-[1.6fr_repeat(3,5rem)_1.4fr] gap-3 px-3 pb-2 font-mono text-[0.625rem] uppercase tracking-[0.12em] text-fg-subtle sm:grid">
          <span>Taak</span><span>Automatiseerbaar</span><span>AI-geschikt</span><span>Risico</span><span>Menselijke controle</span>
        </div>
        <ul className="divide-y divide-line">
          {area.tasks.map((t) => (
            <li key={t.task} className="grid gap-2 py-3 sm:grid-cols-[1.6fr_repeat(3,5rem)_1.4fr] sm:items-center sm:gap-3 sm:px-3">
              <p className={cn("text-sm font-medium", t.suitability === 1 && "text-fg-muted")}>{t.task}</p>
              <p className="flex items-center gap-2 text-xs sm:block"><span className="w-28 text-fg-subtle sm:hidden">Automatiseerbaar</span><Dots n={t.automation} tone="info" /></p>
              <p className="flex items-center gap-2 text-xs sm:block"><span className="w-28 text-fg-subtle sm:hidden">AI-geschikt</span><Dots n={t.suitability} tone="accent" /></p>
              <p className="flex items-center gap-2 text-xs sm:block"><span className="w-28 text-fg-subtle sm:hidden">Risico</span><Dots n={t.risk} tone="coral" /></p>
              <p className="text-xs text-fg-muted">{t.oversight}</p>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-fg-subtle">Leesregel: hoog risico + lage AI-geschiktheid betekent &ldquo;gebruik hier geen AI voor&rdquo;. Dat is een volwaardige conclusie.</p>
      </div>
    </div>
  );
}
