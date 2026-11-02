import type { Plan, Profile } from "@/lib/repo/types";

/**
 * The single authorization layer for membership features.
 *
 * Components and actions never compare plan strings themselves; they ask
 * `getEntitlements(profile)` what the member may do. Adding a plan or
 * changing what a tier includes happens here and nowhere else.
 */

export type Entitlements = {
  plan: Plan;
  /** Paid membership (Ahead, Ahead Pro, Teams) in good standing. */
  paid: boolean;
  /** Account is usable at all (not suspended). */
  active: boolean;
  canAccessCourse: (lesson: { free?: boolean }) => boolean;
  canTakeQuizzes: boolean;
  canUseTemplates: boolean;
  /** AI Visibility: monitor set, measurements, audits. */
  canUseVisibility: boolean;
  /** Pro: competitor share, larger monitor set, automated audits without cap. */
  canUseAdvancedVisibility: boolean;
  canUseProLabs: boolean;
  canManageTeam: boolean;
  /** Maximum monitored queries in AI Visibility. */
  visibilityQueryLimit: number;
  /** Automated GEO Readiness Audits per day. */
  automatedAuditsPerDay: number;
  isAdmin: boolean;
};

const PAID: Plan[] = ["ahead", "ahead-pro", "teams"];

export function getEntitlements(profile: Profile | null): Entitlements {
  const plan: Plan = profile?.plan ?? "explore";
  const active = profile?.status !== "suspended";
  const paid = active && PAID.includes(plan);
  const pro = paid && (plan === "ahead-pro" || plan === "teams");
  return {
    plan,
    paid,
    active,
    canAccessCourse: (lesson) => active && (paid || Boolean(lesson.free)),
    canTakeQuizzes: paid,
    canUseTemplates: paid,
    canUseVisibility: paid,
    canUseAdvancedVisibility: pro,
    canUseProLabs: pro,
    canManageTeam: active && plan === "teams",
    visibilityQueryLimit: pro ? 50 : paid ? 20 : 3,
    automatedAuditsPerDay: pro ? 20 : paid ? 5 : 1,
    isAdmin: profile?.role === "admin",
  };
}

/** Convenience for the common case. */
export function isPaid(profile: Profile | null) {
  return getEntitlements(profile).paid;
}
