import { expect, test } from "@playwright/test";

/**
 * Bewijzen: openbare verificatie zonder inloggen, intrekking, pdf, LinkedIn-workflow en privacy.
 * De demo heeft vaste codes: een afgeronde cursus, een getoetst bewijs en een ingetrokken leerroute.
 */
const VALID = "demo-a41c09e7d2b65f18";
const REVOKED = "demo-revoked-5e2f8a1c";

test.describe("verificatie van bewijzen", () => {
  test("een geldig bewijs is openbaar te controleren, zonder privégegevens", async ({ page }) => {
    await page.goto(`/verify/${VALID}`);
    await expect(page.locator('[data-status="valid"]')).toContainText("Geldig bewijs");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("AI voor ondernemers");
    await expect(page.getByText("Kennis getoetst").first()).toBeVisible();
    await expect(page.getByText(/geen praktijkvaardigheid/)).toBeVisible();
    const html = await page.content();
    expect(html).not.toMatch(/@[a-z0-9.-]+\.[a-z]{2,}/i); // geen e-mailadressen
    expect(html).not.toContain("Testnotitie");
    // LinkedIn: officiële formulierlink met de verificatie-URL; kopieervelden ernaast.
    const add = page.locator("[data-linkedin-add]");
    const href = (await add.getAttribute("href"))!;
    expect(href).toContain("linkedin.com/profile/add?startTask=CERTIFICATION_NAME");
    expect(decodeURIComponent(href)).toContain(`/verify/${VALID}`);
    await expect(page.getByRole("button", { name: "ID kopiëren" })).toBeVisible();
  });

  test("een ingetrokken bewijs ziet er niet geldig uit en levert geen certificaat", async ({ page, request }) => {
    await page.goto(`/verify/${REVOKED}`);
    await expect(page.locator('[data-status="revoked"]')).toContainText("Ingetrokken");
    await expect(page.locator("[data-pdf]")).toHaveCount(0);
    await expect(page.locator("[data-linkedin-add]")).toHaveCount(0);
    expect((await request.get(`/verify/${REVOKED}/certificaat`)).status()).toBe(410);
  });

  test("onbekende codes geven niets prijs", async ({ request }) => {
    expect((await request.get("/verify/bestaat-niet-1234")).status()).toBe(404);
    expect((await request.get("/verify/bestaat-niet-1234/certificaat")).status()).toBe(404);
    expect((await request.get("/verify/%3Cscript%3E")).status()).toBe(404);
  });

  test("het certificaat is een pdf; oude certificaatlinks verwijzen door", async ({ request, page }) => {
    const pdf = await request.get(`/verify/${VALID}/certificaat`);
    expect(pdf.status()).toBe(200);
    expect(pdf.headers()["content-type"]).toContain("application/pdf");
    expect((await pdf.body()).subarray(0, 4).toString()).toBe("%PDF");
    await page.goto("/certificate/demo-7f3a9c21e4b8");
    await expect(page).toHaveURL(/\/verify\/demo-7f3a9c21e4b8$/);
  });
});

test("prestaties: bewijzen eerst, met eisen en voortgang; mijlpalen apart", async ({ page }) => {
  await page.goto("/demo");
  await expect(page).toHaveURL(/\/app/);
  await page.goto("/app/achievements");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Wat je hebt laten zien");
  await expect(page.getByText(/Uitgelicht · Kennis getoetst/)).toBeVisible();
  await expect(page.locator('[data-credential="ai-voor-ondernemers:assessed"]')).toHaveAttribute("data-state", "earned");
  await expect(page.locator('[data-credential="ai-voor-ondernemers:project"]')).toHaveAttribute("data-state", "locked");
  await expect(page.getByRole("heading", { name: "Mijlpalen" })).toBeVisible();
  await expect(page.getByText(/geen kwalificatie/).first()).toBeVisible();
});
