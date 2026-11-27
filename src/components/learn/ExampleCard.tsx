import { AlertTriangle, Check, Circle, Info, X } from "lucide-react";
import type { SceneDef, StepDef, StepExample } from "@/engine/types";
import { cn } from "@/lib/utils";

/**
 * Voorbeeldkaart naast het model: één concreet voorbeeld bij de stap, als data (StepDef.example).
 * Zes vormen, één stijl: gesprek, vergelijking, document, lijst, tabel en notitie. Alles op tokens.
 * De regels verschijnen kort na elkaar (met minder beweging: meteen), zodat het oog meeleest.
 *
 * Zonder eigen voorbeeld leidt `exampleFor` er een af: de samenvattingsstap toont de route van de
 * les, een stap met een callout toont die callout (en het paneel herhaalt hem dan niet).
 */

type Tone = "ok" | "warn" | "error" | "info" | "todo";

const TONE_ICON: Record<Tone, { icon: typeof Check; cls: string; label: string }> = {
  ok: { icon: Check, cls: "text-ok-text", label: "goed" },
  warn: { icon: AlertTriangle, cls: "text-warn-text", label: "let op" },
  error: { icon: X, cls: "text-error-text", label: "fout" },
  info: { icon: Info, cls: "text-info-text", label: "info" },
  todo: { icon: Circle, cls: "text-fg-subtle", label: "nog te doen" },
};

function Mark({ tone, className }: { tone: Tone; className?: string }) {
  const t = TONE_ICON[tone];
  const Icon = t.icon;
  return <Icon className={cn("size-4 shrink-0", t.cls, className)} aria-label={t.label} />;
}

/** Vertraging per regel voor de rustige opbouw (CSS .example-in). */
const d = (i: number) => ({ ["--in" as string]: `${Math.min(i, 8) * 90}ms` });

const ROLE: Record<string, { cls: string; label?: string }> = {
  user: { cls: "bg-bg-muted ring-line" },
  ai: { cls: "bg-bg-elevated ring-line-lavender", label: "AI" },
  customer: { cls: "bg-bg-elevated ring-line-sky" },
  team: { cls: "bg-bg-elevated ring-line-mint" },
  system: { cls: "bg-bg" },
};

export function ExampleCard({ example }: { example: StepExample }) {
  return (
    <section className="rounded-[12px] border border-line bg-bg-elevated p-4" data-example={example.kind}>
      <header className="mb-3">
        <h3 className="font-display text-[16px] font-semibold leading-snug text-fg">{example.title}</h3>
      </header>
      <Body example={example} />
      {example.takeaway && (
        <p className="example-in mt-3 border-t border-line pt-3 text-[14px] leading-snug text-fg" style={d(9)}>
          <span className="font-semibold">Zie je het? </span>
          {example.takeaway}
        </p>
      )}
    </section>
  );
}

function Body({ example: ex }: { example: StepExample }) {
  switch (ex.kind) {
    case "chat":
      return (
        <ol className="space-y-2.5">
          {ex.messages.map((m, i) => {
            const role = ROLE[m.role] ?? ROLE.user;
            return (
              <li key={i} className="example-in" style={d(i)}>
                <p className="mb-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-muted">{m.who}</p>
                <div className={cn("flex items-start gap-2 rounded-[10px] px-3 py-2 text-[14px] leading-snug text-fg ring-1 ring-inset", role.cls, m.role === "system" && "border border-dashed border-line-strong ring-0")}>
                  <p className="min-w-0 flex-1 whitespace-pre-line">{m.text}</p>
                  {m.mark && <Mark tone={m.mark} className="mt-0.5" />}
                </div>
                {m.note && <p className="mt-1 text-[12.5px] leading-snug text-fg-muted">{m.note}</p>}
              </li>
            );
          })}
        </ol>
      );
    case "compare": {
      const side = (s: typeof ex.a, i: number) => (
        <div
          key={s.label}
          className={cn("example-in rounded-[10px] p-3 ring-1 ring-inset", s.tone === "weak" ? "bg-warn-soft ring-warn" : s.tone === "strong" ? "bg-ok-soft ring-ok" : "bg-bg ring-line")}
          style={d(i * 2)}
        >
          <p className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-muted">
            {s.tone === "weak" && <Mark tone="warn" className="size-3.5" />}
            {s.tone === "strong" && <Mark tone="ok" className="size-3.5" />}
            {s.label}
          </p>
          <ul className="mt-1.5 space-y-1 text-[14px] leading-snug text-fg">
            {s.lines.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      );
      return <div className="grid gap-2 @md:grid-cols-2">{[side(ex.a, 0), side(ex.b, 1)]}</div>;
    }
    case "doc":
      return (
        <div className="overflow-hidden rounded-[10px] bg-bg ring-1 ring-inset ring-line">
          {ex.name && <p className="border-b border-line px-3 py-1.5 font-mono text-[11px] text-fg-muted">{ex.name}</p>}
          <ol className="space-y-0.5 px-3 py-2.5 text-[14px] leading-snug text-fg">
            {ex.lines.map((l, i) => {
              const on = ex.highlight.includes(i);
              return (
                <li key={i} className={cn("example-in -mx-1.5 rounded-[6px] px-1.5 py-0.5 whitespace-pre-line", on && "bg-tint-lemon ring-1 ring-inset ring-line-lemon")} style={d(i)}>
                  {l}
                </li>
              );
            })}
          </ol>
          {ex.note && <p className="example-in border-t border-line px-3 py-2 text-[13px] leading-snug text-fg-muted" style={d(ex.lines.length)}>{ex.note}</p>}
        </div>
      );
    case "list": {
      const Tag = ex.numbered ? "ol" : "ul";
      return (
        <Tag className="space-y-1.5">
          {ex.items.map((it, i) => (
            <li key={i} className="example-in flex items-start gap-2.5 rounded-[10px] bg-bg px-3 py-2 ring-1 ring-inset ring-line" style={d(i)}>
              {ex.numbered ? (
                <span className="mt-px grid size-5 shrink-0 place-items-center rounded-full bg-bg-muted font-mono text-[11px] text-fg" aria-hidden>
                  {i + 1}
                </span>
              ) : it.state ? (
                <Mark tone={it.state} className="mt-0.5" />
              ) : (
                <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-fg-subtle" aria-hidden />
              )}
              <div className="min-w-0 flex-1">
                <p className="text-[14px] leading-snug text-fg">{it.text}</p>
                {it.note && <p className="mt-0.5 text-[12.5px] leading-snug text-fg-muted">{it.note}</p>}
              </div>
              {ex.numbered && it.state && <Mark tone={it.state} className="mt-0.5" />}
            </li>
          ))}
        </Tag>
      );
    }
    case "table":
      return (
        <div className="overflow-x-auto rounded-[10px] ring-1 ring-inset ring-line">
          <table className="w-full border-collapse text-left text-[13.5px] leading-snug">
            {ex.head && (
              <thead>
                <tr className="bg-bg-muted">
                  {ex.head.map((h) => (
                    <th key={h} scope="col" className="px-3 py-2 font-mono text-[10.5px] font-normal uppercase tracking-[0.06em] text-fg-muted">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {ex.rows.map((r, i) => (
                <tr key={i} className="example-in border-t border-line bg-bg first:border-t-0" style={d(i)}>
                  {r.map((c, j) =>
                    j === 0 ? (
                      <th key={j} scope="row" className="px-3 py-2 font-semibold text-fg">
                        {c}
                      </th>
                    ) : (
                      <td key={j} className="px-3 py-2 text-fg">
                        {c}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "note":
      return <p className="example-in rounded-[10px] bg-info-soft px-3.5 py-3 text-[14.5px] leading-[1.5] text-fg">{ex.text}</p>;
  }
}

/**
 * Het voorbeeld van een stap: het eigen voorbeeld, anders een afgeleid voorbeeld.
 * `fromCallout` zegt of de callout van de stap in de kaart staat (dan toont het paneel hem niet).
 */
export function exampleFor(scene: SceneDef, step: StepDef): { example: StepExample; fromCallout: boolean } | null {
  if (step.example) return { example: step.example, fromCallout: false };
  if (step.badge === "samenvatting") {
    const route = scene.steps.filter((s) => s !== step && s.badge !== "check" && s.badge !== "samenvatting");
    if (route.length < 2) return null;
    return {
      fromCallout: false,
      example: {
        kind: "list",
        title: "De les in één oogopslag",
        numbered: true,
        items: route.slice(0, 8).map((s) => ({ text: s.short ?? s.title, state: "ok" as const })),
      },
    };
  }
  if (step.callout) return { fromCallout: true, example: { kind: "note", title: step.callout.title, text: step.callout.body } };
  return null;
}
