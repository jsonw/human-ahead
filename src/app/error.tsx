"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

/** Root error boundary: friendly, no stack traces, one way back. */
export default function RootError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // The digest identifies the server log entry without exposing details to the visitor.
    console.error("[app] error", error.digest ?? error.message);
  }, [error]);
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-6 py-16 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-subtle">Er ging iets mis</p>
      <h1 className="mt-4 text-3xl font-bold">Dit liep even niet door.</h1>
      <p className="mt-3 text-fg-muted">We hebben het gelogd. Probeer het opnieuw; als het blijft gebeuren, mail ons dan met de code {error.digest ? <code className="font-mono text-xs">{error.digest}</code> : "op deze pagina"}.</p>
      <div className="mt-8 flex gap-3">
        <Button onClick={reset}>Opnieuw proberen</Button>
        <Button href="/" variant="secondary">Naar de homepage</Button>
      </div>
    </main>
  );
}
