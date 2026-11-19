"use client";

import { useEffect, useRef, useState } from "react";
import { SceneView } from "@/engine/SceneView";
import { aiAssistentScene } from "@/content/scenes/ai-assistent";

/**
 * De scène uit de eerste les, als demonstratie in de hero. Dezelfde engine,
 * dezelfde data: wat je hier ziet is letterlijk wat je in de les krijgt.
 * Speelt vanzelf door en herhaalt; staat stil zolang hij niet in beeld is.
 */
export function HeroScene() {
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
      <SceneView scene={aiAssistentScene} step={step} onStepChange={setStep} autoplay={inView} loop controls={false} compact className="shadow-raised" />
      <p className="mt-3 flex items-center justify-between gap-3 font-mono text-micro uppercase tracking-[0.12em] text-fg-subtle">
        <span>Uit les 1 · Hoe werkt een AI-assistent?</span>
        <span className="tabular-nums">
          Stap {step + 1} / {aiAssistentScene.steps.length}
        </span>
      </p>
    </div>
  );
}
