"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, FileText } from "lucide-react";
import type { SceneDef, Work, WorkVersion } from "@/engine/types";
import { cn } from "@/lib/utils";

/**
 * Werkstuk (feedback 29-11-2026): het ene bestand dat de les opbouwt, zoals een prompt, een pagina,
 * een workflow of een plan. Elke stap levert een nieuwe versie; wat er nieuw is staat gemarkeerd
 * (geel, met het woord "nieuw"), wat er veranderde toont ook de oude tekst, en kernbegrippen
 * (`**zo**`) staan vet. De nieuwe regels verschijnen ná de bestaande, zodat het oog de wijziging ziet.
 */

/** `**vet**` in een regel: het kernbegrip. */
/** Tekst met **vetgedrukte** kernwoorden (sterretjes in paren). */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("**") && p.endsWith("**") ? (
          <strong key={i} className="font-semibold text-fg">
            {p.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

/** De versies die tot en met deze stap gelden, in volgorde. */
export function workVersionsUpTo(scene: SceneDef, work: Work, stepIndex: number): WorkVersion[] {
  const order = new Map(scene.steps.map((s, i) => [s.id, i]));
  return work.versions.filter((v) => (order.get(v.step) ?? Infinity) <= stepIndex).sort((a, b) => (order.get(a.step) ?? 0) - (order.get(b.step) ?? 0));
}

export function WorkCard({ scene, work, stepIndex }: { scene: SceneDef; work: Work; stepIndex: number }) {
  const versions = workVersionsUpTo(scene, work, stepIndex);
  const [pick, setPick] = useState<number | null>(null);
  const i = pick === null ? versions.length - 1 : Math.min(pick, versions.length - 1);
  const v = versions[i];
  if (!v) return null;
  const stepNo = scene.steps.findIndex((s) => s.id === v.step) + 1;
  const fresh = v.step === scene.steps[stepIndex]?.id;
  const hasMarks = v.lines.some((l) => l.mark === "new" || l.mark === "changed");
  // Eerst wat er al stond, daarna (na een korte pauze) wat er in deze versie bijkwam.
  let late = 0;
  let early = 0;

  return (
    <section className="space-y-3" data-work={work.kind} aria-label={`Wat je bouwt: ${work.title}, versie ${i + 1} van ${versions.length}`}>
      <div>
        <p className="text-[12.5px] font-medium text-fg-muted">
          {work.title}
        </p>
        <p className="mt-1 text-[15px] leading-snug text-fg" aria-live="polite">
          {v.say}
        </p>
      </div>

      <div className="overflow-hidden rounded-[12px] border border-line-strong bg-bg" key={`${v.step}`}>
        <div className="flex items-center gap-2 border-b border-line bg-bg-muted px-3 py-2">
          <FileText className="size-4 shrink-0 text-fg-muted" aria-hidden />
          <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-fg">{work.name}</span>
          <span className="shrink-0 text-[12px] tabular-nums text-fg-muted">
            na stap {stepNo}
          </span>
        </div>
        <ol className="space-y-1 px-3 py-3" data-work-lines>
          {v.lines.map((l, n) => {
            const marked = l.mark === "new" || l.mark === "changed";
            const delay = marked ? 500 + late++ * 220 : early++ * 40;
            if (l.head)
              return (
                <li key={n} className={cn("example-in pt-2 text-[12.5px] font-semibold text-fg-muted first:pt-0", marked && "text-fg")} style={{ ["--in" as string]: `${delay}ms` }}>
                  <Rich text={l.text} />
                  {marked && <span className="ml-2 rounded-full bg-tint-lemon px-1.5 py-px text-[11.5px] font-semibold text-ink-lemon">nieuw</span>}
                </li>
              );
            return (
              <li
                key={n}
                className={cn(
                  "example-in rounded-[8px] px-2 py-1 text-[14.5px] leading-snug text-fg",
                  marked && "bg-tint-lemon shadow-[inset_3px_0_0_var(--ink-lemon)]",
                  l.mark === "key" && "font-semibold",
                )}
                style={{ ["--in" as string]: `${delay}ms` }}
                data-mark={l.mark}
              >
                {marked && <span className="sr-only">{l.mark === "new" ? "Nieuw: " : "Aangepast: "}</span>}
                <Rich text={l.text} />
                {l.mark === "changed" && l.was && (
                  <span className="mt-0.5 block text-[12.5px] text-fg-muted">
                    was: <s>{l.was}</s>
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {hasMarks && (
          <p className="mr-auto flex items-center gap-1.5 text-[12.5px] text-fg-muted">
            <span className="inline-block size-3 rounded-[3px] bg-tint-lemon shadow-[inset_2px_0_0_var(--ink-lemon)]" aria-hidden />
            {fresh ? "Nieuw in deze stap" : `Nieuw in stap ${stepNo}`}. Vet: de kern.
          </p>
        )}
        {versions.length > 1 && (
          <span className="ml-auto flex items-center gap-1" role="group" aria-label="Eerdere versies">
            <button type="button" onClick={() => setPick(Math.max(0, i - 1))} disabled={i === 0} className="grid size-8 place-items-center rounded-[8px] bg-bg-muted text-fg-muted hover:text-fg disabled:opacity-40" aria-label="Vorige versie">
              <ChevronLeft className="size-4" aria-hidden />
            </button>
            <span className="text-[12.5px] tabular-nums text-fg-muted">
              {i + 1}/{versions.length}
            </span>
            <button type="button" onClick={() => setPick(i + 1 >= versions.length - 1 ? null : i + 1)} disabled={i >= versions.length - 1} className="grid size-8 place-items-center rounded-[8px] bg-bg-muted text-fg-muted hover:text-fg disabled:opacity-40" aria-label="Volgende versie">
              <ChevronRight className="size-4" aria-hidden />
            </button>
          </span>
        )}
      </div>
    </section>
  );
}
