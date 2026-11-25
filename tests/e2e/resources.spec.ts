import { expect, test } from "@playwright/test";

/** Materiaal in de app: de checklist vink je af, en de vinkjes blijven staan na herladen. */
test.describe("materiaal", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      document.cookie = "ha-consent=" + encodeURIComponent(JSON.stringify({ necessary: true, preferences: true, analytics: false, marketing: false, updatedAt: "2026-01-01", version: 1 })) + "; path=/";
    });
    await page.goto("/demo");
    await page.waitForURL(/\/app/);
  });

  test("een checklist opent in de app en onthoudt de vinkjes", async ({ page }) => {
    await page.goto("/app/templates");
    await page.getByRole("link", { name: "Afvinken in de app" }).first().click();
    await expect(page).toHaveURL(/\/app\/templates\/[a-z0-9-]+$/);
    const progress = page.getByRole("progressbar", { name: "Afgevinkt in dit materiaal" });
    await expect(progress).toBeVisible();
    const first = page.getByRole("checkbox").first();
    await expect(async () => {
      await first.check();
      await expect(progress).toHaveAttribute("aria-valuenow", "1", { timeout: 1000 });
    }).toPass({ timeout: 15000 });
    await page.reload();
    await expect(page.getByRole("progressbar", { name: "Afgevinkt in dit materiaal" })).toHaveAttribute("aria-valuenow", "1");
    await expect(page.getByRole("checkbox").first()).toBeChecked();
  });
});
