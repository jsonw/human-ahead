import { NextResponse, type NextRequest } from "next/server";
import { verifyUnsubscribe } from "@/lib/email/recap";
import { createAdminClient } from "@/lib/supabase/admin";
import { LIGHT_TOKENS } from "@/engine/tokens";

/** One-click unsubscribe for recap/newsletter mails via a signed, user-specific link. */
export async function GET(request: NextRequest) {
  const u = request.nextUrl.searchParams.get("u") ?? "";
  const t = request.nextUrl.searchParams.get("t") ?? "";
  const kind = request.nextUrl.searchParams.get("k") === "newsletter" ? "newsletter" : "recap";
  const ok = /^[0-9a-f-]{36}$/.test(u) && /^[0-9a-f]{32}$/.test(t) && verifyUnsubscribe(u, t);
  const admin = createAdminClient();
  if (ok && admin) {
    await admin.from("profiles").update(kind === "newsletter" ? { newsletter_unsubscribed_at: new Date().toISOString() } : { learning_reminders: false }).eq("id", u);
  }
  const html = `<!doctype html><html lang="nl"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Afgemeld</title><body style="font-family:system-ui,sans-serif;max-width:32rem;margin:4rem auto;padding:0 1rem;color:${LIGHT_TOKENS["--fg"]};background:${LIGHT_TOKENS["--bg"]}"><h1 style="font-size:1.5rem">${ok ? "Afgemeld" : "Link ongeldig"}</h1><p>${ok ? "Je ontvangt deze berichten niet meer. Aanzetten kan altijd weer via Instellingen." : "Deze afmeldlink is ongeldig of verlopen. Zet de optie uit via Instellingen in je account."}</p><p><a href="/">Naar Human Ahead</a></p></body></html>`;
  return new NextResponse(html, { status: ok ? 200 : 400, headers: { "content-type": "text/html; charset=utf-8" } });
}
