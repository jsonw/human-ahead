import { getCourse } from "@/content/courses";
import { getPath } from "@/content/paths";
import { getCredential, KIND_LABEL, type CredentialKind } from "@/content/credentials";
import { demoEnabled } from "@/lib/demo";
import { DemoRepo } from "@/lib/repo/demo";
import type { PublicCertificate } from "@/lib/repo/types";
import { createClient } from "@/lib/supabase/server";

/**
 * Openbare controle van een bewijs. Leest uitsluitend via de databasefunctie verify_credential
 * (migratie 0003): één code, alleen openbare bewijzen, alleen de velden van de verificatiepagina.
 * Een pdf of afbeelding is geen bewijs; deze opzoeking is dat wel.
 */
export async function lookupCredential(code: string): Promise<PublicCertificate | null> {
  if (!/^[a-z0-9-]{8,64}$/i.test(code)) return null;
  if (demoEnabled && code.startsWith("demo-")) {
    const c = DemoRepo.findCertificate(code);
    // Oudere demosessies kennen nog geen soort: dat is dan een afgeronde cursus.
    return c ? { ...c, kind: c.kind ?? "completion" } : null;
  }
  const supabase = await createClient();
  if (!supabase) return null;
  const { data } = await supabase.rpc("verify_credential", { code });
  const row = Array.isArray(data) ? data[0] : data;
  if (!row) return null;
  return {
    learnerName: row.learner_name as string,
    courseSlug: row.course_slug as string,
    issuedAt: row.issued_at as string,
    verificationCode: row.verification_code as string,
    kind: ((row.kind as string) ?? "completion") as CredentialKind,
    subjectVersion: (row.subject_version as number | null) ?? null,
    revokedAt: (row.revoked_at as string | null) ?? null,
    revokedReason: (row.revoked_reason as string | null) ?? null,
  };
}

/** Titel, onderwerp en definitie bij een gevonden bewijs. */
export function describeCredential(c: PublicCertificate) {
  const def = getCredential(c.courseSlug, c.kind);
  const course = getCourse(c.courseSlug);
  const path = getPath(c.courseSlug);
  const subjectTitle = course?.title ?? path?.title ?? c.courseSlug;
  return { def, course, path, subjectTitle, kindLabel: KIND_LABEL[c.kind], name: `${KIND_LABEL[c.kind]}: ${subjectTitle}` };
}
