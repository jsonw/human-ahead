"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

/** Foutstaat in de app: één `--error-soft`-strook, één zin, één knop. */
export default function AppError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("[app] error", error.digest ?? error.message);
  }, [error]);
  return (
    <div role="alert" className="mx-auto max-w-lg rounded-card bg-error-soft p-5 text-error-text">
      <h1 className="text-copy font-medium">
        Dit onderdeel laadde niet. Je voortgang is bewaard{error.digest ? <> (referentie <code className="font-mono text-label">{error.digest}</code>)</> : null}.
      </h1>
      <div className="mt-4">
        <Button onClick={reset} size="sm">Opnieuw proberen</Button>
      </div>
    </div>
  );
}
