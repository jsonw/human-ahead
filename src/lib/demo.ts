import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

/**
 * Demo mode. Enabled only when NEXT_PUBLIC_DEMO_ENABLED=true. The demo
 * session is a signed cookie (HMAC-SHA256) containing a random session id;
 * the server verifies the signature before treating a request as a demo
 * member. No credentials, no database access, no admin rights.
 */

export const DEMO_COOKIE = "ha-demo";

export const demoEnabled = process.env.NEXT_PUBLIC_DEMO_ENABLED === "true";

function secret() {
  // A dedicated secret is preferred; fall back to the anon key or a fixed dev
  // string so local development works out of the box. Never reuse in prod.
  return process.env.DEMO_SESSION_SECRET || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "human-ahead-dev-demo-secret";
}

function sign(id: string) {
  return createHmac("sha256", secret()).update(id).digest("base64url");
}

export function createDemoToken() {
  const id = randomBytes(12).toString("base64url");
  return `${id}.${sign(id)}`;
}

/** Returns the session id when the token is valid, otherwise null. */
export function verifyDemoToken(token: string | undefined | null): string | null {
  if (!demoEnabled || !token) return null;
  const dot = token.lastIndexOf(".");
  if (dot <= 0) return null;
  const id = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  const expected = sign(id);
  if (sig.length !== expected.length) return null;
  try {
    return timingSafeEqual(Buffer.from(sig), Buffer.from(expected)) ? id : null;
  } catch {
    return null;
  }
}
