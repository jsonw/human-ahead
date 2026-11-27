import { expect, test, type Page } from "@playwright/test";

/**
 * Voorbeeldkaarten en regie (27-11-2026): elke stap heeft een voorbeeld naast het model, de
 * samenvatting toont de route van de les, en de kijkwijzer loopt mee met de klok: pauze zet ook
 * de zinnen stil, en het tempo blijft bewaard.
 */
const URL = "/app/courses/ai-marketing/positionering-en-kanaal";

async function open(page: Page, step: number, reduced = true) {
  await page.addInitScript(() => {
    document.cookie = "ha-consent=" + encodeURIComponent(JSON.stringify({ necessary: true, preferences: true, analytics: false, marketing: false, updatedAt: "2026-01-01", version: 1 })) + "; path=/";
    try {
      // Eén keer per test opruimen, niet bij elke navigatie (het tempo moet een herlaadbeurt overleven).
      if (!sessionStorage.getItem("e2e-clean")) {
        localStorage.removeItem("ha-lesson-panel");
        localStorage.removeItem("ha-lesson-focus");
        localStorage.removeItem("ha-tempo");
        sessionStorage.setItem("e2e-clean", "1");
      }
    } catch {}
  });
  if (reduced) await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 900 });
  // De les zit achter de app: eerst de demo in (zoals demo.spec).
  await page.goto("/demo");
  await expect(page).toHaveURL(/\/app/);
  await page.goto(`${URL}#stap-${step}`);
  await expect(page.locator("[data-scene]")).toBeVisible();
}

test.describe("voorbeeldkaarten", () => {
  test("elke stap een voorbeeld naast het model; samenvatting toont de route", async ({ page }) => {
    await open(page, 1);
    const canvas = page.locator("[data-canvas]");
    const kinds: string[] = [];
    for (let i = 1; i <= 7; i++) {
      const card = canvas.locator("[data-example-card]");
      await expect(card).toBeVisible();
      kinds.push((await card.getAttribute("data-example-card")) ?? "");
      await page.locator("body").press("ArrowRight");
    }
    // Afwisselende vormen, niet zeven keer hetzelfde.
    expect(new Set(kinds).size).toBeGreaterThanOrEqual(4);
    await expect(canvas.locator("[data-example-card]")).toContainText("De les in één oogopslag");
  });

  test("vergelijking toont zwak en sterk; inspector heeft een uitleg", async ({ page }) => {
    await open(page, 3);
    const canvas = page.locator("[data-canvas]");
    await expect(canvas.locator('[data-example="compare"]')).toContainText("Kan iedereen zeggen");
    await canvas.getByRole("button", { name: "Concurrenten: bekijken" }).click();
    await expect(canvas.locator("[data-inspect]")).toContainText("toets voor de jouwe");
  });
});

test.describe("regie van de kijkwijzer", () => {
  test("pauze zet de zinnen stil; tempo blijft bewaard", async ({ page }) => {
    test.slow();
    await open(page, 2, false);
    const canvas = page.locator("[data-canvas]");
    const dots = canvas.getByRole("group", { name: "Zinnen van de kijkwijzer" }).getByRole("button");
    await expect(dots).toHaveCount(3);
    await expect(dots.nth(0)).toHaveAttribute("aria-current", "step");
    // Meteen pauzeren: na ruim de leestijd van de eerste zin staat die er nog.
    await canvas.getByRole("button", { name: /^Pauzeren/ }).click();
    await page.waitForTimeout(3500);
    await expect(dots.nth(0)).toHaveAttribute("aria-current", "step");
    // Verder spelen: de volgende zin komt.
    await canvas.getByRole("button", { name: /^Afspelen/ }).click();
    await expect(dots.nth(1)).toHaveAttribute("aria-current", "step", { timeout: 8000 });
    // Tempo: wisselen en bewaren.
    await canvas.getByRole("button", { name: /^Tempo 1 keer/ }).click();
    await expect(canvas.getByRole("button", { name: /^Tempo 0,75 keer/ })).toBeVisible();
    await page.reload();
    await expect(page.locator("[data-canvas]").getByRole("button", { name: /^Tempo 0,75 keer/ })).toBeVisible();
  });
});
