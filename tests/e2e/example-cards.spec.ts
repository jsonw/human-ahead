import { expect, test, type Page } from "@playwright/test";
import { openMore, passIntro, showBar, startLesson, throughMoments } from "./helpers";

/**
 * Voorbeeldkaarten en regie (27-11-2026): elke stap heeft een kaart op het podium, de kijkwijzer
 * loopt mee met de klok (pauze zet ook de zinnen stil, het tempo blijft bewaard), en de les
 * "Positionering en kanaal" is een werkplaats: zin bouwen, toetsen, waarmaken, bewaren.
 */
const URL = "/app/courses/ai-marketing/positionering-en-kanaal";

async function open(page: Page, step: number, reduced = true, size = { width: 1440, height: 900 }, tour = false) {
  await page.addInitScript(() => {
    document.cookie = "ha-consent=" + encodeURIComponent(JSON.stringify({ necessary: true, preferences: true, analytics: false, marketing: false, updatedAt: "2026-01-01", version: 1 })) + "; path=/";
    try {
      // Eén keer per test opruimen, niet bij elke navigatie (het tempo moet een herlaadbeurt overleven).
      if (!sessionStorage.getItem("e2e-clean")) {
        localStorage.removeItem("ha-lesson-panel");
        localStorage.removeItem("ha-lesson-focus");
        localStorage.removeItem("ha-tempo");
        localStorage.removeItem("ha-pos-kaart-v1");
        localStorage.removeItem("ha-walk-panel");
        sessionStorage.setItem("e2e-clean", "1");
      }
    } catch {}
  });
  // De producttour staat uit, behalve in de test die hem test.
  await page.addInitScript((on) => {
    try {
      // Eén keer per test (niet bij elke navigatie): de tourtest herlaadt en verwacht dan geen tour meer.
      if (sessionStorage.getItem("e2e-tour")) return;
      sessionStorage.setItem("e2e-tour", "1");
      if (on) localStorage.removeItem("ha-tour-v1");
      else localStorage.setItem("ha-tour-v1", "1");
    } catch {}
  }, tour);
  if (reduced) await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize(size);
  // De les zit achter de app: eerst de demo in (zoals demo.spec).
  await page.goto("/demo");
  await expect(page).toHaveURL(/\/app/);
  await page.goto(`${URL}#stap-${step}`);
  await expect(page.locator("[data-scene]")).toBeVisible();
  await startLesson(page);
}

test.describe("walkthrough: de les op het podium", () => {
  test("uitlegstap: titel en wat je ziet bovenaan, inzicht pas na de beweging, voorbeeld op verzoek, paneel dicht", async ({ page }) => {
    await open(page, 1);
    const canvas = page.locator("[data-canvas]");
    const head = canvas.locator("[data-walk-head]");
    await expect(head.getByRole("heading", { level: 2 })).toHaveText("Van vier antwoorden naar twee keuzes");
    await expect(head).toContainText("Je ziet de vier antwoorden van Van Dijk Installatie");
    // Het paneel is een verdieping die je zelf opent.
    await expect(page.getByRole("button", { name: "Lees de volledige uitleg" })).toBeVisible();
    await expect(page.locator("[data-step-panel]")).toBeHidden();
    // De momenten van de stap, daarna het inzicht.
    await throughMoments(page);
    const insight = canvas.locator("[data-walk-insight]");
    await insight.hover();
    await expect(insight).toContainText("Dit neem je mee");
    // Met eigen momenten staat het voorbeeld in de momenten zelf (zoals de referentieles): geen aparte kaart.
    await expect(canvas.locator('[data-example="table"]')).toHaveCount(0);
    // Het voorbeeld staat aan het eind achter een knop (één paneel tegelijk, 01-12-2026).
    await expect(insight.locator("[data-walk-example]")).toHaveCount(1);
    // Inspector met uitleg: eerst "Dit neem je mee" inklappen om het model te zien (01-12-2026).
    await insight.locator("[data-insight-toggle]").click();
    await canvas.getByRole("button", { name: "Vier antwoorden: bekijken" }).click();
    await expect(canvas.locator("[data-inspect]")).toContainText("De basis, nog geen keuze");
    await page.keyboard.press("Escape");
    // Verder via het inzicht.
    await insight.hover();
    await insight.getByRole("button", { name: "Volgende stap" }).click();
    await expect(head.getByRole("heading", { level: 2 })).toHaveText("Positionering, waardepropositie en boodschap");
    // Verdieping openen kan altijd.
    await page.getByRole("button", { name: "Lees de volledige uitleg" }).click();
    await expect(page.locator("[data-step-panel]")).toContainText("Volledige uitleg om na te lezen");
  });

  test("elke stap: een kop of een oefening op het podium", async ({ page }) => {
    await open(page, 1);
    const canvas = page.locator("[data-canvas]");
    for (let i = 1; i <= 10; i++) {
      await expect(canvas.locator("[data-walk-head], [data-practice]").first(), `stap ${i}`).toBeVisible();
      if (i < 10) await page.locator("body").press("ArrowRight");
    }
  });

  test("geen losse producttour meer: de opening legt de bediening uit, de les leert hem door te doen", async ({ page }) => {
    await page.addInitScript(() => {
      try {
        localStorage.removeItem("ha-tour-v1");
        localStorage.removeItem("ha-les-stap-positionering-en-kanaal");
      } catch {}
    });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/demo");
    await page.goto(`${URL}#stap-1`);
    await expect(page.locator("[data-lesson-opening]")).toContainText("vanzelf verder");
    await page.locator("[data-opening-start]").click();
    // Eerst de openingsdia van stap 1 (30-11-2026), dan het model met de vertelkaart.
    await passIntro(page);
    await expect(page.locator("[data-story-note]")).toBeVisible();
    await expect(page.locator("[data-tour]")).toHaveCount(0);
  });
});

test.describe("cursusintroductie", () => {
  test("vier scènes in eigen tempo; overslaan kan; daarna start de cursus zonder introductie", async ({ page }) => {
    await page.addInitScript(() => {
      document.cookie = "ha-consent=" + encodeURIComponent(JSON.stringify({ necessary: true, preferences: true, analytics: false, marketing: false, updatedAt: "2026-01-01", version: 1 })) + "; path=/";
      try {
        if (!sessionStorage.getItem("e2e-intro")) {
          localStorage.removeItem("ha-intro-ai-marketing");
          sessionStorage.setItem("e2e-intro", "1");
        }
      } catch {}
    });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/demo");
    await expect(page).toHaveURL(/\/app/);
    await page.goto("/app/courses/ai-marketing/intro");
    const intro = page.locator("[data-course-intro]");
    await expect(intro.getByRole("heading", { level: 1 })).toHaveText("Goede marketing begint vóór je content maakt");
    await intro.getByRole("button", { name: "Volgende" }).click();
    await expect(intro.getByRole("heading", { level: 1 })).toHaveText("Wat je leert");
    await intro.getByRole("button", { name: "Volgende" }).click();
    await expect(intro.getByRole("heading", { level: 1 })).toHaveText("Zo is de cursus opgebouwd");
    await expect(intro.locator("[data-intro-route] [data-object]").first()).toBeVisible();
    await intro.getByRole("button", { name: "Volgende" }).click();
    await expect(intro.getByRole("heading", { level: 1 })).toHaveText("Wat het je oplevert");
    await intro.getByRole("link", { name: "Start les 1" }).click();
    await expect(page).toHaveURL(/\/app\/courses\/ai-marketing\/[^/]+$|\/app\/courses\/ai-marketing\/[^/]+#stap-1$/);
    // Gezien: de knop op het cursusoverzicht gaat nu direct naar de les; de introductie blijft te openen.
    await page.goto("/app/courses/ai-marketing");
    await expect(page.locator("[data-course-intro-link]")).toBeVisible();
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
    // Concurrententest als vergelijking: vier toestanden die elkaar vervangen (Kies, Vergelijk, Controleer, Conclusie).
    await page.locator("body").press("ArrowRight");
    await expect(page.locator("[data-insights]")).toContainText("Het inzicht");
    const cmp = canvas.locator("[data-practice]");
    await expect(cmp.getByRole("heading")).toHaveText("Kan een concurrent dezelfde belofte doen?");
    await expect(canvas.locator("[data-exhibit], [data-example-card], [data-caption]")).toHaveCount(0);
    await cmp.getByRole("button", { name: /Vaste prijs en vaste einddatum op papier/ }).click();
    // Alleen wat de homepages laten zien, geen oordeel over hun aanbod.
    await expect(cmp.getByRole("status")).toContainText("Bij deze 3 homepages komt deze belofte niet terug.");
    await expect(cmp.getByRole("status")).toContainText("nog niet dat Van Dijk uniek is");
    await expect(cmp.getByText("niet op de homepage")).toHaveCount(3);
    // De betekenis vervangt de vergelijking (niet erbij gestapeld).
    await cmp.getByRole("button", { name: /Wat leer je hieruit/ }).click();
    await expect(cmp.getByText("niet op de homepage")).toHaveCount(0);
    await expect(cmp).toContainText("Concreet en toetsbaar");
    await cmp.getByRole("button", { name: /Wat controleer je nu/ }).click();
    await expect(cmp.getByRole("heading")).toHaveText("Een homepage is een eerste indruk. Wat controleer je nu?");
    await cmp.getByRole("button", { name: /Hun reviews over planning en prijs/ }).click();
    await expect(cmp).toContainText("Levert bewijs op");
    await cmp.getByRole("button", { name: /Bekijk je conclusie/ }).click();
    await expect(cmp.locator("[data-practice-result]")).toContainText("bij deze 3 homepages komt deze belofte niet terug");
    await expect(cmp.getByRole("status")).toContainText("Wat weet je nu?");
    await expect(cmp).toContainText("Wat weet je nog niet?");
    // Stap 5 tot en met 7: indelen, één tegelijk, dan het patroon, dan een keuze, dan de conclusie.
    const dockNow = canvas.locator("[data-practice]");
    const classify = async (labels: string[]) => {
      for (const [i, label] of labels.entries()) {
        await dockNow.getByRole("button", { name: label }).click();
        await expect(dockNow).toContainText("Klopt");
        await dockNow.getByRole("button", { name: i + 1 < labels.length ? /^Volgende/ : /Bekijk het patroon/ }).click();
      }
    };
    await page.locator("body").press("ArrowRight");
    await expect(dockNow.getByRole("heading")).toHaveText("Waar gaat deze uitspraak over?");
    await classify(["Weten wat het kost", "Planning en einddatum", "Planning en einddatum", "Vakmanschap"]);
    await expect(dockNow.getByRole("status")).toContainText("drie van de vier");
    await dockNow.getByRole("button", { name: /Wat wordt de kern/ }).click();
    await dockNow.getByRole("button", { name: /Zekerheid over kosten en planning/ }).click();
    await expect(dockNow).toContainText("Komt uit klantwoorden");
    await dockNow.getByRole("button", { name: /Bekijk je conclusie/ }).click();
    await expect(dockNow.getByRole("status")).toContainText("Wat weet je nu?");
    // Stap 6: risico's koppelen aan afspraken.
    await page.locator("body").press("ArrowRight");
    await expect(dockNow.getByRole("heading")).toHaveText("Welke afspraak vangt dit risico op?");
    await classify(["Vaste prijs pas na een opname op locatie", "Einddatum pas als de warmtepomp binnen is", "Meerwerk alleen na schriftelijk akkoord", "Planning met een dag reserve per week"]);
    await dockNow.getByRole("button", { name: /Wat zet Van Dijk nu op de site/ }).click();
    await dockNow.getByRole("button", { name: /De belofte, met de voorwaarden erbij/ }).click();
    await expect(dockNow).toContainText("Waar te maken");
    // Stap 7: kanaal per moment.
    await page.locator("body").press("ArrowRight");
    await expect(dockNow.getByRole("heading")).toHaveText("Waar vindt deze klant Van Dijk?");
    await expect(canvas.locator("[data-exhibit], [data-example-card], [data-caption]")).toHaveCount(0);
    // De slotkaart toont de eigen keuzes.
    for (let i = 0; i < 3; i++) await page.locator("body").press("ArrowRight");
    // De slotkaart is een eigen kaart (exhibit): die opent na de momenten (één paneel tegelijk, 30-11-2026).
    await throughMoments(page);
    await page.locator("[data-walk-example]").click();
    const kaart = page.locator('[data-exhibit="pos-kaart"]');
    await expect(kaart).toContainText("Jouw keuzes");
    await expect(kaart).toContainText("huiseigenaren die een warmtepomp overwegen");
  });
});

test.describe("regie van de kijkwijzer", () => {
  test("pauze houdt het automatisch verder tegen; tempo blijft bewaard", async ({ page }) => {
    test.slow();
    await open(page, 8, false);
    const canvas = page.locator("[data-canvas]");
    const note = canvas.locator("[data-story-note]");
    await expect(note).toContainText("1 van");
    await expect(note.locator("[data-story-next]")).toBeEnabled({ timeout: 15_000 });
    // Pauze: het moment blijft staan, ook na ruim de leestijd.
    await showBar(page);
    await canvas.getByRole("button", { name: /^Pauzeren/ }).click();
    await expect(note.locator("[data-story-next]")).toHaveAttribute("data-auto", "stop");
    await page.waitForTimeout(6000);
    await expect(note).toContainText("1 van");
    // Verder spelen: de les gaat vanzelf naar het volgende moment. De balk is intussen in rust verdwenen.
    await showBar(page);
    await canvas.getByRole("button", { name: /^Afspelen/ }).click();
    await page.mouse.move(5, 5);
    // Langere, rustige beweging (30-11-2026) plus de leestijd: ruimere marge.
    await expect(note).toContainText("2 van", { timeout: 40_000 });
    // Tempo: wisselen en bewaren.
    await openMore(page);
    await page.getByRole("button", { name: /^Tempo 1 keer/ }).click();
    await expect(page.getByRole("button", { name: /^Tempo 0,75 keer/ })).toBeVisible();
    await page.reload();
    await openMore(page);
    await expect(page.getByRole("button", { name: /^Tempo 0,75 keer/ })).toBeVisible();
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

test.describe("kwaliteitsgrens 1280 × 720", () => {
  test("de oefening ligt naast het model, het model blijft leesbaar en vrij", async ({ page }) => {
    await open(page, 4, true, { width: 1280, height: 720 });
    const canvas = page.locator("[data-canvas]");
    const dock = canvas.locator("[data-practice]");
    await expect(dock).toBeVisible();
    await expect.poll(async () => {
      const d = await dock.boundingBox();
      const o = await canvas.locator('[data-scene] [data-object="positionering"]').boundingBox();
      const c = await canvas.locator('[data-scene] [data-object="concurrent"]').boundingBox();
      if (!d || !o || !c) return "geen maat";
      const free = (b: { x: number; width: number }) => b.x + b.width <= d.x;
      return free(o) && free(c) && o.width >= 56 ? "goed" : `model ${Math.round(o.width)} px, dock op ${Math.round(d.x)}`;
    }, { timeout: 6000 }).toBe("goed");
  });
});

