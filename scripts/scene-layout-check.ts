import { allScenes } from "../src/content/scenes";
import { layoutIssues } from "../src/engine/layout";
let total = 0;
for (const s of allScenes) {
  const issues = layoutIssues(s);
  total += issues.length;
  console.log(`${s.id}: ${issues.length} ${issues.map((i) => `${i.a}↔${i.b} (${i.kind})`).join(", ")}`);
}
console.log("totaal:", total);
