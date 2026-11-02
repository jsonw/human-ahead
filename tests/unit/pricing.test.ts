import { describe, expect, it } from "vitest";
import { foundingOffer, getPlan, plans, yearlyAsMonthly, yearlySavings } from "@/config/pricing";

describe("pricing config", () => {
  it("keeps the launch price points", () => {
    expect(getPlan("explore").monthly).toBe(0);
    expect(getPlan("ahead").monthly).toBe(39);
    expect(getPlan("ahead").yearly).toBe(349);
    expect(getPlan("ahead-pro").monthly).toBe(79);
    expect(getPlan("ahead-pro").yearly).toBe(749);
    expect(getPlan("teams").monthly).toBe(299);
    expect(foundingOffer.yearly).toBe(249);
  });
  it("derives monthly equivalents and savings instead of hardcoding them", () => {
    const ahead = getPlan("ahead");
    expect(yearlyAsMonthly(ahead)).toBeCloseTo(29.08, 2);
    expect(yearlySavings(ahead)).toBe(39 * 12 - 349);
    expect(yearlySavings(getPlan("explore"))).toBe(0);
  });
  it("presents consumer plans incl. VAT and Teams excl. VAT", () => {
    for (const p of plans) expect(p.vat).toBe(p.id === "teams" ? "excl" : "incl");
  });
  it("throws on unknown plans", () => {
    expect(() => getPlan("gold" as never)).toThrow();
  });
});
