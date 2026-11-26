import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Eén plek voor de funnel van de publieke site. Elke primaire actie leidt
 * naar leren: de gratis eerste les van "AI voor ondernemers", zonder account.
 * Wie een andere cursus bekijkt, krijgt de eerste gratis les van die cursus.
 */
export const FIRST_LESSON = {
  label: "Start de eerste les gratis",
  short: "Start gratis",
  href: "/courses/ai-voor-ondernemers/preview/ai-zonder-jargon",
  note: "Geen account nodig",
} as const;

/** De merkregel. Komt uit config/site.ts, zodat er maar één versie bestaat. */
export const TAGLINE = site.brandLine;

/** Rustige verwijzing naar de eerste les, voor kennis- en contentpagina's. */
export function LessonNudge({ className }: { className?: string }) {
  return (
    <p className={cn("text-copy text-fg-muted", className)}>
      Liever zien hoe het werkt?{" "}
      <Link href={FIRST_LESSON.href} className="inline-flex items-center gap-1 font-medium text-fg underline underline-offset-4 hover:no-underline">
        {FIRST_LESSON.label}
        <ArrowRight className="size-3.5" aria-hidden />
      </Link>
    </p>
  );
}
