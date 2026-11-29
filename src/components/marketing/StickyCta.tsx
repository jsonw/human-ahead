"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";

/**
 * Docked conversion bar for long sales pages. Appears only after the reader
 * has scrolled through a meaningful part of the page, is dismissable, and
 * respects safe areas on mobile.
 */
export function StickyCta({ label, href }: { label: string; href: string }) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setVisible(scrolled > 0.28 && scrolled < 0.95);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (dismissed || !visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-5">
      <div className="mx-auto flex max-w-2xl items-center justify-between gap-3 rounded-full border border-line-strong bg-bg-elevated/95 py-2 pl-5 pr-2 shadow-float backdrop-blur-xl">
        <p className="truncate text-sm">
          <span className="hidden font-medium sm:inline">Human Ahead · </span>
          <span className="text-fg-muted">{label}</span>
        </p>
        <div className="flex items-center gap-1">
          <Button href={href} size="sm">
            Word Ahead
          </Button>
          <button type="button" onClick={() => setDismissed(true)} aria-label="Sluiten" className="grid size-9 place-items-center rounded-full text-fg-subtle hover:bg-bg-muted hover:text-fg">
            <X className="size-4" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
