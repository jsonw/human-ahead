import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Human Ahead wordmark.
 *
 * The device is the forward stroke inside the "A" of Ahead: a small arrow
 * cut from the letter. It is drawn, not an image, so it follows
 * currentColor and stays crisp at any size — favicon to certificate.
 */
export function Mark({ className, size = 28 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden
      className={cn("shrink-0", className)}
      fill="none"
    >
      <rect width="32" height="32" rx="8" fill="currentColor" />
      {/* Forward-leaning A with an arrow notch */}
      <path d="M9 24 L15.5 8 L22 24" stroke="var(--bg)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12.6 18.5 H19.4" stroke="var(--bg)" strokeWidth="3" strokeLinecap="round" />
      <path d="M22.5 13 L26 16 L22.5 19" stroke="var(--accent)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Logo({
  className,
  compact = false,
  href = "/",
}: {
  className?: string;
  compact?: boolean;
  href?: string;
}) {
  return (
    <Link href={href} aria-label="Human Ahead, naar de startpagina" className={cn("group inline-flex items-center gap-2.5 text-fg", className)}>
      <Mark className="transition-transform duration-300 group-hover:translate-x-0.5" />
      {!compact && (
        <span className="font-display text-[1.125rem] font-semibold tracking-tight">
          Human<span className="text-fg-subtle"> </span>
          <span className="font-bold">Ahead</span>
        </span>
      )}
    </Link>
  );
}
