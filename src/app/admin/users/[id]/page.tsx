import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { getCourse, lessonCount } from "@/content/courses";
import { getBadge } from "@/content/gamification";
import { requireAdmin } from "@/lib/admin";
import { formatDate } from "@/lib/utils";
import { UserAdminForms } from "./UserAdminForms";

export const metadata: Metadata = { title: "Admin · Gebruiker", robots: { index: false } };

export default async function AdminUserPage({ params }: PageProps<"/admin/users/[id]">) {
  const { id } = await params;
  const ctx = await requireAdmin();
  if (!ctx) notFound();
  const { supabase, admin } = ctx;
  const { data: p } = await supabase.from("profiles").select("*").eq("id", id).maybeSingle();
  if (!p) notFound();

  const [{ data: enrollments }, { data: progress }, { data: certs }, { data: badges }, { data: subs }, { data: xp }, { data: audits }, authUser] = await Promise.all([
    supabase.from("enrollments").select("course_slug, started_at, completed_at").eq("user_id", id),
    supabase.from("lesson_progress").select("course_slug").eq("user_id", id),
    supabase.from("certificates").select("course_slug, verification_code, issued_at, public").eq("user_id", id),
    supabase.from("user_badges").select("badge_slug, earned_at").eq("user_id", id),
    supabase.from("subscriptions").select("plan, interval, status, current_period_end, founding, provider, created_at").eq("user_id", id).order("created_at", { ascending: false }),
    supabase.from("xp_ledger").select("amount").eq("user_id", id),
    supabase.from("admin_audit_log").select("action, metadata, created_at, admin_id").eq("target_id", id).order("created_at", { ascending: false }).limit(20),
    admin ? admin.auth.admin.getUserById(id) : Promise.resolve(null),
  ]);
  const email = authUser?.data.user?.email ?? "(e-mail alleen zichtbaar met service-role)";
  const lastSignIn = authUser?.data.user?.last_sign_in_at ?? null;
  const emailConfirmed = authUser?.data.user?.email_confirmed_at ?? null;
  const doneByCourse = new Map<string, number>();
  for (const r of progress ?? []) doneByCourse.set(r.course_slug as string, (doneByCourse.get(r.course_slug as string) ?? 0) + 1);
  const totalXp = (xp ?? []).reduce((n, r) => n + (r.amount as number), 0);

  return (
    <div className="space-y-8">
      <Link href="/admin/users" className="inline-flex items-center gap-1.5 text-sm text-fg-subtle hover:text-fg"><ArrowLeft className="size-3.5" aria-hidden />Gebruikers</Link>
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">{(p.full_name as string) || "Naamloos"}</h1>
          <p className="mt-1 text-sm text-fg-muted">{email}{p.company ? ` · ${p.company}` : ""}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Badge tone={p.plan === "explore" ? "neutral" : "accent"}>{p.plan as string}</Badge>
            <Badge tone="outline">{p.role as string}</Badge>
            {p.status === "suspended" && <Badge tone="coral">geblokkeerd</Badge>}
            {p.founding_member ? <Badge tone="accent">Founding Member</Badge> : null}
            <Badge tone="outline">plan via {p.plan_source as string}</Badge>
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
          <dt className="text-fg-subtle">Aangemaakt</dt><dd>{formatDate(p.created_at as string)}</dd>
          <dt className="text-fg-subtle">E-mail bevestigd</dt><dd>{emailConfirmed ? formatDate(emailConfirmed) : "nee"}</dd>
          <dt className="text-fg-subtle">Laatst ingelogd</dt><dd>{lastSignIn ? formatDate(lastSignIn) : "—"}</dd>
          <dt className="text-fg-subtle">Laatst actief</dt><dd>{p.last_active_at ? formatDate(p.last_active_at as string) : "—"}</dd>
          <dt className="text-fg-subtle">Onboarding</dt><dd>{p.onboarding_completed ? "afgerond" : "open"}</dd>
          <dt className="text-fg-subtle">Nieuwsbrief</dt><dd>{p.newsletter_consent_at && !p.newsletter_unsubscribed_at ? `ja (${formatDate(p.newsletter_consent_at as string)})` : "nee"}</dd>
        </dl>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-8">
          <section className="rounded-xl border border-line bg-bg-elevated p-5">
            <h2 className="font-display text-lg font-bold">Leeroverzicht</h2>
            <p className="mt-1 text-xs text-fg-subtle">{totalXp} XP · {(badges ?? []).length} badges · {(certs ?? []).length} certificaten. Privénotities zijn nooit zichtbaar voor beheerders.</p>
            <ul className="mt-3 divide-y divide-line text-sm">
              {(enrollments ?? []).length === 0 && <li className="py-2 text-fg-subtle">Nog geen cursus gestart.</li>}
              {(enrollments ?? []).map((e) => {
                const c = getCourse(e.course_slug as string);
                const done = doneByCourse.get(e.course_slug as string) ?? 0;
                return (
                  <li key={e.course_slug as string} className="flex items-center justify-between gap-4 py-2">
                    <span>{c?.title ?? (e.course_slug as string)}</span>
                    <span className="text-xs text-fg-subtle">{done}/{c ? lessonCount(c) : "?"} lessen · gestart {formatDate(e.started_at as string)}{e.completed_at ? ` · afgerond ${formatDate(e.completed_at as string)}` : ""}</span>
                  </li>
                );
              })}
            </ul>
            {(badges ?? []).length > 0 && <p className="mt-3 text-xs text-fg-muted">Badges: {(badges ?? []).map((b) => getBadge(b.badge_slug as string)?.name ?? (b.badge_slug as string)).join(", ")}</p>}
            {(certs ?? []).length > 0 && (
              <ul className="mt-3 space-y-1 text-xs">
                {(certs ?? []).map((c) => <li key={c.verification_code as string}>Certificaat {getCourse(c.course_slug as string)?.title ?? (c.course_slug as string)} · {formatDate(c.issued_at as string)} · <Link href={`/certificate/${c.verification_code}`} className="underline underline-offset-4">{c.verification_code as string}</Link>{c.public ? "" : " (niet openbaar)"}</li>)}
              </ul>
            )}
          </section>

          <section className="rounded-xl border border-line bg-bg-elevated p-5">
            <h2 className="font-display text-lg font-bold">Lidmaatschap (betaalprovider)</h2>
            {(subs ?? []).length === 0 ? <p className="mt-1 text-sm text-fg-subtle">Geen abonnement bij de betaalprovider. Het plan hierboven is {p.plan_source === "admin" ? "handmatig gezet" : "het standaardplan"}.</p> : (
              <ul className="mt-3 divide-y divide-line text-sm">
                {(subs ?? []).map((s, i) => <li key={i} className="py-2">{s.plan as string} · {s.interval as string} · <strong>{s.status as string}</strong>{s.founding ? " · founding" : ""}{s.current_period_end ? ` · periode tot ${formatDate(s.current_period_end as string)}` : ""} <span className="text-xs text-fg-subtle">({s.provider as string}, {formatDate(s.created_at as string)})</span></li>)}
              </ul>
            )}
          </section>

          <section className="rounded-xl border border-line bg-bg-elevated p-5">
            <h2 className="font-display text-lg font-bold">Auditlog voor deze gebruiker</h2>
            <ul className="mt-3 divide-y divide-line text-xs">
              {(audits ?? []).length === 0 && <li className="py-2 text-fg-subtle">Nog geen beheerdersacties.</li>}
              {(audits ?? []).map((a, i) => <li key={i} className="py-2"><span className="font-mono">{a.action as string}</span> · {JSON.stringify(a.metadata)} · {formatDate(a.created_at as string)}</li>)}
            </ul>
          </section>
        </div>

        <UserAdminForms userId={id} role={p.role as string} plan={p.plan as string} suspended={p.status === "suspended"} serviceRole={Boolean(admin)} />
      </div>
    </div>
  );
}
