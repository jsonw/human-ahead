"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

export default function AppError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("[app] error", error.digest ?? error.message);
  }, [error]);
  return (
    <div className="mx-auto max-w-lg rounded-xl border border-line bg-bg-elevated p-8 text-center">
      <h1 className="text-2xl font-bold">Dit onderdeel laadde niet.</h1>
      <p className="mt-2 text-sm text-fg-muted">Je voortgang is veilig. Probeer het opnieuw of ga terug naar je dashboard.{error.digest && <> Referentie: <code className="font-mono text-xs">{error.digest}</code></>}</p>
      <div className="mt-6 flex justify-center gap-3">
        <Button onClick={reset} size="sm">Opnieuw proberen</Button>
        <Button href="/app" variant="secondary" size="sm">Dashboard</Button>
      </div>
    </div>
  );
}
