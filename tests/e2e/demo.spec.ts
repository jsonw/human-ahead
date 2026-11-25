import { expect, test } from "@playwright/test";
import { publishedCourses } from "../../src/content/courses";

/** The demo runs through the real app on an in-memory repo; these are the member flows. */
test.describe("demo member experience", () => {
  test.beforeEach(async ({ page }) => {
    // Preset consent so the banner never covers controls under test.
    await page.addInitScript(() => {
      document.cookie = "ha-consent=" + encodeURIComponent(JSON.stringify({ necessary: true, preferences: true, analytics: false, marketing: false, updatedAt: "2026-01-01", version: 1 })) + "; path=/";
    });
    await page.goto("/demo");
    await expect(page).toHaveURL(/\/app/);
    const skip = page.getByRole("button", { name: /Overslaan/ });
    if (await skip.isVisible().catch(() => false)) await skip.click();
  });

  test("dashboard shows the member state", async ({ page }) => {
    await expect(page.locator("h1")).toContainText("Sam");
    await expect(page.getByText(/XP/).first()).toBeVisible();
    await expect(page.getByText(/Studio Noord/).first()).toBeVisible();
  });

  test("lesson: the player shows one step at a time and steps through", async ({ page }) => {
    await page.goto("/app/courses/ai-voor-ondernemers/machine-learning-generatieve-ai-en-llms");
    const rail = page.getByRole("tablist", { name: "Stappen in deze les" });
    await expect(rail).toBeVisible();

    // De stappen komen uit de koppen van de les zelf.
    const headings = page.locator("#lesbody h2");
    const total = await headings.count();
    const tabs = rail.getByRole("tab");
    await expect(tabs).toHaveCount(total);

    // Eén stap tegelijk: alleen de eerste kop is zichtbaar.
    await expect(headings.first()).toBeVisible();
    await expect(headings.nth(1)).toBeHidden();
    await expect(tabs.first()).toHaveAttribute("aria-selected", "true");

    // Het kompas rechts vertelt waar je bent en wat de volgende stap is.
    const compass = page.getByRole("complementary", { name: "Stapinformatie" });
    await expect(compass).toContainText("Stap 1 /");
    await expect(compass).toContainText("Hierna:");
    await compass.getByRole("button", { name: "Volgende stap" }).click();
    await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
    await expect(headings.first()).toBeHidden();
    await expect(headings.nth(1)).toBeVisible();
    expect(page.url()).toContain("#stap-2");

    // Pijltoetsen bladeren ook.
    await page.keyboard.press("ArrowRight");
    await expect(tabs.nth(2)).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("ArrowLeft");
    await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");

    // De afrondknop staat pas op de laatste stap.
    // Afronden is een dialoog die je vanaf de laatste stap opent.
    const complete = page.getByRole("button", { name: /^(Rond deze les af|Ongedaan maken)$/ });
    await expect(complete).toBeHidden();
    await tabs.nth(total - 1).click();
    await page.getByRole("button", { name: "Naar afronden" }).click();
    await expect(page.getByRole("dialog").getByRole("button", { name: /^(Rond deze les af|Ongedaan maken)$/ })).toBeVisible();
  });

  test("animated lesson: scene plays, steps sync text and camera, rapid input leaves nothing behind", async ({ page }) => {
    await page.goto("/app/courses/ai-assistenten/hoe-werkt-een-ai-assistent");
    const stage = page.locator("[data-scene]");
    await expect(stage).toBeVisible();
    const svg = stage.locator("> svg");
    // In een les zijn de objecten te selecteren: het podium is een benoemde groep knoppen, geen afbeelding.
    await expect(svg).toHaveAttribute("role", "group");
    await expect(svg).toHaveAttribute("aria-label", /.{20,}/);
    await expect(stage.locator('[data-object][role="button"]').first()).toHaveAttribute("tabindex", "0");

    // Stap 1: twee objecten zichtbaar, de rest wacht.
    const visibleObjects = async () => page.evaluate(() => [...document.querySelectorAll("[data-object]")].filter((g) => (g as HTMLElement).style.display !== "none").length);
    await page.waitForTimeout(1900);
    expect(await visibleObjects()).toBe(2);
    const compass = page.getByRole("complementary", { name: "Stapinformatie" });
    await expect(compass).toContainText(/Stap 1 (\/|van) 8/);
    await expect(compass).toContainText("Je typt een vraag");

    // Stap 2: nieuw object, nieuwe tekst, camera bewoog.
    const vb1 = await svg.getAttribute("viewBox");
    await page.keyboard.press("ArrowRight");
    await expect(compass).toContainText(/Stap 2 (\/|van) 8/);
    await expect(compass).toContainText("taalmodel");
    await page.waitForTimeout(2500);
    expect(await visibleObjects()).toBe(3);
    expect(await svg.getAttribute("viewBox")).not.toBe(vb1);
    await expect(page.getByLabel("Meetwaarden")).toContainText("vraag");

    // Deeltjes reizen tijdens een stap en zijn daarna weg.
    await page.getByRole("tab", { name: /Context erbij/ }).click();
    // Deeltjes verschijnen tijdens de stap; onder belasting kan dat later zijn dan op de klok, dus we peilen.
    await expect
      .poll(() => page.evaluate(() => [...document.querySelectorAll("[data-particle]")].filter((c) => (c as HTMLElement).style.display !== "none").length), { timeout: 6000 })
      .toBeGreaterThan(0);
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press(i % 2 ? "ArrowLeft" : "ArrowRight");
      await page.waitForTimeout(40);
    }
    await page.waitForTimeout(4000);
    const particlesAfter = await page.evaluate(() => [...document.querySelectorAll("[data-particle]")].filter((c) => (c as HTMLElement).style.display !== "none").length);
    expect(particlesAfter).toBe(0);

    // Pauze, opnieuw, en de URL volgt de stap.
    await stage.focus();
    await page.keyboard.press(" ");
    await expect(stage).toHaveAttribute("data-playing", "false");
    await page.keyboard.press("r");
    await expect(stage).toHaveAttribute("data-playing", "true");
    expect(page.url()).toMatch(/#stap-\d+$/);

    // Laatste scènestap: alles in beeld, leerdoelen afgevinkt; daarna de afronding als eigen stap.
    await page.getByRole("tab", { name: /Samengevat/ }).click();
    await page.waitForTimeout(3500);
    expect(await visibleObjects()).toBe(7);
    await page.getByRole("button", { name: "Naar afronden" }).click();
    await expect(page.getByRole("tab", { name: "Afronden" })).toHaveAttribute("aria-selected", "true");
    // Afronden is een modale dialoog over de les, met de afrondknop en de notities.
    const dialog = page.getByRole("dialog", { name: /Dit neem je mee/ });
    await expect(dialog).toBeVisible();
    // Eén hoofdactie: afronden, of (al afgerond) door naar de volgende les met ongedaan maken als tekstlink.
    await expect(dialog.getByRole("button", { name: "Rond deze les af" }).or(dialog.getByRole("button", { name: "Ongedaan maken" }))).toBeVisible();
    await dialog.getByText("Jouw notities").click();
    await expect(dialog.getByRole("textbox")).toBeVisible();
    // Sluiten brengt je terug naar de laatste stap.
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(page.getByRole("tab", { name: /Samengevat/ })).toHaveAttribute("aria-selected", "true");
  });

  test("every animated lesson plays all steps and choices without errors or leftovers", async ({ page }) => {
    // Groeit mee met het aantal scènes; op een telefoon met parallelle browsers kost elke les ruim tien seconden.
    test.setTimeout(360000);
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    // Alle scènes worden deterministisch doorgerekend in de unittests (tests/unit/engine.test.ts);
    // hier speelt de browser een steekproef: de eerste scène van elke cursus plus de normles RAG.
    const all = publishedCourses.flatMap((c) => c.modules.flatMap((m) => m.lessons.filter((l) => l.scene).map((l) => ({ course: c.slug, path: `${c.slug}/${l.slug}` }))));
    expect(all.length).toBeGreaterThanOrEqual(8);
    const firstPerCourse = [...new Map(all.map((l) => [l.course, l.path])).values()];
    const lessons = [...new Set([...firstPerCourse, "ai-klantcontact/ophalen-context-geven-antwoorden"])];
    for (const path of lessons) {
      await page.goto(`/app/courses/${path}`);
      const stage = page.locator("[data-scene]");
      await expect(stage, path).toBeVisible();
      const tabs = page.getByRole("tab");
      // De laatste pil is de afronding (geen scène); die hoort niet bij de afspeelcontrole.
      const total = (await tabs.count()) - 1;
      expect(total, path).toBeGreaterThanOrEqual(5);
      for (let i = 0; i < total; i++) {
        await tabs.nth(i).click();
        await expect(tabs.nth(i)).toHaveAttribute("aria-selected", "true");
        const opts = page.locator("[data-choice] button");
        const n = await opts.count();
        for (let k = 0; k < n; k++) {
          await opts.nth(k).click();
          await expect(opts.nth(k)).toHaveAttribute("aria-pressed", "true");
          await expect(page.locator("[data-choice] [role=status]")).toBeVisible();
        }
      }
      // Na de laatste stap: wachten tot de scène uitgespeeld is en niets achterblijft.
      await expect(stage).toHaveAttribute("data-playing", "false", { timeout: 25000 });
      const particles = await page.evaluate(() => [...document.querySelectorAll("[data-particle]")].filter((c) => (c as HTMLElement).style.display !== "none").length);
      expect(particles, path).toBe(0);
      await tabs.nth(total).click();
      const finale = page.getByRole("dialog");
      await expect(finale.getByRole("button", { name: "Rond deze les af" }).or(finale.getByRole("button", { name: "Ongedaan maken" }))).toBeVisible();
    }
    expect(errors).toEqual([]);
  });

  test("animated lesson: reduced motion shows the end state at once", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/app/courses/ai-assistenten/hoe-werkt-een-ai-assistent#stap-4");
    const stage = page.locator("[data-scene]");
    await expect(stage).toBeVisible();
    await page.waitForTimeout(400);
    const visible = await page.evaluate(() => [...document.querySelectorAll("[data-object]")].filter((g) => (g as HTMLElement).style.display !== "none").length);
    expect(visible).toBe(6);
    await expect(stage).toHaveAttribute("data-playing", "false");
  });

  test("lesson: sidebar collapses modules and pins progress", async ({ page }, testInfo) => {
    // Op mobiel is de cursusboom ingeklapt; de stappenbalk en het kruimelpad dragen daar de oriëntatie.
    test.skip(testInfo.project.name === "mobile", "cursusboom staat alleen op brede schermen");
    await page.goto("/app/courses/ai-voor-ondernemers/machine-learning-generatieve-ai-en-llms");
    const nav = page.getByRole("navigation", { name: "Cursusnavigatie" });
    // Alleen de module van deze les staat open; de rest is ingeklapt.
    const open = nav.locator("details[open]");
    await expect(open).toHaveCount(1);
    await expect(nav.getByRole("progressbar")).toBeVisible();
  });

  test("lesson: complete, bookmark and note", async ({ page }) => {
    // De afrondknop hoort bij de laatste stap van de les; #stap-99 klemt daarop vast.
    await page.goto("/app/courses/ai-voor-ondernemers/ai-zonder-jargon#stap-99");
    await expect(page.locator("h1")).toContainText("AI zonder jargon");
    await expect(page.getByText(/wordt nog geschreven/)).toHaveCount(0);
    // The seeded demo has this course at 100%, so the button toggles from "Afgerond" back to "Rond deze les af" and vice versa.
    const complete = page.getByRole("dialog").getByRole("button", { name: /^(Rond deze les af|Ongedaan maken)$/ });
    await complete.scrollIntoViewIfNeeded();
    const before = (await complete.textContent())?.trim();
    await complete.click();
    await expect.poll(async () => (await complete.textContent())?.trim()).not.toBe(before);
    await page.getByRole("button", { name: /Opslaan|Bookmark|Bewaar|bladwijzer/i }).first().click();
    await page.getByRole("dialog").getByText("Jouw notities").click();
    const note = page.getByRole("textbox").last();
    // Wacht op de daadwerkelijke serveractie in plaats van een vaste pauze: onder
    // belasting (meerdere workers) duurt opslaan langer dan anderhalve seconde.
    // Afronden en bladwijzer posten naar dezelfde URL; match daarom op de inhoud van het verzoek.
    const saved = page.waitForResponse((r) => r.request().method() === "POST" && (r.request().postData() ?? "").includes("Testnotitie"), { timeout: 15000 });
    await note.fill("Testnotitie uit de e2e-run");
    await note.blur();
    await saved;
    await page.reload();
    await page.getByRole("dialog").getByText("Jouw notities").click();
    await expect(page.getByRole("textbox").last()).toHaveValue(/Testnotitie/);
  });

  test("quiz grades answers and reports XP on a pass", async ({ page }) => {
    await page.goto("/app/courses/ai-voor-ondernemers/quiz/wat-ai-eigenlijk-is");
    await expect(page.locator("h1")).toBeVisible();
    // Each question lists its options as buttons; pick the first option of every question.
    const firstOptions = page.locator("li:first-child > button[type=button]");
    const count = await firstOptions.count();
    for (let i = 0; i < count; i++) await firstOptions.nth(i).click();
    await page.getByRole("button", { name: /inleveren/i }).click();
    const result = page.getByText(/\d+ van \d+ goed/);
    await expect(result).toBeVisible({ timeout: 15_000 });
    if ((await result.textContent())?.includes("Gehaald")) await expect(page.getByText(/\+\d+ XP/)).toBeVisible();
  });

  test("AI Visibility renders stats, charts and the audit", async ({ page }) => {
    await page.goto("/app/visibility");
    await expect(page.getByText("312")).toBeVisible();
    expect(await page.locator("svg").count()).toBeGreaterThan(2);
    await page.goto("/app/visibility/audit");
    await expect(page.locator("h1")).toContainText("GEO Readiness");
    await expect(page.getByRole("button", { name: /Start audit/ })).toBeVisible();
  });

  test("certificate is publicly verifiable", async ({ page }) => {
    await page.goto("/app/certificates");
    const link = page.getByRole("link", { name: /Verifi|Bekijk/i }).first();
    await link.click();
    await expect(page.getByText(/Sam de Vries/).first()).toBeVisible();
  });

  test("demo cannot reach admin and can be left", async ({ page }) => {
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/login/);
    await page.goto("/demo?exit=1");
    await expect(page).toHaveURL(/\/register\?from=demo/);
    await page.goto("/app");
    await expect(page).toHaveURL(/\/login/);
  });
});
