import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "inverse" | "coral";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-bg-inverse text-fg-inverse hover:opacity-85 active:opacity-75",
  secondary:
    "bg-bg-elevated text-fg ring-1 ring-inset ring-line-strong hover:bg-bg-muted dark:bg-bg-muted dark:hover:bg-ink-4",
  ghost: "text-fg-muted hover:text-fg hover:bg-bg-muted",
  inverse: "bg-bg-inverse text-fg-inverse hover:opacity-90",
  coral: "bg-coral text-white hover:opacity-90",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-sm gap-1.5",
  md: "h-11 px-5 text-[0.9375rem] gap-2",
  lg: "h-13 px-7 text-base gap-2",
};

const base =
  "inline-flex items-center justify-center rounded-full font-medium transition-all duration-200 whitespace-nowrap " +
  "disabled:pointer-events-none disabled:opacity-50 select-none";

type Shared = { variant?: Variant; size?: Size; className?: string; children: ReactNode };
type AsLink = Shared & { href: string } & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;
type AsButton = Shared & { href?: undefined } & Omit<ComponentProps<"button">, "className" | "children">;

/** The one button. Renders a Link when `href` is given. */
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
