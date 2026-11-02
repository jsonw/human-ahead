import { Flame, Play, Sparkles, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar, ProgressRing } from "@/components/ui/Progress";
import { cn } from "@/lib/utils";

/**
 * Static product preview for the homepage hero. Data is a fictional member
 * ("Sam") and is labelled as such — never real statistics.
 */
export function DashboardPreview({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)} aria-label="Voorbeeld van het Human Ahead-dashboard">
      <div className="absolute -top-3 right-4 z-10">
        <Badge tone="outline" mono>
          Voorbeelddata
        </Badge>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-bg-elevated shadow-float">
        {/* Window chrome */}
        <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-coral/70" />
          <span className="size-2.5 rounded-full bg-[#ffb224]/70" />
          <span className="size-2.5 rounded-full bg-accent/80" />
          <span className="ml-3 font-mono text-[0.6875rem] text-fg-subtle">app.humanahead.nl/app</span>
        </div>

        <div className="grid gap-4 p-4 sm:grid-cols-[1.4fr_1fr] sm:p-5">
          {/* Left: continue learning */}
          <div className="space-y-4">
            <div>
              <p className="text-xs text-fg-subtle">Goedemorgen, Sam</p>
              <p className="mt-0.5 font-display text-lg font-semibold">Waar wil je vandaag mee verder?</p>
            </div>

            <div className="rounded-lg border border-line bg-bg p-4">
              <div className="flex items-center justify-between">
                <span className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle">Verdergaan</span>
                <Badge tone="accent">6 / 9 lessen</Badge>
              </div>
              <p className="mt-2 font-display text-base font-semibold">Gevonden worden in AI Search</p>
              <p className="text-sm text-fg-muted">Hoe een AI-antwoordbron wordt gekozen</p>
              <div className="mt-3">
                <ProgressBar value={67} label="Voortgang cursus" />
              </div>
              <button type="button" tabIndex={-1} aria-hidden className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold text-accent-fg">
                <Play className="size-3" />
                Ga verder
              </button>
            </div>

            <div className="rounded-lg border border-line bg-bg p-4">
              <div className="flex items-center justify-between">
                <span className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle">Nu uitvoeren</span>
                <span className="font-mono text-xs text-fg-subtle">7 / 10</span>
              </div>
              <p className="mt-2 text-sm font-medium">Optimaliseer je belangrijkste dienstenpagina</p>
              <ul className="mt-2 space-y-1 text-xs text-fg-muted">
                <li>✓ GEO-baseline vastgelegd</li>
                <li>✓ Eerste automatisering live</li>
                <li className="text-fg-subtle">○ Kennisbank klantcontact</li>
              </ul>
            </div>
          </div>

          {/* Right: stats */}
          <div className="space-y-4">
            <div className="rounded-lg border border-line bg-bg p-4">
              <div className="flex items-center gap-3">
                <ProgressRing value={64} size={52} stroke={5} />
                <div>
                  <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle">Weekdoel</p>
                  <p className="font-display text-sm font-semibold">64% · 3 van 4 lessen</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-line bg-bg p-3.5">
                <p className="text-[0.6875rem] text-fg-subtle">Streak</p>
                <p className="mt-1 inline-flex items-center gap-1 font-display text-lg font-bold">
                  <Flame className="size-4 text-coral" aria-hidden />5 dagen
                </p>
              </div>
              <div className="rounded-lg border border-line bg-bg p-3.5">
                <p className="text-[0.6875rem] text-fg-subtle">XP</p>
                <p className="mt-1 inline-flex items-center gap-1 font-display text-lg font-bold">
                  <Sparkles className="size-4 text-accent-text" aria-hidden />
                  1.840
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-line bg-bg-inverse p-4 text-fg-inverse">
              <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] opacity-60">AI Visibility</p>
              <p className="mt-1.5 font-display text-2xl font-bold">14 AI-verwijzingen</p>
              <p className="inline-flex items-center gap-1 text-xs text-accent-text">
                <TrendingUp className="size-3.5" aria-hidden />
                +18% t.o.v. vorige periode
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
