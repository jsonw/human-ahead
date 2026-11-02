import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * The Human Ahead icon language: one Lucide glyph (1.75 stroke, rounded
 * joins) inside a soft tile with a brand-coloured ground. Three tones map to
 * the three accents; `directional` adds the small forward notch that echoes
 * the wordmark. Use this instead of dropping bare Lucide icons into boxes.
 */
type Tone = "accent" | "info" | "coral" | "neutral" | "inverse";
type Size = "sm" | "md" | "lg";

const tones: Record<Tone, string> = {
  accent: "bg-accent-soft text-accent-text",
  info: "bg-info-soft text-info-text",
  coral: "bg-coral-soft text-coral-text",
  neutral: "bg-bg-muted text-fg",
  inverse: "bg-bg-inverse text-fg-inverse",
};

const sizes: Record<Size, { box: string; icon: string }> = {
  sm: { box: "size-8 rounded-md", icon: "size-4" },
  md: { box: "size-10 rounded-md", icon: "size-5" },
  lg: { box: "size-12 rounded-lg", icon: "size-6" },
};

export function HumanIcon({ icon: Icon, tone = "accent", size = "md", directional = false, className, label }: { icon: LucideIcon; tone?: Tone; size?: Size; directional?: boolean; className?: string; label?: string }) {
  return (
    <span className={cn("relative inline-grid shrink-0 place-items-center transition-transform duration-300 group-hover:translate-x-0.5", tones[tone], sizes[size].box, className)} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <Icon className={sizes[size].icon} strokeWidth={1.75} absoluteStrokeWidth={false} />
      {directional && <span aria-hidden className="absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full border-2 border-bg-elevated bg-accent" />}
    </span>
  );
}
