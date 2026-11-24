import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";
import { EmptyState } from "@/components/ui/Nav";
import { Button } from "@/components/ui/Button";
import { getCourse } from "@/content/courses";
import { requireSession } from "@/lib/session";
import { formatDate } from "@/lib/utils";
import { EMPTY_MINI } from "@/content/mini-scenes";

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
            return (
              <li key={c.id} className="surface p-6">
                <Award className="size-6 text-accent-text" aria-hidden />
                <p className="mt-3 font-display text-lg font-bold">{course?.title ?? c.courseSlug}</p>
                <p className="text-sm text-fg-muted">Uitgereikt {formatDate(c.issuedAt)}</p>
                <p className="mt-2 font-mono text-xs text-fg-subtle">{c.verificationCode}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Button href={`/certificate/${c.verificationCode}`} size="sm">Bekijken</Button>
                  <Link href="/app/settings" className="inline-flex items-center text-sm text-fg-subtle underline underline-offset-4">Zichtbaarheid: {c.public ? "openbaar" : "privé"}</Link>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
