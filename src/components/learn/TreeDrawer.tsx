"use client";

import { ListTree, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

/**
 * De cursusboom op een telefoon: een knop "Lessen" in de lesbalk opent de
 * boom als lade over het scherm. Dezelfde boom als op desktop; op lg en
 * breder is de knop verborgen, want dan staat de boom gewoon links.
 */
export function TreeDrawer({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="inline-flex h-11 items-center gap-1.5 rounded-[10px] px-3 text-[14px] font-medium text-fg lg:hidden bg-bg-muted" aria-expanded={open} aria-controls="tree-drawer">
        <ListTree className="size-4" strokeWidth={1.8} aria-hidden />
        Lessen
      </button>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Lessen in deze cursus" id="tree-drawer">
          <div className="absolute inset-0 bg-edge/40" onClick={() => setOpen(false)} aria-hidden />
          <div className="absolute inset-y-0 left-0 flex w-[min(22rem,90vw)] flex-col border-r border-line-strong bg-bg-elevated shadow-float">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <p className="eyebrow">Lessen in deze cursus</p>
              <button type="button" onClick={() => setOpen(false)} className="grid size-11 place-items-center rounded-[10px] text-fg-muted hover:bg-bg-muted hover:text-fg" aria-label="Lessen sluiten">
                <X className="size-4" aria-hidden />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
          </div>
        </div>
      )}
    </>
  );
}
