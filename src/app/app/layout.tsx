import type { ReactNode } from "react";
import { AppShell } from "@/components/learn/AppShell";
import { requireSession } from "@/lib/session";

/**
 * Authenticated shell. Calm, productivity-first, persistent sidebar.
 * Works for real members (Supabase) and the demo member alike.
 */
export default async function AppLayout({ children }: { children: ReactNode }) {
  const { user, profile, isDemo } = await requireSession("/app");
  const name = profile?.fullName || user.email || "";

  return (
    <AppShell name={name} plan={profile?.plan ?? "explore"} isAdmin={profile?.role === "admin"} isDemo={isDemo}>
      {children}
    </AppShell>
  );
}
