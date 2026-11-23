import { expect, test } from "@playwright/test";

/**
 * Visual regression at the project's three viewports (projects in
 * playwright.config.ts). Snapshots are created on the first run with
 * `npm run test:e2e:update` once the design is intentional.
 */
const routes = ["/", "/membership", "/pricing", "/courses/ai-voor-ondernemers", "/blog/wat-is-geo"];

for (const route of routes) {
  for (const theme of ["light", "dark"] as const) {
    test(`${route} · ${theme}`, async ({ page }) => {
      await page.addInitScript((t) => {
        try {
          localStorage.setItem("ha-theme", t);
          document.cookie = "ha-consent=" + encodeURIComponent(JSON.stringify({ necessary: true, preferences: true, analytics: false, marketing: false, updatedAt: "2026-01-01", version: 1 })) + "; path=/";
        } catch {}
      }, theme);
      // Het podium op de homepage speelt via requestAnimationFrame; met reduced motion staat het stil in de eindtoestand.
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      // Let reveal animations settle.
      await page.waitForTimeout(1200);
      await expect(page).toHaveScreenshot(`${route.replace(/\W+/g, "_") || "home"}-${theme}.png`, { fullPage: true, animations: "disabled", mask: [page.locator("video, iframe")] });
    });
  }
}
