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
      // Altijd zichtbare bevestiging, ook als er geen nieuwe XP is: anders weet de lezer niet of het is opgeslagen.
      const parts: string[] = [next ? "Les afgerond en opgeslagen" : "Afronding ongedaan gemaakt"];
      if (next && res.xp) parts.push(`+${res.xp} XP`);
      for (const b of next ? (res.badges ?? []) : []) parts.push(`Badge: ${getBadge(b)?.name ?? b}`);
      setToast(parts.join(" · "));
      window.setTimeout(() => setToast(null), 4000);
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
          "inline-flex h-11 items-center gap-2 rounded-[10px] px-5 text-copy font-medium transition-colors disabled:opacity-60",
          done ? "bg-ok-soft text-ok-text ring-1 ring-inset ring-ok" : "bg-bg-inverse text-fg-inverse hover:opacity-[0.88]",
        )}
      >
        {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : done ? <CheckCircle2 className="size-4" aria-hidden /> : <Circle className="size-4" aria-hidden />}
        {done ? "Afgerond" : "Rond deze les af"}
      </button>
      {toast && (
        <span role="status" className="inline-flex items-center gap-1.5 rounded-full bg-bg-inverse px-3 py-1.5 text-xs text-fg-inverse">
          <Sparkles className="size-3.5" aria-hidden />
          {toast}
        </span>
      )}
      {error && <p role="alert" className="text-xs text-error-text">{error}</p>}
    </div>
  );
}
