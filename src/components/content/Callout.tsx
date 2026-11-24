import type { ReactNode } from "react";
import { AlertTriangle, Info, Lightbulb, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Notitie in een les (bord 2b, definitiekaart): een `surface-quiet` met een
 * `rule-accent` in de inkt van het cursuspigment. Geen gekleurde randen
 * meer; alleen een waarschuwing en "gebruik hier geen AI voor" houden de
 * foutkleur in hun kop, omdat die betekenis draagt.
 */
type Kind = "tip" | "warning" | "note" | "dont";

const styles: Record<Kind, { icon: typeof Info; rule: string; text: string; label: string }> = {
  tip: { icon: Lightbulb, rule: "var(--hue-ink, var(--edge))", text: "text-fg", label: "Tip" },
  warning: { icon: AlertTriangle, rule: "var(--error)", text: "text-error-text", label: "Let op" },
  note: { icon: Info, rule: "var(--info)", text: "text-info-text", label: "Goed om te weten" },
  dont: { icon: XCircle, rule: "var(--error)", text: "text-error-text", label: "Gebruik hier geen AI voor" },
};

export function Callout({ kind = "tip", title, children }: { kind?: Kind; title?: string; children: ReactNode }) {
  const s = styles[kind];
  const Icon = s.icon;
  return (
    <aside data-callout className="surface-quiet rule-accent my-7 rounded-l-none py-4 pl-5 pr-5" style={{ "--rule": s.rule } as React.CSSProperties}>
      <p className={cn("flex items-center gap-2 font-display text-[15px] font-semibold", s.text)}>
        <Icon className="size-4" strokeWidth={1.6} aria-hidden />
        {title ?? s.label}
      </p>
      <div className="mt-2 space-y-3 text-copy leading-relaxed text-fg-muted [&>p]:m-0 [&>p]:text-copy">{children}</div>
    </aside>
  );
}
