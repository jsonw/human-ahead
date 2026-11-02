import { headers } from "next/headers";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Rate limiting for abuse-prone endpoints (login, reset, lead forms, audits,
 * demo sessions, certificate lookup).
 *
 * Two layers: a per-instance in-memory bucket (fast, catches bursts) and,
 * when Supabase is configured, a durable counter via the `rate_limit_hit`
 * SQL function so limits hold across serverless instances. Fails open on
 * infrastructure errors — a broken limiter must not take the product down.
 */

type Bucket = { count: number; resetAt: number };
const memory = new Map<string, Bucket>();

export type RateLimitResult = { ok: boolean; remaining: number; retryAfterSeconds: number };

export async function rateLimit(scope: string, key: string, limit: number, windowSeconds: number): Promise<RateLimitResult> {
  const id = `${scope}:${key}`;
  const now = Date.now();

  // Layer 1: in-memory.
  const b = memory.get(id);
  if (!b || b.resetAt < now) {
    memory.set(id, { count: 1, resetAt: now + windowSeconds * 1000 });
  } else {
    b.count += 1;
    if (b.count > limit) return { ok: false, remaining: 0, retryAfterSeconds: Math.ceil((b.resetAt - now) / 1000) };
  }
  if (memory.size > 5000) {
    for (const [k, v] of memory) if (v.resetAt < now) memory.delete(k);
  }

  // Layer 2: durable (optional).
  const admin = createAdminClient();
  if (!admin) return { ok: true, remaining: Math.max(0, limit - (memory.get(id)?.count ?? 1)), retryAfterSeconds: 0 };
  try {
    const { data, error } = await admin.rpc("rate_limit_hit", { p_key: id, p_limit: limit, p_window_seconds: windowSeconds });
    if (error || typeof data !== "number") return { ok: true, remaining: 0, retryAfterSeconds: 0 };
    return data > limit ? { ok: false, remaining: 0, retryAfterSeconds: windowSeconds } : { ok: true, remaining: limit - data, retryAfterSeconds: 0 };
  } catch {
    return { ok: true, remaining: 0, retryAfterSeconds: 0 };
  }
}

/** Best-effort client identifier for anonymous rate limits. */
export async function clientKey(): Promise<string> {
  const h = await headers();
  const fwd = h.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = fwd || h.get("x-real-ip") || "unknown";
  // Coarsen IPv6 to /64 so one household shares a bucket but a /64 can't be rotated for free.
  if (ip.includes(":")) return ip.split(":").slice(0, 4).join(":");
  return ip;
}
