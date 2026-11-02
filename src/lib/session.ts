import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { DEMO_COOKIE, verifyDemoToken } from "@/lib/demo";
import { DemoRepo } from "@/lib/repo/demo";
import { SupabaseRepo } from "@/lib/repo/supabase";
import type { LearningRepo, Profile } from "@/lib/repo/types";
import { createClient } from "@/lib/supabase/server";
import { getEntitlements } from "@/lib/entitlements";

export type Session = { repo: LearningRepo; user: { id: string; email: string }; profile: Profile | null; isDemo: boolean };

/**
 * Resolves the current session: a verified demo cookie wins, otherwise a
 * validated Supabase user. Returns null for anonymous visitors.
 */
export async function getSession(): Promise<Session | null> {
  const cookieStore = await cookies();
  const demoId = verifyDemoToken(cookieStore.get(DEMO_COOKIE)?.value);
  if (demoId) {
    const repo = new DemoRepo(demoId);
    const [user, profile] = await Promise.all([repo.getUser(), repo.getProfile()]);
    return { repo, user: user!, profile, isDemo: true };
  }

  const supabase = await createClient();
  if (!supabase) return null;
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const repo = new SupabaseRepo(supabase, user);
  const profile = await repo.getProfile();
  return { repo, user: { id: user.id, email: user.email ?? "" }, profile, isDemo: false };
}

/** Like getSession, but redirects anonymous visitors to the login page. */
export async function requireSession(next = "/app"): Promise<Session> {
  const session = await getSession();
  if (!session) redirect(`/login?next=${encodeURIComponent(next)}`);
  if (session.profile?.status === "suspended") redirect("/suspended");
  return session;
}

/** @deprecated use getEntitlements(profile).paid — kept as a thin wrapper. */
export function hasPaidAccess(profile: Profile | null) {
  return getEntitlements(profile).paid;
}
