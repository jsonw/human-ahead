import type { ComponentProps, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The one grouping primitive. Four weights, lightest first — pick the
 * lightest that still reads as a group:
 *
 *  plain    geen surface; alleen padding. Voor blokken die al door
 *           witruimte of een kop gegroepeerd zijn.
 *  quiet    ingedrukt vlak op het canvas (bg-muted). Voor terzijdes.
 *  outline  wit met haarlijn. Voor lijsten en tabellen.
 *  card     wit met minimale schaduw. De standaard.
 *  raised   wit met gewicht. Alleen voor wat echt boven de pagina zweeft.
 */
export type CardVariant = "plain" | "quiet" | "outline" | "card" | "raised";
export type CardPadding = "none" | "sm" | "md" | "lg";

const variants: Record<CardVariant, string> = {
  plain: "",
  quiet: "surface-quiet",
  outline: "surface-outline",
  card: "surface",
  raised: "surface-raised",
};

/** Eén paddingschaal; geen p-3/p-5/p-7 meer door elkaar. */
const paddings: Record<CardPadding, string> = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

type Props<T extends ElementType> = {
  as?: T;
  variant?: CardVariant;
  padding?: CardPadding;
  /** Hover-lift voor aanklikbare kaarten. */
  interactive?: boolean;
  /** Accentrand voor de aanbevolen of actieve kaart. */
  highlighted?: boolean;
  className?: string;
  children: ReactNode;
};

export function Card<T extends ElementType = "div">({
  as,
  variant = "card",
  padding = "md",
  interactive = false,
  highlighted = false,
  className,
  children,
  ...rest
}: Props<T> & Omit<ComponentProps<T>, keyof Props<T>>) {
  const Tag = (as ?? "div") as ElementType;
  return (
    <Tag
      className={cn(
        variants[variant],
        paddings[padding],
        highlighted && "ring-1 ring-accent",
        interactive && "transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-raised motion-reduce:hover:translate-y-0",
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
