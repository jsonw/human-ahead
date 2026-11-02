import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

/** Consistent horizontal and vertical rhythm for marketing pages. */
export function Section({
  children,
  className,
  id,
  width = "default",
  tone = "default",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  width?: "default" | "wide" | "narrow";
  tone?: "default" | "muted" | "inverse";
}) {
  const w = { default: "max-w-6xl", wide: "max-w-7xl", narrow: "max-w-3xl" }[width];
  const t = {
    default: "",
    muted: "bg-bg-muted/60",
    inverse: "bg-bg-inverse text-fg-inverse",
  }[tone];
  return (
    <section id={id} className={cn("px-5 py-20 sm:px-8 sm:py-28", t, className)}>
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
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
  size?: "md" | "lg";
  /** Page titles pass "h1"; everything else stays h2. */
  as?: "h1" | "h2";
  /** On dark surfaces the eyebrow needs the brighter accent for contrast. */
  inverse?: boolean;
}) {
  return (
    <div className={cn("flex flex-col gap-4", align === "center" && "items-center text-center", className)}>
      {eyebrow && <Eyebrow className={inverse ? "text-accent-bright" : undefined}>{eyebrow}</Eyebrow>}
      <Tag
        className={cn(
          "max-w-3xl font-bold leading-[1.05]",
          size === "lg" ? "text-4xl sm:text-5xl md:text-6xl" : "text-3xl sm:text-4xl md:text-[2.75rem]",
        )}
      >
        {title}
      </Tag>
      {intro && <p className="max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg">{intro}</p>}
    </div>
  );
}
