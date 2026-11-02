import { Skeleton, SkeletonText } from "@/components/ui/Nav";

/**
 * Laadtoestand van de lespagina. Dezelfde drie kolommen als de les zelf,
 * zodat de leesregel niet verspringt zodra de tekst binnenkomt.
 */
export default function LessonLoading() {
  return (
    <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[15rem_minmax(0,1fr)_15rem]" role="status" aria-live="polite">
      <span className="sr-only">Les wordt geladen</span>

      <div className="hidden lg:block">
        <Skeleton className="h-4 w-40" />
        <div className="mt-6 space-y-5">
          {[0, 1, 2].map((m) => (
            <div key={m}>
              <Skeleton className="h-2.5 w-20" />
              <Skeleton className="mt-2 h-3.5 w-32" />
              <div className="mt-3 space-y-2">
                {[0, 1, 2].map((l) => (
                  <Skeleton key={l} className="h-3 w-full" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="min-w-0">
        <Skeleton className="h-3.5 w-72" />
        <Skeleton className="mt-6 h-10 w-5/6" />
        <Skeleton className="mt-3 h-10 w-2/3" />
        <div className="mt-5 flex gap-4">
          <Skeleton className="h-5 w-24 rounded-full" />
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-5 w-16" />
        </div>
        <SkeletonText className="measure mt-8" lines={3} />
        <div className="measure mt-10 space-y-8">
          {[0, 1, 2].map((i) => (
            <div key={i}>
              <Skeleton className="h-6 w-1/3" />
              <SkeletonText className="mt-4" lines={5} />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 space-y-5 xl:mt-0">
        <div className="surface-quiet p-4">
          <div className="flex items-center gap-3.5">
            <Skeleton className="size-[52px] rounded-full" />
            <div className="flex-1">
              <Skeleton className="h-2.5 w-16" />
              <Skeleton className="mt-2 h-3.5 w-24" />
            </div>
          </div>
        </div>
        <div className="surface-quiet p-4">
          <Skeleton className="h-2.5 w-20" />
          <SkeletonText className="mt-3" lines={3} />
        </div>
      </div>
    </div>
  );
}
