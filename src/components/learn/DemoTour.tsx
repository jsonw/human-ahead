"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, BarChart3, Hammer, Lightbulb, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

const steps = [
  { icon: PlayCircle, text: "Hier ga je verder waar je gebleven was." },
  { icon: Hammer, text: "Human Ahead volgt niet alleen wat je leert, maar ook wat je uitvoert." },
  { icon: BarChart3, text: "Bij AI Visibility zie je hoe je digitale vindbaarheid zich ontwikkelt." },
  { icon: Lightbulb, text: "Elke aanbeveling brengt je terug naar wat je kunt leren of uitvoeren." },
];

/** Four-step first-time tour for the demo. Dismissable at every step; never traps. */
export function DemoTour({ initiallyOpen }: { initiallyOpen: boolean }) {
  const [open, setOpen] = useState(() => {
    if (!initiallyOpen) return false;
    try {
      return localStorage.getItem("ha-demo-tour") !== "done";
    } catch {
      return true;
    }
  });
  const [i, setI] = useState(0);

  const close = () => {
    setOpen(false);
    try {
      localStorage.setItem("ha-demo-tour", "done");
    } catch {
      /* ignore */
    }
  };

  return (
    <TourDialog open={open} close={close} i={i} setI={setI} />
  );
}

function TourDialog({ open, close, i, setI }: { open: boolean; close: () => void; i: number; setI: (f: (x: number) => number) => void }) {
  const panel = useRef<HTMLDivElement>(null);

  // Een open dialoog hoort de pagina eronder vast te zetten: anders scrollt
  // de achtergrond mee en is onduidelijk waar je bent. Escape sluit altijd.
  useEffect(() => {
    if (!open) return;
    const body = document.body;
    const previous = body.style.overflow;
    body.style.overflow = "hidden";
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  if (!open) return null;
  const step = steps[i];
  const Icon = step.icon;

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center p-4 sm:items-center" role="dialog" aria-modal="true" aria-label="Rondleiding">
      <div className="absolute inset-0 bg-black/40" onClick={close} aria-hidden />
      <div ref={panel} tabIndex={-1} className="surface-raised relative w-full max-w-md p-6 focus:outline-none">
        <div className="flex items-center justify-between">
          <span className="font-mono text-label uppercase tracking-[0.14em] text-fg-subtle">Rondleiding · {i + 1} van {steps.length}</span>
          <div className="flex gap-1" aria-hidden>
            {steps.map((_, j) => (
              <span key={j} className={j <= i ? "h-1 w-6 rounded-full bg-accent" : "h-1 w-6 rounded-full bg-bg-muted"} />
            ))}
          </div>
        </div>
        <div className="mt-5 grid size-12 place-items-center rounded-lg bg-accent-soft text-accent-text">
          <Icon className="size-6" aria-hidden />
        </div>
        <p className="mt-4 font-display text-xl font-semibold leading-snug">{step.text}</p>
        <div className="mt-6 flex items-center justify-between">
          <button type="button" onClick={close} className="text-sm text-fg-subtle underline underline-offset-4 hover:text-fg">Overslaan</button>
          {i < steps.length - 1 ? (
            <Button size="sm" onClick={() => setI((x) => x + 1)}>Volgende<ArrowRight className="size-3.5" aria-hidden /></Button>
          ) : (
            <Button size="sm" onClick={close}>Aan de slag</Button>
          )}
        </div>
      </div>
    </div>
  );
}
