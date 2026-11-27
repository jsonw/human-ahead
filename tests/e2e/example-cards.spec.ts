import { expect, test, type Page } from "@playwright/test";

/**
 * Voorbeeldkaarten en regie (27-11-2026): elke stap heeft een kaart op het podium, de kijkwijzer
 * loopt mee met de klok (pauze zet ook de zinnen stil, het tempo blijft bewaard), en de les
 * "Positionering en kanaal" is een werkplaats: zin bouwen, toetsen, waarmaken, bewaren.
 */
const URL = "/app/courses/ai-marketing/positionering-en-kanaal";

async function open(page: Page, step: number, reduced = true) {
  await page.addInitScript(() => {
    document.cookie = "ha-consent=" + encodeURIComponent(JSON.stringify({ necessary: true, preferences: true, analytics: false, marketing: false, updatedAt: "2026-01-01", version: 1 })) + "; path=/";
    try {
      // Eén keer per test opruimen, niet bij elke navigatie (het tempo moet een herlaadbeurt overleven).
      if (!sessionStorage.getItem("e2e-clean")) {
        localStorage.removeItem("ha-lesson-panel");
        localStorage.removeItem("ha-lesson-focus");
        localStorage.removeItem("ha-tempo");
        localStorage.removeItem("ha-pos-kaart-v1");
        sessionStorage.setItem("e2e-clean", "1");
      }
    } catch {}
  });
  if (reduced) await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 900 });
  // De les zit achter de app: eerst de demo in (zoals demo.spec).
  await page.goto("/demo");
  await expect(page).toHaveURL(/\/app/);
  await page.goto(`${URL}#stap-${step}`);
  await expect(page.locator("[data-scene]")).toBeVisible();
}

test.describe("voorbeeldkaarten", () => {
  test("elke stap een kaart op het podium; het model blijft ernaast in beeld", async ({ page }) => {
    await open(page, 1);
    const canvas = page.locator("[data-canvas]");
    for (let i = 1; i <= 10; i++) {
      // Stap 3 is een oefening op het podium: daar is de oefening de kaart.
      await expect(canvas.locator("[data-example-card], [data-exhibit], [data-practice]").first(), `stap ${i}`).toBeVisible();
      if (i < 10) await page.locator("body").press("ArrowRight");
    }
    // De kaart ligt op het podium; het model staat links ervan, niet eronder.
    await expect.poll(async () => {
      const card = await canvas.locator("[data-exhibit]").boundingBox();
      const model = await canvas.locator('[data-object="positionering"]').boundingBox();
      return Boolean(card && model && model.x + model.width < card.x);
    }).toBe(true);
  });

  test("tabel als voorbeeld; inspector met uitleg", async ({ page }) => {
    await open(page, 1);
    const canvas = page.locator("[data-canvas]");
    await expect(canvas.locator('[data-example="table"]')).toContainText("Waarom wij?");
    await canvas.getByRole("button", { name: "Vier antwoorden: bekijken" }).click();
    await expect(canvas.locator("[data-inspect]")).toContainText("De basis, nog geen keuze");
  });
});

test.describe("werkplaats positionering", () => {
  test("oefening op het podium: één vraag tegelijk, uitleg per keuze, de zin uit eigen keuzes", async ({ page }) => {
    await open(page, 3);
    const canvas = page.locator("[data-canvas]");
    // Eén opdracht: geen kaart naast het model, geen ondertitel, geen kijkwijzer.
    await expect(canvas.locator("[data-practice-head]")).toContainText("Bouw de positionering van Van Dijk");
    await expect(canvas.locator("[data-exhibit], [data-example-card], [data-caption]")).toHaveCount(0);
    const dock = canvas.locator("[data-practice]");
    await expect(dock.getByRole("heading")).toHaveText("Voor wie is Van Dijk er?");
    // Een zwakke keuze krijgt uitleg; je kunt terug.
    await dock.getByRole("button", { name: /Iedereen die verwarming nodig heeft/ }).click();
    await expect(dock).toContainText("Nog te algemeen");
    await expect(dock).toContainText("Iedereen is niemand");
    await dock.getByRole("button", { name: "Andere keuze" }).click();
    await dock.getByRole("button", { name: /Huiseigenaren die een warmtepomp overwegen/ }).click();
    await dock.getByRole("button", { name: /Volgend onderdeel/ }).click();
    await expect(dock.getByRole("heading")).toHaveText("Wat doet Van Dijk anders dan de concurrent?");
    await dock.getByRole("button", { name: /Een vaste prijs en een vaste einddatum/ }).click();
    await dock.getByRole("button", { name: /Volgend onderdeel/ }).click();
    await dock.getByRole("button", { name: /Je weet vooraf/ }).click();
    await dock.getByRole("button", { name: /Bekijk je zin/ }).click();
    // Het resultaat komt uit de eigen keuzes; de keuzes staan ook op het podium.
    await expect(dock.locator("[data-practice-result]")).toContainText("Voor huiseigenaren die een warmtepomp overwegen zijn wij het installatiebedrijf met een vaste prijs");
    await expect(dock.getByRole("status")).toContainText("Wat maakt dit sterk?");
    await expect(dock).toContainText("Wat moet je nog controleren?");
    await expect(canvas.locator("[data-scene]")).toContainText("warmtepomp-overwegers");
    // Concurrententest: geen van de drie kan de vaste prijs beloven.
    await page.locator("body").press("ArrowRight");
    const toets = page.locator('[data-exhibit="pos-test"]');
    await toets.getByRole("button", { name: "Vaste prijs en vaste einddatum op papier" }).click();
    await expect(toets.getByText("kan dit niet zeggen")).toHaveCount(3);
    // Waarmaken: pas als alles geregeld is.
    await page.locator("body").press("ArrowRight");
    await page.locator("body").press("ArrowRight");
    const check = page.locator('[data-exhibit="pos-waarmaken"]');
    await expect(check.getByRole("status")).toContainText("Nog niet op de site");
    for (const box of await check.getByRole("checkbox").all()) await box.click();
    await expect(check.getByRole("status")).toContainText("Alles geregeld");
    // De slotkaart toont de eigen keuzes.
    for (let i = 0; i < 4; i++) await page.locator("body").press("ArrowRight");
    const kaart = page.locator('[data-exhibit="pos-kaart"]');
    await expect(kaart).toContainText("Jouw keuzes");
    await expect(kaart).toContainText("huiseigenaren die een warmtepomp overwegen");
  });
});

test.describe("regie van de kijkwijzer", () => {
  test("pauze zet de zinnen stil; tempo blijft bewaard", async ({ page }) => {
    test.slow();
    await open(page, 7, false);
    const canvas = page.locator("[data-canvas]");
    const dots = canvas.getByRole("group", { name: "Zinnen van de kijkwijzer" }).getByRole("button");
    await expect(dots).toHaveCount(3);
    await expect(dots.nth(0)).toHaveAttribute("aria-current", "step");
    // Meteen pauzeren: na ruim de leestijd van de eerste zin staat die er nog.
    await canvas.getByRole("button", { name: /^Pauzeren/ }).click();
    await page.waitForTimeout(3500);
    await expect(dots.nth(0)).toHaveAttribute("aria-current", "step");
    // Verder spelen: de volgende zin komt.
    await canvas.getByRole("button", { name: /^Afspelen/ }).click();
    await expect(dots.nth(1)).toHaveAttribute("aria-current", "step", { timeout: 8000 });
    // Tempo: wisselen en bewaren.
    await canvas.getByRole("button", { name: /^Tempo 1 keer/ }).click();
    await expect(canvas.getByRole("button", { name: /^Tempo 0,75 keer/ })).toBeVisible();
    await page.reload();
    await expect(page.locator("[data-canvas]").getByRole("button", { name: /^Tempo 0,75 keer/ })).toBeVisible();
  });
});

test.describe("rust op het podium", () => {
  test("een stilstaande stap knippert niet: lijnen en labels veranderen niet meer", async ({ page }) => {
    await open(page, 9);
    await page.waitForTimeout(1500);
    const changes = await page.evaluate(async () => {
      let n = 0;
      // De speler zet elk frame attributen (vaak met dezelfde waarde); tel alleen echte wijzigingen.
      const mo = new MutationObserver((ms) => {
        for (const m of ms) if (m.oldValue !== (m.target as Element).getAttribute(m.attributeName!)) n++;
      });
      mo.observe(document.querySelector("[data-scene]")!, { attributes: true, attributeOldValue: true, subtree: true, attributeFilter: ["points", "x", "y", "opacity"] });
      await new Promise((r) => setTimeout(r, 1500));
      mo.disconnect();
      return n;
    });
    expect(changes).toBe(0);
  });
});

