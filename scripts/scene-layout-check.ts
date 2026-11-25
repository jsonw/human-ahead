import { allScenes } from "../src/content/scenes";
import { labelDrift, layoutIssues } from "../src/engine/layout";
let total = 0;
for (const s of allScenes) {
  // Botsingen zonder ondertitels, plus labels die in een stap dichter bij een ander object staan dan bij het eigen object.
  const issues = [...layoutIssues(s), ...labelDrift(s).map((d) => ({ a: d.id, b: d.nearer, kind: `label bij buurman in ${d.step}` }))];
  total += issues.length;
  console.log(`${s.id}: ${issues.length} ${issues.map((i) => `${i.a}↔${i.b} (${i.kind})`).join(", ")}`);
}
console.log("totaal:", total);
