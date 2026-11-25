import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { OnboardingForm } from "@/components/learn/OnboardingForm";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = { title: "Welkom", robots: { index: false } };

export default async function OnboardingPage({ searchParams }: PageProps<"/app/onboarding">) {
  const { profile } = await requireSession("/app/onboarding");
  const params = await searchParams;
  const plan = typeof params.plan === "string" ? params.plan : "";
  const then = typeof params.then === "string" && params.then.startsWith("/app/") && !params.then.startsWith("//") ? params.then : "";
  if (profile?.onboardingCompleted) redirect("/app");

  return (
    <div className="mx-auto max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">Welkom bij Human Ahead</p>
      <h1 className="mt-3 font-display text-h1 font-bold leading-[1.1] tracking-[-0.02em]">Vier vragen, dan weten we waar je begint.</h1>
      <p className="mt-2 max-w-2xl text-lead text-fg-muted">Je antwoorden bepalen je eerste aanbevolen route. Je kunt alles later aanpassen.</p>
      <div className="mt-8"><OnboardingForm plan={plan} then={then} /></div>
    </div>
  );
}
