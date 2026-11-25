"use client";

import { useEffect, useRef, useState } from "react";
import { SceneView } from "@/engine/SceneView";
import { aiAssistentScene } from "@/content/scenes/ai-assistent";
import type { SceneDef } from "@/engine/types";

/**
 * Een scène uit een echte les, als demonstratie. Dezelfde engine, dezelfde
 * data: wat je hier ziet is letterlijk wat je in de les krijgt. Speelt
 * vanzelf door en herhaalt; staat stil zolang hij niet in beeld is.
 * Zonder `scene` toont hij de eerste les van de cursus AI-assistenten.
 */
export function HeroScene({ scene = aiAssistentScene, caption }: { scene?: SceneDef; caption?: string }) {
  const [step, setStep] = useState(0);
  const [inView, setInView] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative">
      <SceneView scene={scene} step={step} onStepChange={setStep} autoplay={inView} loop controls={false} compact className="shadow-raised" />
      <p className="mt-3 flex items-center justify-between gap-3 font-mono text-micro uppercase tracking-[0.12em] text-fg-muted">
        <span>{caption ?? `Uit een les · ${scene.title}`}</span>
        <span className="shrink-0 tabular-nums">
          Stap {step + 1} / {scene.steps.length}
        </span>
      </p>
    </div>
  );
}
