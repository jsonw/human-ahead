import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";
import { LeadStatusForm } from "./LeadStatusForm";

export const metadata: Metadata = { title: "Admin · Support", robots: { index: false } };

const KIND_LABEL: Record<string, string> = { contact: "Contact", teams: "Teams-aanvraag", help: "Hulp", account: "Account", billing: "Facturatie", content: "Content", correction: "Correctie", press: "Pers" };

export default async function AdminSupportPage({ searchParams }: PageProps<"/admin/support">) {
  const params = await searchParams;
  const status = typeof params.status === "string" && ["open", "in_progress", "closed"].includes(params.status) ? params.status : "open";
  const supabase = await createClient();
  const { data } = supabase ? await supabase.from("leads").select("id, kind, name, email, company, seats, message, url, status, created_at").eq("status", status).order("created_at", { ascending: false }).limit(200) : { data: [] };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Support en aanvragen</h1>
        <p className="mt-1 text-sm text-fg-muted">Contactformulier, Teams-aanvragen, accountvragen, facturatie en contentcorrecties. Antwoorden gaat per e-mail; hier houd je de status bij.</p>
      </div>
      <nav className="flex gap-2 text-sm" aria-label="Status">
        {(["open", "in_progress", "closed"] as const).map((s) => <a key={s} href={`/admin/support?status=${s}`} className={`rounded-full px-3 py-1.5 ${status === s ? "bg-bg-inverse text-fg-inverse" : "border border-line text-fg-muted hover:bg-bg-muted"}`}>{s === "open" ? "Open" : s === "in_progress" ? "In behandeling" : "Afgerond"}</a>)}
      </nav>
      <ul className="space-y-3">
        {!supabase && <li className="rounded-xl border border-line bg-bg-elevated p-5 text-sm text-fg-subtle">Database niet gekoppeld.</li>}
        {supabase && (data ?? []).length === 0 && <li className="rounded-xl border border-line bg-bg-elevated p-5 text-sm text-fg-subtle">Geen aanvragen met deze status.</li>}
        {(data ?? []).map((l) => (
          <li key={l.id as string} className="rounded-xl border border-line bg-bg-elevated p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <Badge tone="info">{KIND_LABEL[l.kind as string] ?? (l.kind as string)}</Badge>
                <p className="mt-2 font-medium">{l.name as string} · <a href={`mailto:${l.email}`} className="underline underline-offset-4">{l.email as string}</a>{l.company ? ` · ${l.company}` : ""}{l.seats ? ` · ${l.seats} seats` : ""}</p>
                {l.url ? <p className="text-xs text-fg-subtle">Pagina: {l.url as string}</p> : null}
                <p className="mt-2 whitespace-pre-wrap text-sm text-fg-muted">{l.message as string}</p>
                <p className="mt-2 text-xs text-fg-subtle">{formatDate(l.created_at as string)}</p>
              </div>
              <LeadStatusForm leadId={l.id as string} status={l.status as string} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
