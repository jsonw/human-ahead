import { defineConfig, devices } from "@playwright/test";

/**
 * E2E against the dev server on :3210 (reused when already running).
 * `npm run test:e2e` — public pages, demo flows, accessibility (axe) and
 * visual snapshots at 375 / 768 / 1440. Auth/admin/checkout specs run only
 * when the matching env vars are present (see tests/e2e/auth.spec.ts).
 */
export default defineConfig({
  testDir: "tests/e2e",
  timeout: 60_000,
  expect: { timeout: 10_000, toHaveScreenshot: { maxDiffPixelRatio: 0.02 } },
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: { baseURL: process.env.E2E_BASE_URL ?? "http://localhost:3210", trace: "retain-on-failure", locale: "nl-NL" },
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3210",
    reuseExistingServer: true,
    timeout: 120_000,
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "tablet", use: { ...devices["Desktop Chrome"], viewport: { width: 768, height: 1024 } }, testMatch: /visual|public/ },
    { name: "mobile", use: { ...devices["Pixel 7"] }, testMatch: /visual|public|demo|resources/ },
  ],
});
