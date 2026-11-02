import type { Metadata } from "next";
import { ScanForm } from "@/components/learn/ScanForm";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = { title: "AI Opportunity Scan", robots: { index: false } };

export default async function ScanPage() {
  const { isDemo } = await requireSession("/app/scan");
  return (
    <div className="mx-auto max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">AI Opportunity Scan</p>
      <h1 className="mt-3 text-3xl font-bold sm:text-4xl">Ontdek waar AI voor jouw bedrijf het meeste verschil kan maken.</h1>
      <p className="mt-2 text-fg-muted">Zes vragen, vijf minuten. Je krijgt drie kansen met per kans een quick win voor deze week en de cursus die het leert.</p>
      <div className="mt-8"><ScanForm isDemo={isDemo} /></div>
    </div>
  );
}
