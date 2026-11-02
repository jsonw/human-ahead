"use client";

import { useEffect, useRef, useState } from "react";
import { saveNote } from "@/app/app/actions";

/** Private notes with autosave (debounced). Only the owner can ever read them. */
export function NotesPanel({ courseSlug, lessonSlug, initial }: { courseSlug: string; lessonSlug: string; initial: string }) {
  const [value, setValue] = useState(initial);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const timer = useRef<number | null>(null);
  const lastSaved = useRef(initial);

  useEffect(() => {
    // Only save real changes — not the initial render (or StrictMode's double effect).
    if (value === lastSaved.current) return;
    setStatus("saving");
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(async () => {
      const res = await saveNote(courseSlug, lessonSlug, value);
      if (res.ok) lastSaved.current = value;
      setStatus(res.ok ? "saved" : "error");
    }, 800);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [value, courseSlug, lessonSlug]);

  return (
    <div className="rounded-lg border border-line bg-bg-elevated p-4">
      <div className="flex items-center justify-between">
        <label htmlFor="notes" className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle">Notities</label>
        <span className="text-[0.6875rem] text-fg-subtle" aria-live="polite">
          {status === "saving" ? "Opslaan…" : status === "saved" ? "Opgeslagen" : status === "error" ? "Niet opgeslagen" : "Privé"}
        </span>
      </div>
      <textarea
        id="notes"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={7}
        placeholder="Wat wil je onthouden? Alleen jij ziet dit."
        className="mt-2 w-full resize-y rounded-md border border-line bg-bg px-3 py-2 text-sm placeholder:text-fg-subtle focus:border-info focus:outline-none"
      />
    </div>
  );
}
