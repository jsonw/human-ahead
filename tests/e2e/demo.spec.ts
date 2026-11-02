import { expect, test } from "@playwright/test";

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

  test("lesson: complete, bookmark and note", async ({ page }) => {
    await page.goto("/app/courses/ai-voor-ondernemers/ai-zonder-jargon");
    await expect(page.locator("h1")).toContainText("AI zonder jargon");
    await expect(page.getByText(/wordt nog geschreven/)).toHaveCount(0);
    // The seeded demo has this course at 100%, so the button toggles from "Afgerond" back to "Les afronden" and vice versa.
    const complete = page.getByRole("button", { name: /Les afronden|Afgerond/ }).first();
    await complete.scrollIntoViewIfNeeded();
    const before = (await complete.textContent())?.trim();
    await complete.click();
    await expect.poll(async () => (await complete.textContent())?.trim()).not.toBe(before);
    await page.getByRole("button", { name: /Opslaan|Bookmark|Bewaar/i }).first().click();
    const note = page.getByRole("textbox").last();
    await note.fill("Testnotitie uit de e2e-run");
    await page.waitForTimeout(1500);
    await page.reload();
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
    await expect(page).toHaveURL(/\/membership/);
    await page.goto("/app");
    await expect(page).toHaveURL(/\/login/);
  });
});
