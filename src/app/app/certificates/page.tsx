import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { getCourse } from "@/content/courses";
import { requireSession } from "@/lib/session";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Certificaten", robots: { index: false } };

export default async function CertificatesPage() {
  const { repo } = await requireSession("/app/certificates");
  const certs = await repo.getCertificates();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold sm:text-4xl">Certificaten</h1>
        <p className="mt-2 text-fg-muted">Eén per afgeronde cursus, met een verificatielink. Je bepaalt zelf of die openbaar is.</p>
      </header>
      {certs.length === 0 ? (
        <div className="rounded-xl border border-dashed border-line-strong p-10 text-center">
          <Award className="mx-auto size-8 text-fg-subtle" aria-hidden />
          <p className="mt-4 font-display text-lg font-semibold">Nog geen certificaat</p>
          <p className="mt-2 text-sm text-fg-muted">Rond een cursus af en je certificaat verschijnt hier.</p>
          <div className="mt-6"><Button href="/app/learn">Naar de cursussen<ArrowRight className="size-4" aria-hidden /></Button></div>
        </div>
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {certs.map((c) => {
            const course = getCourse(c.courseSlug);
            return (
              <li key={c.id} className="rounded-xl border border-line bg-bg-elevated p-6">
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
