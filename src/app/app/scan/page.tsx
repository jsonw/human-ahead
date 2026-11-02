import type { Metadata } from "next";
import { ScanForm } from "@/components/learn/ScanForm";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = { title: "AI Opportunity Scan", robots: { index: false } };

export default async function ScanPage() {
  const { isDemo } = await requireSession("/app/scan");
  return (
    <div className="mx-auto max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">AI Opportunity Scan</p>
      <h1 className="mt-3 font-display text-h1 font-bold leading-[1.1] tracking-[-0.02em]">Ontdek waar AI voor jouw bedrijf het meeste verschil kan maken.</h1>
      <p className="mt-2 max-w-2xl text-lead text-fg-muted">Zes vragen, vijf minuten. Je krijgt drie kansen met per kans een quick win voor deze week en de cursus die het leert.</p>
      <div className="mt-8"><ScanForm isDemo={isDemo} /></div>
    </div>
  );
}
