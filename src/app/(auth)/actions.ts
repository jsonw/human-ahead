"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { site } from "@/config/site";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { NOT_CONFIGURED_MESSAGE } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { safeInternalPath } from "@/lib/utils";

export type AuthResult = { kind: "error" | "success"; message: string } | null;

const loginSchema = z.object({
  email: z.email("Dit lijkt geen geldig e-mailadres."),
  password: z.string().min(1, "Vul je wachtwoord in."),
});

const registerSchema = z.object({
  fullName: z.string().trim().min(2, "Vul je naam in."),
  company: z.string().trim().max(120).optional(),
  email: z.email("Dit lijkt geen geldig e-mailadres."),
  password: z.string().min(10, "Gebruik minstens tien tekens. Een korte zin werkt beter dan een kort wachtwoord."),
  plan: z.enum(["explore", "ahead", "ahead-pro", "founding"]).optional(),
  terms: z.literal(true, { error: "Ga akkoord met de voorwaarden om een account te maken." }),
  newsletter: z.boolean(),
});

const TOO_MANY = "Te veel pogingen. Wacht een kwartier en probeer het opnieuw.";

export async function login(_prev: AuthResult, form: FormData): Promise<AuthResult> {
  const parsed = loginSchema.safeParse({ email: form.get("email"), password: form.get("password") });
  if (!parsed.success) return { kind: "error", message: parsed.error.issues[0].message };

  const ip = await clientKey();
  const [byIp, byEmail] = await Promise.all([rateLimit("login:ip", ip, 20, 900), rateLimit("login:email", parsed.data.email.toLowerCase(), 8, 900)]);
  if (!byIp.ok || !byEmail.ok) return { kind: "error", message: TOO_MANY };

  const supabase = await createClient();
  if (!supabase) return { kind: "error", message: NOT_CONFIGURED_MESSAGE };

  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  // Deliberately the same message for unknown email and wrong password.
  if (error) return { kind: "error", message: "Het e-mailadres of wachtwoord klopt niet." };

  revalidatePath("/", "layout");
  redirect(safeInternalPath(form.get("next"), "/app"));
}

export async function register(_prev: AuthResult, form: FormData): Promise<AuthResult> {
  const parsed = registerSchema.safeParse({
    fullName: form.get("fullName"),
    company: form.get("company") || undefined,
    email: form.get("email"),
    password: form.get("password"),
    plan: form.get("plan") || undefined,
    terms: form.get("terms") === "on",
    newsletter: form.get("newsletter") === "on",
  });
  if (!parsed.success) return { kind: "error", message: parsed.error.issues[0].message };

  const ip = await clientKey();
  const limit = await rateLimit("register:ip", ip, 5, 3600);
  if (!limit.ok) return { kind: "error", message: TOO_MANY };

  const supabase = await createClient();
  if (!supabase) return { kind: "error", message: NOT_CONFIGURED_MESSAGE };

  const intendedPlan = parsed.data.plan ?? "explore";
  // Waar de bezoeker vandaan kwam (een les of cursus) gaat mee door de bevestigingsmail en de onboarding.
  const then = safeInternalPath(form.get("next"), "");
  const query = new URLSearchParams();
  if (intendedPlan !== "explore") query.set("plan", intendedPlan);
  if (then.startsWith("/app/")) query.set("then", then);
  const next = `/app/onboarding${query.size ? `?${query}` : ""}`;
  const { error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      emailRedirectTo: `${site.url}/auth/callback?next=${encodeURIComponent(next)}`,
      data: {
        full_name: parsed.data.fullName,
        company: parsed.data.company ?? "",
        // The intended plan is remembered for checkout after verification.
        intended_plan: intendedPlan,
        // Explicit, separate opt-in; stored on the profile by the welcome flow.
        newsletter_opt_in: parsed.data.newsletter,
        terms_accepted_at: new Date().toISOString(),
      },
    },
  });

  // Same outcome for "already registered" so addresses cannot be enumerated.
  if (error && !/already|registered|exists/i.test(error.message)) return { kind: "error", message: "Je account maken lukte niet. Controleer je gegevens en probeer het opnieuw." };

  return {
    kind: "success",
    message: "Bijna klaar. We hebben je een bevestigingsmail gestuurd. Klik op de link in die e-mail, dan ga je meteen verder. Na een paar minuten nog niets ontvangen? Kijk in je spam, of maak opnieuw een account met hetzelfde adres.",
  };
}

export async function requestPasswordReset(_prev: AuthResult, form: FormData): Promise<AuthResult> {
  const email = z.email().safeParse(form.get("email"));
  if (!email.success) return { kind: "error", message: "Dit lijkt geen geldig e-mailadres." };

  const ip = await clientKey();
  const limit = await rateLimit("reset:ip", ip, 5, 3600);
  if (!limit.ok) return { kind: "error", message: TOO_MANY };

  const supabase = await createClient();
  if (!supabase) return { kind: "error", message: NOT_CONFIGURED_MESSAGE };

  await supabase.auth.resetPasswordForEmail(email.data, { redirectTo: `${site.url}/auth/callback?type=recovery&next=${encodeURIComponent("/app/settings?reset=1")}` });

  // Same message whether or not the address exists.
  return { kind: "success", message: "Als we dit adres kennen, krijg je binnen een paar minuten een e-mail om een nieuw wachtwoord te kiezen." };
}

/** Google sign-in. Only offered when NEXT_PUBLIC_AUTH_GOOGLE=true and the provider is configured in Supabase. */
export async function signInWithGoogle(form: FormData) {
  const supabase = await createClient();
  if (!supabase) redirect("/login?error=config");
  const next = safeInternalPath(form.get("next"), "/app");
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo: `${site.url}/auth/callback?next=${encodeURIComponent(next)}`, queryParams: { access_type: "offline", prompt: "select_account" } },
  });
  if (error || !data.url) redirect("/login?error=oauth");
  redirect(data.url);
}

export async function logout() {
  // Demo sessions are ended by the /demo?exit=1 route (clears the cookie).
  const { cookies } = await import("next/headers");
  const store = await cookies();
  if (store.get("ha-demo")) redirect("/demo?exit=1");
  const supabase = await createClient();
  if (supabase) await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/");
}
