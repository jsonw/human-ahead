import type { SceneDef, TimelineEvent } from "./types";

/**
 * Leestijd per zin van de kijkwijzer (ms bij tempo 1): rustig lezen, ongeveer 200 woorden per
 * minuut, met een vaste aanloop om het object te vinden. De speler wacht hierop (SceneView `beats`).
 */
export function readTime(text: string) {
  const words = text.trim().split(/\s+/).length;
  return Math.round(Math.min(6000, Math.max(2200, 900 + words * 300)));
}

/**
 * Regie per zin: wanneer hij op de tijdlijn begint en hoe lang hij blijft staan. Een zin met een
 * object begint bij de eerste gebeurtenis van dat object ná de vorige zin; zonder object (of zonder
 * gebeurtenis) zodra de vorige gelezen is.
 */
export function beatSchedule(scene: SceneDef, events: TimelineEvent[], guide: string[], marks: string[]) {
  const conn = new Map(scene.connections.map((c) => [c.id, c]));
  const touches = (e: TimelineEvent, id: string) => {
    if (e.action === "focus") return false;
    if (e.action === "draw" || e.action === "undraw" || e.action === "travel") {
      const c = conn.get(e.target);
      return Boolean(c && (c.from === id || c.to === id));
    }
    return e.target === id;
  };
  // Wachten mag alleen op een rustpunt: als er op dat moment iets halverwege is, schuift het moment
  // op naar het einde van die beweging (anders bevriest een lijn halverwege terwijl je leest).
  const end = (e: TimelineEvent) => e.start + e.duration + (e.action === "travel" ? (e.count - 1) * e.stagger : 0);
  const settle = (t: number) => {
    for (let k = 0; k < 8; k++) {
      const busy = events.filter((e) => e.action !== "focus" && e.action !== "pulse" && e.start < t && end(e) > t);
      if (!busy.length) break;
      t = Math.max(...busy.map(end));
    }
    return t;
  };
  let prev = 0;
  const at = guide.map((_, i) => {
    const id = marks[i];
    if (i === 0) {
      // De eerste zin telt pas vanaf het moment dat zijn object in beeld komt.
      const first = id ? events.filter((e) => touches(e, id)).map((e) => e.start) : [];
      prev = first.length ? Math.min(...first) : 0;
      return prev;
    }
    if (!id) return null;
    const starts = events.filter((e) => e.start >= prev && touches(e, id)).map((e) => e.start);
    if (!starts.length) return null;
    // Nooit vóór de vorige zin: anders wacht de klok op een moment dat al voorbij is.
    prev = settle(Math.max(prev, Math.min(...starts)));
    return prev;
  });
  return { at, hold: guide.map(readTime) };
}
