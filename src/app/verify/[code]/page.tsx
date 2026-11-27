import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowRight, BadgeCheck, Download, ExternalLink } from "lucide-react";
import { CredentialBadge } from "@/components/credentials/CredentialBadge";
import { CopyFields } from "@/components/credentials/CopyFields";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/config/site";
import { KIND_MEANING, linkedInAddUrl } from "@/content/credentials";
import { FIRST_LESSON } from "@/components/marketing/funnel";
import { describeCredential, lookupCredential } from "@/lib/verify";
import { formatDate } from "@/lib/utils";

/**
 * Openbare verificatie van een Human Ahead-bewijs (docs/human-ahead/digital-credential-architecture.md).
 * Alleen-lezen, zonder inloggen. Toont alleen wat de houder openbaar heeft gemaakt: naam, bewijs,
 * datum, soort, eisen, vaardigheden en status. Ingetrokken bewijzen staan er als ingetrokken.
 */
export async function generateMetadata({ params }: PageProps<"/verify/[code]">): Promise<Metadata> {
  const { code } = await params;
  const c = await lookupCredential(code);
  if (!c) return { title: "Bewijs niet gevonden", robots: { index: false } };
  const d = describeCredential(c);
  const title = `${d.name} · ${c.learnerName}`;
  return {
    title,
    description: `${c.revokedAt ? "Ingetrokken" : "Geldig"} bewijs van Human Ahead, uitgereikt op ${formatDate(c.issuedAt)}.`,
    robots: { index: false, follow: false },
    openGraph: { title, description: `${KIND_MEANING[c.kind]} Controleer het op ${site.url.replace(/^https?:\/\//, "")}.`, url: `${site.url}/verify/${c.verificationCode}`, type: "website" },
  };
}

export default async function VerifyPage({ params }: PageProps<"/verify/[code]">) {
  const { code } = await params;
  const c = await lookupCredential(code);
  if (!c) notFound();
  const d = describeCredential(c);
  const valid = !c.revokedAt;
  const url = `${site.url}/verify/${c.verificationCode}`;
  const issued = new Date(c.issuedAt);
  const linkedIn = linkedInAddUrl({ name: d.name, organizationName: site.name, organizationId: site.linkedinOrganizationId, issued, certUrl: url, certId: c.verificationCode });

  return (
    <div className="min-h-screen bg-bg">
      <header className="px-5 py-6 sm:px-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between">
          <Logo />
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted">Verificatie{c.verificationCode.startsWith("demo-") ? " · demo" : ""}</p>
        </div>
      </header>

      <main className="px-5 pb-16 sm:px-8">
        <div className="mx-auto max-w-5xl space-y-6">
          {/* Status eerst: is dit bewijs geldig? Icoon en tekst, niet alleen kleur. */}
          <p className={`flex items-start gap-2.5 rounded-[12px] px-4 py-3 text-[15px] leading-snug ring-1 ring-inset ${valid ? "bg-ok-soft text-fg ring-ok" : "bg-error-soft text-fg ring-error"}`} role="status" data-status={valid ? "valid" : "revoked"}>
            {valid ? <BadgeCheck className="mt-0.5 size-5 shrink-0 text-ok-text" aria-hidden /> : <AlertTriangle className="mt-0.5 size-5 shrink-0 text-error-text" aria-hidden />}
            <span>
              <strong>{valid ? "Geldig bewijs." : `Ingetrokken op ${formatDate(c.revokedAt!)}.`}</strong> {valid ? `Uitgereikt door ${site.name} en gecontroleerd in onze eigen administratie.` : (c.revokedReason ?? "Dit bewijs is niet meer geldig.")}
            </span>
          </p>

          <article className="surface-raised grid gap-8 p-6 sm:p-10 md:grid-cols-[auto_minmax(0,1fr)] md:items-center">
            <CredentialBadge kind={c.kind} subject={d.course?.slug} hue={d.course ? undefined : "lavender"} state={valid ? "earned" : "revoked"} size={176} className="justify-self-center" title={`Badge: ${d.kindLabel}`} />
            <div className="min-w-0">
              <p className="eyebrow">{d.kindLabel}</p>
              <h1 className="mt-2 font-display text-[2rem] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[2.5rem]">{d.subjectTitle}</h1>
              <p className="mt-4 text-[17px] text-fg-muted">Uitgereikt aan</p>
              <p className="font-display text-2xl font-semibold">{c.learnerName}</p>
              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-[14px] sm:grid-cols-4">
                <div><dt className="text-fg-muted">Uitgever</dt><dd className="font-medium">{site.name}</dd></div>
                <div><dt className="text-fg-muted">Datum</dt><dd className="font-medium">{formatDate(c.issuedAt)}</dd></div>
                <div><dt className="text-fg-muted">Verloopt</dt><dd className="font-medium">Niet</dd></div>
                <div><dt className="text-fg-muted">Versie</dt><dd className="font-medium">{c.subjectVersion ?? d.def?.version ?? 1}</dd></div>
              </dl>
              <p className="mt-4 break-all font-mono text-[12px] text-fg-muted">ID {c.verificationCode}</p>
            </div>
          </article>

          <div className="grid gap-6 md:grid-cols-2">
            <section className="surface p-6">
              <h2 className="font-display text-h3 font-semibold">Wat dit bewijs betekent</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-fg">{KIND_MEANING[c.kind]}</p>
              {d.def && (
                <>
                  <h3 className="mt-5 text-[15px] font-semibold">Voorwaarden</h3>
                  <ul className="mt-1.5 space-y-1 text-[14.5px] leading-snug text-fg-muted">
                    {d.def.requirements.map((r) => <li key={r}>• {r}</li>)}
                  </ul>
                </>
              )}
              <p className="mt-5 text-[13px] leading-snug text-fg-muted">{site.name} is geen erkende opleidingsinstelling; dit bewijs is geen formele accreditatie of diploma.</p>
            </section>
            <section className="surface p-6">
              <h2 className="font-display text-h3 font-semibold">{c.kind === "path" ? "Cursussen in deze leerroute" : "Wat de houder heeft geleerd"}</h2>
              <ul className="mt-2 space-y-1.5 text-[14.5px] leading-snug text-fg">
                {(d.def?.skills ?? []).map((s) => <li key={s} className="flex gap-2"><span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-edge" />{s}</li>)}
              </ul>
            </section>
          </div>

          {valid && (
            <section className="surface p-6" aria-labelledby="delen">
              <h2 id="delen" className="font-display text-h3 font-semibold">Bewaren en delen</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={`/verify/${c.verificationCode}/certificaat`} className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-bg-inverse px-5 text-[15px] font-medium text-fg-inverse hover:opacity-90" data-pdf>
                  <Download className="size-4" aria-hidden /> Certificaat (pdf)
                </a>
                <a href={linkedIn} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-[10px] px-5 text-[15px] font-medium text-fg ring-1 ring-inset ring-line-strong hover:bg-bg-muted" data-linkedin-add>
                  Toevoegen aan LinkedIn <ExternalLink className="size-3.5" aria-hidden />
                </a>
                <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-[10px] px-5 text-[15px] font-medium text-fg ring-1 ring-inset ring-line-strong hover:bg-bg-muted">
                  Delen in een bericht <ExternalLink className="size-3.5" aria-hidden />
                </a>
              </div>
              <div className="mt-5 grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <div className="text-[14px] leading-relaxed text-fg-muted">
                  <p className="font-semibold text-fg">Zo zet je het op je LinkedIn-profiel</p>
                  <ol className="mt-1.5 list-decimal space-y-1 pl-5">
                    <li>Klik op &ldquo;Toevoegen aan LinkedIn&rdquo;. Het formulier &ldquo;Licenties en certificaten&rdquo; opent.</li>
                    <li>LinkedIn vult niet altijd alles in. Neem de velden hiernaast over met de kopieerknoppen.</li>
                    <li>Controleer en sla op. Niets wordt zonder jouw bevestiging geplaatst.</li>
                  </ol>
                  <p className="mt-2">LinkedIn toont het logo van {site.name}, niet deze badge. De link naar deze pagina laat iedereen het bewijs controleren.</p>
                </div>
                <CopyFields
                  fields={[
                    { label: "Naam", value: d.name },
                    { label: "Uitgevende organisatie", value: site.name },
                    { label: "Uitgiftedatum", value: `${issued.toLocaleString("nl-NL", { month: "long" })} ${issued.getFullYear()}` },
                    { label: "ID", value: c.verificationCode },
                    { label: "URL", value: url },
                  ]}
                />
              </div>
            </section>
          )}

          <p className="text-center text-[14px] text-fg-muted">
            Zelf beginnen?{" "}
            <Link href={FIRST_LESSON.href} className="inline-flex items-center gap-1 font-medium text-fg underline underline-offset-4">
              {FIRST_LESSON.label} <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </p>
          <p className="text-center text-[12.5px] text-fg-muted">De houder heeft gekozen dit bewijs openbaar te maken. Er staan hier geen antwoorden, notities of contactgegevens.</p>
        </div>
      </main>
    </div>
  );
}
