import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { SUPABASE_ANON_KEY, SUPABASE_URL, supabaseConfigured } from "./env";

/**
 * Supabase client for Server Components, Route Handlers and Server Actions.
 * Returns null when Supabase is not configured so callers can degrade.
 */
export async function createClient() {
  if (!supabaseConfigured) return null;

  const cookieStore = await cookies();

  return createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(toSet) {
        try {
          toSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // Server Components cannot write cookies. The middleware refreshes
          // the session on every request, so this is safe to ignore.
        }
      },
    },
  });
}

/** The signed-in user, or null. Validated against Supabase, not just the cookie. */
export async function getUser() {
  const supabase = await createClient();
  if (!supabase) return null;
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
}

/** Profile row for the signed-in user (null when signed out or unconfigured). */
export async function getProfile() {
  const supabase = await createClient();
  if (!supabase) return null;
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from("profiles")
    .select("id, full_name, company, role, plan, avatar_url, onboarding_completed, weekly_goal, theme")
    .eq("id", user.id)
    .maybeSingle();

  return data
    ? {
        id: data.id as string,
        email: user.email ?? "",
        fullName: (data.full_name as string) ?? "",
        company: (data.company as string) ?? "",
        role: (data.role as "member" | "pro" | "admin") ?? "member",
        plan: (data.plan as "explore" | "ahead" | "ahead-pro" | "teams") ?? "explore",
        avatarUrl: (data.avatar_url as string | null) ?? null,
        onboardingCompleted: Boolean(data.onboarding_completed),
        weeklyGoal: (data.weekly_goal as number) ?? 3,
        theme: (data.theme as string | null) ?? null,
      }
    : null;
}

export type Profile = NonNullable<Awaited<ReturnType<typeof getProfile>>>;
