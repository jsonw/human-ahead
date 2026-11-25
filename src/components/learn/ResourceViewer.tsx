"use client";

import { RotateCcw } from "lucide-react";
import { Fragment, useEffect, useMemo, useState, type ReactNode } from "react";
import { inlineRuns, parseResource, type ResourceBlock } from "@/lib/resource-markdown";
import { cn } from "@/lib/utils";

/**
 * Materiaal in de app: dezelfde inhoud als de PDF, met afvinkvakjes die
 * werken. De vinkjes blijven per kijker in deze browser staan (een gemak,
 * geen registratie), net als bij de checklists in de lessen.
 */
export function ResourceViewer({ name, src }: { name: string; src: string }) {
  const [md, setMd] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const key = `ha-resource-${name}`;

  useEffect(() => {
    let live = true;
    fetch(src)
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
      .then((t) => live && setMd(t))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, [src]);

  // De titel en de cursusregel ("*Human Ahead · Cursus …*") staan al in de paginakop.
  const blocks = useMemo(() => (md ? parseResource(md).filter((b) => !(b.t === "p" && /^\*Human Ahead ·/.test(b.text))) : []), [md]);
  // Elk afvinkvak krijgt een vast volgnummer in documentvolgorde; daarop slaan we op.
  const total = useMemo(() => blocks.reduce((n, b) => n + (b.t === "ul" ? b.items.filter((it) => it.check !== null).length : 0), 0), [blocks]);
  const [ticks, setTicks] = useState<boolean[]>([]);

  useEffect(() => {
    if (!total) return;
    let saved: boolean[] | null = null;
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? (JSON.parse(raw) as unknown) : null;
      if (Array.isArray(parsed) && parsed.length === total) saved = parsed.map(Boolean);
    } catch {
      // Opslag niet beschikbaar: begin leeg.
    }
    const initial = saved ?? Array.from({ length: total }, () => false);
    queueMicrotask(() => setTicks(initial));
  }, [key, total]);

  const toggle = (i: number) => {
    setTicks((prev) => {
      const next = prev.map((v, j) => (j === i ? !v : v));
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // Negeren: de vinkjes werken dan alleen in deze sessie.
      }
      return next;
    });
  };
  const clear = () => {
    const next = Array.from({ length: total }, () => false);
    setTicks(next);
    try {
      localStorage.removeItem(key);
    } catch {
      // Negeren.
    }
  };

  if (failed) return <p className="surface-outline p-5 text-copy text-fg-muted">Dit materiaal kon niet worden geladen. Probeer de PDF of het Word-bestand.</p>;
  if (!md) return <p className="surface-outline p-5 font-mono text-[11px] uppercase tracking-[0.08em] text-fg-subtle">Materiaal laden…</p>;

  const done = ticks.filter(Boolean).length;
  let n = 0;

  return (
    <div>
      {total > 0 && (
        <div className="sticky top-2 z-10 mb-6 flex items-center gap-3 rounded-[10px] border border-line bg-bg-elevated px-4 py-2.5">
          <span className="eyebrow">Afgevinkt</span>
          <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuenow={done} aria-valuemin={0} aria-valuemax={total} aria-label="Afgevinkt in dit materiaal">
            <div className="h-full rounded-full bg-ok transition-[width] duration-300" style={{ width: `${total ? (done / total) * 100 : 0}%` }} />
          </div>
          <span className="font-mono text-[12px] tabular-nums text-fg-muted">
            {done} / {total}
          </span>
          <button type="button" onClick={clear} disabled={done === 0} className="inline-flex h-8 items-center gap-1.5 rounded-[8px] px-2.5 text-[12px] text-fg-muted ring-1 ring-inset ring-line-strong hover:bg-bg-muted disabled:opacity-40 pointer-coarse:h-11">
            <RotateCcw className="size-3.5" aria-hidden />
            Leegmaken
          </button>
        </div>
      )}
      <article className="measure space-y-4">
        {blocks.map((b, bi) => {
          if (b.t === "ul" && b.items.some((it) => it.check !== null)) {
            return (
              <ul key={bi} className="space-y-1.5">
                {b.items.map((it, ii) => {
                  if (it.check === null) return <li key={ii} className="ml-5 list-disc text-copy text-fg-muted">{inline(it.text)}</li>;
                  const idx = n++;
                  const on = Boolean(ticks[idx]);
                  return (
                    <li key={ii}>
                      <label className="flex cursor-pointer items-start gap-3 rounded-[8px] px-2 py-1.5 hover:bg-bg-muted">
                        <input type="checkbox" checked={on} onChange={() => toggle(idx)} className="mt-1 size-4 shrink-0 accent-[var(--ok)] pointer-coarse:size-5" />
                        <span className={cn("text-copy leading-relaxed", on ? "text-fg-subtle line-through" : "text-fg")}>{inline(it.text)}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            );
          }
          return <Fragment key={bi}>{block(b)}</Fragment>;
        })}
      </article>
    </div>
  );
}

function block(b: ResourceBlock): ReactNode {
  switch (b.t) {
    case "h":
      return b.level === 1 ? null : b.level === 2 ? <h2 className="pt-4 font-display text-h3 font-semibold">{inline(b.text)}</h2> : <h3 className="pt-2 font-display text-copy font-semibold">{inline(b.text)}</h3>;
    case "p":
      return <p className="text-copy leading-relaxed text-fg-muted">{inline(b.text)}</p>;
    case "ul":
      return (
        <ul className="ml-5 list-disc space-y-1 text-copy text-fg-muted">
          {b.items.map((it, i) => (
            <li key={i}>{inline(it.text)}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="ml-5 list-decimal space-y-1 text-copy text-fg-muted">
          {b.items.map((it, i) => (
            <li key={i}>{inline(it)}</li>
          ))}
        </ol>
      );
    case "code":
      return <pre className="scroll-thin overflow-x-auto whitespace-pre-wrap rounded-[10px] border border-line bg-bg-elevated p-4 font-mono text-[13px] leading-relaxed text-fg">{b.text}</pre>;
    case "table":
      return (
        <div className="scroll-thin overflow-x-auto rounded-[10px] border border-line">
          <table className="w-full border-collapse text-[14px]">
            <thead>
              <tr>
                {b.rows[0]?.map((c, i) => (
                  <th key={i} className="border-b border-line bg-bg-muted px-3 py-2 text-left font-medium text-fg">
                    {inline(c)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.slice(1).map((r, ri) => (
                <tr key={ri} className="border-b border-line last:border-0">
                  {r.map((c, ci) => (
                    <td key={ci} className="px-3 py-2 align-top text-fg-muted">
                      {inline(c)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "hr":
      return <hr className="border-line" />;
    case "quote":
      return <blockquote className="border-l-2 border-edge pl-4 text-copy italic text-fg">{inline(b.text)}</blockquote>;
  }
}

function inline(s: string): ReactNode {
  return inlineRuns(s).map((r, i) => {
    switch (r.kind) {
      case "strong":
        return <strong key={i} className="font-semibold text-fg">{r.text}</strong>;
      case "em":
        return <em key={i}>{r.text}</em>;
      case "code":
        return <code key={i} className="rounded bg-bg-muted px-1 font-mono text-[0.9em]">{r.text}</code>;
      case "fill":
        return <span key={i} className="mx-1 inline-block w-40 translate-y-[3px] border-b border-line-strong" aria-label="invulruimte" role="img" />;
      default:
        return <Fragment key={i}>{r.text}</Fragment>;
    }
  });
}
