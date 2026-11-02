import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { SUPABASE_ANON_KEY, SUPABASE_URL, supabaseConfigured } from "@/lib/supabase/env";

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
    const url = request.nextUrl.clone();
    url.pathname = "/app";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml|md)$).*)"],
};
