import Link from "next/link";
import { MessageSquareWarning } from "lucide-react";

/** Subtle correction prompt under volatile content (articles, lessons). */
export function CorrectionNote({ path }: { path: string }) {
  return (
    <p className="mt-10 inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs text-fg-subtle">
      <MessageSquareWarning className="size-3.5" aria-hidden />
      Klopt iets niet meer?{" "}
      <Link href={`/contact?onderwerp=correction&url=${encodeURIComponent(path)}`} className="text-fg underline underline-offset-4">Laat het ons weten.</Link>
    </p>
  );
}
