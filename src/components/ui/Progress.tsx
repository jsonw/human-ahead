import { cn } from "@/lib/utils";

/**
 * Voortgang (bord 2b): ring en balk in de inkt van het cursuspigment
 * (`--hue-ink`, gezet door `courseStyle`), op het spoor `--line`. Zonder
 * cursus valt de inkt terug op `--edge`. Balk 3 px, ring 5 px, percentage
 * in mono in het midden.
 */
function clamp(value: number) {
  return Math.min(100, Math.max(0, Math.round(value)));
}

const INK = "var(--hue-ink, var(--edge))";

export function ProgressBar({
  value,
  label,
  className,
  tone = "accent",
}: {
  value: number;
  label?: string;
  className?: string;
  /** `coral`/`error` voor een waarde die een probleem is; anders de cursusinkt. */
  tone?: "accent" | "info" | "coral" | "error";
}) {
  const safe = clamp(value);
  const fill = tone === "coral" || tone === "error" ? "var(--error)" : tone === "info" ? "var(--info)" : INK;
  return (
    <div
      role="progressbar"
      aria-valuenow={safe}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? `${safe} procent`}
      className={cn("h-[3px] w-full overflow-hidden rounded-full bg-line", className)}
    >
      <div className="h-full rounded-full transition-[width] duration-500 ease-out" style={{ width: `${safe}%`, backgroundColor: fill }} />
    </div>
  );
}

export function ProgressRing({
  value,
  size = 56,
  stroke = 5,
  label,
  className,
  children,
}: {
  value: number;
  size?: number;
  stroke?: number;
  label?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const safe = clamp(value);
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safe / 100) * circumference;

  return (
    <div
      role="progressbar"
      aria-valuenow={safe}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? `${safe} procent`}
      className={cn("relative inline-grid place-items-center", className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--line)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={INK}
          strokeWidth={stroke}
          strokeLinecap="butt"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-[stroke-dashoffset] duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        {children ?? <span className="font-mono text-[12px] font-medium tabular-nums">{safe}%</span>}
      </div>
    </div>
  );
}
