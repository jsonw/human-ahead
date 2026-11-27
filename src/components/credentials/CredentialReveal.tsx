"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CredentialBadge } from "@/components/credentials/CredentialBadge";
import { KIND_LABEL, type CredentialKind } from "@/content/credentials";

/**
 * De onthulling van een nieuw bewijs, na bevestiging door de server. Ingetogen: de badge bouwt
 * zich op (schaal en dekking, 600 ms), daarna titel en acties. Met minder beweging staat alles
 * meteen. Geen confetti, geen geluid.
 */
export function CredentialReveal({ items }: { items: Array<{ kind: CredentialKind; subject: string; title: string; code?: string }> }) {
  if (!items.length) return null;
  return (
    <ul className="mt-3 space-y-2.5" aria-label="Nieuwe bewijzen">
      {items.map((c) => (
        <li key={`${c.subject}:${c.kind}`} className="credential-reveal flex items-center gap-3.5 rounded-[12px] border border-line-strong bg-bg-elevated p-3" data-credential={`${c.subject}:${c.kind}`}>
          <CredentialBadge kind={c.kind} subject={c.kind === "path" ? undefined : c.subject} size={72} className="credential-reveal-badge" title={`Badge: ${KIND_LABEL[c.kind]}`} />
          <div className="min-w-0">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-muted">Nieuw bewijs · {KIND_LABEL[c.kind]}</p>
            <p className="font-display text-[16px] font-semibold leading-tight text-fg">{c.title}</p>
            {c.code && (
              <Link href={`/verify/${c.code}`} className="mt-1 inline-flex items-center gap-1 text-[13.5px] font-medium text-fg underline underline-offset-4">
                Bekijk, download of zet op LinkedIn <ArrowRight className="size-3.5" aria-hidden />
              </Link>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
