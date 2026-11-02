import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "neutral" | "accent" | "info" | "coral" | "outline";

const tones: Record<Tone, string> = {
  neutral: "bg-bg-muted text-fg-muted",
  accent: "bg-accent-soft text-accent-text",
  info: "bg-info-soft text-info-text",
  coral: "bg-coral-soft text-coral-text",
  outline: "ring-1 ring-inset ring-line-strong text-fg-muted",
};

export function Badge({
  tone = "neutral",
  className,
  children,
  mono = false,
}: {
  tone?: Tone;
  className?: string;
  children: ReactNode;
  mono?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium leading-none",
        mono && "font-mono uppercase tracking-[0.12em] text-[0.6875rem]",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Small label above a heading. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("font-mono text-xs uppercase tracking-[0.18em] text-accent-text", className)}>
      {children}
    </p>
  );
}
