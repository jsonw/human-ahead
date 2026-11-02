import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { CourseVisual } from "@/components/brand/CourseVisual";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/Progress";
import { CATEGORY_LABEL, LEVEL_LABEL } from "@/content/courses";
import type { Course } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Course card. Each course has its own visual identity; the card leads with
 * number, visual, title and one result. On hover the project output slides
 * in. Module and lesson counts stay secondary.
 */
export function CourseCard({ course, progress, href, className, size = "md" }: { course: Course; progress?: number; href?: string; className?: string; size?: "md" | "lg" }) {
  const target = href ?? `/courses/${course.slug}`;
  const flagship = course.flagship;

  return (
    <Link href={target} className={cn("group relative flex h-full flex-col overflow-hidden rounded-xl border bg-bg-elevated shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-float", flagship ? "border-accent/60" : "border-line", size === "lg" && "sm:col-span-2", className)}>
      <div className={cn("flex items-start justify-between gap-4 p-5", size === "lg" && "sm:p-6")}>
        <CourseVisual slug={course.slug} className={size === "lg" ? "size-24" : "size-16"} />
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-xs text-fg-subtle">{String(course.number).padStart(2, "0")}</span>
          {flagship && <Badge tone="accent"><Sparkles className="size-3" aria-hidden />Flagship</Badge>}
        </div>
      </div>
      <div className={cn("flex flex-1 flex-col px-5 pb-5", size === "lg" && "sm:px-6 sm:pb-6")}>
        <p className="text-[0.6875rem] uppercase tracking-[0.12em] text-fg-subtle">{CATEGORY_LABEL[course.category]} · {LEVEL_LABEL[course.level]}</p>
        <h3 className={cn("mt-1.5 font-bold leading-tight", size === "lg" ? "text-2xl" : "text-lg")}>{course.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-fg-muted">{course.outcome}</p>

        {typeof progress === "number" && (
          <div className="mt-3"><ProgressBar value={progress} label={`Voortgang ${course.title}`} /></div>
        )}

        <div className="relative mt-auto overflow-hidden pt-4">
          <p className="text-sm transition-all duration-300 group-hover:-translate-y-6 group-hover:opacity-0"><span className="text-fg-subtle">Je bouwt: </span><span className="font-semibold">{course.builds}</span></p>
          <p className="absolute inset-x-0 bottom-0 inline-flex translate-y-6 items-center gap-1.5 text-sm font-medium text-accent-text opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            Bekijk het eindproject<ArrowRight className="size-4" aria-hidden />
          </p>
        </div>
      </div>
    </Link>
  );
}
