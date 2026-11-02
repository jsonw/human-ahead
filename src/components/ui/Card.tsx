import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Elevated surface. `interactive` adds hover lift for clickable cards. */
export function Card({
  className,
  interactive = false,
  padding = "md",
  children,
  ...rest
}: ComponentProps<"div"> & {
  interactive?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
  children: ReactNode;
}) {
  const pad = { none: "", sm: "p-4", md: "p-6", lg: "p-8" }[padding];
  return (
    <div
      className={cn(
        "rounded-lg border border-line bg-bg-elevated shadow-card",
        interactive &&
          "transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-float",
        pad,
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
