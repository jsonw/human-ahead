import { CourseVisual } from "@/components/brand/CourseVisual";
import { Reveal } from "@/components/ui/Reveal";
import { publishedCourses } from "@/content/courses";

/** The nine business assets a member walks away with, as a staggered grid of cards. */
export function AssetStack() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {publishedCourses.map((c, i) => (
        <Reveal key={c.slug} delay={i * 50} distance={16}>
          <div className="flex items-center gap-4 rounded-lg border border-line bg-bg-elevated p-4 shadow-card transition-transform duration-300 hover:-translate-y-0.5">
            <CourseVisual slug={c.slug} className="size-12 shrink-0" />
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-semibold">{c.builds}</p>
              <p className="truncate text-xs text-fg-subtle">Cursus {String(c.number).padStart(2, "0")}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
