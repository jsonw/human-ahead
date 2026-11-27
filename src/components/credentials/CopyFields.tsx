"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

/** Velden om over te nemen in een ander formulier (LinkedIn), elk met een kopieerknop. */
export function CopyFields({ fields }: { fields: Array<{ label: string; value: string }> }) {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      window.setTimeout(() => setCopied((c) => (c === label ? null : c)), 1800);
    } catch {
      setCopied(null);
    }
  };
  return (
    <dl className="divide-y divide-line rounded-[12px] border border-line bg-bg-elevated">
      {fields.map((f) => (
        <div key={f.label} className="px-3.5 py-2.5">
          <dt className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-muted">{f.label}</dt>
          <dd className="flex items-center gap-3">
            <span className="min-w-0 flex-1 truncate text-[14px] text-fg" title={f.value}>{f.value}</span>
          <button type="button" onClick={() => copy(f.label, f.value)} className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[8px] px-2.5 text-[13px] font-medium text-fg ring-1 ring-inset ring-line-strong hover:bg-bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-edge" aria-label={`${f.label} kopiëren`}>
            {copied === f.label ? <Check className="size-4 text-ok-text" aria-hidden /> : <Copy className="size-4" aria-hidden />}
            {copied === f.label ? "Gekopieerd" : "Kopieer"}
          </button>
          </dd>
        </div>
      ))}
    </dl>
  );
}
