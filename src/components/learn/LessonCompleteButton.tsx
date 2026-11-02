"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Circle, Loader2, Sparkles } from "lucide-react";
import { setLessonComplete } from "@/app/app/actions";
import { getBadge } from "@/content/gamification";
import { cn } from "@/lib/utils";

/**
 * "Les afronden". Shows the new state immediately and reverts if the server
 * disagrees. Earned XP and badges are announced quietly — no confetti.
 */
export function LessonCompleteButton({ courseSlug, lessonSlug, initial }: { courseSlug: string; lessonSlug: string; initial: boolean }) {
  const router = useRouter();
  const [done, setDone] = useState(initial);
  const [toast, setToast] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const toggle = () => {
    const next = !done;
    setDone(next);
    setError(null);
    start(async () => {
      const res = await setLessonComplete(courseSlug, lessonSlug, next);
      if (!res.ok) {
        setDone(!next);
        setError(res.message ?? "Opslaan mislukt.");
        return;
      }
      if (next) {
        const parts: string[] = [];
        if (res.xp) parts.push(`+${res.xp} XP`);
        for (const b of res.badges ?? []) parts.push(`Badge: ${getBadge(b)?.name ?? b}`);
        if (parts.length) {
          setToast(parts.join(" · "));
          window.setTimeout(() => setToast(null), 3500);
        }
      }
      router.refresh();
    });
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={toggle}
        disabled={pending}
        aria-pressed={done}
        className={cn(
          "inline-flex items-center gap-2 rounded-full px-5 py-3 text-[0.9375rem] font-medium transition-all disabled:opacity-60",
          done ? "bg-accent-soft text-accent-text ring-1 ring-inset ring-accent/50" : "bg-accent text-accent-fg hover:opacity-85",
        )}
      >
        {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : done ? <CheckCircle2 className="size-4" aria-hidden /> : <Circle className="size-4" aria-hidden />}
        {done ? "Afgerond" : "Les afronden"}
      </button>
      {toast && (
        <span role="status" className="inline-flex items-center gap-1.5 rounded-full bg-bg-inverse px-3 py-1.5 text-xs text-fg-inverse">
          <Sparkles className="size-3.5 text-accent-text" aria-hidden />
          {toast}
        </span>
      )}
      {error && <p role="alert" className="text-xs text-coral-text">{error}</p>}
    </div>
  );
}
