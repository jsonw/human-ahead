import { CheckCircle2, Circle, Download, PlayCircle } from "lucide-react";
import { Badge } from "@/components/ui/Badge";

/** A real hands-on lesson, shown as product UI: player, chapters, workbook, task progress. */
export function HandsOnPreview() {
  const chapters = [["00:00", "Welke vraag beantwoordt deze pagina?"], ["04:10", "Het antwoord in twee zinnen"], ["11:02", "Bewijs uit eigen projecten"], ["18:40", "Entiteit, schema en breadcrumbs"], ["22:30", "Controleren en publiceren"]];
  const tasks = [["Vraag opgeschreven zoals een klant hem stelt", true], ["Antwoord bovenaan de pagina gezet", true], ["Eén eigen cijfer toegevoegd", true], ["Organization-schema gecontroleerd", false], ["Pagina opnieuw gemeten", false]] as const;
  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-bg-elevated shadow-float">
      <span className="absolute -top-3 right-5 z-10"><Badge tone="outline" mono>Voorbeeldles</Badge></span>
      <div className="grid lg:grid-cols-[1.5fr_1fr]">
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone="accent">Build with me</Badge>
            <span className="text-xs text-fg-subtle">SEO + GEO · Module 4 · 24:18</span>
          </div>
          <p className="mt-2 font-display text-xl font-semibold">Optimaliseer je dienstenpagina voor AI Search</p>
          <div className="relative mt-4 grid aspect-video place-items-center overflow-hidden rounded-lg bg-ink text-paper">
            <div className="absolute inset-0 grid-paper opacity-10" aria-hidden />
            <PlayCircle className="relative size-14 opacity-90" aria-hidden />
            <div className="absolute inset-x-0 bottom-0 h-1 bg-white/15"><div className="h-full w-[46%] bg-accent-bright" /></div>
            <span className="absolute bottom-3 right-3 rounded bg-black/60 px-1.5 py-0.5 font-mono text-[0.625rem]">11:02 / 24:18</span>
          </div>
          <ol className="mt-4 grid gap-1 sm:grid-cols-2">
            {chapters.map(([t, l], i) => (
              <li key={t} className={i === 2 ? "flex gap-2 rounded-md bg-bg-muted px-2.5 py-1.5 text-xs font-medium" : "flex gap-2 rounded-md px-2.5 py-1.5 text-xs text-fg-muted"}><span className="font-mono text-fg-subtle">{t}</span>{l}</li>
            ))}
          </ol>
        </div>
        <div className="border-t border-line bg-bg-muted/40 p-5 sm:p-6 lg:border-l lg:border-t-0">
          <p className="text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-fg-subtle">Bouw mee</p>
          <ul className="mt-3 space-y-2 text-sm">
            {tasks.map(([l, d]) => (
              <li key={l} className="flex items-start gap-2">{d ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent-text" aria-hidden /> : <Circle className="mt-0.5 size-4 shrink-0 text-fg-subtle" aria-hidden />}<span className={d ? "text-fg-muted" : ""}>{l}</span></li>
            ))}
          </ul>
          <div className="mt-5 flex items-center gap-3 rounded-lg border border-line bg-bg-elevated p-3 text-sm">
            <Download className="size-4 text-fg-subtle" aria-hidden />
            <span className="flex-1">Werkboek: GEO-pagina-audit</span>
            <span className="font-mono text-xs text-fg-subtle">.md</span>
          </div>
          <p className="mt-4 text-xs text-fg-subtle">Pauzeer. Bouw mee. Gebruik je eigen bedrijf.</p>
        </div>
      </div>
    </div>
  );
}
