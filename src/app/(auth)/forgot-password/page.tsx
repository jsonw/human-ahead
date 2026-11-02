import type { Metadata } from "next";
import Link from "next/link";
import { ForgotPasswordForm } from "@/components/auth/AuthForms";

export const metadata: Metadata = { title: "Wachtwoord vergeten", robots: { index: false } };

export default function ForgotPasswordPage() {
  return (
    <div className="w-full max-w-md">
      <h1 className="text-3xl font-bold">Wachtwoord vergeten</h1>
      <p className="mt-2.5 text-sm text-fg-muted">Vul je e-mailadres in. Je ontvangt een link om een nieuw wachtwoord te kiezen.</p>
      <div className="mt-8">
        <ForgotPasswordForm />
      </div>
      <p className="mt-8 text-center text-sm text-fg-subtle">
        <Link href="/login" className="text-accent-text underline underline-offset-4">Terug naar inloggen</Link>
      </p>
    </div>
  );
}
