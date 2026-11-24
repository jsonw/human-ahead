import { expect, test } from "@playwright/test";

/** De interactieve labs in de les over machine learning: bedienbaar, deterministisch, en stil bij minder beweging. */
test.describe("labs", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      document.cookie = "ha-consent=" + encodeURIComponent(JSON.stringify({ necessary: true, preferences: true, analytics: false, marketing: false, updatedAt: "2026-01-01", version: 1 })) + "; path=/";
    });
    await page.goto("/demo");
    await page.waitForURL(/\/app/);
  });

  test("tokens, next word, temperature and attention respond to input", async ({ page }) => {
    await page.goto("/app/courses/ai-voor-ondernemers/machine-learning-generatieve-ai-en-llms#stap-3");
    const tokenizer = page.locator("[data-lab]").filter({ hasText: "Tekst wordt stukjes" });
    const tokens = tokenizer.getByRole("list", { name: "Tokens" }).getByRole("listitem");
    await expect(tokens).toHaveCount(18);
    await tokenizer.getByRole("textbox").fill("Klant belt.");
    await expect(tokens).toHaveCount(3);

    // Stap 4 bevat het volgend-woordlab; stap 3 verbergt het.
    const next = page.locator("[data-lab]").filter({ hasText: "Voorspel, voeg toe" });
    await expect(next).toBeHidden();
    await page.getByRole("tab").nth(3).click();
    await expect(next).toBeVisible();
    const written = next.locator("[data-written]");
    await next.getByRole("button", { name: "Volgend woord trekken" }).click();
    await expect(written).not.toHaveAttribute("data-written", "");
    await next.getByRole("button", { name: "Opnieuw" }).click();
    await expect(written).toHaveAttribute("data-written", "");

    // Temperatuur verandert de verdeling: bij een lage waarde wint "betaald" sterker.
    const slider = next.getByRole("slider", { name: "Temperatuur" });
    const top = () => next.getByRole("button", { name: /^betaald/ }).textContent();
    const before = await top();
    await slider.fill("0.3");
    await expect.poll(top).not.toBe(before);

    // Uurtarief: na "€" alleen bedragen.
    await next.getByRole("button", { name: "Uurtarief" }).click();
    await next.getByRole("button", { name: "Volgend woord trekken" }).click();
    await expect(written).toHaveAttribute("data-written", /^\d+$/);

    // Aandacht: kies een ander woord, de toelichting volgt.
    const attention = page.locator("[data-lab]").filter({ hasText: "Elk woord kijkt terug" });
    await attention.getByRole("button", { name: "Kijk vanuit zijn" }).click();
    await expect(attention).toContainText("zijn kijkt vooral naar klant");
  });

  test("reduced motion: labs render their end state without waiting", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/app/courses/ai-voor-ondernemers/machine-learning-generatieve-ai-en-llms#stap-3");
    const tokenizer = page.locator("[data-lab]").filter({ hasText: "Tekst wordt stukjes" });
    const chip = tokenizer.getByRole("list", { name: "Tokens" }).getByRole("listitem").first().locator("span").first();
    await expect(chip).toHaveCSS("opacity", "1");
  });
});
