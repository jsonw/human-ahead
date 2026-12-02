import { passIntro, startLesson } from "./helpers";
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
  // Stap 2 en 3 spelen op de werkplek (Visual Storytelling 2.0); de andere stappen op het diagram.
  await expect(page.locator("[data-scene], [data-workplace]").first()).toBeVisible();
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
  test("stap 2 op de werkplek: leermomenten naast het werk, de les wacht op de leerling, daarna het inzicht", async ({ page }) => {
    // Zes momenten met echte handelingen (overtypen, vergelijken, beantwoorden): ruimer dan de standaard.
    test.setTimeout(120_000);
    await open(page, 2);
    const canvas = page.locator("[data-canvas]");
    const note = canvas.locator("[data-story-note]");
    await expect(canvas.locator("[data-walk-head] h2")).toHaveText(/waar verliest het bedrijf tijd/);
    await expect(page.locator("[data-workplace]")).toBeVisible();
    await expect(note).toContainText("1 van 6");
    await expect(note).toContainText("Vraag drie collega's");
    // Het paneel is dicht en heet "volledige uitleg"; er is geen tweede verhaal naast het model.
    await expect(page.locator("[data-step-panel]")).toBeHidden();
    await expect(page.getByRole("button", { name: "Lees de volledige uitleg" })).toBeVisible();
    // Wie de kaart aanwijst (leest), blijft bij hetzelfde moment; daarna gaat de les vanzelf verder.
    await expect(note.locator("[data-story-next]")).toBeEnabled({ timeout: 15_000 });
    await note.hover();
    await expect(note.locator("[data-story-next]")).toHaveAttribute("data-auto", "stop");
    await page.waitForTimeout(7000);
    await expect(note).toContainText("1 van 6");
    await page.mouse.move(5, 5);
    await expect(note.locator("[data-story-next]")).toHaveAttribute("data-auto", "run");
    await expect(note).toContainText("2 van 6", { timeout: 15_000 });
    await note.hover();
    // Het volgende moment: Anouk typt de aanvraag over; het bureau staat ingezoomd, de kaart ernaast.
    await expect(note).toContainText("2 van 6");
    await expect(note).toContainText("offerteaanvragen");
    await expect(note).toContainText("Voorbeeld");
    await expect(page.locator('[data-workplace] [data-wp-station="binnendienst"]')).toBeVisible();
    // Nog eens: hetzelfde moment speelt opnieuw, de leerling blijft waar hij was.
    await note.locator("[data-story-replay]").click();
    await expect(note).toContainText("2 van 6");
    // De les kan intussen vanzelf verder zijn gegaan: klik door zolang er een moment staat.
    for (let i = 0; i < 8 && (await note.count()); i++) await onward(page).catch(() => {});
    const insight = canvas.locator("[data-walk-insight]");
    await insight.hover();
    await expect(insight).toContainText("Dit neem je mee");
    await expect(note).toHaveCount(0);
    // Eén primaire actie: "Volgende stap" is inkt, "Speel de stap opnieuw af" een grijs vlak.
    const primary = insight.locator("[data-walk-next]");
    await expect(primary).toBeVisible();
    const bg = await primary.evaluate((el) => getComputedStyle(el).backgroundColor);
    const replayBg = await insight.getByRole("button", { name: "Speel de stap opnieuw af" }).evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(bg).not.toBe(replayBg);
    await primary.click();
    await expect(page).toHaveURL(/#stap-3$/);
  });

  test("de vertelkaart staat naast haar object, niet erop, ook op een laptop van 1280 × 720", async ({ page }) => {
    // Stap 2 en 3 spelen sinds 01-12-2026 op de werkplek (eigen test); stap 1 is het diagram, na de opening.
    await open(page, 1, { size: { width: 1280, height: 720 } });
    await startLesson(page);
    const note = page.locator("[data-story-note]");
    await expect(note.locator("[data-story-next]")).toBeEnabled({ timeout: 15_000 });
    await page.waitForTimeout(600);
    const box = await note.boundingBox();
    const obj = await page.locator('[data-scene] [data-object="licenties"]').boundingBox();
    const stage = await page.locator("[data-scene]").boundingBox();
    expect(box && obj && stage).toBeTruthy();
    const overlap = Math.max(0, Math.min(box!.x + box!.width, obj!.x + obj!.width) - Math.max(box!.x, obj!.x)) * Math.max(0, Math.min(box!.y + box!.height, obj!.y + obj!.height) - Math.max(box!.y, obj!.y));
    expect(overlap).toBe(0);
    expect(box!.y + box!.height).toBeLessThanOrEqual(stage!.y + stage!.height);
    expect(box!.x + box!.width).toBeLessThanOrEqual(stage!.x + stage!.width + 1);
  });

  // Bug 01-12-2026: bij een breed model schoof de grens van het podium de kaart terug over het experiment.
  test("stap 6: de vertelkaart bedekt geen object van een breed model, ook op een laptop van 1280 × 720", async ({ page }) => {
    await open(page, 6, { size: { width: 1280, height: 720 } });
    const note = page.locator("[data-story-note]");
    await expect(note.locator("[data-story-next]")).toBeEnabled({ timeout: 15_000 });
    await page.waitForTimeout(600);
    const box = await note.boundingBox();
    const stage = await page.locator("[data-scene]").boundingBox();
    expect(box && stage).toBeTruthy();
    const overlapWith = (o: { x: number; y: number; width: number; height: number }) =>
      Math.max(0, Math.min(box!.x + box!.width, o.x + o.width) - Math.max(box!.x, o.x)) * Math.max(0, Math.min(box!.y + box!.height, o.y + o.height) - Math.max(box!.y, o.y));
    const experiment = await page.locator('[data-scene] [data-object="experiment"]').boundingBox();
    expect(experiment).toBeTruthy();
    expect(overlapWith(experiment!)).toBe(0);
    // Ook de andere zichtbare objecten van de stap (nulmeting, AI, licenties) blijven vrij.
    for (const id of ["licenties", "nulmeting", "ai"]) {
      const o = await page.locator(`[data-scene] [data-object="${id}"]`).boundingBox();
      if (o && o.width > 1) expect(overlapWith(o), id).toBe(0);
    }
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

  test("stap 9: na het laatste inzicht opent 'Rond de les af' de afronding op het podium", async ({ page }) => {
    await open(page, 9, { reduced: true });
    for (let i = 0; i < 4; i++) await onward(page);
    await expect(page.locator("[data-step-panel]")).toBeHidden();
    await page.locator("[data-walk-finish]").click();
    // Afronden staat sinds 01-12-2026 groot op het podium, niet in de zijbalk.
    const finale = page.locator("[data-stage-finale]");
    await expect(finale).toBeVisible();
    await expect(finale.locator("[data-lesson-quiz], [data-lesson-done]").first()).toBeVisible();
    await expect(page.locator("[data-step-panel]")).toBeHidden();
    await expect(page.locator("[data-walk-finish]")).toHaveCount(0);
    // Terug naar de les sluit het weer.
    await finale.locator("[data-stage-finale-close]").click();
    await expect(finale).toHaveCount(0);
  });

  test("minder beweging: dezelfde momenten, één tegelijk, zonder animatie", async ({ page }) => {
    await open(page, 1, { reduced: true });
    await page.locator("[data-opening-start]").click();
    // Eerst de openingsdia van stap 1 (30-11-2026).
    await passIntro(page);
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

  test("andere lessen in dezelfde vorm: vertelkaart naast het model, binnen het podium", async ({ page, isMobile }) => {
    // Feedback 29-11-2026: de kaart sprong steeds van plek. 01-12-2026: niet tegen de rand, maar naast het model.
    test.skip(isMobile, "laptopindeling");
    await page.addInitScript(() => {
      document.cookie = "ha-consent=" + encodeURIComponent(JSON.stringify({ necessary: true, preferences: true, analytics: false, marketing: false, updatedAt: "2026-01-01", version: 1 })) + "; path=/";
    });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/demo");
    await page.goto("/app/courses/ai-assistenten/hoe-werkt-een-ai-assistent#stap-3");
    const note = page.locator("[data-story-note]");
    await expect(note).toBeVisible({ timeout: 15_000 });
    await expect(note.locator("[data-caption]")).not.toBeEmpty();
    await page.waitForTimeout(800);
    const first = await note.boundingBox();
    const stage = await page.locator("[data-scene]").boundingBox();
    expect(first && stage).toBeTruthy();
    // Binnen het podium en dicht bij het model: de afstand tot het zichtbare model is klein.
    expect(first!.x + first!.width).toBeLessThanOrEqual(stage!.x + stage!.width);
    const gap = await page.evaluate((noteLeft) => {
      let right = -Infinity;
      document.querySelectorAll<SVGGElement>("[data-scene] [data-object]").forEach((g) => {
        if (g.style.display === "none" || Number(g.getAttribute("opacity") ?? "1") < 0.05) return;
        right = Math.max(right, g.getBoundingClientRect().right);
      });
      return noteLeft - right;
    }, first!.x);
    expect(gap).toBeLessThan(160);
  });
});

/**
 * Eén paneel tegelijk (feedback 30-11-2026, vervangt "vertelkaart naast een open voorbeeldkaart"):
 * in de GEO-les, stap 5, staat eerst alleen de voorspelling. Na de keuze en "Verder met de les" staat
 * alleen de vertelkaart, op haar vaste plek, zonder andere objecten of hun namen af te dekken.
 */
test.describe("één paneel tegelijk: voorspelling, dan vertelkaart", () => {
  for (const size of [{ width: 1680, height: 880 }, { width: 1440, height: 900 }, { width: 1280, height: 720 }]) {
    test(`geen stapeling en geen overlap op ${size.width} × ${size.height}`, async ({ page }, info) => {
      test.skip(info.project.name !== "desktop", "laptopindeling");
      await page.addInitScript(() => {
        document.cookie = "ha-consent=" + encodeURIComponent(JSON.stringify({ necessary: true, preferences: true, analytics: false, marketing: false, updatedAt: "2026-01-01", version: 1 })) + "; path=/";
      });
      await page.setViewportSize(size);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto("/courses/seo-geo-ai-search/preview/wat-is-geo-en-wat-verandert-er-werkelijk#stap-5");
      const note = page.locator("[data-story-note]");
      // Eerst de voorspelling, zonder vertelkaart ernaast.
      await expect(page.locator("[data-predict]")).toBeVisible();
      await expect(note).toHaveCount(0);
      await page.locator("[data-predict]").getByRole("button", { name: /Overslaan/ }).click();
      await page.locator("[data-panel-back]").click();
      // Dan alleen de vertelkaart.
      await expect(note).toBeVisible();
      await expect(page.locator("[data-exhibit]")).toHaveCount(0);
      await expect.poll(async () => page.evaluate(() => {
        const n = document.querySelector("[data-story-note]")!.getBoundingClientRect();
        const hit = (o: DOMRect) => Math.max(0, Math.min(n.right, o.right) - Math.max(n.left, o.left)) * Math.max(0, Math.min(n.bottom, o.bottom) - Math.max(n.top, o.top));
        let worst = 0;
        // Alleen wat in deze stap aan de beurt is: gedimde context (buiten de focus) mag eronder vallen.
        const faint = (el: Element) => Number(el.getAttribute("opacity") ?? "1") < 0.05 || /opacity\(0?\.[0-4]/.test(getComputedStyle(el).filter);
        document.querySelectorAll<SVGGElement>("[data-scene] [data-object]").forEach((o) => {
          if (o.dataset.object === "passages" || faint(o)) return;
          worst = Math.max(worst, hit(o.getBoundingClientRect()));
        });
        document.querySelectorAll<SVGGElement>("[data-scene] [data-label-for]").forEach((o) => {
          if (o.getAttribute("data-label-for") === "passages") return;
          const g = o.closest<SVGGElement>("[data-object]") ?? o;
          if (faint(g) || faint(o)) return;
          worst = Math.max(worst, hit(o.getBoundingClientRect()));
        });
        return worst;
      }), { timeout: 8000 }).toBeLessThan(150);
    });
  }
});
