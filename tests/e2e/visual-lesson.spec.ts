import { expect, test, type Page } from "@playwright/test";

/**
 * De visualisatie is de les (masterrework 28-11-2026), referentieles "Van tool-first naar
 * probleem-first": elke stap is een reeks leermomenten naast hun object, de les wacht op de
 * leerling, de controlevraag en de probleemkaart staan op het podium, het paneel is alleen de
 * volledige uitleg om na te lezen.
 */
const URL = "/app/courses/ai-operating-system/van-tool-first-naar-probleem-first";

async function open(page: Page, step: number, { reduced = false, size = { width: 1440, height: 900 } } = {}) {
  await page.addInitScript(() => {
    document.cookie = "ha-consent=" + encodeURIComponent(JSON.stringify({ necessary: true, preferences: true, analytics: false, marketing: false, updatedAt: "2026-01-01", version: 1 })) + "; path=/";
    try {
      if (!sessionStorage.getItem("e2e-clean")) {
        for (const k of ["ha-walk-panel", "ha-tempo", "ha-probleemkaart-v1", "ha-les-stap-probleem-first", "ha-intro-ai-operating-system"]) localStorage.removeItem(k);
        localStorage.setItem("ha-tour-v1", "1");
        sessionStorage.setItem("e2e-clean", "1");
      }
    } catch {}
  });
  if (reduced) await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize(size);
  await page.goto("/demo");
  await expect(page).toHaveURL(/\/app/);
  await page.goto(`${URL}#stap-${step}`);
  await expect(page.locator("[data-scene]")).toBeVisible();
}

/** Wacht tot "Verder" kan (de beweging van het moment is klaar) en klik. De muis staat dan op de
 *  kaart, zodat het automatisch doorgaan niet tussendoor een moment overslaat. */
async function onward(page: Page) {
  const next = page.locator("[data-story-next]");
  await next.hover();
  await expect(next).toBeEnabled({ timeout: 15_000 });
  await next.click();
}

test.describe("de visualisatie is de les", () => {
  test("stap 2: leermomenten naast hun object, de les wacht op de leerling, daarna het inzicht", async ({ page }) => {
    await open(page, 2);
    const canvas = page.locator("[data-canvas]");
    const note = canvas.locator("[data-story-note]");
    await expect(canvas.locator("[data-walk-head] h2")).toHaveText(/waar verliest het bedrijf tijd/);
    await expect(note).toContainText("1 van 5");
    await expect(note).toContainText("Vraag drie collega's");
    // Het paneel is dicht en heet "volledige uitleg"; er is geen tweede verhaal naast het model.
    await expect(page.locator("[data-step-panel]")).toBeHidden();
    await expect(page.getByRole("button", { name: "Lees de volledige uitleg" })).toBeVisible();
    // Wie de kaart aanwijst (leest), blijft bij hetzelfde moment; daarna gaat de les vanzelf verder.
    await expect(note.locator("[data-story-next]")).toBeEnabled({ timeout: 15_000 });
    await note.hover();
    await expect(note.locator("[data-story-next]")).toHaveAttribute("data-auto", "stop");
    await page.waitForTimeout(7000);
    await expect(note).toContainText("1 van 5");
    await page.mouse.move(5, 5);
    await expect(note.locator("[data-story-next]")).toHaveAttribute("data-auto", "run");
    await expect(note).toContainText("2 van 5", { timeout: 15_000 });
    await note.hover();
    // Het volgende moment: het citaat van de binnendienst naast de offerteaanvragen.
    await expect(note).toContainText("2 van 5");
    await expect(note).toContainText("offerteaanvragen");
    await expect(note).toContainText("Voorbeeld");
    // Nog eens: hetzelfde moment speelt opnieuw, de leerling blijft waar hij was.
    await note.locator("[data-story-replay]").click();
    await expect(note).toContainText("2 van 5");
    for (let i = 0; i < 4; i++) await onward(page);
    const insight = canvas.locator("[data-walk-insight]");
    await insight.hover();
    await expect(insight).toContainText("Dit neem je mee");
    await expect(note).toHaveCount(0);
    // Eén primaire actie: "Volgende stap" is inkt, "Bekijk opnieuw" een grijs vlak.
    const primary = insight.locator("[data-walk-next]");
    await expect(primary).toBeVisible();
    const bg = await primary.evaluate((el) => getComputedStyle(el).backgroundColor);
    const replayBg = await insight.getByRole("button", { name: "Bekijk opnieuw" }).evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(bg).not.toBe(replayBg);
    await primary.click();
    await expect(page).toHaveURL(/#stap-3$/);
  });

  test("de vertelkaart staat naast haar object, niet erop, ook op een laptop van 1280 × 720", async ({ page }) => {
    await open(page, 3, { size: { width: 1280, height: 720 } });
    const note = page.locator("[data-story-note]");
    await expect(note.locator("[data-story-next]")).toBeEnabled({ timeout: 15_000 });
    await page.waitForTimeout(600);
    const box = await note.boundingBox();
    const obj = await page.locator('[data-scene] [data-object="offerte"]').boundingBox();
    const stage = await page.locator("[data-scene]").boundingBox();
    expect(box && obj && stage).toBeTruthy();
    const overlap = Math.max(0, Math.min(box!.x + box!.width, obj!.x + obj!.width) - Math.max(box!.x, obj!.x)) * Math.max(0, Math.min(box!.y + box!.height, obj!.y + obj!.height) - Math.max(box!.y, obj!.y));
    expect(overlap).toBe(0);
    expect(box!.y + box!.height).toBeLessThanOrEqual(stage!.y + stage!.height);
    expect(box!.x + box!.width).toBeLessThanOrEqual(stage!.x + stage!.width + 1);
  });

  test("stap 7: de probleemkaart, met feedback per veld, bewaren en downloaden", async ({ page }) => {
    await open(page, 7, { reduced: true });
    const dock = page.locator('[data-practice="define"]');
    const answers = ["Klantmails met bestellingen overtypen in ons kassasysteem", "Het kost tijd en soms raakt een bestelling zoek", "vaak", "geschat 5 minuten per mail, 2 fouten per week", "Hoe vaak een bestelling echt zoekraakt", "Een week lang per mail begin- en eindtijd noteren op een lijst"];
    for (const [i, a] of answers.entries()) {
      await dock.locator("[data-define-input]").fill(a);
      await dock.locator("[data-define-submit]").click();
      // Feedback in woorden: "vaak" is nog geen frequentie.
      if (i === 2) await expect(dock.getByRole("status").first()).toContainText("Kan concreter");
      else await expect(dock.getByRole("status").first()).toContainText("Bruikbaar");
      await dock.locator("[data-define-next]").click();
    }
    const card = dock.locator("[data-define-card]");
    await expect(card).toContainText("Klantmails met bestellingen");
    await expect(card).toContainText("Kan concreter");
    const [download] = await Promise.all([page.waitForEvent("download"), dock.locator("[data-define-download]").click()]);
    expect(download.suggestedFilename()).toBe("probleemkaart.md");
    // Bewaard in deze browser: na herladen staat de kaart er nog.
    await page.reload();
    await expect(page.locator("[data-define-card]")).toContainText("Klantmails met bestellingen");
    await page.locator('[data-practice="define"] [data-walk-next]').click();
    await expect(page).toHaveURL(/#stap-8$/);
  });

  test("stap 8: de controlevraag op het podium, het gevolg in het model, paneel blijft dicht", async ({ page }) => {
    await open(page, 8, { reduced: true });
    await onward(page);
    await onward(page);
    const choice = page.locator("[data-stage-choice]");
    await choice.getByRole("button", { name: /De tool/ }).click();
    await expect(choice.getByRole("status")).toContainText("Niet helemaal");
    await choice.getByRole("button", { name: /Het probleem/ }).click();
    await expect(choice.getByRole("status")).toContainText("Klopt");
    await expect(page.locator("[data-step-panel]")).toBeHidden();
    await choice.locator("[data-walk-next]").click();
    await expect(page).toHaveURL(/#stap-9$/);
  });

  test("stap 9: na het laatste inzicht opent 'Rond de les af' de afronding", async ({ page }) => {
    await open(page, 9, { reduced: true });
    for (let i = 0; i < 4; i++) await onward(page);
    await expect(page.locator("[data-step-panel]")).toBeHidden();
    await page.locator("[data-walk-finish]").click();
    await expect(page.locator("[data-step-panel]")).toBeVisible();
    await expect(page.locator("[data-walk-finish]")).toHaveCount(0);
  });

  test("minder beweging: dezelfde momenten, één tegelijk, zonder animatie", async ({ page }) => {
    await open(page, 1, { reduced: true });
    await page.locator("[data-opening-start]").click();
    const note = page.locator("[data-story-note]");
    await expect(note).toContainText("1 van 3");
    await onward(page);
    await expect(note).toContainText("2 van 3");
    await expect(note).toContainText("Niemand kan het zeggen");
  });

  test("telefoon: de vertelkaart staat onder het model en is leesbaar", async ({ page }) => {
    await open(page, 2, { size: { width: 390, height: 844 } });
    const note = page.locator("[data-story-note]");
    await expect(note).toBeVisible();
    const box = await note.boundingBox();
    expect(box!.width).toBeGreaterThan(300);
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(390);
    const size = await note.locator("[data-caption]").evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    expect(size).toBeGreaterThanOrEqual(16);
  });

  test("andere lessen: de zin van de kijkwijzer staat bij zijn object, de nummers op hun object", async ({ page }) => {
    await page.addInitScript(() => {
      document.cookie = "ha-consent=" + encodeURIComponent(JSON.stringify({ necessary: true, preferences: true, analytics: false, marketing: false, updatedAt: "2026-01-01", version: 1 })) + "; path=/";
    });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/demo");
    await page.goto("/app/courses/ai-assistenten/hoe-werkt-een-ai-assistent#stap-3");
    const cap = page.locator("[data-anchored-caption]");
    await expect(cap).toBeVisible({ timeout: 15_000 });
    await expect(page.locator("[data-guide] [data-caption]")).toHaveCount(0);
    await expect.poll(async () => {
      const a = await cap.boundingBox();
      const o = await page.locator('[data-scene] [data-object="venster"]').boundingBox().catch(() => null);
      if (!a || !o) return 9999;
      const dx = Math.max(0, Math.max(a.x, o.x) - Math.min(a.x + a.width, o.x + o.width));
      const dy = Math.max(0, Math.max(a.y, o.y) - Math.min(a.y + a.height, o.y + o.height));
      return Math.hypot(dx, dy);
    }, { timeout: 15_000 }).toBeLessThan(80);
  });

  test("de les begint rustig: opening op het podium, de cursist start zelf, en kan later hervatten", async ({ page }) => {
    await open(page, 1);
    const opening = page.locator("[data-lesson-opening]");
    await expect(opening).toContainText("Wat je leert");
    await expect(opening).toContainText("Wat je meeneemt");
    // Geen beweging en geen bediening zolang de opening staat.
    await expect(page.locator("[data-story-note]")).toHaveCount(0);
    await expect(page.locator("[data-walk-head]")).toHaveCount(0);
    await expect(opening.locator("[data-opening-intro]")).toBeVisible();
    await opening.locator("[data-opening-start]").click();
    await expect(page.locator("[data-story-note]")).toContainText("1 van 3");
    // Verder naar stap 3; bij een volgend bezoek biedt de opening "Ga verder bij stap 3".
    await page.goto(`${URL}#stap-3`);
    await expect(page.locator("[data-story-note]")).toBeVisible();
    await page.goto(URL);
    await expect(page.locator("[data-opening-resume]")).toHaveText(/Ga verder bij stap 3/);
    await page.locator("[data-opening-resume]").click();
    await expect(page).toHaveURL(/#stap-3$/);
  });

  test("verdiepingsblad: de les staat stil, de camera blijft staan, en na sluiten ben je precies waar je was", async ({ page }) => {
    await open(page, 2);
    const note = page.locator("[data-story-note]");
    await onward(page);
    await expect(note).toContainText("2 van 5");
    await expect(note.locator("[data-story-next]")).toBeEnabled({ timeout: 15_000 });
    const svg = page.locator("[data-canvas] svg[viewBox]").first();
    const before = await svg.getAttribute("viewBox");
    await page.getByRole("button", { name: "Lees de volledige uitleg" }).click();
    const sheet = page.locator('[data-step-panel][data-sheet="open"]');
    await expect(sheet).toBeVisible();
    await expect(sheet.locator("[data-sheet-context]")).toContainText("Hoort bij stap 2, moment 2 van 5");
    await page.waitForTimeout(1500);
    expect(await svg.getAttribute("viewBox")).toBe(before);
    // Geen voortgang vanuit het blad.
    await expect(sheet.getByRole("button", { name: /Volgende stap/ })).toHaveCount(0);
    await page.keyboard.press("Escape");
    await expect(page.locator('[data-step-panel][data-sheet="closed"]')).toBeHidden();
    await expect(note).toContainText("2 van 5");
    expect(await svg.getAttribute("viewBox")).toBe(before);
    await expect(page.getByRole("button", { name: "Lees de volledige uitleg" })).toBeFocused();
  });

  test("cursusintroductie: welkom, drie onderdelen, wat je leert, en dan zelf de eerste les starten", async ({ page }) => {
    await open(page, 1);
    await page.goto("/app/courses/ai-operating-system/intro");
    const welcome = page.locator("[data-intro-welcome]");
    await expect(welcome.getByRole("heading", { level: 1 })).toHaveText("Welkom bij AI Operating System");
    await expect(welcome).toContainText("hoe je meet wat het oplevert");
    await page.locator("[data-intro-next]").click();
    await expect(page.locator("[data-course-intro]")).toContainText("Inventariseren welke AI-tools er al gebruikt worden");
    await page.locator("[data-intro-next]").click();
    await page.locator("[data-intro-next]").click();
    await page.locator("[data-intro-start]").click();
    await expect(page).toHaveURL(/van-tool-first-naar-probleem-first/);
    // De les begint met haar eigen opening, zonder nog eens naar de cursusintroductie te verwijzen.
    await expect(page.locator("[data-lesson-opening]")).toBeVisible();
    await expect(page.locator("[data-opening-intro]")).toHaveCount(0);
  });
});
