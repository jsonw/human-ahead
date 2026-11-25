import { allScenes } from "../src/content/scenes";
import { stageOverflow } from "../src/content/scenes/patterns";
const r = allScenes.map((s) => [s.id, stageOverflow(s)] as const).filter(([, v]) => v > 2).sort((a, b) => b[1] - a[1]);
console.log(r.length, JSON.stringify(r));
