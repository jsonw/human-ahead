"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { login, register, requestPasswordReset, signInWithGoogle, type AuthResult } from "@/app/(auth)/actions";
import { Button } from "@/components/ui/Button";

const field =
  "field";

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full">
      {pending ? "Even geduld…" : label}
    </Button>
  );
}

function Notice({ state }: { state: AuthResult }) {
  if (!state) return null;
  const ok = state.kind === "success";
  const Icon = ok ? CheckCircle2 : AlertCircle;
  return (
    <div
      role="alert"
      className={
        ok
          ? "flex items-start gap-3 rounded-md border border-accent/50 bg-accent-soft/40 px-4 py-3.5 text-sm"
          : "flex items-start gap-3 rounded-md border border-error/40 bg-error-soft px-4 py-3.5 text-sm text-fg-muted"
      }
    >
      <Icon className={ok ? "mt-0.5 size-4 shrink-0 text-accent-text" : "mt-0.5 size-4 shrink-0 text-error-text"} aria-hidden />
      {state.message}
    </div>
  );
}

const googleEnabled = process.env.NEXT_PUBLIC_AUTH_GOOGLE === "true";

/** Optional Google sign-in; rendered only when the provider is configured. */
export function GoogleButton({ next, label }: { next: string; label: string }) {
  if (!googleEnabled) return null;
  return (
    <form action={signInWithGoogle} className="space-y-3">
      <input type="hidden" name="next" value={next} />
      <button type="submit" className="flex h-12 w-full items-center justify-center gap-3 rounded-full border border-line-strong bg-bg-elevated text-copy font-medium transition-colors hover:bg-bg-muted">
        <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.5 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.3l7.8 6C12.3 13.5 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4 7.1-10 7.1-17.5z"/><path fill="#FBBC05" d="M10.4 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.8-6A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.7l7.8-6z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.9 2.3-8.4 2.3-6.3 0-11.7-4-13.6-9.7l-7.8 6C6.5 42.6 14.6 48 24 48z"/></svg>
        {label}
      </button>
      <p className="text-center text-xs text-fg-subtle">of met e-mail</p>
    </form>
  );
}

export function LoginForm({ next }: { next: string }) {
  const [state, action] = useActionState<AuthResult, FormData>(login, null);
  return (
    <form action={action} className="space-y-5">
      <Notice state={state} />
      <input type="hidden" name="next" value={next} />
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-fg-muted">E-mailadres</label>
        <input id="email" name="email" type="email" autoComplete="email" required placeholder="jij@bedrijf.nl" className={field} />
      </div>
      <div>
        <div className="mb-2 flex items-center justify-between">
          <label htmlFor="password" className="text-sm font-medium text-fg-muted">Wachtwoord</label>
          <a href="/forgot-password" className="text-xs text-fg-subtle underline underline-offset-4 hover:text-fg">Vergeten?</a>
        </div>
        <input id="password" name="password" type="password" autoComplete="current-password" required className={field} />
      </div>
      <Submit label="Inloggen" />
    </form>
  );
}

export function RegisterForm({ plan, next }: { plan?: string; /** Waar de nieuwe deelnemer na onboarding landt (een les of cursus). */ next?: string }) {
  const [state, action] = useActionState<AuthResult, FormData>(register, null);
  if (state?.kind === "success") return <Notice state={state} />;
  return (
    <form action={action} className="space-y-5">
      <Notice state={state} />
      {plan && <input type="hidden" name="plan" value={plan} />}
      {next && <input type="hidden" name="next" value={next} />}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-fg-muted">Je naam</label>
          <input id="fullName" name="fullName" autoComplete="name" required placeholder="Voor- en achternaam" className={field} />
        </div>
        <div>
          <label htmlFor="company" className="mb-2 block text-sm font-medium text-fg-muted">Bedrijf <span className="text-fg-subtle">(optioneel)</span></label>
          <input id="company" name="company" autoComplete="organization" className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-fg-muted">E-mailadres</label>
        <input id="email" name="email" type="email" autoComplete="email" required placeholder="jij@bedrijf.nl" className={field} />
      </div>
      <div>
        <label htmlFor="password" className="mb-2 block text-sm font-medium text-fg-muted">Wachtwoord</label>
        <input id="password" name="password" type="password" autoComplete="new-password" required minLength={10} className={field} />
        <p className="mt-1.5 text-xs text-fg-subtle">Minstens tien tekens. Een korte zin is makkelijker te onthouden en moeilijker te raden.</p>
      </div>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" name="terms" required className="mt-1 size-4 accent-[var(--accent)]" />
        <span>Ik ga akkoord met de <a href="/terms" className="underline underline-offset-4" target="_blank">algemene voorwaarden</a> en heb de <a href="/privacy" className="underline underline-offset-4" target="_blank">privacyverklaring</a> gelezen.</span>
      </label>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" name="newsletter" className="mt-1 size-4 accent-[var(--accent)]" />
        <span>Stuur me af en toe een nieuwsbrief met nieuwe lessen en guides. <span className="text-fg-subtle">Optioneel; afmelden kan altijd.</span></span>
      </label>
      <Submit label="Account aanmaken" />
    </form>
  );
}

export function ForgotPasswordForm() {
  const [state, action] = useActionState<AuthResult, FormData>(requestPasswordReset, null);
  return (
    <form action={action} className="space-y-5">
      <Notice state={state} />
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-fg-muted">E-mailadres</label>
        <input id="email" name="email" type="email" autoComplete="email" required placeholder="jij@bedrijf.nl" className={field} />
      </div>
      <Submit label="Stuur herstel-link" />
    </form>
  );
}
