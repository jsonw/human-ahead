import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

/**
 * Referentiescène Visual Storytelling 2.0 (01-12-2026): eigen tempo, één tekstplek, meten met uitleg,
 * kiezen met zichtbaar gevolg, tekstversie, diepe link en geen ernstige axe-meldingen.
 */
const URL = "/prototype/terugkerend-werk";

async function next(page: import("@playwright/test").Page) {
  const b = page.locator("[data-scene-next]");
  await expect(page.locator('[data-caption-ready="true"]')).toBeVisible({ timeout: 15_000 });
  await expect(b).toBeEnabled({ timeout: 15_000 });
  await b.click();
}

test("de scène: overtypen, vergelijken, meten en kiezen", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "laptopindeling");
  test.setTimeout(120_000);
  await page.goto(URL);
  await expect(page.locator("[data-reference-scene] h2")).toHaveText("Een gewone dinsdag");
  // Stap 2: Anouk, drie momenten. De tekst komt pas na de beweging.
  await next(page);
  await expect(page.locator("[data-reference-scene] h2")).toHaveText("Anouk typt over");
  await next(page);
  await expect(page.locator('[data-caption-ready="false"]')).toHaveCount(1);
  await next(page);
  await next(page);
  // Stap 3 en 4.
  await expect(page.locator("[data-reference-scene] h2")).toHaveText("Ruud vergelijkt");
  for (let i = 0; i < 3; i++) await next(page);
  await expect(page.locator("[data-reference-scene] h2")).toHaveText("Sanne beantwoordt");
  for (let i = 0; i < 3; i++) await next(page);
  // Stap 5: meten. Verder kan pas met de drie goede keuzes; de tool-vraag krijgt uitleg.
  await expect(page.locator("[data-measure]")).toBeVisible();
  await expect(page.locator("[data-scene-next]")).toBeDisabled();
  await page.getByLabel("Welke AI-tool we kunnen kopen").check();
  await expect(page.locator("[data-measure]")).toContainText("Nog niet");
  await page.getByLabel("Welke AI-tool we kunnen kopen").uncheck();
  for (const l of ["Hoe vaak het per week gebeurt", "Hoeveel minuten het per keer kost", "Hoe vaak het misgaat"]) await page.getByLabel(l).check();
  await next(page);
  await expect(page.locator('[data-caption-ready="true"]')).toBeVisible({ timeout: 15_000 });
  // Stap 6: kiezen, met uitleg en een zichtbaar gevolg.
  await next(page);
  await expect(page.locator("[data-scene-next]")).toBeDisabled();
  await page.locator('[data-choose="ruud"]').click();
  await expect(page.getByRole("status")).toContainText("Sterkste start");
  await expect(page).toHaveURL(/#stap-6$/);
});

test("diepe link, tekstversie en toegankelijkheid", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "laptopindeling");
  await page.goto(`${URL}#stap-3`);
  await expect(page.locator("[data-reference-scene] h2")).toHaveText("Ruud vergelijkt");
  await expect(page.locator('[data-caption-ready="true"]')).toBeVisible({ timeout: 15_000 });
  // De kaart vaagt in (500 ms): meet op de eindkleur.
  await page.waitForTimeout(800);
  const results = await new AxeBuilder({ page }).include("[data-reference-scene]").withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(results.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => v.id)).toEqual([]);
  await page.locator("[data-text-version]").click();
  await expect(page.locator("[data-text-only]")).toContainText("Regel vier niet");
  await expect(page.locator("[data-text-only]")).toContainText("Voorbeeldcijfers");
});

test("minder beweging: meteen de eindtoestand en de tekst", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "laptopindeling");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${URL}#stap-2`);
  await expect(page.locator('[data-caption-ready="true"]')).toBeVisible();
  await page.locator("[data-scene-next]").click();
  await expect(page.locator('[data-caption-ready="true"]')).toBeVisible();
});

test("telefoon: meten en kiezen als drie rijen onder elkaar", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "eigen viewport");
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${URL}#stap-5`);
  const rows = page.locator("[data-stacked] > li");
  await expect(rows).toHaveCount(3);
  await expect(page.locator("[data-stacked]")).toContainText("Regel 4: besteld 10, gefactureerd 12");
  for (const l of ["Hoe vaak het per week gebeurt", "Hoeveel minuten het per keer kost", "Hoe vaak het misgaat"]) await page.getByLabel(l).check();
  await next(page);
  await expect(page.locator('[data-caption-ready="true"]')).toBeVisible({ timeout: 15_000 });
  await next(page);
  await page.locator('[data-choose="ruud"]').click();
  await expect(page.locator('[data-choose="ruud"]')).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("status")).toContainText("Sterkste start");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
