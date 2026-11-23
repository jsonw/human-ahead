import { cn } from "@/lib/utils";

function clamp(value: number) {
  return Math.min(100, Math.max(0, Math.round(value)));
}

export function ProgressBar({
  value,
  label,
  className,
  tone = "accent",
}: {
  value: number;
  label?: string;
  className?: string;
  tone?: "accent" | "info" | "coral";
}) {
  const safe = clamp(value);
  const fill = { accent: "bg-accent", info: "bg-info", coral: "bg-error" }[tone];
  return (
    <div
      role="progressbar"
      aria-valuenow={safe}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label ?? `${safe} procent`}
      className={cn("h-1.5 w-full overflow-hidden rounded-full bg-bg-muted", className)}
    >
      <div className={cn("h-full rounded-full transition-[width] duration-500 ease-out", fill)} style={{ width: `${safe}%` }} />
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
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--bg-muted)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--accent)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-[stroke-dashoffset] duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        {children ?? <span className="font-display text-sm font-bold">{safe}%</span>}
      </div>
    </div>
  );
}
