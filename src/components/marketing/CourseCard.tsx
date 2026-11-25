import Link from "next/link";
import { ArrowRight, BookOpen, Clock, Sparkles } from "lucide-react";
import { MiniScene } from "@/components/brand/MiniScene";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/Progress";
import { CATEGORY_LABEL, LEVEL_LABEL, lessonCount, hoursLabel } from "@/content/courses";
import { courseStyle } from "@/content/hues";
import { courseMini } from "@/content/mini-scenes";
import type { Course } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Cursuskaart (bord 1g): een `tile` in het cursuspigment bovenin met de
 * mini-scène van de cursus, meta in mono, titel in `text-h3`. Wat je bouwt
 * staat permanent in beeld — dat is het koopargument en mag niet achter een
 * hover verdwijnen, al was het maar omdat hover op een telefoon niet bestaat.
 * Geen schaduw of translate op hover: alleen de haarlijn wordt sterker.
 */
export function CourseCard({
  course,
  progress,
  href,
  className,
  size = "md",
  cta,
}: {
  course: Course;
  /** Tekst van de actieknop; standaard volgt hij uit de voortgang. */
  cta?: string;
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
        "surface group flex h-full flex-col overflow-hidden p-3 transition-colors hover:border-line-strong",
        course.flagship && "border-line-strong",
        large && "sm:col-span-2 sm:flex-row",
        className,
      )}
    >
      <div className={cn("tile flex items-start justify-between gap-4 p-4", large && "sm:w-60 sm:shrink-0 sm:flex-col sm:justify-start sm:p-5")}>
        <MiniScene items={courseMini(course.slug)} className={large ? "w-40" : "w-28"} />
        <div className={cn("flex items-center gap-1.5", large && "sm:mt-auto")}>
          <span className="font-mono text-label uppercase tracking-[0.08em] text-fg-subtle">{String(course.number).padStart(2, "0")}</span>
          {course.flagship && (
            <Badge tone="neutral">
              <Sparkles className="size-3" aria-hidden />
              Flagship
            </Badge>
          )}
        </div>
      </div>

      <div className={cn("flex flex-1 flex-col px-3 pb-2 pt-4", large && "sm:px-5 sm:py-3")}>
        <p className="font-mono text-[11px] uppercase tracking-[0.08em]">
          <span className="text-[var(--hue-ink)]">{CATEGORY_LABEL[course.category]}</span>
          <span className="text-fg-subtle"> · {LEVEL_LABEL[course.level]}</span>
        </p>
        <h3 className={cn("mt-2 font-display font-semibold", large ? "text-h2" : "text-h3")}>{course.title}</h3>
        <p className="mt-2 text-copy text-fg-muted">{course.outcome}</p>

        {typeof progress === "number" && (
          <div className="mt-4">
            <div className="mb-1.5 flex items-center justify-between font-mono text-label uppercase tracking-[0.08em]">
              <span className="text-fg-subtle">Voortgang</span>
              <span className="tabular-nums">{progress}%</span>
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
            <span className="flex items-center gap-4 font-mono text-label uppercase tracking-[0.08em] text-fg-subtle">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="size-3.5" aria-hidden />
                {lessonCount(course)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-3.5" aria-hidden />
                {hoursLabel(course)}
              </span>
            </span>
          </div>
          {/* Eén duidelijke actie per kaart: de cursus in (de hele kaart is de link). */}
          <span className="mt-3 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-[10px] bg-bg-inverse px-4 text-[14px] font-medium text-fg-inverse transition-opacity group-hover:opacity-[0.88]">
            {cta ?? (typeof progress === "number" ? (progress === 0 ? "Start de cursus" : progress >= 100 ? "Bekijk je cursus" : "Ga verder") : "Bekijk lessen en begin gratis")}
            <ArrowRight className="size-4" aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}
