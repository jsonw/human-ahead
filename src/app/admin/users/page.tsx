import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Admin · Gebruikers", robots: { index: false } };

const PLANS = ["explore", "ahead", "ahead-pro", "teams"];
const ROLES = ["member", "pro", "admin"];
const STATUSES = ["active", "suspended"];

export default async function AdminUsersPage({ searchParams }: PageProps<"/admin/users">) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q.trim().slice(0, 80) : "";
  const plan = typeof params.plan === "string" && PLANS.includes(params.plan) ? params.plan : "";
  const role = typeof params.role === "string" && ROLES.includes(params.role) ? params.role : "";
  const status = typeof params.status === "string" && STATUSES.includes(params.status) ? params.status : "";
  const page = Math.max(1, Number(params.page) || 1);
  const per = 50;

  const supabase = await createClient();
  let users: Array<Record<string, unknown>> = [];
  let total = 0;
  if (supabase) {
    let query = supabase.from("profiles").select("id, full_name, company, role, plan, status, created_at, last_active_at, onboarding_completed, founding_member", { count: "exact" }).order("created_at", { ascending: false }).range((page - 1) * per, page * per - 1);
    if (q) query = query.or(`full_name.ilike.%${q.replace(/[%,]/g, "")}%,company.ilike.%${q.replace(/[%,]/g, "")}%`);
    if (plan) query = query.eq("plan", plan);
    if (role) query = query.eq("role", role);
    if (status) query = query.eq("status", status);
    const { data, count } = await query;
    users = data ?? [];
    total = count ?? 0;
  }

  const input = "rounded-md border border-line bg-bg px-3 py-2 text-sm";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Gebruikers</h1>
          <p className="mt-1 text-sm text-fg-muted">{total} account{total === 1 ? "" : "s"}. Zoeken op naam of bedrijf; e-mailadressen staan op de detailpagina.</p>
        </div>
      </div>
      <form className="flex flex-wrap gap-2" method="get">
        <input name="q" defaultValue={q} placeholder="Naam of bedrijf" className={input} aria-label="Zoeken" />
        <select name="plan" defaultValue={plan} className={input} aria-label="Plan"><option value="">Alle plannen</option>{PLANS.map((p) => <option key={p} value={p}>{p}</option>)}</select>
        <select name="role" defaultValue={role} className={input} aria-label="Rol"><option value="">Alle rollen</option>{ROLES.map((r) => <option key={r} value={r}>{r}</option>)}</select>
        <select name="status" defaultValue={status} className={input} aria-label="Status"><option value="">Alle statussen</option>{STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}</select>
        <button type="submit" className="rounded-full bg-bg-inverse px-4 py-2 text-sm font-medium text-fg-inverse">Filter</button>
        {(q || plan || role || status) && <Link href="/admin/users" className="self-center text-sm text-fg-subtle underline underline-offset-4">Wissen</Link>}
      </form>
      <div className="overflow-x-auto rounded-xl border border-line bg-bg-elevated">
        <table className="w-full min-w-[56rem] text-sm">
          <thead className="border-b border-line text-left text-xs uppercase tracking-[0.12em] text-fg-subtle">
            <tr><th className="px-4 py-3">Naam</th><th className="px-4 py-3">Bedrijf</th><th className="px-4 py-3">Plan</th><th className="px-4 py-3">Rol</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Onboarding</th><th className="px-4 py-3">Sinds</th><th className="px-4 py-3">Laatst actief</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {!supabase && <tr><td colSpan={8} className="px-4 py-6 text-center text-fg-subtle">Database niet gekoppeld.</td></tr>}
            {supabase && users.length === 0 && <tr><td colSpan={8} className="px-4 py-6 text-center text-fg-subtle">Geen gebruikers gevonden{q || plan || role || status ? " met deze filters" : ""}.</td></tr>}
            {users.map((u) => (
              <tr key={u.id as string} className="hover:bg-bg-muted/40">
                <td className="px-4 py-3 font-medium"><Link href={`/admin/users/${u.id}`} className="underline-offset-4 hover:underline">{(u.full_name as string) || "—"}</Link>{u.founding_member ? <Badge tone="accent" className="ml-2">Founding</Badge> : null}</td>
                <td className="px-4 py-3 text-fg-muted">{(u.company as string) || "—"}</td>
                <td className="px-4 py-3"><Badge tone={u.plan === "explore" ? "neutral" : "accent"}>{u.plan as string}</Badge></td>
                <td className="px-4 py-3">{u.role as string}</td>
                <td className="px-4 py-3">{u.status === "suspended" ? <Badge tone="coral">geblokkeerd</Badge> : "actief"}</td>
                <td className="px-4 py-3">{u.onboarding_completed ? "✓" : "—"}</td>
                <td className="px-4 py-3 text-xs text-fg-subtle">{formatDate(u.created_at as string)}</td>
                <td className="px-4 py-3 text-xs text-fg-subtle">{u.last_active_at ? formatDate(u.last_active_at as string) : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {total > per && (
        <nav className="flex gap-3 text-sm" aria-label="Paginering">
          {page > 1 && <Link href={`/admin/users?${new URLSearchParams({ q, plan, role, status, page: String(page - 1) })}`} className="underline underline-offset-4">Vorige</Link>}
          <span className="text-fg-subtle">Pagina {page} van {Math.ceil(total / per)}</span>
          {page * per < total && <Link href={`/admin/users?${new URLSearchParams({ q, plan, role, status, page: String(page + 1) })}`} className="underline underline-offset-4">Volgende</Link>}
        </nav>
      )}
    </div>
  );
}
