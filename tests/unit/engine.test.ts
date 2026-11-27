import { describe, expect, it } from "vitest";
import { aiAssistentScene } from "@/content/scenes/ai-assistent";
import { allScenes, getScene } from "@/content/scenes";
import { stageOverflow } from "@/content/scenes/patterns";
import { publishedCourses } from "@/content/courses";
import { Camera } from "@/engine/camera";
import { easings } from "@/engine/easing";
import { ISO_CAM, depthKey, project } from "@/engine/iso";
import { toDiagram, toDiagramPoint } from "@/engine/diagram";
import { stepGuide } from "@/engine/guide";
import { EXHIBIT_IDS } from "@/components/learn/exhibit-ids";
import { Clock, endState, evaluate, initialState, stepDuration } from "@/engine/timeline";
import { defineScene } from "@/engine/types";
import { labelDrift, layoutIssues } from "@/engine/layout";

describe("easing", () => {
  it("begint op 0 en eindigt op 1", () => {
    for (const fn of Object.values(easings)) {
      expect(fn(0)).toBeCloseTo(0, 5);
      expect(fn(1)).toBeCloseTo(1, 5);
    }
  });
});

describe("projectie", () => {
  it("isometrisch (illustraties): projecteert symmetrisch rond de oorsprong", () => {
    const a = project({ x: 1, y: 0, z: 0 }, ISO_CAM);
    const b = project({ x: 0, y: 1, z: 0 }, ISO_CAM);
    expect(a.x).toBeCloseTo(-b.x);
    expect(a.y).toBeCloseTo(b.y);
    expect(project({ x: 0, y: 0, z: 1 }, ISO_CAM).y).toBeLessThan(0);
    expect(depthKey({ x: 0, y: 0, z: 0 }, ISO_CAM)).toBeLessThan(depthKey({ x: 1, y: 1, z: 0 }, ISO_CAM));
  });
  it("diagram (podium): recht van boven, x naar rechts, y naar beneden, hoogte valt weg", () => {
    expect(project({ x: 1, y: 0, z: 0 }).x).toBeGreaterThan(0);
    expect(project({ x: 1, y: 0, z: 0 }).y).toBeCloseTo(0);
    expect(project({ x: 0, y: 1, z: 0 }).x).toBeCloseTo(0);
    expect(project({ x: 0, y: 1, z: 0 }).y).toBeGreaterThan(0);
    expect(project({ x: 0, y: 0, z: 3 }).y).toBeCloseTo(0);
  });
  it("zet de schuine compositie recht: wat op het schuine podium naast elkaar stond, staat in het diagram op één rij", () => {
    const a = toDiagramPoint(-2, 2);
    const b = toDiagramPoint(2, -2);
    expect(a.y).toBeCloseTo(b.y);
    expect(a.x).toBeLessThan(b.x);
    for (const s of allScenes) expect(toDiagram(s)).toBe(s);
    // Na serialisatie (server → browser) mag de omzetting niet nog een keer gebeuren.
    for (const s of allScenes) expect(toDiagram(JSON.parse(JSON.stringify(s))).objects.map((o: { at: unknown }) => o.at)).toEqual(s.objects.map((o) => o.at));
  });
  it("diagram: geen twee blokken in dezelfde cel, alle blokken even hoog", () => {
    for (const s of allScenes) {
      const cells = s.objects.map((o) => `${o.at.x},${o.at.y}`);
      const allowed = new Set(s.layout.allowOverlap.flatMap(([a, b]) => [`${a}|${b}`, `${b}|${a}`]));
      s.objects.forEach((o, i) => s.objects.forEach((q, j) => j > i && cells[i] === cells[j] && expect(allowed.has(`${o.id}|${q.id}`), `${s.id}: ${o.id} en ${q.id}`).toBe(true)));
      for (const o of s.objects) expect(o.footprint?.[1]).toBe(2.4);
    }
  });
});

describe("kijkwijzer", () => {
  it("geeft elke stap van elke scène één tot drie korte zinnen", () => {
    for (const s of allScenes)
      s.steps.forEach((_, i) => {
        const g = stepGuide(s, i);
        expect(g.length, `${s.id} stap ${i + 1}`).toBeGreaterThan(0);
        expect(g.length).toBeLessThanOrEqual(3);
        for (const line of g) expect(line.length, `${s.id} stap ${i + 1}: ${line}`).toBeLessThan(180);
      });
  });
});

describe("alle scènes", () => {
  it("elke les met een scène verwijst naar een bestaande scène", () => {
    for (const c of publishedCourses) for (const m of c.modules) for (const l of m.lessons) if (l.scene) expect(getScene(l.scene), `${c.slug}/${l.slug}`).not.toBeNull();
  });
  it("elke scène heeft minstens vijf stappen, een samenvatting en per stap een tekstalternatief", () => {
    expect(allScenes.length).toBeGreaterThanOrEqual(7);
    for (const s of allScenes) {
      expect(s.steps.length, s.id).toBeGreaterThanOrEqual(5);
      expect(s.steps.some((st) => st.badge === "samenvatting"), s.id).toBe(true);
      for (const st of s.steps) expect(st.alt.length, `${s.id}/${st.id}`).toBeGreaterThan(20);
    }
  });
  it("geen label valt achter een ander object en geen twee lichamen overlappen", () => {
    for (const s of allScenes) {
      const issues = layoutIssues(s);
      expect(issues, `${s.id}: ${issues.map((i) => `${i.a}↔${i.b} (${i.kind})`).join(", ")}`).toEqual([]);
    }
  });
  it("over een richting of een 'hoort bij' reist geen pakketje", () => {
    let checked = 0;
    for (const s of allScenes) {
      const still = new Set(s.connections.filter((c) => c.kind === "arrow" || c.kind === "dependency").map((c) => c.id));
      if (!still.size) continue;
      for (let i = 0; i < s.steps.length; i++) {
        const step = s.steps[i];
        for (const e of step.timeline) {
          if (e.action !== "travel" || !still.has(e.target)) continue;
          // Ook als de data het vraagt: halverwege de reis staat er geen deeltje op de verbinding.
          const mid = evaluate(s, i, initialState(s), e.start + e.duration / 2);
          expect(mid.particles.filter((p) => p.connection === e.target), `${s.id}/${step.id}/${e.target}`).toHaveLength(0);
        }
      }
      checked++;
    }
    expect(checked).toBeGreaterThan(10);
    // De tijdlijn zelf weigert het ook: een geïnjecteerde reis over een "hoort bij" levert geen deeltje op.
    const s = allScenes.find((x) => x.connections.some((c) => c.kind === "dependency"))!;
    const dep = s.connections.find((c) => c.kind === "dependency")!;
    const copy = structuredClone(s);
    copy.steps[0].timeline.push({ action: "travel", target: dep.id, start: 0, duration: 1000, easing: "linear", count: 1, stagger: 0, direction: "forward", tone: "data" });
    expect(evaluate(copy, 0, initialState(copy), 500).particles.filter((p) => p.connection === dep.id)).toHaveLength(0);
  });
  it("in geen enkele stap staat een label dichter bij een ander object dan bij het eigen object", () => {
    for (const s of allScenes) {
      const drift = labelDrift(s);
      expect(drift, `${s.id}: ${drift.map((d) => `${d.step}/${d.id} bij ${d.nearer}`).join(", ")}`).toEqual([]);
    }
  });
  it("elke scène past in elke stap op het lespodium van een laptop (1280 px), zodat niets aan de rand wordt afgesneden", () => {
    // Eén brede handgeschreven scène past op een laptop alleen met ingeklapte navigatie (podium 830 px → 1037 eenheden);
    // de lespagina start daar met ingeklapte navigatie. Vanaf 1440 px passen ze ook met open navigatie. Zie motion-semantics.md.
    // De GEO-referentieles (vijf kolommen, model in drie lagen) hoort daar ook bij: 22 eenheden breder.
    const wide = new Set(["klantcontact-zes-toepassingen", "wat-is-geo-en-wat-verandert-er-werkelijk"]);
    for (const s of allScenes) expect(stageOverflow(s), s.id).toBeLessThanOrEqual(wide.has(s.id) ? 1037 - 748 : 2);
  });
  it("elke stap en elke keuze eindigt in een eindige, deterministische toestand", () => {
    for (const s of allScenes) {
      for (let i = 0; i < s.steps.length; i++) {
        const end = endState(s, i);
        expect(end.particles).toHaveLength(0);
        for (const o of Object.values(end.objects)) expect(Number.isFinite(o.x) && Number.isFinite(o.opacity)).toBe(true);
      }
    }
  });
});

describe("scène-schema", () => {
  it("valideert de voorbeeldscène", () => {
    expect(aiAssistentScene.steps.length).toBeGreaterThanOrEqual(5);
    expect(aiAssistentScene.outcomes.length).toBeGreaterThan(0);
  });
  it("weigert verwijzingen naar onbekende objecten", () => {
    expect(() =>
      defineScene({
        id: "kapot",
        title: "Kapot",
        objects: [{ id: "a", kind: "human", at: { x: 0, y: 0 } }],
        steps: [{ id: "s", title: "S", body: ["x"], alt: "x", timeline: [{ action: "enter", target: "bestaat-niet", start: 0 }] }],
      }),
    ).toThrow(/onbekend object/);
  });
});

describe("tijdlijn", () => {
  const scene = aiAssistentScene;

  it("is deterministisch: springen geeft dezelfde toestand als afspelen", () => {
    const base = initialState(scene);
    const a = evaluate(scene, 1, base, 1200);
    const b = evaluate(scene, 1, base, 1200);
    expect(a).toEqual(b);
    expect(endState(scene, 1)).toEqual(evaluate(scene, 1, endState(scene, 0), Number.POSITIVE_INFINITY));
  });

  it("laat objecten binnenkomen en verbindingen tekenen in de tijd", () => {
    const base = initialState(scene);
    expect(evaluate(scene, 1, base, 0).objects.model.opacity).toBe(0);
    const mid = evaluate(scene, 1, base, 260).objects.model.opacity;
    expect(mid).toBeGreaterThan(0);
    expect(mid).toBeLessThan(1);
    expect(evaluate(scene, 1, base, 2000).objects.model.opacity).toBe(1);
    const drawn = evaluate(scene, 1, base, 700).connections["chat-model"].drawn;
    expect(drawn).toBeGreaterThan(0);
    expect(drawn).toBeLessThan(1);
  });

  it("deeltjes bestaan alleen tijdens hun reis en volgen de verdeling", () => {
    const base = endState(scene, 2);
    const step = 3; // context: 1 + 3 pakketjes
    expect(evaluate(scene, step, base, 0).particles).toHaveLength(0);
    const during = evaluate(scene, step, base, 1500).particles;
    expect(during.length).toBeGreaterThan(0);
    expect(during.every((p) => p.progress >= 0 && p.progress <= 1)).toBe(true);
    expect(evaluate(scene, step, base, Number.POSITIVE_INFINITY).particles).toHaveLength(0);
  });

  it("berekent de duur van een stap uit de laatste gebeurtenis", () => {
    const s = scene.steps[3];
    const d = stepDuration(s);
    expect(d).toBeGreaterThan(2000);
    expect(d).toBe(Math.max(...s.timeline.map((e) => e.start + e.duration + (e.action === "travel" ? (e.count - 1) * e.stagger : 0))));
  });

  it("geeft elke stap een camerakader", () => {
    for (let i = 0; i < scene.steps.length; i++) {
      const cam = endState(scene, i).camera;
      expect(cam).not.toBeNull();
      expect(cam!.w).toBeGreaterThan(0);
    }
  });
});

describe("klok", () => {
  it("pauzeert, hervat en respecteert de snelheid", () => {
    let now = 0;
    const c = new Clock(() => now);
    c.start(0);
    now = 500;
    expect(c.elapsed()).toBe(500);
    c.pause();
    now = 900;
    expect(c.elapsed()).toBe(500);
    c.rate = 2;
    c.resume();
    now = 1000;
    expect(c.elapsed()).toBe(700);
    c.seek(0);
    expect(c.elapsed()).toBe(0);
  });
});

describe("camera", () => {
  it("negeert verwaarloosbare verschuivingen en glijdt naar een echt nieuw kader", () => {
    const cam = new Camera({ cx: 0, cy: 0, w: 600 }, 1.5);
    cam.request({ cx: 3, cy: 2, w: 610 }, 0);
    expect(cam.isMoving).toBe(false);
    cam.request({ cx: 300, cy: 0, w: 900 }, 0, 600);
    cam.update(300);
    const mid = cam.state;
    expect(mid.cx).toBeGreaterThan(0);
    expect(mid.cx).toBeLessThan(300);
    cam.update(600);
    expect(cam.state.cx).toBeCloseTo(300, 3);
    expect(cam.update(600)).toMatch(/^-150\.00 -300\.00 900\.00 600\.00$/);
  });
  it("laat de gebruiker pannen en zoomen binnen grenzen", () => {
    const cam = new Camera({ cx: 0, cy: 0, w: 600 }, 1.5);
    cam.zoomBy(10);
    expect(cam.update(0).split(" ")[2]).toBe("240.00");
    cam.resetUser();
    cam.pan(60, 0, 600);
    expect(cam.update(0).split(" ")[0]).toBe("-360.00");
  });
});

describe("GEO-referentieles (audit 27-11-2026)", () => {
  const geo = getScene("wat-is-geo-en-wat-verandert-er-werkelijk")!;

  it("eindigt in de flow en elke stap heeft een leerdoel of samenvatting, een eigen kijkwijzer en een podiumkaart", () => {
    expect(geo.ending).toBe("inline");
    expect(geo.model).toMatch(/vereenvoudigd/i);
    for (const s of geo.steps) {
      expect(s.guide?.length ?? 0, s.id).toBeGreaterThan(0);
      expect(s.exhibit, s.id).toBeTruthy();
      if (s.badge !== "samenvatting") expect(s.goal, s.id).toBeTruthy();
    }
  });

  it("canvasweergave: elke stap heeft een anker en per kijkwijzerzin een (lege of bekende) markering", () => {
    expect(geo.presentation).toBe("canvas");
    const ids = new Set(geo.objects.map((o) => o.id));
    for (const s of geo.steps) {
      expect(ids.has(s.anchor ?? ""), `${s.id}: anker`).toBe(true);
      expect(s.marks?.length, `${s.id}: markeringen`).toBe(s.guide?.length);
      for (const m of s.marks ?? []) if (m) expect(ids.has(m), `${s.id}: ${m}`).toBe(true);
      expect(s.guide?.join(" ") ?? "", s.id).not.toMatch(/\bRechts\b/);
      if (s.predict) expect(s.predict.options.some((o) => o.id === s.predict!.answer), `${s.id}: voorspelling heeft een uitkomst`).toBe(true);
    }
  });

  it("gebruikt getypeerde verbindingen: overdracht, voorwaarde en mogelijkheid, met labels", () => {
    const kinds = new Set(geo.connections.map((c) => c.kind));
    expect(kinds).toEqual(new Set(["flow", "dependency", "possible"]));
    expect(geo.connections.filter((c) => c.label).length).toBeGreaterThanOrEqual(7);
    // Een mogelijkheid draagt niets over: er reist geen pakketje over een 'possible'-lijn.
    const possible = new Set(geo.connections.filter((c) => c.kind === "possible").map((c) => c.id));
    const travels = geo.steps.flatMap((s) => [...s.timeline, ...(s.choice?.options.flatMap((o) => o.timeline) ?? [])]).filter((e) => e.action === "travel");
    expect(travels.some((e) => possible.has(e.target))).toBe(false);
  });

  it("heeft voorspellingen bij minstens drie stappen", () => {
    expect(geo.steps.filter((s) => s.predict).length).toBeGreaterThanOrEqual(3);
  });

  it("belooft nergens een plek, ranking of citatie", () => {
    const text = JSON.stringify(geo).toLowerCase();
    for (const banned of ["gegarandeerd genoemd", "wordt gekozen", "wordt genoemd, ook bij", "meer waard dan bezocht"]) expect(text).not.toContain(banned);
  });
});

describe("podiumkaarten, ankers en voorspellingen in alle scènes", () => {
  it("noemen alleen bestaande kaarten en objecten, en elke voorspelling heeft een uitkomst", () => {
    const known = new Set<string>(EXHIBIT_IDS);
    for (const scene of allScenes) {
      const ids = new Set(scene.objects.map((o) => o.id));
      for (const s of scene.steps) {
        const where = `${scene.id}/${s.id}`;
        if (s.exhibit) expect(known.has(s.exhibit), `${where}: kaart ${s.exhibit}`).toBe(true);
        if (s.anchor) expect(ids.has(s.anchor), `${where}: anker ${s.anchor}`).toBe(true);
        for (const m of s.marks ?? []) if (m) expect(ids.has(m), `${where}: markering ${m}`).toBe(true);
        if (s.guide && s.marks) expect(s.marks.length, `${where}: markeringen per zin`).toBe(s.guide.length);
        if (s.predict) expect(s.predict.options.some((o) => o.id === s.predict!.answer), `${where}: voorspelling`).toBe(true);
      }
    }
  });
  it("AI zonder jargon heeft per stap een kaart en een leerdoel of samenvatting", () => {
    const s = getScene("ai-vier-lagen")!;
    for (const st of s.steps) {
      expect(st.exhibit, st.id).toBeTruthy();
      if (st.badge !== "samenvatting") expect(st.goal, st.id).toBeTruthy();
    }
    expect(s.steps.filter((st) => st.predict).length).toBeGreaterThanOrEqual(3);
  });
});

