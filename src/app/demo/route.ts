import { NextResponse, type NextRequest } from "next/server";
import { createDemoToken, DEMO_COOKIE, demoEnabled, verifyDemoToken } from "@/lib/demo";
import { resetDemoSession } from "@/lib/repo/demo";
import { track } from "@/lib/analytics";

/**
 * /demo — enters the populated demo as member "Sam de Vries".
 * /demo?exit=1 — leaves the demo and clears its state.
 * Only responds when NEXT_PUBLIC_DEMO_ENABLED=true; otherwise 404.
 */
export async function GET(request: NextRequest) {
  if (!demoEnabled) return new NextResponse("Not found", { status: 404 });

  const url = request.nextUrl;
  if (url.searchParams.get("exit") === "1") {
    const existing = verifyDemoToken(request.cookies.get(DEMO_COOKIE)?.value);
    if (existing) resetDemoSession(existing);
    // Uit de demo: meteen de stap naar een eigen account, met de demo als context op de registratiepagina.
    // In een testomgeving zonder accounts (DEMO_ONLY=1) terug naar de voorpagina.
    const res = NextResponse.redirect(new URL(process.env.DEMO_ONLY === "1" ? "/" : "/register?from=demo", url));
    // Zelfde attributen als bij het zetten: een Secure-cookie laat zich anders niet wissen.
    res.cookies.set(DEMO_COOKIE, "", { path: "/", maxAge: 0, httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production" });
    return res;
  }

  // Reuse a valid existing session so a refresh doesn't reset progress.
  const existing = verifyDemoToken(request.cookies.get(DEMO_COOKIE)?.value);
  // Een gevraagde plek in de app (bijvoorbeeld een gedeelde leslink) gaat voor; alleen paden binnen /app.
  const next = url.searchParams.get("next");
  const safeNext = next && next.startsWith("/app") && !next.startsWith("//") && !next.includes("\\") ? next : null;
  const target = new URL(safeNext ?? (existing ? "/app" : "/app?tour=1"), url);
  const res = NextResponse.redirect(target);
  if (!existing) {
    await track("demo_started", {});
    res.cookies.set(DEMO_COOKIE, createDemoToken(), {
      path: "/",
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 6,
    });
  }
  return res;
}
