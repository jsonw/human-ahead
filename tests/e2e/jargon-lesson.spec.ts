import { expect, test } from "@playwright/test";

/** "AI zonder jargon": de eerste gratis les, nu met kaarten en voorspellingen op het canvas. */
const URL = "/courses/ai-voor-ondernemers/preview/ai-zonder-jargon";

test("AI zonder jargon: voorspellen, de regel laten lopen, tools indelen", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() => {
    document.cookie = "ha-consent=" + encodeURIComponent(JSON.stringify({ necessary: true, preferences: true, analytics: false, marketing: false, updatedAt: "2026-01-01", version: 1 })) + "; path=/";
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${URL}#stap-2`);
  const canvas = page.locator("[data-canvas]");
  const predict = canvas.locator("[data-predict]");
  await predict.getByRole("button", { name: /Nee, het woord staat er niet in/ }).click();
  await expect(predict).toContainText("Goed voorspeld");
  await canvas.getByRole("button", { name: "Laat de regel lopen", exact: true }).click();
  await expect(canvas).toContainText("De regel ziet het niet");

  await page.goto(`${URL}#stap-6`);
  const sort = canvas.locator('[data-exhibit="jargon-sort"]');
  await sort.getByRole("group", { name: /Thermostaat met een vast schema/ }).getByRole("button", { name: "Regels" }).click();
  await expect(sort).toContainText("Klopt.");
  await sort.getByRole("group", { name: /zelf herinneringen/ }).getByRole("button", { name: "Machine learning" }).click();
  await expect(sort).toContainText("Eerder agent.");
});
