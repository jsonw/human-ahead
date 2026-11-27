import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EmptyState } from "@/components/ui/Nav";
import { Button } from "@/components/ui/Button";
import { getCourse } from "@/content/courses";
import { requireSession } from "@/lib/session";
import { formatDate } from "@/lib/utils";
import { EMPTY_MINI } from "@/content/mini-scenes";
import { CredentialBadge } from "@/components/credentials/CredentialBadge";
import { KIND_LABEL } from "@/content/credentials";
import { getPath } from "@/content/paths";

export const metadata: Metadata = { title: "Certificaten", robots: { index: false } };

export default async function CertificatesPage() {
  const { repo } = await requireSession("/app/certificates");
  const certs = await repo.getCertificates();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-h1 font-bold leading-[1.1] tracking-[-0.02em]">Certificaten</h1>
        <p className="mt-2 max-w-2xl text-lead text-fg-muted">Eén per afgeronde cursus, met een verificatielink. Je bepaalt zelf of die openbaar is.</p>
      </header>
      {certs.length === 0 ? (
        <EmptyState
          scene={EMPTY_MINI.certificates}
          title="Nog geen certificaat"
          body="Rond een cursus af en je certificaat verschijnt hier."
          action={
            <Button href="/app/learn">
              Naar de cursussen
              <ArrowRight className="size-4" aria-hidden />
            </Button>
          }
        />
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {certs.map((c) => {
            const course = getCourse(c.courseSlug);
            const path = getPath(c.courseSlug);
            return (
              <li key={c.id} className="surface flex gap-4 p-6">
                <CredentialBadge kind={c.kind ?? "completion"} subject={course?.slug} hue={course ? undefined : "lavender"} state={c.revokedAt ? "revoked" : "earned"} size={76} />
                <div className="min-w-0">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-muted">{KIND_LABEL[c.kind ?? "completion"]}{c.revokedAt ? " · ingetrokken" : ""}</p>
                <p className="mt-1 font-display text-lg font-bold">{course?.title ?? path?.title ?? c.courseSlug}</p>
                <p className="text-sm text-fg-muted">Uitgereikt {formatDate(c.issuedAt)}</p>
                <p className="mt-2 font-mono text-xs text-fg-subtle">{c.verificationCode}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button href={`/verify/${c.verificationCode}`} size="sm">Bekijken</Button>
                  <Link href="/app/settings" className="inline-flex items-center text-sm text-fg-subtle underline underline-offset-4">Zichtbaarheid: {c.public ? "openbaar" : "privé"}</Link>
                </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
