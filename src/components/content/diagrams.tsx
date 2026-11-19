import type { ReactNode } from "react";
import { AlertTriangle, ArrowRight, Eye, Hammer, Lightbulb, Target } from "lucide-react";
import { HumanIcon } from "@/components/brand/HumanIcon";
import { cn } from "@/lib/utils";

/**
 * Visual learning components. Available in every MDX file without import.
 * Each explains a mechanism visually first and in words second.
 */

/** A left-to-right flow of named stages: Search → AI answer → citation → website. */
export function ConceptDiagram({ title, steps, caption }: { title?: string; steps: Array<{ label: string; sub?: string; accent?: boolean }>; caption?: string }) {
  return (
    <figure className="surface my-8 p-5 sm:p-6">
      {title && <p className="font-mono text-label uppercase tracking-[0.14em] text-fg-subtle">{title}</p>}
      <ol data-build className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-stretch">
        {steps.map((s, i) => (
          <li key={s.label} className="flex flex-1 items-center gap-2">
            <div
              className={cn(
                "flex-1 rounded-md border px-4 py-3",
                s.accent ? "border-[var(--hue-line,var(--line-strong))] bg-[var(--hue-tint,var(--accent-soft))]" : "border-line bg-bg",
              )}
            >
              <p className={cn("text-sm font-semibold", s.accent && "text-[var(--hue-ink,var(--accent-text))]")}>{s.label}</p>
              {s.sub && <p className="mt-0.5 text-xs text-fg-subtle">{s.sub}</p>}
            </div>
            {i < steps.length - 1 && <Connector />}
          </li>
        ))}
      </ol>
      {caption && <figcaption className="mt-3 text-xs text-fg-subtle">{caption}</figcaption>}
    </figure>
  );
}

/** Verbindingslijn met pijlpunt tussen twee knopen; tekent zichzelf in de lesspeler. */
function Connector() {
  return (
    <>
      <span
        aria-hidden
        className="connector relative hidden h-px w-7 shrink-0 bg-fg-subtle/60 sm:block after:absolute after:right-0 after:top-1/2 after:size-1.5 after:-translate-y-1/2 after:rotate-45 after:border-r after:border-t after:border-fg-subtle/80"
      />
      <span className="ml-5 block h-3 w-px bg-line sm:hidden" aria-hidden />
    </>
  );
}

/** Automation steps with the six-block vocabulary. */
export function WorkflowMap({ title, nodes }: { title?: string; nodes: Array<{ kind: "trigger" | "input" | "logic" | "ai" | "action" | "output" | "exception" | "human"; label: string }> }) {
  const kinds: Record<string, { name: string; cls: string }> = {
    trigger: { name: "Trigger", cls: "border-info bg-info-soft" },
    input: { name: "Input", cls: "border-line bg-bg" },
    logic: { name: "Logica", cls: "border-line bg-bg" },
    ai: { name: "AI-stap", cls: "border-[var(--hue-line,var(--line-strong))] bg-[var(--hue-tint,var(--accent-soft))]" },
    action: { name: "Actie", cls: "border-line bg-bg" },
    output: { name: "Output", cls: "border-line bg-bg" },
    exception: { name: "Uitzondering", cls: "border-coral bg-coral-soft" },
    human: { name: "Mens", cls: "border-bg-inverse bg-bg-inverse text-fg-inverse" },
  };
  return (
    <figure className="surface my-8 overflow-x-auto p-5 sm:p-6">
      {title && <p className="font-mono text-label uppercase tracking-[0.14em] text-fg-subtle">{title}</p>}
      <ol data-build className="mt-4 flex min-w-max items-center gap-2">
        {nodes.map((n, i) => (
          <li key={i} className="flex items-center gap-2">
            <div className={cn("w-40 rounded-md border px-3 py-2.5", kinds[n.kind].cls)}>
              <p className="font-mono text-micro uppercase tracking-[0.12em] opacity-70">{kinds[n.kind].name}</p>
              <p className="mt-0.5 text-sm font-medium">{n.label}</p>
            </div>
            {i < nodes.length - 1 && (
              <span
                aria-hidden
                className="connector relative h-px w-6 shrink-0 bg-fg-subtle/60 after:absolute after:right-0 after:top-1/2 after:size-1.5 after:-translate-y-1/2 after:rotate-45 after:border-r after:border-t after:border-fg-subtle/80"
              />
            )}
          </li>
        ))}
      </ol>
    </figure>
  );
}

/** Before / after with optional metric. */
export function BeforeAfter({ before, after, beforeLabel = "Voor", afterLabel = "Na", metric }: { before: ReactNode; after: ReactNode; beforeLabel?: string; afterLabel?: string; metric?: string }) {
  return (
    <figure data-build className="my-8 grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-stretch">
      <div className="rounded-lg border border-line bg-bg-muted/60 p-5">
        <p className="font-mono text-label uppercase tracking-[0.14em] text-fg-subtle">{beforeLabel}</p>
        <div className="mt-2 text-copy leading-relaxed text-fg-muted [&>p]:m-0 [&>p]:text-copy">{before}</div>
      </div>
      <div className="hidden items-center md:flex"><ArrowRight className="size-5 text-accent-text" aria-hidden /></div>
      <div className="rounded-lg border border-accent bg-accent-soft/30 p-5">
        <p className="font-mono text-label uppercase tracking-[0.14em] text-accent-text">{afterLabel}</p>
        <div className="mt-2 text-copy leading-relaxed [&>p]:m-0 [&>p]:text-copy">{after}</div>
        {metric && <p className="mt-3 font-display text-lg font-bold text-accent-text">{metric}</p>}
      </div>
    </figure>
  );
}

/** 2×2 decision matrix (impact × effort, risk × value, …). */
type Quadrant = { title: string; items: string[] };
function MatrixCell({ q, accent }: { q: Quadrant; accent?: boolean }) {
  return (
    <div className={cn("rounded-lg border p-4", accent ? "border-accent bg-accent-soft/30" : "border-line bg-bg")}>
      <p className="text-sm font-semibold">{q.title}</p>
      <ul className="mt-2 space-y-1 text-xs text-fg-muted">
        {q.items.map((it) => <li key={it}>· {it}</li>)}
      </ul>
    </div>
  );
}

export function DecisionMatrix({ xLabel, yLabel, quadrants }: { xLabel: [string, string]; yLabel: [string, string]; quadrants: { topLeft: Quadrant; topRight: Quadrant; bottomLeft: Quadrant; bottomRight: Quadrant } }) {
  return (
    <figure className="surface my-8 p-5 sm:p-6">
      <div className="grid grid-cols-[auto_1fr] gap-3">
        <div className="flex flex-col justify-around font-mono text-micro uppercase tracking-[0.12em] text-fg-subtle [writing-mode:vertical-rl] rotate-180">
          <span>{yLabel[1]}</span>
          <span>{yLabel[0]}</span>
        </div>
        <div data-build className="grid grid-cols-2 gap-3">
          <MatrixCell q={quadrants.topLeft} accent />
          <MatrixCell q={quadrants.topRight} />
          <MatrixCell q={quadrants.bottomLeft} />
          <MatrixCell q={quadrants.bottomRight} />
        </div>
      </div>
      <div className="ml-8 mt-2 flex justify-around font-mono text-micro uppercase tracking-[0.12em] text-fg-subtle">
        <span>{xLabel[0]}</span>
        <span>{xLabel[1]}</span>
      </div>
    </figure>
  );
}

/** Side-by-side cards for comparing models, tools or approaches. */
export function ComparisonCards({ items }: { items: Array<{ title: string; sub?: string; strong: string[]; weak: string[]; verdict?: string }> }) {
  return (
    <div data-build className="my-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
      {items.map((it) => (
        <div key={it.title} className="surface flex flex-col p-5">
          <p className="font-display text-base font-semibold">{it.title}</p>
          {it.sub && <p className="text-xs text-fg-subtle">{it.sub}</p>}
          <p className="mt-3 font-mono text-micro uppercase tracking-[0.12em] text-accent-text">Sterk in</p>
          <ul className="mt-1 space-y-1 text-sm text-fg-muted">{it.strong.map((s) => <li key={s}>+ {s}</li>)}</ul>
          <p className="mt-3 font-mono text-micro uppercase tracking-[0.12em] text-coral-text">Let op</p>
          <ul className="mt-1 space-y-1 text-sm text-fg-muted">{it.weak.map((s) => <li key={s}>− {s}</li>)}</ul>
          {it.verdict && <p className="mt-auto border-t border-line pt-3 text-sm font-medium">{it.verdict}</p>}
        </div>
      ))}
    </div>
  );
}

/** One analytics concept: what it measures, what it misses, how to read it. */
export function MetricExplainer({ name, measures, misses, readAs }: { name: string; measures: string; misses: string; readAs: string }) {
  return (
    <figure className="surface my-8 p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <HumanIcon icon={Eye} tone="info" size="sm" />
        <p className="font-display text-base font-semibold">{name}</p>
      </div>
      <dl data-build className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg bg-bg p-3"><dt className="font-mono text-micro uppercase tracking-[0.12em] text-fg-subtle">Meet</dt><dd className="mt-1 text-sm">{measures}</dd></div>
        <div className="rounded-lg bg-bg p-3"><dt className="font-mono text-micro uppercase tracking-[0.12em] text-fg-subtle">Mist</dt><dd className="mt-1 text-sm">{misses}</dd></div>
        <div className="rounded-lg bg-accent-soft/30 p-3"><dt className="font-mono text-micro uppercase tracking-[0.12em] text-accent-text">Lees als</dt><dd className="mt-1 text-sm">{readAs}</dd></div>
      </dl>
    </figure>
  );
}

const businesses = {
  "studio-noord": { name: "Studio Noord", what: "Interieurontwerpstudio, vijf mensen, Rotterdam. Richt kantoren en winkels in voor het MKB en hergebruikt waar het kan bestaand meubilair." },
  "van-dijk": { name: "Van Dijk Installatie", what: "Installatiebedrijf met acht monteurs in Amersfoort. Warmtepompen, cv en elektra voor particulieren en kleine bedrijven." },
  "mira": { name: "Mira Coaching", what: "Solo-ondernemer, loopbaancoach voor dertigers die vastlopen in hun eerste leidinggevende rol. Werkt online en vanuit Utrecht." },
} as const;

/** The three fictional example businesses, used consistently across lessons and articles. */
export function ExampleBusiness({ id, children }: { id: keyof typeof businesses; children?: ReactNode }) {
  const b = businesses[id];
  return (
    <aside className="my-7 rounded-xl border border-line bg-bg-muted/50 p-5">
      <p className="font-mono text-label uppercase tracking-[0.14em] text-fg-subtle">Voorbeeld · {b.name} <span className="normal-case tracking-normal">(fictief)</span></p>
      <p className="mt-1 text-xs text-fg-subtle">{b.what}</p>
      {children && <div className="mt-3 space-y-3 text-copy leading-relaxed text-fg-muted [&>p]:m-0 [&>p]:text-copy">{children}</div>}
    </aside>
  );
}

/** Numbered hands-on action in a build-with-me lesson. */
export function BuildStep({ n, title, minutes, children }: { n: number; title: string; minutes?: number; children: ReactNode }) {
  return (
    <section className="surface my-6 p-5">
      <div className="flex items-start gap-4">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-bg-inverse font-mono text-sm font-bold text-fg-inverse">{n}</span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="inline-flex items-center gap-2 font-display text-base font-semibold"><Hammer className="size-4 text-accent-text" aria-hidden />{title}</p>
            {minutes && <span className="font-mono text-xs text-fg-subtle">± {minutes} min</span>}
          </div>
          <div className="mt-2 space-y-2.5 text-copy leading-relaxed text-fg-muted [&>ol]:mt-1 [&>p]:m-0 [&>p]:text-copy [&>ul]:mt-1">{children}</div>
        </div>
      </div>
    </section>
  );
}

/** What to notice at a given moment in a video. */
export function WatchPoint({ at, children }: { at: string; children: ReactNode }) {
  return (
    <aside className="my-5 flex gap-3 rounded-lg border border-info/40 bg-info-soft p-4">
      <HumanIcon icon={Target} tone="info" size="sm" />
      <div className="min-w-0">
        <p className="font-mono text-xs text-info-text">Let op bij {at}</p>
        <div className="mt-1 text-sm leading-relaxed text-fg-muted [&>p]:m-0 [&>p]:text-sm">{children}</div>
      </div>
    </aside>
  );
}

/** A common mistake and its correction. */
export function MistakeCard({ mistake, fix }: { mistake: string; fix: string }) {
  return (
    <figure data-build className="my-7 grid gap-3 sm:grid-cols-2">
      <div className="flex gap-3 rounded-lg border border-coral/40 bg-coral-soft p-4">
        <HumanIcon icon={AlertTriangle} tone="coral" size="sm" />
        <div><p className="font-mono text-micro uppercase tracking-[0.12em] text-coral-text">Veelgemaakte fout</p><p className="mt-1 text-sm">{mistake}</p></div>
      </div>
      <div className="flex gap-3 rounded-lg border border-accent/50 bg-accent-soft/30 p-4">
        <HumanIcon icon={Lightbulb} tone="accent" size="sm" />
        <div><p className="font-mono text-micro uppercase tracking-[0.12em] text-accent-text">Beter</p><p className="mt-1 text-sm">{fix}</p></div>
      </div>
    </figure>
  );
}

/** Short, quotable statements — the GEO "key takeaways" block. */
export function KeyTakeaways({ items }: { items: string[] }) {
  return (
    <aside className="surface my-7 p-5">
      <p className="font-mono text-label uppercase tracking-[0.14em] text-accent-text">In het kort</p>
      <ul className="mt-3 space-y-2">
        {items.map((it) => (
          <li key={it} className="flex items-start gap-2.5 text-copy leading-relaxed"><ArrowRight className="mt-1 size-4 shrink-0 text-accent-text" aria-hidden />{it}</li>
        ))}
      </ul>
    </aside>
  );
}

/** Standalone definition block, marked up for answer engines. */
export function Definition({ term, children }: { term: string; children: ReactNode }) {
  return (
    <dl className="my-7 rounded-xl border-l-2 border-accent bg-bg-muted/40 p-5">
      <dt className="font-display text-base font-semibold">{term}</dt>
      <dd className="mt-1.5 text-lead leading-relaxed [&>p]:m-0">{children}</dd>
    </dl>
  );
}

/** A quotable pull quote. */
export function PullQuote({ children, source }: { children: ReactNode; source?: string }) {
  return (
    <blockquote className="my-10 border-l-0 pl-0">
      <p className="font-display text-2xl font-semibold leading-snug sm:text-[1.75rem]">{children}</p>
      {source && <footer className="mt-2 text-sm text-fg-subtle">{source}</footer>}
    </blockquote>
  );
}
