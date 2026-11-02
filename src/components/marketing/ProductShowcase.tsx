"use client";

import { useState } from "react";
import { BarChart3, BookOpen, CheckCircle2, Circle, Hammer, Lightbulb, PlayCircle } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/Progress";
import { cn } from "@/lib/utils";

type Tab = "learn" | "build" | "measure" | "improve";

const tabs: Array<{ id: Tab; label: string; icon: typeof BookOpen }> = [
  { id: "learn", label: "Leren", icon: BookOpen },
  { id: "build", label: "Uitvoeren", icon: Hammer },
  { id: "measure", label: "Meten", icon: BarChart3 },
  { id: "improve", label: "Verbeteren", icon: Lightbulb },
];

/** Tabbed product showcase: the four stages, each with a real UI fragment. Demo data, labelled. */
export function ProductShowcase({ className, initial = "learn" }: { className?: string; initial?: Tab }) {
  const [tab, setTab] = useState<Tab>(initial);

  return (
    <div className={cn("relative", className)}>
      <div className="absolute -top-3 right-4 z-10"><Badge tone="outline" mono>Voorbeelddata</Badge></div>
      <div className="overflow-hidden rounded-xl border border-line bg-bg-elevated shadow-float">
        <div role="tablist" aria-label="Productonderdelen" className="flex border-b border-line">
          {tabs.map((t) => (
            <button key={t.id} role="tab" type="button" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={cn("inline-flex flex-1 items-center justify-center gap-2 px-3 py-3 text-sm font-medium transition-colors", tab === t.id ? "border-b-2 border-accent text-fg" : "text-fg-subtle hover:text-fg")}>
              <t.icon className="size-4" aria-hidden />
              <span className="hidden sm:inline">{t.label}</span>
            </button>
          ))}
        </div>

        <div role="tabpanel" className="p-5 sm:p-6">
          {tab === "learn" && (
            <div>
              <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle">Cursus 03 · Build with me</p>
              <p className="mt-1 font-display text-lg font-semibold">Optimaliseer je dienstenpagina voor AI Search</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-[1.4fr_1fr]">
                <div className="relative grid aspect-video place-items-center rounded-lg bg-bg-inverse text-fg-inverse">
                  <PlayCircle className="size-10 opacity-80" aria-hidden />
                  <span className="absolute bottom-2 left-2 rounded bg-black/60 px-1.5 py-0.5 font-mono text-[0.625rem]">24:18</span>
                  <span className="absolute bottom-0 left-0 h-1 w-[46%] bg-accent" aria-hidden />
                </div>
                <ol className="space-y-1.5 text-xs">
                  {[["00:00", "De vraag achter de pagina"], ["04:10", "Antwoord in twee zinnen"], ["11:02", "Bewijs uit eigen projecten"], ["18:40", "Entiteit en schema"]].map(([t, l], i) => (
                    <li key={t} className={cn("flex gap-2 rounded-md px-2 py-1.5", i === 2 ? "bg-bg-muted font-medium" : "text-fg-muted")}><span className="font-mono text-fg-subtle">{t}</span>{l}</li>
                  ))}
                </ol>
              </div>
              <div className="mt-4 flex items-center gap-4"><div className="flex-1"><ProgressBar value={68} label="Voortgang" /></div><span className="font-display text-sm font-bold">68%</span></div>
            </div>
          )}

          {tab === "build" && (
            <div>
              <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle">Eindproject</p>
              <p className="mt-1 font-display text-lg font-semibold">AI Search Growth System</p>
              <div className="mt-4 flex items-center gap-4"><div className="flex-1"><ProgressBar value={70} label="Taken" tone="info" /></div><span className="font-mono text-sm">7 / 10</span></div>
              <ul className="mt-4 space-y-2 text-sm">
                {[["SEO-baseline vastgelegd", true], ["Tien monitorvragen gedefinieerd", true], ["AI-referral-baseline", true], ["Optimaliseer je belangrijkste dienstenpagina", false], ["Concurrentiebenchmark", false]].map(([l, d]) => (
                  <li key={String(l)} className={cn("flex items-center gap-2", d ? "text-fg-muted" : "font-medium")}>{d ? <CheckCircle2 className="size-4 text-accent-text" aria-hidden /> : <Circle className="size-4 text-info" aria-hidden />}{l}</li>
                ))}
              </ul>
            </div>
          )}

          {tab === "measure" && (
            <div>
              <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle">AI Visibility · Studio Noord</p>
              <div className="mt-3 grid grid-cols-3 gap-3">
                {[["AI-verwijzingen", "312", "+22%"], ["Mentions", "38%", ""], ["Citations", "24%", ""]].map(([l, v, s]) => (
                  <div key={l} className="rounded-lg border border-line bg-bg p-3.5"><p className="text-xs text-fg-subtle">{l}</p><p className="mt-1 font-display text-2xl font-bold">{v}</p>{s && <p className="text-xs text-accent-text">{s}</p>}</div>
                ))}
              </div>
              <svg viewBox="0 0 320 64" className="mt-4 h-16 w-full" role="img" aria-label="Trend AI-bezoeken, stijgend">
                <path d="M6,54 L48,48 L90,42 L132,36 L174,30 L216,22 L258,16 L314,8" fill="none" stroke="var(--accent-text)" strokeWidth="2" strokeLinecap="round" />
                <circle cx="314" cy="8" r="3.5" fill="var(--accent)" />
              </svg>
            </div>
          )}

          {tab === "improve" && (
            <div>
              <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle">Volgende kans</p>
              <div className="mt-3 rounded-lg border border-accent/50 bg-accent-soft/30 p-4">
                <p className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-accent-text">Hoogste impact</p>
                <p className="mt-1 font-medium">Maak je expertise explicieter</p>
                <p className="mt-1 text-sm text-fg-muted">Je site toont sterk portfoliowerk, maar legt nauwelijks uit hoe een project wordt aangepakt.</p>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-lg border border-line bg-bg p-3.5 text-sm">
                <span><span className="text-fg-subtle">Aanbevolen les · </span>SEO + GEO, module 4</span>
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-fg">Start verbetering</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
