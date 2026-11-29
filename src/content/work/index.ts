import { workSchema, type SceneDef, type Work, type WorkInput } from "@/engine/types";
import { work as aiVoorOndernemers } from "./ai-voor-ondernemers";
import { work as aiAssistenten } from "./ai-assistenten";
import { work as seoGeo } from "./seo-geo-ai-search";
import { work as seoGeoB } from "./seo-geo-ai-search-b";
import { work as aiMarketing } from "./ai-marketing";
import { work as aiContent } from "./ai-content";
import { work as aiAutomatiseren } from "./ai-automatiseren";
import { work as bouwenMetAi } from "./bouwen-met-ai";
import { work as aiKlantcontact } from "./ai-klantcontact";
import { work as aiOperatingSystem } from "./ai-operating-system";

/**
 * Werkstukken per scène (feedback 29-11-2026): het bestand dat een les stap voor stap opbouwt.
 * Eén bestand per cursus, zodat de scènes zelf ongewijzigd blijven. Elke versie hoort bij een
 * stap-id van de scène; `at` is een object van die scène. `checkWork` bewaakt dat (unit-test).
 */
const raw: Record<string, WorkInput> = { ...aiVoorOndernemers, ...aiAssistenten, ...seoGeo, ...seoGeoB, ...aiMarketing, ...aiContent, ...aiAutomatiseren, ...bouwenMetAi, ...aiKlantcontact, ...aiOperatingSystem };

export const workByScene: Record<string, Work> = Object.fromEntries(Object.entries(raw).map(([id, w]) => [id, workSchema.parse(w)]));

/** Fouten in een werkstuk ten opzichte van zijn scène (leeg = in orde). */
export function checkWork(scene: SceneDef, work: Work): string[] {
  const issues: string[] = [];
  const steps = scene.steps.map((s) => s.id);
  const objects = new Set(scene.objects.map((o) => o.id));
  let last = -1;
  const seen = new Set<string>();
  for (const v of work.versions) {
    const i = steps.indexOf(v.step);
    if (i < 0) issues.push(`${scene.id}: versie bij onbekende stap "${v.step}"`);
    else if (i <= last) issues.push(`${scene.id}: versies niet in stapvolgorde ("${v.step}")`);
    else last = i;
    if (seen.has(v.step)) issues.push(`${scene.id}: twee versies bij stap "${v.step}"`);
    seen.add(v.step);
    if (v.at && !objects.has(v.at)) issues.push(`${scene.id}: versie bij "${v.step}" wijst naar onbekend object "${v.at}"`);
    for (const l of v.lines) {
      if (l.was && l.mark !== "changed") issues.push(`${scene.id}: regel met "was" maar zonder mark "changed" ("${l.text.slice(0, 30)}")`);
      if ((l.text.match(/\*\*/g)?.length ?? 0) % 2) issues.push(`${scene.id}: onafgesloten ** in "${l.text.slice(0, 30)}"`);
    }
  }
  return issues;
}
