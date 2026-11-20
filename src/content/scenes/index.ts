import type { SceneDef } from "@/engine/types";
import { aiAssistentScene } from "./ai-assistent";
import { klantcontactZesToepassingenScene } from "./klantcontact-zes-toepassingen";
import { promptNaarAppScene } from "./prompt-naar-app";
import { ragScene } from "./rag-ophalen-context-antwoorden";
import { stemprofielBouwenScene } from "./stemprofiel-bouwen";
import { trucjeOfBriefingScene } from "./trucje-of-briefing";
import { vijfLagenWebappScene } from "./vijf-lagen-webapp";
import { workflowZesBlokkenScene } from "./workflow-zes-blokken";

/**
 * Register van geanimeerde scènes. Een les verwijst met `scene: "<id>"`
 * naar een scène; de lespagina haalt hem hier op. Scènes zijn data en
 * worden bij het laden gevalideerd, dus een fout in een scène breekt de
 * build en niet de les van een lezer.
 */
const scenes: Record<string, SceneDef> = Object.fromEntries(
  [aiAssistentScene, workflowZesBlokkenScene, vijfLagenWebappScene, trucjeOfBriefingScene, klantcontactZesToepassingenScene, promptNaarAppScene, stemprofielBouwenScene, ragScene].map((sc) => [sc.id, sc]),
);

export function getScene(id: string | undefined): SceneDef | null {
  if (!id) return null;
  return scenes[id] ?? null;
}

export const allScenes = Object.values(scenes);
