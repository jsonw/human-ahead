import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Sparkles } from "lucide-react";
import { CourseVisual } from "@/components/brand/CourseVisual";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/Progress";
import { CATEGORY_LABEL, LEVEL_LABEL, lessonCount } from "@/content/courses";
import { courseStyle } from "@/content/hues";
import type { Course } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Cursuskaart. Elke cursus heeft een eigen beeldmerk; de kaart leidt met
 * nummer, beeld, titel en één uitkomst. Wat je bouwt staat permanent in
 * beeld — dat is het koopargument en mag niet achter een hover verdwijnen,
 * al was het maar omdat hover op een telefoon niet bestaat.
 */
export function CourseCard({
  course,
  progress,
  href,
  className,
  size = "md",
}: {
  course: Course;
  progress?: number;
  href?: string;
  className?: string;
  size?: "md" | "lg";
}) {
  const target = href ?? `/courses/${course.slug}`;
  const large = size === "lg";

  return (
    <Link
      href={target}
      style={courseStyle(course.slug)}
      className={cn(
        "surface group flex h-full flex-col overflow-hidden transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-raised motion-reduce:hover:translate-y-0",
        course.flagship && "ring-1 ring-accent/40",
        large && "sm:col-span-2 sm:flex-row",
        className,
      )}
    >
      <div className={cn("flex items-start justify-between gap-4 bg-[var(--hue-tint)] p-5", large && "sm:w-56 sm:shrink-0 sm:flex-col sm:justify-start sm:p-6")}>
        <CourseVisual slug={course.slug} className={large ? "size-20" : "size-14"} />
        <div className={cn("flex items-center gap-1.5", large && "sm:mt-auto")}>
          <span className="font-mono text-copy text-fg-subtle">{String(course.number).padStart(2, "0")}</span>
          {course.flagship && (
            <Badge tone="accent">
              <Sparkles className="size-3" aria-hidden />
              Flagship
            </Badge>
          )}
        </div>
      </div>

      <div className={cn("flex flex-1 flex-col px-5 pb-5", large && "sm:px-6 sm:py-6 sm:pl-0")}>
        <p className="font-mono text-label uppercase">
          <span className="text-[var(--hue-ink)]">{CATEGORY_LABEL[course.category]}</span>
          <span className="text-fg-subtle"> · {LEVEL_LABEL[course.level]}</span>
        </p>
        <h3 className={cn("mt-2 font-bold leading-tight", large ? "text-h2" : "text-h3")}>{course.title}</h3>
        <p className="mt-2 text-copy text-fg-muted">{course.outcome}</p>

        {typeof progress === "number" && (
          <div className="mt-4">
            <div className="mb-1.5 flex items-center justify-between text-copy">
              <span className="text-fg-subtle">Voortgang</span>
              <span className="font-medium tabular-nums">{progress}%</span>
            </div>
            <ProgressBar value={progress} label={`Voortgang ${course.title}`} />
          </div>
        )}

        <div className="mt-auto pt-5">
          <p className="text-copy">
            <span className="text-fg-subtle">Je bouwt: </span>
            <span className="font-semibold">{course.builds}</span>
          </p>
          <div className="mt-3 flex items-center justify-between gap-4 border-t border-line pt-3">
            <span className="flex items-center gap-4 text-copy text-fg-subtle">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="size-3.5" aria-hidden />
                {lessonCount(course)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-3.5" aria-hidden />
                {course.hours}
              </span>
            </span>
            <ArrowRight className="size-4 shrink-0 text-fg-subtle transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[var(--hue-ink)] motion-reduce:group-hover:translate-x-0" aria-hidden />
          </div>
        </div>
      </div>
    </Link>
  );
}
