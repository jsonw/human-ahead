import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * De enige knop. Pill-vorm is het merkkenmerk; de hiërarchie zit in vulling:
 * zwart = primair, omlijnd = secundair, kaal = tertiair. Eén primaire knop
 * per scherm of sectie.
 */
type Variant = "primary" | "secondary" | "ghost" | "inverse" | "coral";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-bg-inverse text-fg-inverse shadow-pop hover:opacity-85 active:translate-x-px active:translate-y-px active:shadow-none",
  secondary: "bg-bg-elevated text-fg ring-1 ring-inset ring-line-strong hover:bg-bg-muted active:bg-bg-muted",
  ghost: "text-fg-muted hover:bg-bg-muted hover:text-fg active:bg-bg-muted",
  // Voor gebruik óp een donker vlak: licht vlak, donkere tekst.
  inverse: "bg-bg text-fg hover:opacity-90 active:opacity-80",
  coral: "bg-coral text-white hover:opacity-90 active:opacity-80",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-copy gap-1.5",
  md: "h-11 px-5 text-copy gap-2",
  lg: "h-13 px-7 text-base gap-2",
};

const base =
  "inline-flex items-center justify-center rounded-full font-medium select-none whitespace-nowrap " +
  "transition-[background-color,opacity,box-shadow] duration-200 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent " +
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
