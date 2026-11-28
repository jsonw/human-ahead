import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { SUPABASE_ANON_KEY, SUPABASE_URL, supabaseConfigured } from "@/lib/supabase/env";
import { DEMO_COOKIE, createDemoToken } from "@/lib/demo";

/**
 * Refreshes the Supabase session on every request and guards private routes.
 * A demo cookie (when demo mode is enabled) also grants /app; the signature
 * is verified server-side in lib/session.ts — here we only let it through.
 */
export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const isPrivate = path.startsWith("/app") || path.startsWith("/admin");
  const isAuthPage = path === "/login" || path === "/register" || path === "/forgot-password";
  const hasDemoCookie = process.env.NEXT_PUBLIC_DEMO_ENABLED === "true" && Boolean(request.cookies.get("ha-demo")?.value);

  // Testomgeving zonder accounts (DEMO_ONLY=1): wie inloggen, registreren of de app zoekt, komt
  // zonder tussenstap in de demo. Zo kan iedereen met de link testen, zonder account.
  const demoOnly = process.env.DEMO_ONLY === "1" && process.env.NEXT_PUBLIC_DEMO_ENABLED === "true";
  // Een leslink zonder demosessie: meteen een sessie in dít verzoek meegeven (en als cookie terugsturen),
  // in plaats van door te sturen naar /demo. Een browser of tool die geen cookies bewaart, kwam anders in
  // een lus /app → /demo → /app (review iteratie 4); nu krijgt elk verzoek dan een verse demo.
  if (demoOnly && path.startsWith("/app") && !hasDemoCookie) {
    const token = createDemoToken();
    const headers = new Headers(request.headers);
    const existing = headers.get("cookie");
    headers.set("cookie", `${existing ? `${existing}; ` : ""}${DEMO_COOKIE}=${token}`);
    const res = NextResponse.next({ request: { headers } });
    res.cookies.set(DEMO_COOKIE, token, { path: "/", httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: 60 * 60 * 6 });
    return res;
  }
  if (demoOnly && isAuthPage) {
    const url = request.nextUrl.clone();
    const wanted = isAuthPage ? request.nextUrl.searchParams.get("next") : `${path}${request.nextUrl.search}`;
    url.pathname = "/demo";
    url.search = "";
    if (wanted && wanted.startsWith("/app") && !wanted.startsWith("//")) url.searchParams.set("next", wanted);
    return NextResponse.redirect(url);
  }

  if (!supabaseConfigured) {
    if (isPrivate && !hasDemoCookie && !path.startsWith("/admin")) {
      const url = request.nextUrl.clone();
      url.pathname = "/login";
      url.search = "";
      url.searchParams.set("next", path);
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (toSet) => {
        toSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        toSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  // getUser() validates with Supabase; never trust getSession() in proxy.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (isPrivate && !user && !(hasDemoCookie && path.startsWith("/app"))) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = "";
    url.searchParams.set("next", path);
    return NextResponse.redirect(url);
  }

  if (isAuthPage && user) {
    // Ingelogd en toch naar registreren of inloggen: een gekozen plan gaat naar afrekenen, een vervolg naar die plek.
    const url = request.nextUrl.clone();
    const plan = request.nextUrl.searchParams.get("plan");
    const next = request.nextUrl.searchParams.get("next");
    url.search = "";
    if (plan === "ahead" || plan === "ahead-pro") {
      url.pathname = "/app/billing";
      url.searchParams.set("plan", plan);
      url.searchParams.set("interval", "yearly");
    } else if (next && next.startsWith("/app") && !next.startsWith("//")) {
      url.pathname = next.split("?")[0];
    } else {
      url.pathname = "/app";
    }
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml|md)$).*)"],
};
