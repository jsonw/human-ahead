import type { MDXComponents } from "mdx/types";
import { Callout } from "@/components/content/Callout";
import { Checklist } from "@/components/content/Checklist";
import { BeforeAfter, BuildStep, ComparisonCards, ConceptDiagram, DecisionMatrix, Definition, ExampleBusiness, KeyTakeaways, MetricExplainer, MistakeCard, PullQuote, WatchPoint, WorkflowMap } from "@/components/content/diagrams";
import { AutomationMap } from "@/components/content/AutomationMap";
import { ExampleComparison } from "@/components/content/ExampleComparison";
import { PromptBlock } from "@/components/content/PromptBlock";
import { AttentionLab, EmbeddingSpace, NextTokenLab, PatternOrFactLab, TokenizerLab } from "@/components/content/labs";
import { TryIt } from "@/components/content/TryIt";
import { slugify } from "@/lib/utils";

/**
 * How MDX renders. Long-form reading: generous leading, a measured line
 * length, calm accents. Headings get stable ids so a table of contents can
 * link to them. All learning components are available without imports.
 */
const text = (c: unknown): string => (Array.isArray(c) ? c.map(text).join("") : typeof c === "string" ? c : "");

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: ({ children }) => (
      <h2 id={slugify(text(children))} className="mt-12 scroll-mt-28 text-2xl font-bold leading-tight first:mt-0 sm:text-[1.75rem]">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 id={slugify(text(children))} className="mt-9 scroll-mt-28 font-display text-lg font-bold">
        {children}
      </h3>
    ),
    p: ({ children }) => <p className="mt-4 text-lead leading-[1.75] text-fg-muted">{children}</p>,
    ul: ({ children }) => <ul className="mt-4 space-y-2.5 text-lead leading-[1.7] text-fg-muted">{children}</ul>,
    ol: ({ children }) => <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-lead leading-[1.7] text-fg-muted marker:text-fg-subtle">{children}</ol>,
    li: ({ children }) => (
      <li className="relative pl-5 before:absolute before:left-0 before:top-[0.72em] before:size-1.5 before:rounded-full before:bg-accent-text/70 [ol_&]:pl-0 [ol_&]:before:hidden">{children}</li>
    ),
    strong: ({ children }) => <strong className="font-semibold text-fg">{children}</strong>,
    a: ({ href, children }) => (
      <a href={href} className="text-accent-text underline underline-offset-4 transition-colors hover:opacity-80">{children}</a>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-7 border-l-2 border-accent pl-5 text-lead leading-relaxed text-fg [&>p]:mt-0 [&>p]:text-fg">{children}</blockquote>
    ),
    code: ({ children }) => <code className="rounded-md bg-bg-muted px-1.5 py-0.5 font-mono text-[0.875em] text-fg">{children}</code>,
    pre: ({ children }) => (
      <pre className="my-6 overflow-x-auto rounded-lg border border-line bg-bg-muted p-5 font-mono text-sm leading-relaxed [&_code]:bg-transparent [&_code]:p-0">{children}</pre>
    ),
    hr: () => <hr className="my-10 border-line" />,
    table: ({ children }) => (
      <div className="my-7 overflow-x-auto rounded-lg border border-line">
        <table className="w-full min-w-[32rem] border-collapse text-left text-sm">{children}</table>
      </div>
    ),
    th: ({ children }) => <th className="border-b border-line-strong bg-bg-muted/60 px-4 py-3 font-semibold">{children}</th>,
    td: ({ children }) => <td className="border-b border-line px-4 py-3 align-top text-fg-muted">{children}</td>,
    Callout,
    PromptBlock,
    Checklist,
    ExampleComparison,
    TryIt,
    ConceptDiagram,
    WorkflowMap,
    BeforeAfter,
    DecisionMatrix,
    ComparisonCards,
    MetricExplainer,
    ExampleBusiness,
    BuildStep,
    WatchPoint,
    MistakeCard,
    KeyTakeaways,
    Definition,
    PullQuote,
    AutomationMap,
    TokenizerLab,
    NextTokenLab,
    EmbeddingSpace,
    AttentionLab,
    PatternOrFactLab,
    ...components,
  };
}
