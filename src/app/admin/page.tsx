import type { Metadata } from "next";
import Link from "next/link";
import { companyIdentityIncomplete, missingCompanyFields } from "@/config/company";
import { publishedArticles } from "@/content/articles";
import { lessonCount, publishedCourses } from "@/content/courses";
import { glossary } from "@/content/glossary";
import { playbooks } from "@/content/playbooks";
import { tools } from "@/content/tools";
import { billingConfigured } from "@/lib/billing/mollie";
import { emailConfigured } from "@/lib/email";
import { createClient } from "@/lib/supabase/server";
import { reviewQueue } from "./review/page";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

async function daysAgoIso(days: number) {
  return new Date(Date.now() - days * 86_400_000).toISOString();
}

function Stat({ label, value, hint }: { label: string; value: number | string | null; hint?: string }) {
  return (
    <div className="rounded-lg border border-line bg-bg-elevated p-4">
      <p className="text-xs text-fg-subtle">{label}</p>
      <p className="mt-1 font-display text-2xl font-bold">{value === null ? "—" : value}</p>
      {hint && <p className="mt-1 text-xs text-fg-subtle">{hint}</p>}
    </div>
  );
}

export default async function AdminPage() {
  const supabase = await createClient();
  const since30 = await daysAgoIso(30);

  let platform: Array<{ label: string; value: number | null; hint?: string }> = [];
  let planDist: Array<[string, number]> = [];
  let paymentIssues = 0;
  let openLeads = 0;
  if (supabase) {
    const [members, newMembers, starts, completions, lessonsDone, pastDue, leads, plans] = await Promise.all([
      supabase.from("profiles").select("*", { count: "exact", head: true }),
      supabase.from("profiles").select("*", { count: "exact", head: true }).gte("created_at", since30),
      supabase.from("enrollments").select("*", { count: "exact", head: true }).gte("started_at", since30),
      supabase.from("enrollments").select("*", { count: "exact", head: true }).gte("completed_at", since30),
      supabase.from("lesson_progress").select("*", { count: "exact", head: true }).gte("completed_at", since30),
      supabase.from("subscriptions").select("*", { count: "exact", head: true }).eq("status", "past_due"),
      supabase.from("leads").select("*", { count: "exact", head: true }).eq("status", "open"),
      supabase.from("profiles").select("plan"),
    ]);
    platform = [
      { label: "Leden", value: members.count ?? 0 },
      { label: "Nieuw (30 dagen)", value: newMembers.count ?? 0 },
      { label: "Cursusstarts (30 d)", value: starts.count ?? 0 },
      { label: "Cursussen afgerond (30 d)", value: completions.count ?? 0 },
      { label: "Lessen afgerond (30 d)", value: lessonsDone.count ?? 0 },
    ];
    paymentIssues = pastDue.count ?? 0;
    openLeads = leads.count ?? 0;
    const dist = new Map<string, number>();
    for (const r of plans.data ?? []) dist.set(r.plan as string, (dist.get(r.plan as string) ?? 0) + 1);
    planDist = [...dist.entries()].sort((a, b) => b[1] - a[1]);
  } else {
    platform = ["Leden", "Nieuw (30 dagen)", "Cursusstarts (30 d)", "Cursussen afgerond (30 d)", "Lessen afgerond (30 d)"].map((label) => ({ label, value: null }));
  }

  const review = reviewQueue().filter((i) => i.daysOver >= 0);
  const content = [
    { label: "Cursussen", value: publishedCourses.length },
    { label: "Lessen", value: publishedCourses.reduce((n, c) => n + lessonCount(c), 0) },
    { label: "Artikelen", value: publishedArticles.length },
    { label: "Playbooks", value: playbooks.length },
    { label: "Tools", value: tools.length },
    { label: "Begrippen", value: glossary.length },
  ];
  const blockers: string[] = [];
  if (companyIdentityIncomplete()) blockers.push(`Bedrijfsgegevens ontbreken (${missingCompanyFields().join(", ")}) — zie docs/launch-checklist.md`);
  if (!billingConfigured) blockers.push("Betaalprovider niet gekoppeld (MOLLIE_API_KEY)");
  if (!emailConfigured) blockers.push("E-mailprovider niet gekoppeld (RESEND_API_KEY) — mails worden alleen gelogd");
  if (!supabase) blockers.push("Database niet gekoppeld");

  return (
    <div className="space-y-10">
      <h1 className="text-3xl font-bold">Overzicht</h1>

      {blockers.length > 0 && (
        <section className="rounded-xl border border-coral/40 bg-coral-soft/40 p-5">
          <h2 className="font-display text-base font-bold">Nog in te richten vóór lancering</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{blockers.map((b) => <li key={b}>{b}</li>)}</ul>
        </section>
      )}

      <section>
        <h2 className="font-display text-lg font-bold">Platform</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3 lg:grid-cols-5">{platform.map((s) => <Stat key={s.label} {...s} />)}</div>
        {supabase && (
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-line bg-bg-elevated p-4">
              <p className="text-xs text-fg-subtle">Planverdeling</p>
              {planDist.length === 0 ? <p className="mt-1 text-sm text-fg-subtle">Nog geen leden.</p> : <ul className="mt-1 text-sm">{planDist.map(([p, n]) => <li key={p} className="flex justify-between"><span>{p}</span><span className="font-mono">{n}</span></li>)}</ul>}
            </div>
            <Link href="/admin/support" className="block"><Stat label="Open aanvragen" value={openLeads} hint="support, teams, correcties" /></Link>
            <Stat label="Betaalproblemen" value={paymentIssues} hint="abonnementen met status past_due" />
          </div>
        )}
      </section>

      <section>
        <div className="flex items-center justify-between"><h2 className="font-display text-lg font-bold">Content</h2><Link href="/admin/review" className="text-sm text-accent-text underline underline-offset-4">Reviewwachtrij ({review.length})</Link></div>
        <div className="mt-3 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">{content.map((c) => <Stat key={c.label} label={c.label} value={c.value} />)}</div>
      </section>
    </div>
  );
}
