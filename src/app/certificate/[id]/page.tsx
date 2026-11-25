import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseVisual } from "@/components/brand/CourseVisual";
import { Logo, Mark } from "@/components/ui/Logo";
import { site } from "@/config/site";
import { getCourse } from "@/content/courses";
import { demoEnabled } from "@/lib/demo";
import { DemoRepo } from "@/lib/repo/demo";
import type { PublicCertificate } from "@/lib/repo/types";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Certificaat", robots: { index: false } };

async function lookup(code: string): Promise<PublicCertificate | null> {
  if (demoEnabled && code.startsWith("demo-")) return DemoRepo.findCertificate(code);
  const supabase = await createClient();
  if (!supabase) return null;
  const { data } = await supabase.from("certificates").select("learner_name, course_slug, issued_at, verification_code, public").eq("verification_code", code).maybeSingle();
  if (!data || !data.public) return null;
  return { learnerName: data.learner_name as string, courseSlug: data.course_slug as string, issuedAt: data.issued_at as string, verificationCode: data.verification_code as string };
}

/** Public verification page. Only certificates the owner marked public resolve. */
export default async function CertificatePage({ params }: PageProps<"/certificate/[id]">) {
  const { id } = await params;
  const cert = await lookup(id);
  if (!cert) notFound();
  const course = getCourse(cert.courseSlug);
  if (!course) notFound();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="px-5 py-6 sm:px-8"><div className="mx-auto max-w-4xl"><Logo /></div></header>
      <main className="flex flex-1 items-center justify-center px-5 py-10">
        <article className="surface-raised w-full max-w-3xl p-10 sm:p-14">
          <div className="flex items-center justify-between">
            <Mark size={40} />
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-subtle">Certificaat{cert.verificationCode.startsWith("demo-") ? " · demo" : ""}</p>
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <p className="text-sm text-fg-muted">Hierbij verklaart {site.name} dat</p>
              <p className="mt-2 font-display text-4xl font-bold">{cert.learnerName}</p>
              <p className="mt-6 text-sm text-fg-muted">de cursus heeft afgerond</p>
              <p className="mt-1 font-display text-2xl font-bold">{course.title}</p>
              <p className="mt-2 text-sm text-fg-muted">en daarmee het eindproject <span className="font-medium text-fg">{course.builds}</span> heeft opgeleverd.</p>
            </div>
            <CourseVisual slug={course.slug} className="size-32 justify-self-center" />
          </div>
          <div className="mt-10 flex flex-wrap items-end justify-between gap-4 border-t border-line pt-6 text-xs text-fg-subtle">
            <div>
              <p>Uitgereikt {formatDate(cert.issuedAt)}</p>
              <p className="mt-1 font-mono">Verificatie: {cert.verificationCode}</p>
            </div>
            <p>{site.taglineInternational}</p>
          </div>
        </article>
      </main>
      {/* Delen en zelf beginnen: het certificaat is ook de eerste kennismaking voor wie het bekijkt. */}
      <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-center gap-3 px-5 pb-8">
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${site.url}/certificate/${cert.verificationCode}`)}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-11 items-center rounded-[10px] bg-bg-inverse px-5 text-[15px] font-medium text-fg-inverse transition-opacity hover:opacity-[0.88]"
        >
          Deel op LinkedIn
        </a>
        <Link href="/courses/ai-voor-ondernemers/preview/ai-zonder-jargon" className="inline-flex h-11 items-center rounded-[10px] px-5 text-[15px] font-medium text-fg ring-1 ring-inset ring-line-strong hover:bg-bg-muted">
          Zelf beginnen? De eerste les is gratis
        </Link>
      </div>
      <footer className="px-5 pb-8 text-center text-xs text-fg-muted">Geverifieerd via <Link href="/" className="underline underline-offset-4">{site.url.replace(/^https?:\/\//, "")}</Link></footer>
    </div>
  );
}
