import { Skeleton, SkeletonText } from "@/components/ui/Nav";

/**
 * Laadtoestand voor de hele leeromgeving. Geen spinner maar de vorm van de
 * pagina die eraan komt: kop, één groot blok, twee kolommen. Zo weet je waar
 * je bent voordat de inhoud er is, en springt de layout niet.
 */
export default function AppLoading() {
  return (
    <div className="space-y-8" role="status" aria-live="polite">
      <span className="sr-only">Bezig met laden</span>

      <div>
        <Skeleton className="h-9 w-64" />
        <Skeleton className="mt-3 h-4 w-80" />
      </div>

      <div className="surface p-6 sm:p-7">
        <div className="flex items-center gap-6">
          <Skeleton className="hidden size-[76px] rounded-full sm:block" />
          <div className="min-w-0 flex-1">
            <Skeleton className="h-3 w-24" />
            <Skeleton className="mt-3 h-7 w-3/4" />
            <Skeleton className="mt-3 h-4 w-1/2" />
            <Skeleton className="mt-5 h-11 w-40 rounded-full" />
          </div>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="surface p-6">
          <Skeleton className="h-3 w-32" />
          <Skeleton className="mt-3 h-5 w-2/3" />
          <SkeletonText className="mt-5" lines={4} />
        </div>
        <div className="surface p-6">
          <div className="flex items-center gap-4">
            <Skeleton className="size-[60px] rounded-full" />
            <div className="flex-1">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="mt-2 h-5 w-32" />
            </div>
          </div>
          <SkeletonText className="mt-6" lines={3} />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="surface-outline flex items-center gap-4 p-4">
            <Skeleton className="size-12 shrink-0 rounded-lg" />
            <div className="min-w-0 flex-1">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="mt-2 h-3 w-2/3" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
