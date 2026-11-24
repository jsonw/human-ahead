"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

/** Root error boundary: één `--error-soft`-strook, één zin, één knop. Geen stacktraces. */
export default function RootError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // The digest identifies the server log entry without exposing details to the visitor.
    console.error("[app] error", error.digest ?? error.message);
  }, [error]);
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-lg flex-col justify-center px-6 py-16">
      <div role="alert" className="rounded-card bg-error-soft p-5 text-error-text">
        <h1 className="text-copy font-medium">
          Dit liep even niet door; we hebben het gelogd{error.digest ? <> onder code <code className="font-mono text-label">{error.digest}</code></> : null}.
        </h1>
        <div className="mt-4">
          <Button onClick={reset}>Opnieuw proberen</Button>
        </div>
      </div>
    </main>
  );
}
