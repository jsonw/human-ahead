import { expect, test } from "@playwright/test";
import { startLesson, throughMoments } from "./helpers";

/**
 * Werkstuk (29-11-2026): aan het eind van een stap met een nieuwe versie opent het werkstuk naast
 * het model, met het nieuwe gemarkeerd. Het inzicht blijft staan (de stap begint niet opnieuw),
 * en de knop "Werkstuk" opent of sluit het op elk moment.
 */
test.describe("werkstuk", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      document.cookie = "ha-consent=" + encodeURIComponent(JSON.stringify({ necessary: true, preferences: true, analytics: false, marketing: false, updatedAt: "2026-01-01", version: 1 })) + "; path=/";
    });
    await page.goto("/demo");
    await expect(page).toHaveURL(/\/app/);
  });

  test("opent na de stap met de nieuwe regels, naast het inzicht", async ({ page, isMobile }) => {
    test.skip(isMobile, "laptopweergave");
    await page.goto("/app/courses/ai-assistenten/vijf-standaardworkflows#stap-2");
    // Diepe link naar een stap: de les opent meteen op die stap (of de opening biedt "Ga verder").
    const resume = page.locator("[data-opening-resume]");
    if (await resume.isVisible({ timeout: 5000 }).catch(() => false)) await resume.click();
    else await startLesson(page);
    await throughMoments(page);
    const card = page.locator("[data-work-card]");
    await expect(card).toBeVisible({ timeout: 20_000 });
    await expect(card.locator("[data-work-lines]")).toBeVisible();
    await expect(card.locator('[data-mark="new"]').first()).toBeVisible();
    await expect(card.locator("strong").first()).toBeVisible();
    await expect(page.locator("[data-walk-insight]")).toBeVisible();
    // Het klokje loopt in "Volgende stap".
    await expect(page.locator("[data-walk-next] [data-read-ring]")).toBeVisible();

    // Zelf sluiten en weer openen.
    const toggle = page.locator("[data-work-toggle]");
    await toggle.click();
    await expect(card).toHaveCount(0);
    await toggle.click();
    await expect(page.locator("[data-work-card]")).toBeVisible();
  });
});
