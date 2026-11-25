"use client";

import { useState, useTransition } from "react";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { toggleBookmark } from "@/app/app/actions";
import { cn } from "@/lib/utils";

export function BookmarkButton({ kind, refId, title, href, initial, compact = false }: { kind: string; refId: string; title: string; href: string; initial: boolean; compact?: boolean }) {
  const [on, setOn] = useState(initial);
  const [pending, start] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      aria-pressed={on}
      aria-label={compact ? "Les opslaan als bladwijzer" : undefined}
      title={compact ? (on ? "Opgeslagen als bladwijzer" : "Opslaan als bladwijzer") : undefined}
      onClick={() => {
        const next = !on;
        setOn(next);
        start(async () => {
          const res = await toggleBookmark(kind, refId, title, href);
          if (!res.ok) setOn(!next);
          else if (typeof res.bookmarked === "boolean") setOn(res.bookmarked);
        });
      }}
      className={cn(
        "inline-flex items-center gap-2 rounded-full text-sm font-medium ring-1 ring-inset transition-colors disabled:opacity-60",
        compact ? "px-3 py-2" : "px-4 py-3",
        on ? "bg-info-soft text-info-text ring-info/40" : "ring-line-strong hover:bg-bg-muted",
      )}
    >
      {on ? <BookmarkCheck className="size-4" aria-hidden /> : <Bookmark className="size-4" aria-hidden />}
      {!compact && (on ? "Opgeslagen" : "Opslaan")}
    </button>
  );
}
