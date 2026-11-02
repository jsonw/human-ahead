import type { ReactNode } from "react";
import { AlertTriangle, Info, Lightbulb, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type Kind = "tip" | "warning" | "note" | "dont";

const styles: Record<Kind, { icon: typeof Info; border: string; bg: string; text: string; label: string }> = {
  tip: { icon: Lightbulb, border: "border-accent/40", bg: "bg-accent-soft/40", text: "text-accent-text", label: "Tip" },
  warning: { icon: AlertTriangle, border: "border-coral/40", bg: "bg-coral-soft", text: "text-coral-text", label: "Let op" },
  note: { icon: Info, border: "border-info/40", bg: "bg-info-soft", text: "text-info-text", label: "Goed om te weten" },
  dont: { icon: XCircle, border: "border-coral/40", bg: "bg-coral-soft", text: "text-coral-text", label: "Gebruik hier geen AI voor" },
};

export function Callout({ kind = "tip", title, children }: { kind?: Kind; title?: string; children: ReactNode }) {
  const s = styles[kind];
  const Icon = s.icon;
  return (
    <aside className={cn("my-7 rounded-lg border p-5", s.border, s.bg)}>
      <p className={cn("flex items-center gap-2 text-sm font-semibold", s.text)}>
        <Icon className="size-4" aria-hidden />
        {title ?? s.label}
      </p>
      <div className="mt-2.5 space-y-3 text-[0.9375rem] leading-relaxed text-fg-muted [&>p]:m-0 [&>p]:text-[0.9375rem]">{children}</div>
    </aside>
  );
}
