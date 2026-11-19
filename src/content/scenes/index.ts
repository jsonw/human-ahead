import type { SceneDef } from "@/engine/types";
import { aiAssistentScene } from "./ai-assistent";

/**
 * Register van geanimeerde scènes. Een les verwijst met `scene: "<id>"`
 * naar een scène; de lespagina haalt hem hier op. Scènes zijn data en
 * worden bij het laden gevalideerd, dus een fout in een scène breekt de
 * build en niet de les van een lezer.
 */
const scenes: Record<string, SceneDef> = {
  [aiAssistentScene.id]: aiAssistentScene,
};

export function getScene(id: string | undefined): SceneDef | null {
  if (!id) return null;
  return scenes[id] ?? null;
}

export const allScenes = Object.values(scenes);
