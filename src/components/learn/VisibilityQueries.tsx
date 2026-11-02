"use client";

import { useState, useTransition } from "react";
import { Plus, Trash2 } from "lucide-react";
import { addVisibilityQuery, deleteVisibilityQuery, recordMeasurement } from "@/app/app/visibility/actions";
import { Button } from "@/components/ui/Button";
import { cn, formatDate } from "@/lib/utils";

type Query = { id: string; query: string; topic: string; location: string; competitors: string[] };
type Measurement = { queryId: string; mentioned: boolean; cited: boolean; competitors: string[]; at: string; notes?: string };

const field = "w-full rounded-md border border-line bg-bg px-3 py-2 text-sm placeholder:text-fg-subtle focus:border-info focus:outline-none";

function Spark({ ms }: { ms: Measurement[] }) {
  // Oldest → newest; one dot per measurement: filled = mentioned, ring = cited.
  const seq = [...ms].sort((a, b) => a.at.localeCompare(b.at)).slice(-8);
  return (
    <span role="img" className="inline-flex items-center gap-1" aria-label={`Trend: ${seq.map((m) => (m.cited ? "geciteerd" : m.mentioned ? "genoemd" : "niet genoemd")).join(", ")}`}>
      {seq.map((m, i) => (
        <span key={i} className={cn("size-2.5 rounded-full", m.cited ? "bg-accent ring-2 ring-accent/40" : m.mentioned ? "bg-accent/70" : "bg-bg-muted")} />
      ))}
    </span>
  );
}

export function VisibilityQueries({ paid, limit, queries, measurements }: { paid: boolean; limit: number; queries: Query[]; measurements: Measurement[] }) {
  const [adding, setAdding] = useState(false);
  const [measuring, setMeasuring] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const byQuery = (id: string) => measurements.filter((m) => m.queryId === id);

  return (
    <div className="space-y-3">
      {queries.length === 0 && (
        <div className="rounded-xl border border-dashed border-line-strong p-8 text-center">
          <p className="font-display text-lg font-semibold">Nog geen gemonitorde vragen</p>
          <p className="mt-2 text-sm text-fg-muted">Begin met de drie vragen die een klant aan een AI-assistent zou stellen vóór hij jou vindt.</p>
        </div>
      )}

      <ul className="divide-y divide-line rounded-xl border border-line bg-bg-elevated">
        {queries.map((q) => {
          const ms = byQuery(q.id);
          const mentioned = ms.filter((m) => m.mentioned).length;
          const cited = ms.filter((m) => m.cited).length;
          const latest = ms[0];
          const open = expanded === q.id;
          return (
            <li key={q.id} className="px-5 py-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <button type="button" onClick={() => setExpanded(open ? null : q.id)} className="min-w-0 flex-1 text-left">
                  <p className="font-medium">&ldquo;{q.query}&rdquo;</p>
                  <p className="mt-1 text-xs text-fg-subtle">{[q.topic, q.location].filter(Boolean).join(" · ")}</p>
                </button>
                <div className="flex items-center gap-4">
                  <Spark ms={ms} />
                  <div className="text-right text-xs">
                    <p><span className="font-mono font-semibold">{ms.length ? Math.round((mentioned / ms.length) * 100) : 0}%</span> <span className="text-fg-subtle">genoemd</span></p>
                    <p><span className="font-mono font-semibold">{ms.length ? Math.round((cited / ms.length) * 100) : 0}%</span> <span className="text-fg-subtle">geciteerd</span></p>
                  </div>
                </div>
              </div>

              {open && (
                <div className="mt-4 grid gap-4 border-t border-line pt-4 sm:grid-cols-[1fr_auto]">
                  <div className="text-sm">
                    {latest ? (
                      <>
                        <p className="text-xs text-fg-subtle">Laatste meting · {formatDate(latest.at)}</p>
                        <ul className="mt-1.5 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
                          <li>Merk genoemd: <span className={latest.mentioned ? "text-accent-text" : "text-fg-subtle"}>{latest.mentioned ? "✓" : "—"}</span></li>
                          <li>Domein geciteerd: <span className={latest.cited ? "text-accent-text" : "text-fg-subtle"}>{latest.cited ? "✓" : "—"}</span></li>
                          {q.competitors.map((c) => (
                            <li key={c}>{c}: <span className={latest.competitors.includes(c) ? "text-fg" : "text-fg-subtle"}>{latest.competitors.includes(c) ? "✓" : "—"}</span></li>
                          ))}
                        </ul>
                        {latest.notes && <p className="mt-2 rounded-md bg-bg-muted px-3 py-2 text-xs text-fg-muted">&ldquo;{latest.notes}&rdquo;</p>}
                      </>
                    ) : (
                      <p className="text-fg-muted">Nog geen meting voor deze vraag.</p>
                    )}
                  </div>
                  <div className="flex items-start gap-2">
                    <Button size="sm" variant="secondary" onClick={() => setMeasuring(measuring === q.id ? null : q.id)}>Meting toevoegen</Button>
                    <button type="button" aria-label="Verwijderen" disabled={pending} onClick={() => start(async () => { await deleteVisibilityQuery(q.id); })} className="grid size-9 place-items-center rounded-full text-fg-subtle hover:bg-bg-muted hover:text-coral-text">
                      <Trash2 className="size-4" aria-hidden />
                    </button>
                  </div>
                </div>
              )}

              {measuring === q.id && (
                <form action={(fd) => start(async () => { await recordMeasurement(q.id, fd); setMeasuring(null); })} className="mt-4 grid gap-3 rounded-lg border border-line bg-bg p-4 sm:grid-cols-2">
                  <label className="text-sm sm:col-span-2"><span className="mb-1 block text-xs text-fg-subtle">Gemeten in</span><select name="provider" className={field} defaultValue="chatgpt"><option value="chatgpt">ChatGPT (met zoeken)</option><option value="perplexity">Perplexity</option><option value="copilot">Microsoft Copilot</option><option value="gemini">Google Gemini</option><option value="google-ai-overview">Google AI Overview</option><option value="claude">Claude</option><option value="other">Anders</option></select></label>
                  <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="mentioned" className="size-4 accent-[var(--accent)]" />Merk genoemd</label>
                  <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="cited" className="size-4 accent-[var(--accent)]" />Domein geciteerd</label>
                  <label className="text-sm sm:col-span-2"><span className="mb-1 block text-xs text-fg-subtle">Concurrenten genoemd (komma-gescheiden)</span><input name="competitors" className={field} placeholder={q.competitors.join(", ")} /></label>
                  <label className="text-sm sm:col-span-2"><span className="mb-1 block text-xs text-fg-subtle">Notitie</span><input name="notes" className={field} placeholder="Welke assistent, wat viel op" /></label>
                  <div className="sm:col-span-2"><Button type="submit" size="sm" disabled={pending}>Vastleggen</Button></div>
                </form>
              )}
            </li>
          );
        })}
      </ul>

      {adding ? (
        <form action={(fd) => start(async () => { await addVisibilityQuery(fd); setAdding(false); })} className="grid gap-3 rounded-xl border border-line bg-bg-elevated p-5 sm:grid-cols-2">
          <label className="text-sm sm:col-span-2"><span className="mb-1 block text-xs text-fg-subtle">De vraag, zoals een klant hem zou stellen *</span><input name="query" required className={field} placeholder="Welke boekhouder in Utrecht is goed voor zzp'ers?" /></label>
          <label className="text-sm"><span className="mb-1 block text-xs text-fg-subtle">Onderwerp</span><input name="topic" className={field} /></label>
          <label className="text-sm"><span className="mb-1 block text-xs text-fg-subtle">Locatie</span><input name="location" className={field} /></label>
          <label className="text-sm sm:col-span-2"><span className="mb-1 block text-xs text-fg-subtle">Concurrenten om te volgen (komma-gescheiden)</span><input name="competitors" className={field} /></label>
          <div className="flex gap-2 sm:col-span-2">
            <Button type="submit" size="sm" disabled={pending}>Toevoegen</Button>
            <Button type="button" size="sm" variant="ghost" onClick={() => setAdding(false)}>Annuleren</Button>
          </div>
        </form>
      ) : (
        <Button variant="secondary" disabled={!paid || queries.length >= limit} onClick={() => setAdding(true)} className={cn(!paid && "opacity-60")}>
          <Plus className="size-4" aria-hidden />
          {paid ? (queries.length >= limit ? `Maximum van ${limit} bereikt` : "Vraag toevoegen") : "Vragen monitoren vraagt Ahead"}
        </Button>
      )}
    </div>
  );
}
