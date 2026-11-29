import { expect, test } from "@playwright/test";
import { finishLesson, startLesson } from "./helpers";

test.describe("public site", () => {
  test("homepage loads with hero, product showcase and primary CTAs", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("h1")).toContainText(/AI/);
    await expect(page.getByRole("link", { name: /Start (de eerste les )?gratis/ }).first()).toBeVisible();
    await expect(page.locator("header")).toContainText("Human Ahead");
  });

  test("navigation reaches courses, pricing, membership, blog, contact", async ({ page }) => {
    for (const [path, heading] of [["/courses", /Negen/], ["/pricing", /gratis/i], ["/membership", /./], ["/blog", /./], ["/contact", /mens/i]] as const) {
      await page.goto(path);
      await expect(page.locator("h1").first()).toContainText(heading);
    }
  });

  test("course detail shows outcome, curriculum and a visual", async ({ page }) => {
    await page.goto("/courses/ai-voor-ondernemers");
    await expect(page.locator("h1")).toContainText("AI voor ondernemers");
    await expect(page.locator("svg").first()).toBeVisible();
    await expect(page.getByText(/AI zonder jargon/).first()).toBeVisible();
  });

  test("article renders body, TOC and correction link", async ({ page }) => {
    await page.goto("/blog/wat-is-geo");
    await expect(page.locator("h1")).toContainText("GEO");
    await expect(page.getByText("Direct antwoord", { exact: false }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: /Laat het ons weten/ })).toBeVisible();
  });

  test("FAQ accordion opens and closes", async ({ page }) => {
    await page.addInitScript(() => {
      document.cookie = "ha-consent=" + encodeURIComponent(JSON.stringify({ necessary: true, preferences: true, analytics: false, marketing: false, updatedAt: "2026-01-01", version: 1 })) + "; path=/";
    });
    await page.goto("/pricing");
    const first = page.locator("details").first();
    await first.locator("summary").click();
    await expect(first).toHaveAttribute("open", "");
  });

  test("theme toggle switches data-theme", async ({ page }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: /thema|theme|donker|licht/i }).first();
    const before = await page.locator("html").getAttribute("data-theme");
    await toggle.click();
    await expect.poll(async () => page.locator("html").getAttribute("data-theme")).not.toBe(before);
  });

  test("mobile menu opens", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile only");
    await page.goto("/");
    await page.getByRole("button", { name: /menu/i }).click();
    await expect(page.getByRole("link", { name: /Cursussen/ }).first()).toBeVisible();
  });

  test("cookie banner offers equal choices and remembers 'only necessary'", async ({ page }) => {
    await page.goto("/");
    const dialog = page.getByRole("dialog");
    await expect(dialog).toContainText("Cookies");
    await dialog.getByRole("button", { name: "Alleen noodzakelijk" }).click();
    await expect(dialog).toBeHidden();
    await page.reload();
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("interactive lesson is playable without an account and leads to registration", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /Start de eerste les gratis/ }).first().click();
    await expect(page).toHaveURL(/\/courses\/ai-voor-ondernemers\/preview\/ai-zonder-jargon/);
    // De les begint met een opening (op een telefoon zonder podium); daarna staat het podium er.
    await startLesson(page);
    const stage = page.locator("[data-scene]");
    await expect(stage).toBeVisible();
    // De laatste stap ís de afronding (geen venster); daar staat de vervolgstap: een account maken en verder met les 2.
    await page.getByRole("tab").last().click();
    await finishLesson(page);
    // Geen afrondvenster (de cookiebanner is wel een dialoog, maar geen <dialog>).
    await expect(page.locator("dialog[open]")).toHaveCount(0);
    const cta = page.locator("[data-finale-body]").getByRole("link", { name: /Bewaar je voortgang en ga verder/ });
    await expect(cta).toBeVisible();
    expect(await cta.getAttribute("href")).toContain(encodeURIComponent("/app/courses/ai-voor-ondernemers/"));
  });

  test("legal pages exist", async ({ page }) => {
    for (const path of ["/privacy", "/cookies", "/terms", "/abonnementsvoorwaarden", "/disclaimer"]) {
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toBeVisible();
    }
  });

  test("protected routes redirect anonymous visitors", async ({ page }) => {
    await page.goto("/app/learn");
    await expect(page).toHaveURL(/\/login\?next=/);
    await page.goto("/admin");
    await expect(page).toHaveURL(/\/login/);
  });
});
