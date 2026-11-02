"use client";

import { Children, isValidElement, useState, type ReactNode } from "react";
import { Bookmark, Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

/** Flattens MDX children (strings, fragments, <p>s) to plain prompt text. */
function toText(node: ReactNode): string {
  return Children.toArray(node)
    .map((child) => {
      if (typeof child === "string" || typeof child === "number") return String(child);
      if (isValidElement<{ children?: ReactNode }>(child)) {
        const inner = toText(child.props.children);
        // Paragraphs in MDX become separate <p>s; keep them as blank-line separated blocks.
        return child.type === "p" ? `${inner}\n\n` : inner;
      }
      return "";
    })
    .join("")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/**
 * A reusable AI instruction. Copy works everywhere; "Opslaan" is wired to
 * bookmarks when the viewer is signed in (handled by the page), otherwise it
 * nudges towards an account. Placeholders are written as {variable}.
 */
export function PromptBlock({
  title,
  goal,
  variables,
  children,
  onSave,
}: {
  title: string;
  goal?: string;
  variables?: string[];
  children: ReactNode;
  onSave?: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const text = toText(children);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard can be blocked; the text is still selectable.
    }
  };

  return (
    <section className="my-8 overflow-hidden rounded-lg border border-line bg-bg-elevated">
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-line px-5 py-4">
        <div>
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-accent-text">Prompt</p>
          <h3 className="mt-1 font-display text-base font-semibold">{title}</h3>
          {goal && <p className="mt-0.5 text-sm text-fg-subtle">{goal}</p>}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={copy}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ring-1 ring-inset transition-colors",
              copied ? "bg-accent text-accent-fg ring-accent" : "ring-line-strong hover:bg-bg-muted",
            )}
          >
            {copied ? <Check className="size-3.5" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
            {copied ? "Gekopieerd" : "Kopiëren"}
          </button>
          {onSave && (
            <button
              type="button"
              onClick={onSave}
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ring-1 ring-inset ring-line-strong transition-colors hover:bg-bg-muted"
            >
              <Bookmark className="size-3.5" aria-hidden />
              Opslaan
            </button>
          )}
        </div>
      </header>
      {variables && variables.length > 0 && (
        <div className="flex flex-wrap gap-1.5 border-b border-line px-5 py-3">
          {variables.map((v) => (
            <code key={v} className="rounded-md bg-bg-muted px-2 py-0.5 font-mono text-xs">
              {`{${v}}`}
            </code>
          ))}
        </div>
      )}
      <pre className="overflow-x-auto whitespace-pre-wrap px-5 py-4 font-mono text-[0.8125rem] leading-relaxed text-fg">{text}</pre>
    </section>
  );
}
