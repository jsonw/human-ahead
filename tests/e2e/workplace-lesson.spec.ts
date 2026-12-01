import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/**
 * De werkplek in een echte les (Visual Storytelling 2.0, 01-12-2026): cursus 9, les 1, stap 2 en 3
 * spelen op de werkplek van de groothandel. Dezelfde lesvorm (vertelkaart, Verder, Dit neem je mee),
 * met echt werk in beeld: overtypen, vergelijken, beantwoorden, en een week meten.
 */
const URL = "/app/courses/ai-operating-system/van-tool-first-naar-probleem-first";

async function open(page: Page, step: number, { reduced = false, size = { width: 1440, height: 900 } } = {}) {
  await page.addInitScript(() => {
    document.cookie = "ha-consent=" + encodeURIComponent(JSON.stringify({ necessary: true, preferences: true, analytics: false, marketing: false, updatedAt: "2026-01-01", version: 1 })) + "; path=/";
    try {
      localStorage.setItem("ha-tour-v1", "1");
    } catch {}
  });
  if (reduced) await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize(size);
  await page.goto("/demo");
  await expect(page).toHaveURL(/\/app/);
  await page.goto(`${URL}#stap-${step}`);
  await expect(page.locator("[data-workplace]")).toBeVisible();
}

const rect = async (page: Page, sel: string) => (await page.locator(sel).first().boundingBox())!;
const overlap = (a: { x: number; y: number; width: number; height: number }, b: typeof a) =>
  Math.max(0, Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y));

test.describe("de werkplek in de les", () => {
  test("stap 3: eerst aanvinken wat je meet, dan een week tellen", async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "laptopindeling");
    test.setTimeout(60_000);
    await open(page, 3);
    const note = page.locator("[data-story-note]");
    const check = page.locator("[data-wp-check]");
    await expect(check).toBeVisible();
    // De kaart legt de opdracht uit; Verder wacht tot de goede drie zijn aangevinkt.
    await expect(note).toBeVisible();
    await expect(note).toContainText("meetbaar");
    await expect(note.locator("[data-story-next]")).toBeDisabled();
    await check.getByLabel("Welke AI-tool we kunnen kopen").check();
    await expect(check).toContainText("Nog niet");
    await check.getByLabel("Welke AI-tool we kunnen kopen").uncheck();
    for (const l of ["Hoe vaak het per week gebeurt", "Hoeveel minuten het per keer kost", "Hoe vaak het misgaat"]) await check.getByLabel(l).check();
    await note.hover();
    await expect(note.locator("[data-story-next]")).toBeEnabled();
    await note.locator("[data-story-next]").click();
    // Een week tellen: streepjes en balken, daarna de uren per taak.
    await expect(page.locator("[data-workplace]")).toHaveAttribute("data-wp-ready", "true", { timeout: 15_000 });
    await expect(page.locator("[data-workplace]")).toContainText("8,8 uur");
    await expect(note).toContainText("nulmeting");
  });

  test("het actieve bureau staat ingezoomd, de vertelkaart ernaast en niet erop", async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "laptopindeling");
    await open(page, 2, { reduced: true, size: { width: 1280, height: 720 } });
    const note = page.locator("[data-story-note]");
    await note.locator("[data-story-next]").click();
    await expect(note).toContainText("2 van 6");
    const station = await rect(page, '[data-wp-station="binnendienst"] rect');
    await page.waitForTimeout(400);
    const n = await rect(page, "[data-story-note]");
    expect(overlap(n, station)).toBe(0);
    // Leesbaar: de documenttekst is op een laptop minstens 12 px.
    const px = await page.locator('[data-wp-station="binnendienst"] text').filter({ hasText: "Industrieweg 4" }).first().evaluate((el) => (el as SVGTextElement).getBoundingClientRect().height);
    expect(px).toBeGreaterThanOrEqual(12);
  });

  test("de camera glijdt van bureau naar bureau; het werk begint pas als hij stilstaat", async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "laptopindeling");
    test.setTimeout(60_000);
    await open(page, 2);
    const note = page.locator("[data-story-note]");
    const svg = page.locator("[data-wp-camera]");
    const x = async () => Number((await svg.getAttribute("viewBox"))?.split(" ")[0]);
    const stage = page.locator("[data-workplace]");
    // Tot en met de tikfout bij Anouk (moment 3). De muis op de kaart houdt het automatisch doorgaan tegen.
    for (let i = 0; i < 6 && (await stage.getAttribute("data-wp-beat")) !== "2"; i++) {
      await note.locator("[data-story-next]").hover();
      await expect(note.locator("[data-story-next]")).toBeEnabled({ timeout: 15_000 });
      if ((await stage.getAttribute("data-wp-beat")) !== "2") await note.locator("[data-story-next]").click();
    }
    await expect(stage).toHaveAttribute("data-wp-beat", "2");
    await expect(stage).toHaveAttribute("data-wp-ready", "true", { timeout: 15_000 });
    const from = await x();
    await note.locator("[data-story-next]").hover();
    await note.locator("[data-story-next]").click();
    await expect(stage).toHaveAttribute("data-wp-beat", "3");
    // Halverwege staat de camera tussen de twee bureaus, en is het werk van Ruud nog niet begonnen.
    await page.waitForTimeout(330);
    const mid = await x();
    expect(mid).toBeGreaterThan(from + 20);
    await expect(stage).not.toContainText("Bestelling");
    await expect(stage).toHaveAttribute("data-wp-ready", "true", { timeout: 15_000 });
    const to = await x();
    expect(mid).toBeLessThan(to - 20);
  });

  test("minder beweging: elk moment meteen in zijn eindtoestand", async ({ page }) => {
    await open(page, 2, { reduced: true });
    await expect(page.locator("[data-workplace]")).toHaveAttribute("data-wp-ready", "true");
    await expect(page.locator("[data-story-note]")).toBeVisible();
  });

  test("toegankelijkheid op de werkplek", async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "laptopindeling");
    await open(page, 3, { reduced: true });
    await page.waitForTimeout(800);
    const results = await new AxeBuilder({ page }).include("[data-canvas]").withTags(["wcag2a", "wcag2aa"]).analyze();
    expect(results.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((x) => x.target.join(" ")).slice(0, 2).join(" | ")}`)).toEqual([]);
  });

  test("telefoon: werkplek en vertelkaart onder elkaar, geen horizontaal scrollen", async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "eigen viewport");
    await open(page, 2, { reduced: true, size: { width: 390, height: 844 } });
    const note = page.locator("[data-story-note]");
    await expect(note).toBeVisible();
    const stage = await rect(page, "[data-workplace]");
    const n = await rect(page, "[data-story-note]");
    expect(n.y).toBeGreaterThanOrEqual(stage.y + stage.height - 2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  });
});

/**
 * Storyboard B (cursus 2, "We bouwen een bedrijfsassistent", stap 5): de assistent schrijft een concept
 * uit zijn kennis, belooft iets zonder bron, en de leerling beslist. Elke keuze speelt een eigen gevolg.
 */
test.describe("de werkplek van Sam: een keuze met gevolg", () => {
  test("versturen markeert de belofte, eerst naar Sam stuurt het concept door", async ({ page }, info) => {
    test.skip(info.project.name !== "desktop", "laptopindeling");
    test.setTimeout(60_000);
    await page.addInitScript(() => {
      document.cookie = "ha-consent=" + encodeURIComponent(JSON.stringify({ necessary: true, preferences: true, analytics: false, marketing: false, updatedAt: "2026-01-01", version: 1 })) + "; path=/";
      try {
        localStorage.setItem("ha-tour-v1", "1");
      } catch {}
    });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/demo");
    await expect(page).toHaveURL(/\/app/);
    await page.goto("/app/courses/ai-assistenten/we-bouwen-een-bedrijfsassistent#stap-5");
    // Eerst de voorspelling, dan de momenten op de werkplek.
    await page.locator("[data-predict]").getByRole("button", { name: /belofte/ }).click();
    await page.locator("[data-panel-back]").click();
    await expect(page.locator("[data-workplace]")).toBeVisible();
    const note = page.locator("[data-story-note]");
    for (let i = 0; i < 3; i++) await note.locator("[data-story-next]").click();
    await expect(note).toContainText("4 van 4");
    const choice = page.locator("[data-wp-choice]");
    await expect(note.locator("[data-story-next]")).toBeDisabled();
    // Versturen: de belofte wordt rood, met uitleg; het moment gaat niet vanzelf verder.
    await choice.getByRole("button", { name: "Versturen" }).click();
    await expect(choice.getByRole("status")).toContainText("Liever niet");
    await expect(page.locator("[data-workplace]")).toContainText("Belofte zonder bron");
    await expect(note.locator("[data-story-next]")).toBeEnabled();
    await expect(note.locator("[data-story-next]")).toHaveAttribute("data-auto", "stop");
    // Eerst naar Sam: het beeld gaat naar Sam, het concept staat in zijn lijst.
    await choice.getByRole("button", { name: "Eerst naar Sam" }).click();
    await expect(choice.getByRole("status")).toContainText("Goed");
    await expect(page.locator('[data-workplace] [data-object="sam"]')).toBeVisible();
    await expect(page.locator("[data-workplace]")).toContainText("Mail aan Mevr. Peters");
    await note.locator("[data-story-next]").click();
    await expect(page.locator("[data-walk-insight]")).toContainText("Dit neem je mee");
  });
});
