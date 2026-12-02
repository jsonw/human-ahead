import { expect, test } from "@playwright/test";
import { publishedCourses } from "../../src/content/courses";
import { finishLesson, passLessonQuiz, showBar, startLesson, throughMoments } from "./helpers";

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
    // Afronden is een dialoog die je vanaf de laatste stap opent (tekstlessen houden het venster).
    const complete = page.getByRole("button", { name: /^(Rond deze les af|Ongedaan maken)$/ });
    await expect(complete).toBeHidden();
    await tabs.nth(total - 1).click();
    await page.getByRole("button", { name: "Naar afronden" }).click();
    // Sinds 01-12-2026 rond je een les af met de korte quiz (of je ziet wat je al afrondde).
    await expect(page.getByRole("dialog").locator("[data-lesson-quiz], [data-lesson-done], button:text-matches('^(Rond deze les af|Ongedaan maken)$')").first()).toBeVisible();
  });

  test("animated lesson: scene plays, steps sync text and camera, rapid input leaves nothing behind", async ({ page }) => {
    await page.goto("/app/courses/ai-assistenten/hoe-werkt-een-ai-assistent");
    // De les begint met een opening; de cursist start zelf (op een telefoon staat het podium pas daarna).
    await startLesson(page);
    const stage = page.locator("[data-scene]");
    await expect(stage).toBeVisible();
    const svg = stage.locator("> svg");
    // In een les zijn de objecten te selecteren: het podium is een benoemde groep knoppen, geen afbeelding.
    await expect(svg).toHaveAttribute("role", "group");
    await expect(svg).toHaveAttribute("aria-label", /.{20,}/);
    await expect(stage.locator('[data-object][role="button"]').first()).toHaveAttribute("tabindex", "0");
    const head = page.locator("[data-walk-head]");
    await expect(head).toContainText(/Stap 1 van 8/);
    await expect(head).toContainText("Je typt een vraag");
    // Stap 1 uitgespeeld: twee objecten zichtbaar, de rest wacht.
    const visibleObjects = async () => page.evaluate(() => [...document.querySelectorAll("[data-object]")].filter((g) => (g as HTMLElement).style.display !== "none").length);
    await throughMoments(page);
    expect(await visibleObjects()).toBe(2);
    // Stap 2: nieuw object, nieuwe tekst, camera bewoog.
    const vb1 = await svg.getAttribute("viewBox");
    await page.keyboard.press("ArrowRight");
    await expect(head).toContainText(/Stap 2 van 8/);
    await expect(head).toContainText("taalmodel");
    await throughMoments(page);
    expect(await visibleObjects()).toBe(3);
    expect(await svg.getAttribute("viewBox")).not.toBe(vb1);

    // Snel heen en weer: daarna reist er niets meer rond.
    await showBar(page);
    await page.getByRole("tab", { name: /Context erbij/ }).click();
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press(i % 2 ? "ArrowLeft" : "ArrowRight");
      await page.waitForTimeout(40);
    }
    // De les loopt rustiger (motion 0,55): een reizend deeltje is na ruim zeven seconden zeker aangekomen.
    await page.waitForTimeout(7500);
    const particlesAfter = await page.evaluate(() => [...document.querySelectorAll("[data-particle]")].filter((c) => (c as HTMLElement).style.display !== "none").length);
    expect(particlesAfter).toBe(0);

    // Pauze, opnieuw, en de URL volgt de stap.
    await stage.focus();
    await page.keyboard.press(" ");
    await expect(stage).toHaveAttribute("data-playing", "false");
    await page.keyboard.press("r");
    await expect(stage).toHaveAttribute("data-playing", "true");
    expect(page.url()).toMatch(/#stap-\d+$/);

    // Laatste scènestap: alles in beeld, en na "Rond de les af" de afrondknop en de notities. Geen venster.
    await showBar(page);
    await page.getByRole("tab", { name: /Samengevat/ }).click();
    await finishLesson(page);
    expect(await visibleObjects()).toBe(7);
    await expect(page.getByRole("tab", { name: "Afronden" })).toHaveCount(0);
    await expect(page.locator("dialog[open]")).toHaveCount(0);
    const finale = page.locator("[data-finale-body]");
    // Afronden gaat met de korte quiz; een al afgeronde les toont wat je hebt en wat nu komt.
    await expect(finale.locator("[data-lesson-quiz], [data-lesson-done]").first()).toBeVisible();
    await finale.getByText("Jouw notities").click();
    await expect(finale.getByRole("textbox")).toBeVisible();
  });

  test("every animated lesson plays all steps and choices without errors or leftovers", async ({ page }) => {
    // Groeit mee met het aantal scènes; op een telefoon met parallelle browsers kost elke les ruim tien seconden.
    test.setTimeout(360000);
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    // Met minder beweging staat elke stap meteen in zijn eindtoestand (de beweging zelf rekenen de unittests door).
    await page.emulateMedia({ reducedMotion: "reduce" });
    // Alle scènes worden deterministisch doorgerekend in de unittests (tests/unit/engine.test.ts);
    // hier speelt de browser een steekproef: de eerste scène van elke cursus plus de normles RAG.
    const all = publishedCourses.flatMap((c) => c.modules.flatMap((m) => m.lessons.filter((l) => l.scene).map((l) => ({ course: c.slug, path: `${c.slug}/${l.slug}` }))));
    expect(all.length).toBeGreaterThanOrEqual(8);
    const firstPerCourse = [...new Map(all.map((l) => [l.course, l.path])).values()];
    const lessons = [...new Set([...firstPerCourse, "ai-klantcontact/ophalen-context-geven-antwoorden"])];
    for (const path of lessons) {
      await page.goto(`/app/courses/${path}`);
      await startLesson(page);
      const stage = page.locator("[data-scene]");
      await expect(stage, path).toBeVisible();
      const tabs = page.getByRole("tab");
      // Elke pil is een scènestap; de laatste is tegelijk de afronding.
      const total = await tabs.count();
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
      // Na de laatste stap: niets blijft achter, en de afronding opent.
      await expect(stage).toHaveAttribute("data-playing", "false", { timeout: 25000 });
      const particles = await page.evaluate(() => [...document.querySelectorAll("[data-particle]")].filter((c) => (c as HTMLElement).style.display !== "none").length);
      expect(particles, path).toBe(0);
      await finishLesson(page);
      const finale = page.locator("[data-finale-body]");
      // Afronden gaat met de korte quiz; een al afgeronde les toont wat je hebt en wat nu komt.
    await expect(finale.locator("[data-lesson-quiz], [data-lesson-done]").first()).toBeVisible();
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
    // De cursusboom is standaard ingeklapt (01-12-2026); de leerling klapt hem zelf uit.
    await page.getByRole("button", { name: "Cursusinhoud tonen" }).click();
    const nav = page.getByRole("navigation", { name: "Cursusnavigatie" });
    // Alleen de module van deze les staat open; de rest is ingeklapt.
    const open = nav.locator("details[open]");
    await expect(open).toHaveCount(1);
    await expect(nav.getByRole("progressbar")).toBeVisible();
  });

  test("lesson: complete, bookmark and note", async ({ page }) => {
    // De afrondknop hoort bij de laatste stap van de les; #stap-99 klemt daarop vast.
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/app/courses/ai-voor-ondernemers/ai-zonder-jargon#stap-99");
    await expect(page.locator("h1")).toContainText("AI zonder jargon");
    await finishLesson(page);
    await expect(page.getByText(/wordt nog geschreven/)).toHaveCount(0);
    // Afronden gaat met de korte quiz (01-12-2026). De demo heeft deze les al afgerond: eerst ongedaan
    // maken, dan staat de quiz er; na de quiz is de les weer afgerond.
    const finale = page.locator("[data-finale-body]");
    if (await finale.locator("[data-lesson-done]").isVisible().catch(() => false)) {
      await finale.getByRole("button", { name: "Ongedaan maken" }).click();
    }
    await expect(finale.locator("[data-lesson-quiz]")).toBeVisible();
    await passLessonQuiz(page);
    await expect(finale.locator("[data-lesson-done]")).toBeVisible();
    await page.getByRole("button", { name: /Opslaan|Bookmark|Bewaar|bladwijzer/i }).first().click();
    await page.locator("[data-finale-body]").getByText("Jouw notities").click();
    const note = page.getByRole("textbox").last();
    // Wacht op de daadwerkelijke serveractie in plaats van een vaste pauze: onder
    // belasting (meerdere workers) duurt opslaan langer dan anderhalve seconde.
    // Afronden en bladwijzer posten naar dezelfde URL; match daarom op de inhoud van het verzoek.
    const saved = page.waitForResponse((r) => r.request().method() === "POST" && (r.request().postData() ?? "").includes("Testnotitie"), { timeout: 15000 });
    await note.fill("Testnotitie uit de e2e-run");
    await note.blur();
    await saved;
    await page.reload();
    await finishLesson(page);
    await page.locator("[data-finale-body]").getByText("Jouw notities").click();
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

  test("AI-zichtbaarheid renders stats, charts and the check", async ({ page }) => {
    await page.goto("/app/visibility");
    await expect(page.getByText("312")).toBeVisible();
    expect(await page.locator("svg").count()).toBeGreaterThan(2);
    await page.goto("/app/visibility/audit");
    await expect(page.locator("h1")).toContainText("Vindbaarheidscheck");
    await expect(page.getByRole("button", { name: /Start de check/ })).toBeVisible();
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

/**
 * Afronden met de quiz (02-12-2026): zeven vragen, één per keer, vijf goed; daarna de uitslag, wat je verdiende,
 * het werkstuk als bestand, het materiaal en de volgende les. Terug te vinden onder Prestaties.
 */
test("een les afronden met de quiz, en het werkstuk terugvinden onder Prestaties", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "één keer is genoeg");
  test.setTimeout(90_000);
  await page.addInitScript(() => {
    document.cookie = "ha-consent=" + encodeURIComponent(JSON.stringify({ necessary: true, preferences: true, analytics: false, marketing: false, updatedAt: "2026-01-01", version: 1 })) + "; path=/";
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/demo");
  await expect(page).toHaveURL(/\/app/);
  await page.goto("/app/courses/ai-operating-system/van-tool-first-naar-probleem-first#stap-9");
  await finishLesson(page);
  const finale = page.locator("[data-finale-body]");
  await expect(finale.locator("[data-lesson-quiz]")).toBeVisible();
  // Eén vraag per keer: hooguit één vraag in beeld, en "Volgende" wacht op een antwoord.
  expect(await finale.locator("[data-quiz-question]").count()).toBeLessThanOrEqual(1);
  await expect(finale.locator("[data-quiz-next]")).toBeDisabled();
  await passLessonQuiz(page);
  const doneBox = page.locator("[data-lesson-done]");
  await expect(doneBox).toContainText("Les afgerond");
  await expect(doneBox.locator("[data-work-download]")).toHaveAttribute("href", "/app/werkstuk/probleem-first");
  const res = await page.request.get("/app/werkstuk/probleem-first");
  expect(res.status()).toBe(200);
  expect(await res.text()).toContain("# ");
  await page.goto("/app/achievements");
  await expect(page.locator('[data-unlocked-course="ai-operating-system"]')).toContainText("Probleemkaart");
});
