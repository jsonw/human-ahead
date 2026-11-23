import type { Metadata } from "next";
import Link from "next/link";
import { GoogleButton, LoginForm } from "@/components/auth/AuthForms";
import { supabaseConfigured } from "@/lib/supabase/env";
import { safeInternalPath } from "@/lib/utils";

export const metadata: Metadata = { title: "Inloggen", robots: { index: false } };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const params = await searchParams;
  const next = safeInternalPath(params.next, "/app");

  return (
    <div className="w-full max-w-md">
      <h1 className="text-3xl font-bold">Inloggen</h1>
      <p className="mt-2.5 text-sm text-fg-muted">Welkom terug. Ga verder waar je gebleven was.</p>
      {!supabaseConfigured && (
        <p className="mt-6 rounded-md border border-line bg-bg-muted/60 px-4 py-3 text-sm text-fg-muted">
          De database is nog niet gekoppeld. Zie <code className="font-mono text-xs">.env.example</code>.
        </p>
      )}
      {params.error === "link" && <p className="mt-6 rounded-md border border-error/40 bg-error-soft px-4 py-3 text-sm" role="alert">Deze link is verlopen of al gebruikt. Vraag een nieuwe aan of log in met je wachtwoord.</p>}
      <div className="mt-8 space-y-5">
        <GoogleButton next={next} label="Inloggen met Google" />
        <LoginForm next={next} />
      </div>
      <p className="mt-8 text-center text-sm text-fg-subtle">
        Nog geen account?{" "}
        <Link href="/register" className="text-accent-text underline underline-offset-4">Start gratis</Link>
      </p>
    </div>
  );
}
