import { expect, type Page } from "@playwright/test";

/**
 * De nieuwe lesvorm (28-11-2026): een les begint met een opening, een stap is een reeks momenten
 * die vanzelf (of met Verder) doorgaan, en de afronding opent via "Rond de les af".
 */

/** Start de les als de opening er staat (alleen bij stap 1). */
export async function startLesson(page: Page) {
  // De opening verschijnt na het laden (alleen bij stap 1); wacht op de opening of op de kop van de stap.
  await expect(page.locator("[data-lesson-opening], [data-walk-head], [data-practice], [data-step-intro]").first()).toBeVisible({ timeout: 15_000 });
  await page.waitForTimeout(300);
  const start = page.locator("[data-opening-start]");
  if (await start.isVisible().catch(() => false)) await start.click();
  await passIntro(page);
}

/**
 * Openingsdia van een stap (30-11-2026): eerst de tekst, dan "Bekijk het in het model". Een gebruiker
 * klikt erop; de test ook.
 */
export async function passIntro(page: Page) {
  const go = page.locator("[data-step-intro-go]");
  if (await go.isVisible({ timeout: 800 }).catch(() => false)) await go.click();
}

/** Klik door de momenten van de huidige stap tot het inzicht, de controlevraag of de oefening er staat. */
export async function throughMoments(page: Page) {
  await passIntro(page);
  for (let i = 0; i < 10; i++) {
    const next = page.locator("[data-story-next]");
    if (!(await next.count())) return;
    await next.hover().catch(() => {});
    await expect(next).toBeEnabled({ timeout: 15_000 }).catch(() => {});
    if (!(await next.count())) return;
    await next.click({ timeout: 5000 }).catch(() => {});
    await page.waitForTimeout(150);
  }
}

/** Naar de afronding: door de momenten van de laatste stap en dan "Rond de les af". */
export async function finishLesson(page: Page) {
  await throughMoments(page);
  const finish = page.locator("[data-walk-finish]");
  if (await finish.isVisible().catch(() => false)) await finish.click();
  await expect(page.locator("[data-finale-body]")).toBeVisible();
}

/**
 * De bedieningsbalk van het podium verdwijnt in rust (30-11-2026). Een gebruiker beweegt eerst de muis;
 * de test doet dat ook: over de balk heen, zodat hij verschijnt en blijft staan.
 */
export async function showBar(page: Page) {
  // Telefoon: de stappen staan bovenaan het podium, niet in de balk.
  if ((page.viewportSize()?.width ?? 1280) < 1024) return;
  const bar = page.locator("[data-stage-bar]").first();
  const b = await bar.boundingBox();
  if (b) {
    await page.mouse.move(b.x + 8, b.y + b.height / 2);
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  }
  await expect(bar).toHaveAttribute("data-shown", "true");
}

/** Tempo, minder beweging, hele model en volledig scherm zitten achter "Meer opties" in de balk (30-11-2026). */
export async function openMore(page: Page) {
  await showBar(page);
  const more = page.locator("[data-stage-bar]").first().getByRole("button", { name: "Meer opties" });
  if ((await more.getAttribute("aria-expanded")) !== "true") await more.click();
}

/**
 * De afrondingsquiz (01-12-2026): drie vragen, minstens twee goed. De test kent de antwoorden niet (die
 * blijven op de server): hij kiest per vraag een optie, en probeert bij "Nog niet" de volgende.
 */
export async function passLessonQuiz(page: Page) {
  const quiz = page.locator("[data-lesson-quiz]");
  // Zelf schrijven (als de les dat vraagt): een volledige zin, dan vergelijken.
  const draft = quiz.locator("[data-practice-draft]");
  if (await draft.isVisible().catch(() => false)) {
    await draft.fill("Dit is mijn eigen versie, met de situatie uit de les en wat er volgens mij in hoort.");
    await quiz.locator("[data-practice-compare]").click();
  }
  const tries: Record<string, number> = {};
  // Na "Ongedaan maken" staan de antwoorden even uit tot de pagina is ververst; wacht daarop,
  // anders slaat de lus vragen over en blijft "Controleer" uitgeschakeld.
  await expect(quiz.locator('[data-quiz-question] input[type="radio"]').first()).toBeEnabled({ timeout: 15_000 });
  for (let round = 0; round < 4; round++) {
    if (await page.locator("[data-lesson-done]").isVisible().catch(() => false)) return;
    const questions = quiz.locator("[data-quiz-question]");
    const n = await questions.count();
    for (let i = 0; i < n; i++) {
      const q = questions.nth(i);
      const id = (await q.getAttribute("data-quiz-question")) ?? String(i);
      const radios = q.locator('input[type="radio"]');
      if (await radios.first().isDisabled()) continue;
      if ((await q.locator("input:checked").count()) > 0) continue;
      await radios.nth(tries[id] ?? 0).check();
    }
    await quiz.locator("[data-quiz-submit]").click();
    await expect(page.locator("[data-quiz-retry], [data-lesson-done]").first()).toBeVisible({ timeout: 15_000 });
    if (await page.locator("[data-lesson-done]").isVisible().catch(() => false)) return;
    for (let i = 0; i < n; i++) {
      const q = questions.nth(i);
      const id = (await q.getAttribute("data-quiz-question")) ?? String(i);
      if ((await q.textContent())?.includes("Nog niet")) tries[id] = (tries[id] ?? 0) + 1;
    }
    await quiz.locator("[data-quiz-retry]").click();
  }
  await expect(page.locator("[data-lesson-done]")).toBeVisible();
}
