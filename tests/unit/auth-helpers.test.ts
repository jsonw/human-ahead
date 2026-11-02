import { beforeAll, describe, expect, it } from "vitest";

let createDemoToken: typeof import("@/lib/demo").createDemoToken;
let verifyDemoToken: typeof import("@/lib/demo").verifyDemoToken;
beforeAll(async () => {
  process.env.NEXT_PUBLIC_DEMO_ENABLED = "true";
  process.env.DEMO_SESSION_SECRET = "test-secret";
  ({ createDemoToken, verifyDemoToken } = await import("@/lib/demo"));
});
import { parseConsent, serializeConsent } from "@/lib/consent";
import { safeInternalPath, slugify } from "@/lib/utils";

describe("demo session token", () => {
  it("round-trips and rejects tampering", () => {
    const token = createDemoToken();
    expect(verifyDemoToken(token)).toBeTruthy();
    expect(verifyDemoToken(token.slice(0, -2) + "zz")).toBeNull();
    expect(verifyDemoToken("")).toBeNull();
    expect(verifyDemoToken(undefined)).toBeNull();
  });
});

describe("safeInternalPath", () => {
  it("only allows same-origin paths", () => {
    expect(safeInternalPath("/app/learn")).toBe("/app/learn");
    expect(safeInternalPath("https://evil.example")).toBe("/app");
    expect(safeInternalPath("//evil.example")).toBe("/app");
    expect(safeInternalPath(null, "/x")).toBe("/x");
  });
});

describe("consent cookie", () => {
  it("serialises and parses the current version", () => {
    const raw = serializeConsent({ preferences: true, analytics: false, marketing: false });
    const parsed = parseConsent(raw);
    expect(parsed?.necessary).toBe(true);
    expect(parsed?.analytics).toBe(false);
    expect(parseConsent("not-json")).toBeNull();
    expect(parseConsent(encodeURIComponent(JSON.stringify({ version: 0, analytics: true })))).toBeNull();
  });
});

describe("slugify", () => {
  it("creates stable heading ids", () => {
    expect(slugify("Waarom een kaart, en geen lijst")).toBe("waarom-een-kaart-en-geen-lijst");
  });
});
