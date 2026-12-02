import { expect, test } from "@playwright/test";

/**
 * Openingsdia per stap (30-11-2026): eerst het probleem of de vraag van de stap in lopende tekst, dan het
 * model. De leerling kan de dia's uitzetten in "Meer"; dat blijft bewaard. Deze test gebruikt de
 * standaardinstelling (dia's aan); de andere tests zetten ze uit (zie playwright.config.ts).
 */
test.use({ storageState: { cookies: [], origins: [] } });

test("eerst de dia met het probleem, dan het model; uitzetten in Meer blijft bewaard", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "laptopindeling");
  await page.addInitScript(() => {
    document.cookie = "ha-consent=" + encodeURIComponent(JSON.stringify({ necessary: true, preferences: true, analytics: false, marketing: false, updatedAt: "2026-01-01", version: 1 })) + "; path=/";
  });
  await page.goto("/demo");
  await page.goto("/app/courses/ai-content/doel-doelgroep-onderwerp-vorm-verspreiding-conversie#stap-2");
  const intro = page.locator("[data-step-intro]");
  await expect(intro).toBeVisible({ timeout: 15_000 });
  await expect(intro).toContainText("Zes vragen, per stuk");
  await expect(intro).toContainText("call-to-action");
  // Zolang de dia er staat, wacht het model: geen vertelkaart.
  await expect(page.locator("[data-story-note]")).toHaveCount(0);
  await intro.getByRole("button", { name: "Bekijk het in het diagram" }).click();
  await expect(intro).toHaveCount(0);
  await expect(page.locator("[data-story-note]")).toBeVisible();
  // Uitzetten in Meer: de volgende stap begint meteen met het model.
  const bar = page.locator("[data-stage-bar]");
  const b = await bar.boundingBox();
  await page.mouse.move(b!.x + b!.width / 2, b!.y + b!.height / 2);
  await bar.getByRole("button", { name: "Meer opties" }).click();
  await page.locator("[data-intro-toggle]").click();
  await expect(page.locator("[data-intro-toggle]")).toHaveAttribute("aria-pressed", "false");
  await page.keyboard.press("Escape");
  await page.goto("/app/courses/ai-content/doel-doelgroep-onderwerp-vorm-verspreiding-conversie#stap-3");
  await expect(page.locator("[data-walk-head]")).toBeVisible({ timeout: 15_000 });
  await expect(page.locator("[data-step-intro]")).toHaveCount(0);
});
