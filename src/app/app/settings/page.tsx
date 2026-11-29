import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SettingsForms } from "@/components/learn/SettingsForms";
import { Badge } from "@/components/ui/Badge";
import { getPlan } from "@/config/pricing";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = { title: "Instellingen", robots: { index: false } };

export default async function SettingsPage({ searchParams }: PageProps<"/app/settings">) {
  const { user, profile, isDemo } = await requireSession("/app/settings");
  const params = await searchParams;
  const plan = getPlan(profile?.plan ?? "explore");

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <header>
        <h1 className="font-display text-h1 font-bold leading-[1.1] tracking-[-0.02em]">Instellingen</h1>
        <p className="mt-2 max-w-2xl text-lead text-fg-muted">Lidmaatschap, meldingen, e-mail, wachtwoord en je account.</p>
      </header>
      {params.email === "changed" && <p className="rounded-md border border-accent/50 bg-accent-soft px-4 py-3 text-sm" role="status">Je e-mailadres is gewijzigd.</p>}
      <section className="surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-lg font-bold">Lidmaatschap</h2>
            <p className="mt-1 text-sm">Huidig plan: <span className="font-medium">{plan.name}</span>{profile?.foundingMember && <Badge tone="accent" className="ml-2 align-middle">Founding Member</Badge>} · {plan.headline}</p>
          </div>
          <Link href="/app/billing" className="inline-flex items-center gap-1.5 text-sm text-accent-text underline underline-offset-4">Beheer lidmaatschap<ArrowRight className="size-3.5" aria-hidden /></Link>
        </div>
      </section>
      <SettingsForms email={user.email} learningReminders={Boolean(profile?.learningReminders)} certificatePublic={profile?.certificatePublic !== false} newsletter={Boolean(profile?.newsletterConsent)} showReset={params.reset === "1"} isDemo={isDemo} />
    </div>
  );
}
