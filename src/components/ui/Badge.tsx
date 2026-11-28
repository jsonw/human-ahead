import type { ReactNode } from "react";
import type { Hue } from "@/content/hues";
import { cn } from "@/lib/utils";

/**
 * Statuslabel: pill, mono-kapitalen, wassing met inkt van een pigment.
 * De enige plek waar de pill-vorm nog voorkomt (met chips).
 */
type Tone = "neutral" | "accent" | "info" | "coral" | "error" | "ok" | "warn" | "outline" | "solid";

const tones: Record<Tone, string> = {
  neutral: "bg-bg-muted text-fg-muted",
  accent: "bg-accent-soft text-fg",
  info: "bg-info-soft text-info-text",
  coral: "bg-error-soft text-error-text",
  error: "bg-error-soft text-error-text",
  ok: "bg-ok-soft text-ok-text",
  warn: "bg-warn-soft text-warn-text",
  outline: "ring-1 ring-inset ring-line-strong text-fg-muted",
  solid: "bg-bg-inverse text-fg-inverse",
};

export function Badge({
  tone = "neutral",
  hue,
  className,
  children,
  mono = true,
}: {
  tone?: Tone;
  /** Pigment uit het ontwerpsysteem; gaat vóór `tone`. */
  hue?: Hue;
  className?: string;
  children: ReactNode;
  mono?: boolean;
}) {
  return (
    <span
      className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium leading-none", mono && "text-[11.5px] font-semibold uppercase tracking-[0.04em]", !hue && tones[tone], className)}
      style={hue ? { backgroundColor: `var(--tint-${hue})`, color: `var(--ink-${hue})` } : undefined}
    >
      {children}
    </span>
  );
}

/** Klein kopje boven een titel: mono, kapitalen, gedempt. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("eyebrow", className)}>{children}</p>;
}

/**
 * Metagegevens onder een titel: duur, niveau, aantal lessen. Rustige rij
 * zonder kaders; het icoon draagt de betekenis, het label de inhoud.
 */
export function MetaRow({ children, className }: { children: ReactNode; className?: string }) {
  return <ul className={cn("flex flex-wrap items-center gap-x-5 gap-y-2 text-copy text-fg-muted", className)}>{children}</ul>;
}

export function MetaItem({ icon: Icon, children }: { icon?: React.ComponentType<{ className?: string; strokeWidth?: number }>; children: ReactNode }) {
  return (
    <li className="inline-flex items-center gap-2 tabular-nums">
      {Icon && <Icon className="size-4 shrink-0 text-fg-subtle" strokeWidth={1.6} aria-hidden />}
      {children}
    </li>
  );
}
