import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";
import { CourseVisual } from "@/components/brand/CourseVisual";
import { Button } from "@/components/ui/Button";
import { getCourse } from "@/content/courses";
import { learningPaths } from "@/content/paths";
import { recommendNext } from "@/lib/learning";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = { title: "Jouw startpunt", robots: { index: false } };

const personaGoal: Record<string, string> = {
  starter: "Begrijpen wat AI voor een startend bedrijf kan — en wat niet.",
  zzp: "Meer uit je uren halen zonder je eigen stem te verliezen.",
  mkb: "AI van losse experimenten naar een manier van werken in het team.",
  marketing: "Content en campagnes die klinken als jullie, met meetbaar resultaat.",
  operations: "Herhalend werk laten lopen, met een mens vóór elke onomkeerbare stap.",
  developer: "Bouwen met AI: tools, koppelingen en wat je vóór echte data controleert.",
  other: "Een eerste, onderbouwde keuze maken over AI in je bedrijf.",
};

export default async function OnboardingDonePage({ searchParams }: PageProps<"/app/onboarding/klaar">) {
  const { repo, profile } = await requireSession("/app/onboarding/klaar");
  if (profile && !profile.onboardingCompleted) redirect("/app/onboarding");
  const params = await searchParams;
  const prefs = await repo.getPreferences();
  const recommended = recommendNext({ interests: prefs?.interests ?? [], experience: prefs?.experience ?? null, completed: new Set(), enrolled: new Set() });
  const first = recommended[0] ?? getCourse("ai-voor-ondernemers")!;
  const path = learningPaths.find((p) => p.courses.includes(first.slug)) ?? learningPaths[0];
  const firstLesson = first.modules[0].lessons[0];
  const intendedPlan = typeof params.plan === "string" && params.plan !== "explore" ? params.plan : null;
  const then = typeof params.then === "string" && params.then.startsWith("/app/") && !params.then.startsWith("//") ? params.then : null;
  const startHref = then ?? `/app/courses/${first.slug}/${firstLesson.slug}`;
  const planName = intendedPlan === "founding" ? "Founding Member" : intendedPlan === "ahead-pro" ? "Ahead Pro" : "Ahead";

  return (
    <div className="mx-auto max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent-text">Jouw startpunt</p>
      <h1 className="mt-3 font-display text-h1 font-bold leading-[1.1] tracking-[-0.02em]">Dit is waar je begint.</h1>
      <dl className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="surface p-5"><dt className="text-xs text-fg-subtle">Je doel</dt><dd className="mt-1 text-sm">{personaGoal[prefs?.persona ?? "other"] ?? personaGoal.other}</dd></div>
        <div className="surface p-5"><dt className="text-xs text-fg-subtle">Weekdoel</dt><dd className="mt-1 text-sm">{profile?.weeklyGoal ?? 3} lessen per week — ongeveer {(profile?.weeklyGoal ?? 3) * 15} minuten.</dd></div>
      </dl>
      <div className="mt-5 grid gap-5 rounded-xl border border-accent ring-1 ring-accent bg-bg-elevated p-6 sm:grid-cols-[auto_1fr]">
        <CourseVisual slug={first.slug} className="size-24" />
        <div>
          <p className="text-xs text-fg-subtle">Aanbevolen eerste cursus · route &ldquo;{path.title}&rdquo;</p>
          <h2 className="mt-1 font-display text-xl font-bold">{first.title}</h2>
          <p className="mt-1 text-sm text-fg-muted">{first.outcome}</p>
          <p className="mt-3 text-sm"><span className="font-medium">Quick win:</span> de eerste les, &ldquo;{firstLesson.title}&rdquo;, duurt {firstLesson.minutes} minuten en is gratis.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {intendedPlan ? (
              <>
                <Button href={`/app/billing?plan=${intendedPlan === "founding" ? "ahead" : intendedPlan}&interval=yearly`}>Rond {planName} af<ArrowRight className="size-4" aria-hidden /></Button>
                <Button href={startHref} variant="secondary">Eerst de gratis les</Button>
              </>
            ) : (
              <>
                <Button href={startHref}>{then ? "Ga verder waar je was" : "Start je eerste les"}<ArrowRight className="size-4" aria-hidden /></Button>
                <Button href="/app/scan" variant="secondary"><Search className="size-4" aria-hidden />Doe eerst de AI Opportunity Scan</Button>
              </>
            )}
          </div>
        </div>
      </div>
      {intendedPlan && <p className="mt-5 text-sm text-fg-muted">Je koos voor <strong className="text-fg">{planName}</strong>. Afronden kan nu of later via Lidmaatschap; de gratis lessen staan meteen voor je klaar.</p>}
      <p className="mt-6 text-xs text-fg-subtle">Alles is later aan te passen in je profiel. <Link href="/app" className="underline underline-offset-4">Naar het dashboard</Link></p>
    </div>
  );
}
