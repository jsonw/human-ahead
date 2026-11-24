import { miniScene, type MiniItem } from "@/engine/mini";
import { cn } from "@/lib/utils";

/**
 * Een stilstaande mini-scène uit de objectbibliotheek. Servercomponent:
 * het SVG wordt als tekst gebouwd en één keer geschilderd. Kleuren komen
 * uit de materiaal-tokens, dus het beeld volgt het thema vanzelf.
 */
export function MiniScene({ items, className, label, padding }: { items: MiniItem[]; className?: string; label?: string; padding?: number }) {
  const { markup, viewBox } = miniScene(items, padding);
  return (
    <svg
      viewBox={viewBox}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("block h-auto w-full overflow-visible", className)}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
