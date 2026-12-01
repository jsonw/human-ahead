import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const pages = ["/", "/membership", "/pricing", "/teams", "/courses", "/courses/ai-voor-ondernemers", "/blog/wat-is-geo", "/contact", "/login", "/register", "/verify/demo-a41c09e7d2b65f18", "/verify/demo-revoked-5e2f8a1c"];

for (const path of pages) {
  test(`no serious/critical axe violations on ${path}`, async ({ page }) => {
    await page.addInitScript(() => {
      document.cookie = "ha-consent=" + encodeURIComponent(JSON.stringify({ necessary: true, preferences: true, analytics: false, marketing: false, updatedAt: "2026-01-01", version: 1 })) + "; path=/";
    });
    await page.goto(path);
    // Let reveal/blur-in animations settle so contrast is measured on the final colours.
    await page.waitForTimeout(2500);
    // De vertelkaart komt pas als de beweging klaar is (30-11-2026) en vaagt dan in: meet op de eindkleur.
    await page.locator('[data-story-note][data-ready="false"]').first().waitFor({ state: "detached", timeout: 15_000 }).catch(() => {});
    await page.waitForTimeout(500);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(" | ")}`)).toEqual([]);
  });
}

test("demo dashboard and lesson pass axe", async ({ page }) => {
  // Vier pagina's met axe, elk met wachttijd voor animaties: ruimer dan de standaard.
  test.setTimeout(150000);
  await page.goto("/demo");
  const skip = page.getByRole("button", { name: /Overslaan/ });
  if (await skip.isVisible().catch(() => false)) await skip.click();
  for (const path of ["/app", "/app/courses/ai-voor-ondernemers/ai-zonder-jargon", "/app/courses/ai-voor-ondernemers/machine-learning-generatieve-ai-en-llms#stap-3", "/app/courses/ai-voor-ondernemers/hallucinaties-waarschijnlijkheid-en-betrouwbaarheid#stap-3", "/app/courses/ai-voor-ondernemers/waarom-ai-geen-database-of-zoekmachine-is#stap-9", "/app/courses/ai-voor-ondernemers/ai-zonder-jargon#stap-8", "/app/templates", "/app/courses/ai-klantcontact/ophalen-context-geven-antwoorden", "/app/visibility", "/app/achievements", "/app/courses/ai-assistenten/we-bouwen-een-bedrijfsassistent#stap-5"]) {
    await page.goto(path);
    // Let reveal/blur-in animations settle so contrast is measured on the final colours.
    await page.waitForTimeout(2500);
    await page.locator('[data-story-note][data-ready="false"]').first().waitFor({ state: "detached", timeout: 15_000 }).catch(() => {});
    await page.waitForTimeout(500);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(serious.map((v) => `${path} ${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(" | ")}`)).toEqual([]);
  }
});

test("keyboard: skip link and focus order on the homepage", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: /Naar de inhoud/ })).toBeFocused();
});
