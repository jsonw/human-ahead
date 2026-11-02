"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

export default function AdminError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("[admin] error", error.digest ?? error.message);
  }, [error]);
  return (
    <div className="rounded-xl border border-line bg-bg-elevated p-8">
      <h1 className="text-2xl font-bold">Beheerpagina kon niet laden</h1>
      <p className="mt-2 text-sm text-fg-muted">Meestal: database niet bereikbaar of migratie 0002 nog niet uitgevoerd. Referentie: <code className="font-mono text-xs">{error.digest ?? "—"}</code></p>
      <div className="mt-6"><Button onClick={reset} size="sm">Opnieuw proberen</Button></div>
    </div>
  );
}
