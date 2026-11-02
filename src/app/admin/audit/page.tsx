import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Admin · Auditlog", robots: { index: false } };

export default async function AdminAuditPage() {
  const supabase = await createClient();
  const { data } = supabase ? await supabase.from("admin_audit_log").select("id, admin_id, action, target_type, target_id, metadata, created_at").order("created_at", { ascending: false }).limit(200) : { data: [] };
  const adminIds = [...new Set((data ?? []).map((r) => r.admin_id as string))];
  const { data: admins } = supabase && adminIds.length ? await supabase.from("profiles").select("id, full_name").in("id", adminIds) : { data: [] };
  const nameOf = (id: string) => (admins ?? []).find((a) => a.id === id)?.full_name || id.slice(0, 8);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Auditlog</h1>
        <p className="mt-1 text-sm text-fg-muted">Elke beheerdersactie: wie, wat, op wie of wat, en de veilige metadata. Wachtwoorden en tokens worden nooit gelogd.</p>
      </div>
      <div className="overflow-x-auto rounded-xl border border-line bg-bg-elevated">
        <table className="w-full min-w-[48rem] text-sm">
          <thead className="border-b border-line text-left text-xs uppercase tracking-[0.12em] text-fg-subtle"><tr><th className="px-4 py-3">Wanneer</th><th className="px-4 py-3">Beheerder</th><th className="px-4 py-3">Actie</th><th className="px-4 py-3">Doel</th><th className="px-4 py-3">Metadata</th></tr></thead>
          <tbody className="divide-y divide-line">
            {(data ?? []).length === 0 && <tr><td colSpan={5} className="px-4 py-6 text-center text-fg-subtle">Nog geen beheerdersacties vastgelegd.</td></tr>}
            {(data ?? []).map((r) => (
              <tr key={r.id as string}>
                <td className="px-4 py-2 text-xs text-fg-subtle">{formatDate(r.created_at as string)} {new Date(r.created_at as string).toLocaleTimeString("nl-NL", { hour: "2-digit", minute: "2-digit" })}</td>
                <td className="px-4 py-2">{nameOf(r.admin_id as string)}</td>
                <td className="px-4 py-2 font-mono text-xs">{r.action as string}</td>
                <td className="px-4 py-2 text-xs">{r.target_type as string} {r.target_type === "user" && r.target_id ? <Link href={`/admin/users/${r.target_id}`} className="underline underline-offset-4">{(r.target_id as string).slice(0, 8)}</Link> : (r.target_id as string | null)}</td>
                <td className="px-4 py-2 font-mono text-xs text-fg-muted">{JSON.stringify(r.metadata)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
