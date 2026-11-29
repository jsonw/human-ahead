import { workByScene } from "../work";
import { toDiagram } from "@/engine/diagram";
import type { SceneDef } from "@/engine/types";
import { aiAssistentScene } from "./ai-assistent";
import * as aiAssistenten from "./ai-assistenten";
import * as aiAutomatiseren from "./ai-automatiseren";
import * as aiContent from "./ai-content";
import * as aiKlantcontact from "./ai-klantcontact";
import * as aiMarketing from "./ai-marketing";
import * as aiOperatingSystem from "./ai-operating-system";
import * as aiVoorOndernemers from "./ai-voor-ondernemers";
import * as bouwenMetAi from "./bouwen-met-ai";
import { kccAgentAssistScene } from "./kcc-agent-assist";
import { klantcontactZesToepassingenScene } from "./klantcontact-zes-toepassingen";
import { promptNaarAppScene } from "./prompt-naar-app";
import { ragScene } from "./rag-ophalen-context-antwoorden";
import * as seoGeo from "./seo-geo";
import { stemprofielBouwenScene } from "./stemprofiel-bouwen";
import { trucjeOfBriefingScene } from "./trucje-of-briefing";
import { vijfLagenWebappScene } from "./vijf-lagen-webapp";
import * as visualFirstStandard from "./visual-first-standard";
import { workflowZesBlokkenScene } from "./workflow-zes-blokken";
import * as lesAiVoorOndernemers from "./lessons/ai-voor-ondernemers";
import * as lesAiAssistenten from "./lessons/ai-assistenten";
import * as lesSeoGeoA from "./lessons/seo-geo-a";
import * as lesSeoGeoB from "./lessons/seo-geo-b";
import * as lesAiMarketing from "./lessons/ai-marketing";
import * as lesAiContent from "./lessons/ai-content";
import * as lesBouwenMetAi from "./lessons/bouwen-met-ai";
import * as lesAiAutomatiseren from "./lessons/ai-automatiseren";
import * as lesAiKlantcontact from "./lessons/ai-klantcontact";
import * as lesAiOperatingSystem from "./lessons/ai-operating-system";

/**
 * Register van geanimeerde scènes. Een les verwijst met `scene: "<id>"`
 * naar een scène; de lespagina haalt hem hier op. Scènes zijn data en
 * worden bij het laden gevalideerd, dus een fout in een scène breekt de
 * build en niet de les van een lezer.
 *
 * Elke module heeft één scène (de leadles); de losse bestanden zijn de
 * handgeschreven scènes uit de eerste lichting plus de normscène
 * `kcc-agent-assist`, de per-cursus-bestanden zijn gebouwd met `buildScene`.
 * `visual-first-standard` bevat de vier tekstlessen die de visual-first-
 * standaard zetten (een scène per les, de tekst als verdieping); `lessons/`
 * bevat per cursus de scènes voor alle overige lessen.
 */
const perCourse = [aiVoorOndernemers, aiAssistenten, seoGeo, aiMarketing, aiContent, aiAutomatiseren, bouwenMetAi, aiKlantcontact, aiOperatingSystem, visualFirstStandard, lesAiVoorOndernemers, lesAiAssistenten, lesSeoGeoA, lesSeoGeoB, lesAiMarketing, lesAiContent, lesBouwenMetAi, lesAiAutomatiseren, lesAiKlantcontact, lesAiOperatingSystem].flatMap((m) => Object.values(m) as SceneDef[]);

const list: SceneDef[] = [aiAssistentScene, workflowZesBlokkenScene, vijfLagenWebappScene, trucjeOfBriefingScene, klantcontactZesToepassingenScene, promptNaarAppScene, stemprofielBouwenScene, ragScene, kccAgentAssistScene, ...perCourse];

const scenes: Record<string, SceneDef> = {};
// Het podium tekent als diagram: de schuine compositie van elke scène wordt één keer rechtgezet (engine/diagram.ts).
for (const sc of list.map(toDiagram)) {
  if (scenes[sc.id]) throw new Error(`Dubbele scène-id: ${sc.id}`);
  // Het werkstuk van de les staat in src/content/work (per cursus), niet in de scène zelf.
  const work = workByScene[sc.id];
  scenes[sc.id] = work ? { ...sc, work } : sc;
}

export function getScene(id: string | undefined): SceneDef | null {
  if (!id) return null;
  return scenes[id] ?? null;
}

export const allScenes = Object.values(scenes);
