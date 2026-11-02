import { NextResponse, type NextRequest } from "next/server";
import { createHmac } from "node:crypto";
import { site } from "@/config/site";
import { getSession } from "@/lib/session";

/**
 * Starts the Google OAuth flow for the Analytics Data API (read-only).
 * Requires GOOGLE_CLIENT_ID/GOOGLE_CLIENT_SECRET; the callback stores an
 * encrypted refresh token per user (see ../callback). Scope is limited to
 * analytics.readonly — no write access, no other Google data.
 */
export async function GET(request: NextRequest) {
  const session = await getSession();
  if (!session || session.isDemo) return NextResponse.redirect(new URL("/app/visibility/setup", request.url));
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId || !process.env.GOOGLE_CLIENT_SECRET) return NextResponse.redirect(new URL("/app/visibility/setup?ga4=unconfigured", request.url));
  const state = `${session.user.id}.${createHmac("sha256", process.env.GOOGLE_CLIENT_SECRET).update(session.user.id).digest("hex").slice(0, 24)}`;
  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: `${site.url}/api/integrations/ga4/callback`,
    response_type: "code",
    access_type: "offline",
    prompt: "consent",
    scope: "https://www.googleapis.com/auth/analytics.readonly",
    state,
  });
  return NextResponse.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params}`);
}
