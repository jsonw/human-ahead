import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

/**
 * Verticale en horizontale maatvoering van de publieke site. Eén ritme,
 * zodat secties overal dezelfde ademruimte hebben.
 *
 * tone bepaalt het vlak:
 *  default  het canvas zelf (standaard, het rustigst)
 *  surface  een witte band die de sectie naar voren haalt
 *  muted    iets dieper dan het canvas, voor een adempauze
 *  tint     vlakke `tile` in het onderwerppigment (zet `hueStyle` op een ouder), zonder rand op volle breedte
 *  inverse  donker, voor één accentmoment per pagina
 */
export function Section({
  children,
  className,
  id,
  width = "default",
  tone = "default",
  spacing = "default",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  width?: "default" | "wide" | "narrow";
  tone?: "default" | "surface" | "muted" | "tint" | "inverse";
  spacing?: "default" | "tight" | "flush";
}) {
  const w = { default: "max-w-6xl", wide: "max-w-7xl", narrow: "max-w-3xl" }[width];
  const t = {
    default: "",
    surface: "bg-bg-elevated",
    muted: "bg-bg-muted/70",
    tint: "bg-[var(--hue-tint,var(--bg-muted))]",
    inverse: "bg-bg-inverse text-fg-inverse",
  }[tone];
  const p = { default: "py-16 sm:py-24", tight: "py-10 sm:py-14", flush: "" }[spacing];
  return (
    <section id={id} className={cn("px-5 sm:px-8", p, t, className)}>
      <div className={cn("mx-auto", w)}>{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  className,
  size = "md",
  as: Tag = "h2",
  inverse = false,
  action,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
  size?: "md" | "lg";
  /** Paginatitels geven "h1" mee; secties blijven h2. */
  as?: "h1" | "h2";
  /** Op donkere vlakken heeft de eyebrow het lichtere accent nodig. */
  inverse?: boolean;
  /** Optionele actie rechts van de kop (bijvoorbeeld "Alles bekijken"). */
  action?: ReactNode;
}) {
  const heading = (
    <div className={cn("flex flex-col gap-3", align === "center" && "items-center text-center")}>
      {eyebrow && <Eyebrow className={inverse ? "text-fg-inverse/70" : undefined}>{eyebrow}</Eyebrow>}
      <Tag className={cn("max-w-3xl font-display font-semibold", size === "lg" ? "text-h1 sm:text-display" : "text-h2 sm:text-h1")}>{title}</Tag>
      {intro && <p className={cn("max-w-2xl text-lead", inverse ? "text-fg-inverse/70" : "text-fg-muted")}>{intro}</p>}
    </div>
  );
  if (!action) return <div className={className}>{heading}</div>;
  return (
    <div className={cn("flex flex-col gap-6 md:flex-row md:items-end md:justify-between", className)}>
      {heading}
      <div className="shrink-0">{action}</div>
    </div>
  );
}
