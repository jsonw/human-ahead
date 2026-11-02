import { expect, test } from "@playwright/test";

/**
 * Real-auth flows against a Supabase test project. They run only when
 * E2E_SUPABASE=1 and test credentials are provided:
 *   E2E_USER_EMAIL / E2E_USER_PASSWORD   — an existing, verified member
 *   E2E_ADMIN_EMAIL / E2E_ADMIN_PASSWORD — an existing admin
 * Registration/verification is exercised up to the "check your mail" step
 * (mailbox automation is out of scope); the callback route is covered by
 * the token tests in tests/unit.
 */
const enabled = process.env.E2E_SUPABASE === "1";
test.skip(!enabled, "set E2E_SUPABASE=1 with test credentials to run auth flows");

test("register: duplicate e-mail and weak password are rejected without leaking existence", async ({ page }) => {
  await page.goto("/register");
  await page.getByLabel("Je naam").fill("E2E Test");
  await page.getByLabel("E-mailadres").fill(process.env.E2E_USER_EMAIL!);
  await page.getByLabel("Wachtwoord").fill("short");
  await page.getByLabel(/algemene voorwaarden/).check();
  await page.getByRole("button", { name: "Account aanmaken" }).click();
  await expect(page.getByRole("alert")).toContainText(/tien tekens/);
  await page.getByLabel("Wachtwoord").fill("een lange zin als wachtwoord");
  await page.getByRole("button", { name: "Account aanmaken" }).click();
  await expect(page.getByRole("alert")).toContainText(/bevestigingsmail/);
});

test("login → dashboard → settings → logout; protected route afterwards", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("E-mailadres").fill(process.env.E2E_USER_EMAIL!);
  await page.getByLabel("Wachtwoord").fill(process.env.E2E_USER_PASSWORD!);
  await page.getByRole("button", { name: "Inloggen" }).click();
  await expect(page).toHaveURL(/\/app/);
  await page.goto("/app/settings");
  await expect(page.getByText(process.env.E2E_USER_EMAIL!)).toBeVisible();
  await page.goto("/app/billing");
  await expect(page.locator("h1")).toContainText("Lidmaatschap");
  await page.getByRole("button", { name: /Uitloggen/ }).first().click();
  await page.goto("/app");
  await expect(page).toHaveURL(/\/login/);
});

test("wrong password gives the generic message", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("E-mailadres").fill(process.env.E2E_USER_EMAIL!);
  await page.getByLabel("Wachtwoord").fill("definitely-wrong-password");
  await page.getByRole("button", { name: "Inloggen" }).click();
  await expect(page.getByRole("alert")).toContainText(/klopt niet/);
});

test("member cannot open admin; admin can search users and sees the audit log", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("E-mailadres").fill(process.env.E2E_USER_EMAIL!);
  await page.getByLabel("Wachtwoord").fill(process.env.E2E_USER_PASSWORD!);
  await page.getByRole("button", { name: "Inloggen" }).click();
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/app/);
  await page.getByRole("button", { name: /Uitloggen/ }).first().click();

  test.skip(!process.env.E2E_ADMIN_EMAIL, "no admin credentials");
  await page.goto("/login");
  await page.getByLabel("E-mailadres").fill(process.env.E2E_ADMIN_EMAIL!);
  await page.getByLabel("Wachtwoord").fill(process.env.E2E_ADMIN_PASSWORD!);
  await page.getByRole("button", { name: "Inloggen" }).click();
  await page.goto("/admin/users?q=e2e");
  await expect(page.locator("h1")).toContainText("Gebruikers");
  await page.goto("/admin/audit");
  await expect(page.locator("h1")).toContainText("Auditlog");
});

test("checkout button is present and explains the withdrawal waiver (Mollie test mode when configured)", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("E-mailadres").fill(process.env.E2E_USER_EMAIL!);
  await page.getByLabel("Wachtwoord").fill(process.env.E2E_USER_PASSWORD!);
  await page.getByRole("button", { name: "Inloggen" }).click();
  await page.goto("/app/billing?plan=ahead&interval=yearly");
  await expect(page.getByText(/herroepingsrecht/)).toBeVisible();
  if (process.env.E2E_MOLLIE === "1") {
    await page.getByLabel(/Ik ga akkoord/).check();
    await page.getByRole("button", { name: "Naar betalen" }).click();
    await expect(page).toHaveURL(/mollie\.com/);
  }
});
