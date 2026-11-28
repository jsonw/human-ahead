"use client";

import Link from "next/link";
import { Check, ClipboardCopy, Download, ListChecks } from "lucide-react";
import { useState } from "react";
import { FORMAT_LABEL, KIND_LABEL, KIND_USE, resourceAppHref, resourceFormats, resourceHref, resourceMarkdownHref } from "@/content/resources";
import type { Resource } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Materiaal met titel, doel, soort, één regel hoe je het gebruikt, en per
 * formaat een knop die zegt wat je krijgt. Prompts kopieer je direct.
 */
export function ResourceList({ resources, paid, compact = false }: { resources: Resource[]; paid: boolean; compact?: boolean }) {
  return (
    <ul className={cn("@container divide-y divide-line rounded-[10px] border border-line bg-bg-elevated", compact && "text-[14px]")}>
      {resources.map((r) => (
        <li key={r.title} className={cn("flex flex-col gap-3 px-4 py-3 @lg:flex-row @lg:items-center", compact ? "" : "@lg:px-5 @lg:py-4")}>
          <div className="min-w-0 flex-1">
            <p className={cn("font-medium leading-snug", compact ? "text-[15px]" : "text-copy")}>{r.title}</p>
            <p className="mt-0.5 text-[13px] text-fg-muted">{r.description}</p>
            <p className="mt-1 text-[12.5px] text-fg-subtle font-medium">
              {KIND_LABEL[r.kind]} · {KIND_USE[r.kind]}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-1.5">
            {paid && r.file ? (
              resourceFormats(r.kind).map((f, i) =>
                f === "copy" ? (
                  <CopyButton key={f} href={resourceMarkdownHref(r.file!)} primary={i === 0} />
                ) : f === "app" ? (
                  <Link key={f} href={resourceAppHref(r.file!)} className={cn("inline-flex h-9 items-center gap-1.5 rounded-[8px] px-3 text-[13px] font-medium pointer-coarse:h-11", i === 0 ? "bg-bg-muted text-fg ring-1 ring-inset ring-line hover:ring-line-strong" : "text-fg ring-1 ring-inset ring-line-strong hover:bg-bg-muted")}>
                    <ListChecks className="size-3.5" strokeWidth={1.8} aria-hidden />
                    {FORMAT_LABEL[f]}
                  </Link>
                ) : (
                  <a key={f} href={resourceHref(r.file!, f)} download className={cn("inline-flex h-9 items-center gap-1.5 rounded-[8px] px-3 text-[13px] font-medium", i === 0 ? "bg-bg-muted text-fg ring-1 ring-inset ring-line hover:ring-line-strong" : "text-fg ring-1 ring-inset ring-line-strong hover:bg-bg-muted")}>
                    <Download className="size-3.5" strokeWidth={1.8} aria-hidden />
                    {FORMAT_LABEL[f]}
                  </a>
                ),
              )
            ) : paid ? (
              <span className="text-[12px] text-fg-subtle">Volgt</span>
            ) : (
              <Link href="/app/billing?plan=ahead&interval=yearly" className="text-[13px] text-fg-subtle underline underline-offset-4">
                Met Ahead
              </Link>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

function CopyButton({ href, primary }: { href: string; primary: boolean }) {
  const [state, setState] = useState<"idle" | "done" | "error">("idle");
  const copy = async () => {
    try {
      const text = await fetch(href).then((r) => r.text());
      await navigator.clipboard.writeText(text);
      setState("done");
    } catch {
      setState("error");
    }
    window.setTimeout(() => setState("idle"), 2500);
  };
  return (
    <button type="button" onClick={copy} className={cn("inline-flex h-9 items-center gap-1.5 rounded-[8px] px-3 text-[13px] font-medium", primary ? "bg-bg-inverse text-fg-inverse hover:opacity-[0.88]" : "text-fg ring-1 ring-inset ring-line-strong hover:bg-bg-muted")} aria-live="polite">
      {state === "done" ? <Check className="size-3.5" strokeWidth={2.4} aria-hidden /> : <ClipboardCopy className="size-3.5" strokeWidth={1.8} aria-hidden />}
      {state === "done" ? "Gekopieerd" : state === "error" ? "Kopiëren mislukt" : "Kopieer prompts"}
    </button>
  );
}
