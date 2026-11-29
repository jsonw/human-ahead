"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { track } from "@/lib/analytics";
import { getEntitlements, LIMITS } from "@/lib/entitlements";
import { runGeoAudit } from "@/lib/geo/audit";
import { validateAuditUrl } from "@/lib/geo/safe-fetch";
import { rateLimit } from "@/lib/rate-limit";
import { getSession } from "@/lib/session";

export async function addVisibilityQuery(form: FormData) {
  const session = await getSession();
  const ent = getEntitlements(session?.profile ?? null);
  if (!session || !ent.canUseVisibility) return;
  const parsed = z
    .object({
      query: z.string().trim().min(5).max(200),
      topic: z.string().trim().max(80),
      intent: z.string().trim().max(40),
      location: z.string().trim().max(80),
      competitors: z.array(z.string().trim().min(1).max(80)).max(10),
    })
    .safeParse({
      query: form.get("query"),
      topic: String(form.get("topic") ?? ""),
      intent: String(form.get("intent") ?? "commercial") || "commercial",
      location: String(form.get("location") ?? ""),
      competitors: String(form.get("competitors") ?? "").split(",").map((s) => s.trim()).filter(Boolean),
    });
  if (!parsed.success) return;
  const existing = await session.repo.getQueries();
  if (existing.length >= ent.visibilityQueryLimit) return;
  await session.repo.addQuery(parsed.data);
  revalidatePath("/app/visibility");
}

export async function deleteVisibilityQuery(id: string) {
  const session = await getSession();
  if (!session || !getEntitlements(session.profile).canUseVisibility) return;
  await session.repo.deleteQuery(id);
  revalidatePath("/app/visibility");
}

export async function recordMeasurement(queryId: string, form: FormData) {
  const session = await getSession();
  if (!session || !getEntitlements(session.profile).canUseVisibility) return;
  const parsed = z
    .object({
      provider: z.string().trim().max(40),
      brandMentioned: z.boolean(),
      domainCited: z.boolean(),
      pageCited: z.string().trim().max(300).nullable(),
      competitorsMentioned: z.array(z.string().trim().min(1).max(80)).max(10),
      position: z.number().int().min(1).max(20).nullable(),
      notes: z.string().trim().max(1000),
    })
    .safeParse({
      provider: String(form.get("provider") ?? "") || "other",
      brandMentioned: form.get("mentioned") === "on",
      domainCited: form.get("cited") === "on",
      pageCited: form.get("pageCited") ? String(form.get("pageCited")) : null,
      competitorsMentioned: String(form.get("competitors") ?? "").split(",").map((s) => s.trim()).filter(Boolean),
      position: form.get("position") ? Number(form.get("position")) : null,
      notes: String(form.get("notes") ?? ""),
    });
  if (!parsed.success) return;
  await session.repo.addMeasurement({ queryId, ...parsed.data });
  await track("visibility_measurement", { provider: parsed.data.provider }, session.isDemo ? null : session.user.id);
  revalidatePath("/app/visibility");
}

/** Manual self-assessment (kept: useful for pages the crawler cannot reach, e.g. staging). */
export async function saveAudit(form: FormData) {
  const session = await getSession();
  if (!session) return;
  const url = z.string().trim().url().safeParse(form.get("url"));
  if (!url.success) return;

  const keys = ["discoverability", "entity", "answerability", "evidence", "structure", "topics", "conversion"] as const;
  const scores: Record<string, number> = {};
  for (const k of keys) {
    const n = Number(form.get(k));
    scores[k] = Number.isFinite(n) ? Math.min(100, Math.max(0, Math.round(n))) : 0;
  }
  const findings = String(form.get("findings") ?? "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 20)
    .map((title) => ({ impact: "medium" as const, title }));

  await session.repo.addAudit({ url: url.data, scores, findings, mode: session.isDemo ? "demo" : "manual" });
  revalidatePath("/app/visibility/audit");
}

export type AutoAuditResult = { ok: boolean; message: string } | null;

/** Vindbaarheidscheck (GEO Readiness Audit) — automated, observable factors only, SSRF-guarded, rate-limited per member. */
export async function runAutomatedAudit(_prev: AutoAuditResult, form: FormData): Promise<AutoAuditResult> {
  const session = await getSession();
  if (!session) return { ok: false, message: "Je bent niet ingelogd." };
  const ent = getEntitlements(session.profile);
  const raw = String(form.get("url") ?? "").trim();
  const v = validateAuditUrl(raw.startsWith("http") ? raw : `https://${raw}`);
  if (!v.ok) return { ok: false, message: v.error };
  const limit = await rateLimit("audit", session.isDemo ? `demo:${session.user.id}` : session.user.id, ent.automatedAuditsPerDay, 86_400);
  if (!limit.ok) return { ok: false, message: `Je hebt vandaag al ${ent.automatedAuditsPerDay === 1 ? "je check" : `${ent.automatedAuditsPerDay} checks`} gedaan. Morgen kan het weer.${ent.paid ? "" : ` Als lid doe je er ${LIMITS.auditsPerDay.ahead} per dag.`}` };

  const res = await runGeoAudit(v.url.toString());
  if (!res.ok) return { ok: false, message: res.error };
  const { result } = res;
  await session.repo.addAudit({ url: result.finalUrl, scores: result.scores, findings: result.findings, mode: session.isDemo ? "demo" : "automated", observations: { ...result.observations, checks: result.checks.map((c) => ({ id: c.id, label: c.label, pass: c.pass, detail: c.detail, dimension: c.dimension })) } });
  await track("audit_run", { overall: result.overall, mode: "automated" }, session.isDemo ? null : session.user.id);
  revalidatePath("/app/visibility/audit");
  revalidatePath("/app/visibility");
  return { ok: true, message: `Check klaar: ${result.overall}/100. Wat je kunt verbeteren, staat hierboven.` };
}
