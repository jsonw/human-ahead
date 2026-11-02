import { expect, test, type Page } from "@playwright/test";

/**
 * Geen enkele pagina mag horizontaal scrollen. Een telefoon die zijwaarts
 * schuift verbergt inhoud en laat Chrome de pagina uitzoomen, waardoor alle
 * tekst kleiner wordt. Dit is de vangrail onder de responsive-afspraken.
 */

const publicRoutes = [
  "/",
  "/courses",
  "/courses/ai-voor-ondernemers",
  "/membership",
  "/pricing",
  "/academy",
  "/guides",
  "/playbooks",
  "/tools",
  "/blog",
  "/stories",
  "/for-business",
];

const memberRoutes = [
  "/app",
  "/app/learn",
  "/app/courses/ai-assistenten",
  "/app/courses/ai-assistenten/we-bouwen-een-bedrijfsassistent",
  "/app/execute",
  "/app/growth",
  "/app/visibility",
  "/app/templates",
  "/app/achievements",
  "/app/settings",
];

async function presetConsent(page: Page) {
  await page.addInitScript(() => {
    document.cookie =
      "ha-consent=" +
      encodeURIComponent(JSON.stringify({ necessary: true, preferences: true, analytics: false, marketing: false, updatedAt: "2026-01-01", version: 1 })) +
      "; path=/";
  });
}

/** Geeft de breedste elementen terug die buiten de viewport steken. */
async function overflow(page: Page) {
  return page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const culprits: string[] = [];
    document.querySelectorAll("*").forEach((el) => {
      const box = el.getBoundingClientRect();
      if (box.right > vw + 1 && box.width > 0) {
        const label = `${el.tagName}.${(el.getAttribute("class") || "").slice(0, 60)}`;
        if (!culprits.includes(label)) culprits.push(label);
      }
    });
    return { scrollWidth: document.documentElement.scrollWidth, clientWidth: vw, culprits: culprits.slice(0, 5) };
  });
}

for (const [name, width] of [
  ["mobiel", 390],
  ["tablet", 768],
  ["laptop", 1280],
] as const) {
  test.describe(`geen horizontale overflow op ${name} (${width}px)`, () => {
    test.use({ viewport: { width, height: 900 } });

    test(`publieke pagina's op ${width}px`, async ({ page }) => {
      await presetConsent(page);
      for (const route of publicRoutes) {
        await page.goto(route);
        await page.waitForLoadState("networkidle");
        const result = await overflow(page);
        expect(result.scrollWidth, `${route} scrollt horizontaal — ${result.culprits.join(" | ")}`).toBeLessThanOrEqual(result.clientWidth + 1);
      }
    });

    test(`leeromgeving op ${width}px`, async ({ page }) => {
      await presetConsent(page);
      await page.goto("/demo");
      await expect(page).toHaveURL(/\/app/);
      for (const route of memberRoutes) {
        await page.goto(route);
        await page.waitForLoadState("networkidle");
        const result = await overflow(page);
        expect(result.scrollWidth, `${route} scrollt horizontaal — ${result.culprits.join(" | ")}`).toBeLessThanOrEqual(result.clientWidth + 1);
      }
    });
  });
}
