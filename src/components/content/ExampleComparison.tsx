import type { ReactNode } from "react";

/** Before / after side by side. */
export function ExampleComparison({
  beforeLabel = "Zwak",
  afterLabel = "Sterk",
  before,
  after,
}: {
  beforeLabel?: string;
  afterLabel?: string;
  before: ReactNode;
  after: ReactNode;
}) {
  return (
    <div className="my-8 grid gap-4 md:grid-cols-2">
      <div className="rounded-lg border border-error/40 bg-error-soft/60 p-5">
        <p className="font-mono text-label uppercase tracking-[0.16em] text-error-text">{beforeLabel}</p>
        <div className="mt-2.5 text-copy leading-relaxed text-fg-muted [&>p]:m-0 [&>p]:text-copy">{before}</div>
      </div>
      <div className="rounded-lg border border-accent/50 bg-accent-soft/40 p-5">
        <p className="font-mono text-label uppercase tracking-[0.16em] text-accent-text">{afterLabel}</p>
        <div className="mt-2.5 text-copy leading-relaxed text-fg-muted [&>p]:m-0 [&>p]:text-copy">{after}</div>
      </div>
    </div>
  );
}
