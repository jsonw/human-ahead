import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "neutral" | "accent" | "info" | "coral" | "outline" | "solid";

const tones: Record<Tone, string> = {
  neutral: "bg-bg-muted text-fg-muted",
  accent: "bg-accent-soft text-accent-text",
  info: "bg-info-soft text-info-text",
  coral: "bg-coral-soft text-coral-text",
  outline: "ring-1 ring-inset ring-line-strong text-fg-muted",
  solid: "bg-bg-inverse text-fg-inverse",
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
        mono && "font-mono text-label uppercase",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Klein label boven een kop. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("font-mono text-label uppercase text-accent-text", className)}>{children}</p>;
}

/**
 * Metagegevens onder een titel: duur, niveau, aantal lessen. Rustige rij
 * zonder kaders; het icoon draagt de betekenis, het label de inhoud.
 */
export function MetaRow({ children, className }: { children: ReactNode; className?: string }) {
  return <ul className={cn("flex flex-wrap items-center gap-x-5 gap-y-2 text-copy text-fg-muted", className)}>{children}</ul>;
}

export function MetaItem({ icon: Icon, children }: { icon?: React.ComponentType<{ className?: string }>; children: ReactNode }) {
  return (
    <li className="inline-flex items-center gap-2">
      {Icon && <Icon className="size-4 shrink-0 text-fg-subtle" aria-hidden />}
      {children}
    </li>
  );
}
