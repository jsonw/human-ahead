import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { finishLesson, openMore, startLesson, throughMoments } from "./helpers";

/**
 * Referentieles "Wat is GEO en wat verandert er werkelijk?" (audit 27-11-2026). Controleert wat de
 * audit vroeg: elf stappen met de afronding in de flow (geen venster), een model met getypeerde
 * verbindingen, keuzes zonder voorselectie met uitleg ná de keuze, een echte oefening met feedback,
 * één vervolgactie, en geen horizontale overflow op een telefoon.
 */
const URL = "/courses/seo-geo-ai-search/preview/wat-is-geo-en-wat-verandert-er-werkelijk";

async function open(page: Page, step = 1) {
  await page.addInitScript(() => {
    document.cookie = "ha-consent=" + encodeURIComponent(JSON.stringify({ necessary: true, preferences: true, analytics: false, marketing: false, updatedAt: "2026-01-01", version: 1 })) + "; path=/";
    try {
      localStorage.removeItem("ha-geo-lab-v1");
      localStorage.removeItem("ha-lesson-panel");
      localStorage.removeItem("ha-lesson-focus");
    } catch {}
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${URL}#stap-${step}`);
  // Stap 1 begint met de opening van de les (op een telefoon zonder podium).
  if (step === 1) await startLesson(page);
  await expect(page.locator("[data-scene]")).toBeVisible();
}

test.describe("GEO-referentieles", () => {
  test("elf stappen, model en podiumkaart, afronding in de flow", async ({ page }) => {
    await open(page);
    await expect(page.getByRole("tab")).toHaveCount(11);
    await expect(page.getByRole("tab", { name: /Afronden/ })).toHaveCount(0);
    // Eerst voorspellen (of overslaan), dan het voorbeeld.
    await page.locator('[data-exhibit="geo-vraag"] [data-predict]').getByRole("button", { name: /Overslaan/ }).click();
    await expect(page.locator('[data-exhibit="geo-vraag"]')).toContainText("warmtepomp");
    await expect(page.locator('[data-connection-label]').first()).toBeAttached();
    // Pijltjestoetsen bladeren door de stappen.
    await page.locator("body").press("ArrowRight");
    await expect(page).toHaveURL(/#stap-2$/);
    // Eén paneel tegelijk (30-11-2026): het voorbeeld komt na de momenten.
    await throughMoments(page);
    await page.locator("[data-walk-example]").click();
    await expect(page.locator('[data-exhibit="geo-definitie"]')).toBeVisible();
  });

  test("kennischeck: geen voorselectie, uitleg pas na een keuze", async ({ page }) => {
    await open(page, 3);
    const group = page.getByRole("group", { name: /Wat klopt er over SEO en GEO/ });
    await expect(group.locator('[aria-pressed="true"]')).toHaveCount(0);
    await expect(page.locator("[data-choice] [role=status]")).toHaveCount(0);
    await group.getByRole("button", { name: /GEO vervangt SEO/ }).click();
    await expect(page.locator("[data-choice] [role=status]")).toContainText("Niet helemaal");
    await group.getByRole("button", { name: /Ze overlappen/ }).click();
    await expect(page.locator("[data-choice] [role=status]")).toContainText("Klopt");
  });

  test("bedrijven vergelijken: markeringen met uitleg", async ({ page }) => {
    await open(page, 6);
    const ex = page.locator('[data-exhibit="geo-vergelijk"]');
    await ex.getByRole("button", { name: /uitstekende service/ }).click();
    await expect(ex).toContainText("Een oordeel over jezelf");
    await ex.getByRole("button", { name: /Claims markeren/ }).click();
    await expect(ex.getByRole("button", { name: /uitstekende service/ })).toHaveCount(0);
  });

  test("GEO Content Lab: kiezen, feedback per keuze, opnieuw", async ({ page }) => {
    await open(page, 10);
    // Het lab is de kaart van deze stap: na de momenten, of via "Bekijk het voorbeeld".
    await throughMoments(page);
    if (!(await page.locator("[data-geo-lab]").count())) await page.locator("[data-walk-example]").click();
    const lab = page.locator("[data-geo-lab]");
    await lab.getByRole("button", { name: "veel ervaring" }).click();
    await expect(lab).toContainText("Hoeveel, waarin, waar?");
    await lab.getByLabel("Noem je werkgebied").check();
    await lab.getByLabel(/beste installateur van Nederland/).check();
    await expect(lab).toContainText("Werkgebied: Amersfoort");
    await lab.getByRole("button", { name: "Controleer mijn keuze" }).click();
    await expect(lab).toContainText("Helpt: noem je werkgebied");
    await expect(lab).toContainText("Helpt niet: schrijf");
    await expect(lab).toContainText("Nog niet gekozen");
    await expect(lab).toContainText("Oefening gedaan");
    await lab.getByRole("button", { name: "Opnieuw" }).click();
    await expect(lab.getByLabel("Noem je werkgebied")).not.toBeChecked();
    await expect(lab).not.toContainText("Nog niet gekozen");
  });

  test("afsluiting: één vervolgactie, geen venster", async ({ page }) => {
    await open(page, 11);
    await finishLesson(page);
    await expect(page.locator("dialog[open]")).toHaveCount(0);
    const cta = page.locator("[data-finale-body]").getByRole("link", { name: /Bewaar je voortgang en ga verder/ });
    await expect(cta).toBeVisible();
    expect(await cta.getAttribute("href")).toContain("/register?next=");
    // Afronden staat sinds 01-12-2026 groot op het podium; terug naar de les voor het voorbeeld.
    await expect(page.locator("[data-stage-finale]")).toBeVisible();
    await page.locator("[data-stage-finale-close]").click();
    await page.locator("[data-walk-example]").click();
    await expect(page.locator('[data-exhibit="geo-recap"]')).toContainText("Checklist voor je eigen site");
  });

  test("geen ernstige axe-meldingen op de vergelijking en de oefening", async ({ page }) => {
    for (const step of [6, 10]) {
      await open(page, step);
      await page.waitForTimeout(1200);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(serious.map((v) => `stap ${step} · ${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(" | ")}`)).toEqual([]);
    }
  });

  test("geen horizontale overflow op een telefoon", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const step of [1, 6, 10]) {
      await open(page, step);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `stap ${step}`).toBeLessThanOrEqual(1);
    }
  });

  test("canvas: model naast de kaart, nummers bij objecten, verbergen per stap, paneel in te klappen", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await open(page, 5);
    const canvas = page.locator("[data-canvas]");
    await expect(canvas).toBeVisible();
    // Het model krijgt het grootste deel van het canvas: breder dan de kaart en vrijwel de volle hoogte.
    const scene = await canvas.locator("[data-scene]").boundingBox();
    const card = await canvas.locator('[data-exhibit="geo-passage"]').boundingBox();
    expect(scene && card && scene.width > card.width).toBe(true);
    expect(scene!.height).toBeGreaterThan(600);
    // Blokken in de focus zijn groter dan in de oude indeling (64 px).
    // De camera zoomt in na het laden; wacht op het eindkader.
    await expect.poll(async () => (await canvas.locator('[data-object="passages"]').boundingBox())?.width ?? 0, { timeout: 6000 }).toBeGreaterThan(80);
    await expect(canvas.locator(".canvas-pin").first()).toBeVisible();
    // Kaart verbergen geldt voor deze stap.
    await canvas.getByRole("button", { name: /Voorbeeld verbergen/ }).click();
    await expect(canvas.locator("[data-exhibit]")).toHaveCount(0);
    await page.locator("body").press("ArrowRight");
    await throughMoments(page);
    await expect(canvas.locator('[data-exhibit="geo-vergelijk"]')).toBeVisible();
    // De volledige uitleg als blad over het podium: openen en met Esc weer sluiten.
    await page.getByRole("button", { name: "Lees de volledige uitleg" }).click();
    await expect(page.locator('[data-step-panel][data-sheet="open"]')).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator('[data-step-panel][data-sheet="open"]')).toHaveCount(0);
  });

  test("voorspel eerst: kaart pas na een keuze, uitleg met uitkomst; overzicht wisselt naar het hele model", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await open(page, 4);
    const canvas = page.locator("[data-canvas]");
    const predict = canvas.locator("[data-predict]");
    await expect(predict).toContainText("Voorspel eerst");
    // Het voorbeeld (de trechter) staat er nog niet.
    await expect(canvas.getByText("Nog in beeld:")).toHaveCount(0);
    await predict.getByRole("button", { name: "Alle twaalf: de AI kent de hele site" }).click();
    await expect(predict).toContainText("Anders dan je dacht");
    await expect(canvas.getByText("Nog in beeld:")).toBeVisible();
    // Overzicht: het hele model, en weer terug.
    await openMore(page);
    // Het menu "Meer" opent in een portaal, boven de kaarten: zoek op de pagina.
    const mini = page.locator("[data-minimap]");
    await expect(mini).toHaveAttribute("aria-pressed", "false");
    await mini.click();
    await expect(mini).toHaveAttribute("aria-pressed", "true");
    await expect(mini).toHaveAccessibleName("Terug naar de stap");
    // Overslaan kan altijd: dan staat het voorbeeld er meteen.
    await open(page, 5);
    await canvas.locator("[data-predict]").getByRole("button", { name: /Overslaan/ }).click();
    await expect(canvas.locator('[data-exhibit="geo-passage"]')).toContainText("Website B");
  });

  test("telefoon: voorbeeld als onderblad met drie standen", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    // Stap 6 heeft een keuze: het blad begint ingeklapt, zodat de knoppen in het paneel bereikbaar zijn.
    await open(page, 6);
    await throughMoments(page);
    const sheet = page.locator("[data-exhibit]");
    await expect(sheet).toHaveAttribute("data-sheet", "peek");
    await sheet.getByRole("button", { name: "Voorbeeld groter" }).click();
    await expect(sheet).toHaveAttribute("data-sheet", "half");
    await sheet.getByRole("button", { name: "Voorbeeld groter" }).click();
    await expect(sheet).toHaveAttribute("data-sheet", "full");
    await sheet.getByRole("button", { name: "Inklappen" }).click();
    await expect(sheet).toHaveAttribute("data-sheet", "peek");
    // Een nieuwe stap zonder keuze begint half open.
    await page.locator("body").press("ArrowRight");
    await throughMoments(page);
    await page.locator("[data-walk-example]").click();
    await expect(page.locator("[data-exhibit]")).toHaveAttribute("data-sheet", "half");
  });
});

test.describe("aandacht en inspectie op het canvas", () => {
  test("één zin tegelijk in de kijkwijzer (geen zwevende ondertitel), objectinspector naast het object, Esc sluit", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.addInitScript(() => {
      document.cookie = "ha-consent=" + encodeURIComponent(JSON.stringify({ necessary: true, preferences: true, analytics: false, marketing: false, updatedAt: "2026-01-01", version: 1 })) + "; path=/";
    });
    await page.goto("/courses/seo-geo-ai-search/preview/wat-is-geo-en-wat-verandert-er-werkelijk#stap-5");
    const canvas = page.locator("[data-canvas]");
    // Voorspel eerst (30-11-2026): de momenten wachten tot de voorspelling gedaan of overgeslagen is.
    await expect(canvas.locator("[data-story-note]")).toHaveCount(0);
    await canvas.locator("[data-predict]").getByRole("button", { name: /Overslaan/ }).click();
    await canvas.locator("[data-panel-back]").click();
    // Eén zin tegelijk, in de vertelkaart naast het object; verder met Verder (of vanzelf).
    await expect(canvas.locator("[data-story-note] [data-caption]")).toHaveCount(1);
    const next = canvas.locator("[data-story-next]");
    await next.hover();
    await expect(next).toBeEnabled({ timeout: 15_000 });
    await next.click();
    await expect(canvas.locator("[data-story-note] [data-caption]")).toContainText("context");
    // Alleen labels van lijnen in deze stap zijn zichtbaar.
    const labels = () => page.evaluate(() => [...document.querySelectorAll("[data-connection-label]")].filter((t) => Number(t.getAttribute("opacity")) > 0.5).map((t) => t.textContent ?? ""));
    await expect.poll(labels, { timeout: 8000 }).toEqual(expect.arrayContaining(["haalt op", "context"]));
    expect(await labels()).not.toContain("geïndexeerd");
    // Inspector.
    await canvas.getByRole("button", { name: "Passages: bekijken" }).click();
    const insp = canvas.locator("[data-inspect]");
    await expect(insp).toBeVisible();
    await expect(insp).toContainText("Passages");
    await page.keyboard.press("Escape");
    await expect(insp).toHaveCount(0);
  });
});
