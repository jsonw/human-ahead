import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * De enige knop. Radius 10, geen pill, geen schaduw. De hiërarchie zit in
 * de vulling: inkt = primair, omlijnd = secundair, kaal = tertiair, rood =
 * gevaar. Eén primaire knop per scherm of sectie. Maten 36, 44 en 52 px.
 */
type Variant = "primary" | "secondary" | "ghost" | "inverse" | "danger" | "coral";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-bg-inverse text-fg-inverse hover:opacity-[0.88]",
  // Tweede actie in lavendel (feedback 02-12-2026: "waarom is alles grijs"); de hoofdactie blijft inkt.
  secondary: "bg-tint-lavender text-ink-lavender hover:bg-[var(--mat-lavender-left)]",
  ghost: "text-fg-muted hover:bg-bg-muted hover:text-fg",
  // Voor gebruik óp een donker vlak: licht vlak, donkere tekst.
  inverse: "bg-bg text-fg hover:opacity-90",
  danger: "bg-error text-fg-inverse hover:opacity-90",
  /** Oude naam; zelfde als danger. */
  coral: "bg-error text-fg-inverse hover:opacity-90",
};

const sizes: Record<Size, string> = {
  // Feedback 28-11-2026: kleinere knoppen; op een touchscherm blijven ze 44 px hoog.
  sm: "h-9 px-3.5 text-ui gap-1.5 pointer-coarse:h-11",
  md: "h-10 px-4 text-ui gap-2 pointer-coarse:h-11",
  lg: "h-11 px-5 text-copy gap-2",
};

const base =
  "inline-flex items-center justify-center rounded-[10px] font-medium select-none whitespace-nowrap " +
  "transition-[background-color,opacity] duration-150 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge " +
  "disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45";

type Shared = { variant?: Variant; size?: Size; className?: string; children: ReactNode };
type AsLink = Shared & { href: string } & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;
type AsButton = Shared & { href?: undefined } & Omit<ComponentProps<"button">, "className" | "children">;

export function Button(props: AsLink | AsButton) {
  const { variant = "primary", size = "md", className, children, ...rest } = props;
  const classes = cn(base, variants[variant], sizes[size], className);

  if ("href" in props && props.href !== undefined) {
    const { href, ...linkRest } = rest as AsLink;
    return (
      <Link href={href} className={classes} {...linkRest}>
        {children}
      </Link>
    );
  }

  const buttonRest = rest as ComponentProps<"button">;
  return (
    <button type={buttonRest.type ?? "button"} className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
