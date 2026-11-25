import { describe, expect, it } from "vitest";
import { ATTENTION, ATTENTION_SENTENCE, EMBEDDINGS, cosine, neighbours, nextCandidates, rng, sample, tokenize } from "@/lab/toy-model";
import { PATTERN_PROMPTS, argmax, distribution, pickContinuation, probabilitySum } from "@/lab/pattern-or-fact";

describe("speelgoedmodel", () => {
  it("hakt lange woorden in stukjes en houdt korte heel", () => {
    const t = tokenize("Schrijf een herinnering voor de klant.");
    expect(t.map((x) => x.text)).toEqual(["Schrijf", "een", "herinner", "ing", "voor", "de", "klant", "."]);
    expect(t.filter((x) => x.piece).map((x) => x.text)).toEqual(["ing"]);
    expect(t.every((x) => x.id >= 0 && x.id < 50257)).toBe(true);
  });

  it("voorspelt 'betaald' na 'uw factuur is nog niet' en een bedrag na 'uurtarief voor projectmanagement is €'", () => {
    const a = nextCandidates("beste klant , uw factuur is nog niet");
    expect(a[0].token).toBe("betaald");
    expect(a.reduce((s, c) => s + c.p, 0)).toBeCloseTo(1, 6);
    const b = nextCandidates("ons uurtarief voor projectmanagement is €");
    expect(b.map((c) => c.token)).toContain("125");
    expect(b.every((c) => /^\d+$/.test(c.token))).toBe(true);
  });

  it("een hogere temperatuur maakt de verdeling vlakker, een lagere scherper", () => {
    const cold = nextCandidates("beste klant , uw factuur is nog niet", 0.3);
    const hot = nextCandidates("beste klant , uw factuur is nog niet", 3);
    expect(cold[0].p).toBeGreaterThan(hot[0].p);
    expect(hot[hot.length - 1].p).toBeGreaterThan(cold[cold.length - 1].p);
  });

  it("valt terug op bigram en unigram als de context onbekend is", () => {
    expect(nextCandidates("iets volstrekt onbekends").length).toBeGreaterThan(0);
    expect(nextCandidates("")[0].token).toBeDefined();
  });

  it("trekt herhaalbaar met een zaadje", () => {
    const c = nextCandidates("beste klant , uw factuur is nog niet", 1.5);
    const a = rng(7);
    const b = rng(7);
    expect(sample(c, a()).token).toBe(sample(c, b()).token);
  });

  it("zet verwante woorden dicht bij elkaar", () => {
    expect(neighbours("factuur").map((n) => n.word)).toContain("betaling");
    expect(neighbours("kat").map((n) => n.word)).toContain("poes");
    expect(cosine([1, 0, 0], [1, 0, 0])).toBeCloseTo(1);
    expect(new Set(EMBEDDINGS.map((e) => e.word)).size).toBe(EMBEDDINGS.length);
  });

  it("aandachtsgewichten wijzen alleen naar eerdere woorden en tellen op tot 1", () => {
    for (const [i, rows] of Object.entries(ATTENTION)) {
      expect(rows.every(([j]) => j < Number(i) && j >= 0 && j < ATTENTION_SENTENCE.length)).toBe(true);
      expect(rows.reduce((s, [, w]) => s + w, 0)).toBeCloseTo(1, 6);
    }
  });
});

describe("patroon of feit", () => {
  it("heeft 6 tot 8 beginnen met elk drie vervolgen waarvan de kansen optellen tot 1", () => {
    expect(PATTERN_PROMPTS.length).toBeGreaterThanOrEqual(6);
    expect(PATTERN_PROMPTS.length).toBeLessThanOrEqual(8);
    expect(new Set(PATTERN_PROMPTS.map((p) => p.id)).size).toBe(PATTERN_PROMPTS.length);
    for (const p of PATTERN_PROMPTS) {
      expect(p.continuations).toHaveLength(3);
      expect(probabilitySum(p)).toBeCloseTo(1, 6);
      expect(p.continuations.every((c) => c.p > 0 && c.why.length > 0)).toBe(true);
    }
  });

  it("elk begin heeft minstens één vervolg dat alleen patroon is; zonder bron is alles patroon", () => {
    for (const p of PATTERN_PROMPTS) {
      expect(p.continuations.some((c) => !c.grounded)).toBe(true);
      if (p.hasSource) expect(p.continuations.filter((c) => c.grounded)).toHaveLength(1);
      else expect(p.continuations.every((c) => !c.grounded)).toBe(true);
    }
  });

  it("kiest bij temperatuur 0 altijd de hoogste kans, ongeacht het toevalsgetal", () => {
    for (const p of PATTERN_PROMPTS) {
      const top = argmax(p.continuations.map((c) => c.p));
      for (const r of [0, 0.37, 0.999]) expect(pickContinuation(p, 0, r)).toBe(top);
      expect(distribution(p, 0)[top]).toBe(1);
    }
    // In het voorbeeld met zonnepanelen wint het patroon (9 procent), niet het feit (0 procent).
    const solar = PATTERN_PROMPTS.find((p) => p.id === "zonnepanelen")!;
    expect(solar.continuations[pickContinuation(solar, 0)].grounded).toBe(false);
  });

  it("een hogere temperatuur maakt de verdeling vlakker en blijft optellen tot 1", () => {
    const p = PATTERN_PROMPTS[0];
    const warm = distribution(p, 1);
    const hot = distribution(p, 2);
    expect(warm.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 6);
    expect(hot.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 6);
    expect(Math.max(...hot)).toBeLessThan(Math.max(...warm));
    expect(pickContinuation(p, 1, 0.999)).toBe(2);
  });
});
