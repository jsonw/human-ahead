"use client";

import { useState, useTransition } from "react";
import { setWeeklyGoal } from "@/app/app/actions";
import { cn } from "@/lib/utils";

export function WeeklyGoalPicker({ current }: { current: number }) {
  const [goal, setGoal] = useState(current);
  const [pending, start] = useTransition();

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-fg-subtle">Doel per week</span>
      <div role="radiogroup" aria-label="Lessen per week" className="inline-flex rounded-full border border-line p-0.5">
        {[1, 3, 5, 7].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={goal === n}
            disabled={pending}
            onClick={() => {
              setGoal(n);
              start(async () => {
                await setWeeklyGoal(n);
              });
            }}
            className={cn("size-7 rounded-full text-xs font-medium transition-colors", goal === n ? "bg-bg-inverse text-fg-inverse" : "text-fg-muted hover:bg-bg-muted")}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}
