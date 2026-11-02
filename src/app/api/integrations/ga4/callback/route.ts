import { NextResponse, type NextRequest } from "next/server";
import { createCipheriv, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { site } from "@/config/site";
import { getSession } from "@/lib/session";
import { createAdminClient } from "@/lib/supabase/admin";

/** Encrypts the refresh token with AES-256-GCM using GA4_TOKEN_KEY (32 bytes, base64). */
function encrypt(plain: string) {
  const keyB64 = process.env.GA4_TOKEN_KEY;
  if (!keyB64) throw new Error("GA4_TOKEN_KEY missing");
  const key = Buffer.from(keyB64, "base64");
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const enc = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);
  return `${iv.toString("base64")}.${cipher.getAuthTag().toString("base64")}.${enc.toString("base64")}`;
}

export async function GET(request: NextRequest) {
  const session = await getSession();
  const back = new URL("/app/visibility/setup", request.url);
  if (!session || session.isDemo) return NextResponse.redirect(back);
  const code = request.nextUrl.searchParams.get("code");
  const state = request.nextUrl.searchParams.get("state") ?? "";
  const secret = process.env.GOOGLE_CLIENT_SECRET;
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!code || !secret || !clientId) return NextResponse.redirect(back);
  const [uid, sig] = state.split(".");
  const expected = createHmac("sha256", secret).update(session.user.id).digest("hex").slice(0, 24);
  if (uid !== session.user.id || !sig || sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return NextResponse.redirect(back);

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ code, client_id: clientId, client_secret: secret, redirect_uri: `${site.url}/api/integrations/ga4/callback`, grant_type: "authorization_code" }),
  });
  const token = (await tokenRes.json()) as { refresh_token?: string; scope?: string };
  if (!token.refresh_token) return NextResponse.redirect(new URL("/app/visibility/setup?ga4=denied", request.url));
  const admin = createAdminClient();
  if (!admin) return NextResponse.redirect(back);
  try {
    await admin.from("analytics_integrations").upsert({ user_id: session.user.id, provider: "ga4", refresh_token_enc: encrypt(token.refresh_token), scopes: (token.scope ?? "").split(" ").filter(Boolean) }, { onConflict: "user_id,provider" });
  } catch {
    return NextResponse.redirect(new URL("/app/visibility/setup?ga4=keymissing", request.url));
  }
  return NextResponse.redirect(new URL("/app/visibility/setup?ga4=connected", request.url));
}
