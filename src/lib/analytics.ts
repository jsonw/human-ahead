import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Privacy-conscious product analytics: first-party events in
 * `analytics_events`, no third-party scripts, no fingerprinting.
 *
 * Server-side events (signup, checkout, course completion) never need
 * consent: they are our own service records. Client-side page events are
 * only sent when the visitor accepted analytics in the cookie banner
 * (see components/consent/CookieConsent.tsx).
 */

export type EventName =
  | "signup_verified"
  | "onboarding_completed"
  | "scan_completed"
  | "lesson_completed"
  | "course_completed"
  | "quiz_passed"
  | "lesson_quiz"
  | "bookmark_added"
  | "checkout_started"
  | "checkout_paid"
  | "subscription_cancelled"
  | "membership_changed"
  | "visibility_measurement"
  | "audit_run"
  | "project_task_done"
  | "page_view"
  | "cta_click"
  | "demo_started"
  | "paywall_viewed"
  | "credential_issued"
  | "practice_choice"
  | "practice_completed";

export async function track(name: EventName, props: Record<string, string | number | boolean | null> = {}, userId: string | null = null) {
  const admin = createAdminClient();
  if (!admin) return;
  try {
    await admin.from("analytics_events").insert({ name, props, user_id: userId });
  } catch {
    /* analytics must never break a flow */
  }
}

/** Fields that must never be stored in analytics props. */
export const FORBIDDEN_PROP_KEYS = ["email", "password", "token", "name", "phone", "address"];
