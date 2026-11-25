import Link from "next/link";
import { ISO_CAM } from "@/engine/iso";
import { primitiveMarkup } from "@/engine/primitives";
import { objectDefSchema } from "@/engine/types";
import { cn } from "@/lib/utils";

/**
 * Het merk van Human Ahead: een isometrische H.
 *
 * Twee inktpilaren, een violette AI-brug ertussen en een amberen bol (het
 * hoofd) boven en vóór de tweede pilaar: de mens staat boven de
 * technologie, een stap vóór. Het is de podiumsoort `logo`, getekend door
 * dezelfde engine als elke les; in het donkere thema worden de pilaren
 * papier (`--mark-ink-*`). `scripts/visual-catalogue.ts` schrijft hetzelfde
 * merk naar public/icon.svg en public/logo.svg.
 */
const MARK_VIEWBOX = "-52 -96 104 128";
const MARK = primitiveMarkup(objectDefSchema.parse({ id: "logo", kind: "logo", at: { x: 0, y: 0 } }), ISO_CAM).replace(/var\(--mat-ink-/g, "var(--mark-ink-");

export function Mark({ className, size = 28 }: { className?: string; size?: number }) {
  // Het merk staat in een vierkant met één pilaarbreedte ruimte rondom (viewBox 104 × 128 → hoogte iets groter dan breedte).
  return <svg width={size} height={Math.round(size * (128 / 104))} viewBox={MARK_VIEWBOX} aria-hidden className={cn("shrink-0 overflow-visible", className)} dangerouslySetInnerHTML={{ __html: MARK }} />;
}

export function Logo({
  className,
  compact = false,
  href = "/",
}: {
  className?: string;
  compact?: boolean;
  href?: string;
}) {
  return (
    <Link href={href} aria-label="Human Ahead, naar de startpagina" className={cn("inline-flex items-center gap-2.5 text-fg", className)}>
      <Mark size={26} />
      {!compact && <span className="font-display text-[1.125rem] font-semibold tracking-[-0.025em]">Human Ahead</span>}
    </Link>
  );
}
