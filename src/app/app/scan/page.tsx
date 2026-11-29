import type { Metadata } from "next";
import { ScanForm } from "@/components/learn/ScanForm";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = { title: "AI-kansenscan", robots: { index: false } };

export default async function ScanPage() {
  const { isDemo } = await requireSession("/app/scan");
  return (
    <div className="mx-auto max-w-2xl">
      <p className="text-xs text-accent-text font-medium">AI-kansenscan</p>
      <h1 className="mt-3 font-display text-h1 font-bold leading-[1.1] tracking-[-0.02em]">Kijk waar AI in je bedrijf het meest helpt.</h1>
      <p className="mt-2 max-w-2xl text-lead text-fg-muted">Zes vragen, vijf minuten. Je krijgt drie kansen. Bij elke kans staat iets wat je deze week al kunt doen, en de cursus die erbij hoort.</p>
      <div className="mt-8"><ScanForm isDemo={isDemo} /></div>
    </div>
  );
}
