/**
 * Cookie/storage consent model. Shared between the banner (client) and
 * anything that wants to know whether analytics may run.
 *
 * Categories follow the Dutch cookie rules (Telecommunicatiewet 11.7a):
 * - necessary: session cookies for login, the consent cookie itself, CSRF.
 * - preferences: theme, local checklist ticks (localStorage, never leaves the browser).
 * - analytics: first-party product analytics (no third-party, no cross-site profiling).
 * - marketing: none today; reserved so the banner never has to change shape.
 */
export type ConsentState = { necessary: true; preferences: boolean; analytics: boolean; marketing: boolean; updatedAt: string; version: number };

export const CONSENT_COOKIE = "ha-consent";
export const CONSENT_VERSION = 1;

export function parseConsent(raw: string | undefined | null): ConsentState | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(raw)) as Partial<ConsentState>;
    if (parsed.version !== CONSENT_VERSION) return null;
    return { necessary: true, preferences: Boolean(parsed.preferences), analytics: Boolean(parsed.analytics), marketing: Boolean(parsed.marketing), updatedAt: String(parsed.updatedAt ?? ""), version: CONSENT_VERSION };
  } catch {
    return null;
  }
}

export function serializeConsent(c: Omit<ConsentState, "necessary" | "updatedAt" | "version">): string {
  return encodeURIComponent(JSON.stringify({ necessary: true, ...c, updatedAt: new Date().toISOString(), version: CONSENT_VERSION } satisfies ConsentState));
}

/** Client-side read; safe to call anywhere (returns null on the server). */
export function readConsent(): ConsentState | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.split("; ").find((c) => c.startsWith(`${CONSENT_COOKIE}=`));
  return parseConsent(match?.slice(CONSENT_COOKIE.length + 1));
}
