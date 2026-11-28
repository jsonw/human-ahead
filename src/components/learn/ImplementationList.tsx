"use client";

import { useState, useTransition } from "react";
import { toggleImplementationTask } from "@/app/app/actions";
import { ProgressBar } from "@/components/ui/Progress";
import { cn } from "@/lib/utils";

export function ImplementationList({ tasks }: { tasks: Array<{ id: string; title: string; done: boolean }> }) {
  const [state, setState] = useState(tasks);
  const [, start] = useTransition();
  const done = state.filter((t) => t.done).length;

  return (
    <div>
      <div className="flex items-center gap-3">
        <div className="flex-1"><ProgressBar value={(done / Math.max(1, state.length)) * 100} tone="info" label="Implementatievoortgang" /></div>
        <span className="text-xs font-medium">{done} / {state.length}</span>
      </div>
      <ul className="mt-4 space-y-1.5">
        {state.map((t) => (
          <li key={t.id}>
            <label className="flex cursor-pointer items-start gap-3 rounded-md px-2 py-1.5 hover:bg-bg-muted/60">
              <input
                type="checkbox"
                checked={t.done}
                onChange={(e) => {
                  const next = e.target.checked;
                  setState((s) => s.map((x) => (x.id === t.id ? { ...x, done: next } : x)));
                  start(async () => {
                    const res = await toggleImplementationTask(t.id, next);
                    if (!res.ok) setState((s) => s.map((x) => (x.id === t.id ? { ...x, done: !next } : x)));
                  });
                }}
                className="mt-1 size-4 accent-[var(--accent)]"
              />
              <span className={cn("text-sm", t.done ? "text-fg-subtle line-through" : "text-fg")}>{t.title}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
