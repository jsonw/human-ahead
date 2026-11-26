import type { Metadata } from "next";
import Link from "next/link";
import { findLesson, getCourse } from "@/content/courses";
import { Check } from "lucide-react";
import { GoogleButton, RegisterForm } from "@/components/auth/AuthForms";
import { aheadOffer, foundingOffer, getPlan, type PlanId } from "@/config/pricing";
import { supabaseConfigured } from "@/lib/supabase/env";
import { formatEuro } from "@/lib/utils";

export const metadata: Metadata = { title: "Start gratis", robots: { index: false } };

export default async function RegisterPage({ searchParams }: PageProps<"/register">) {
  const params = await searchParams;
  const raw = typeof params.plan === "string" ? params.plan : "explore";
  const planParam = ["explore", "ahead", "ahead-pro", "founding"].includes(raw) ? raw : "explore";
  const plan = getPlan((planParam === "founding" ? "ahead" : planParam) as PlanId);
  // Waar de bezoeker vandaan komt, blijft zichtbaar: een les, een cursus of de demo.
  const nextPath = typeof params.next === "string" ? params.next : "";
  const courseParam = typeof params.course === "string" ? getCourse(params.course) : undefined;
  const lessonMatch = /^\/app\/courses\/([^/]+)\/([^/#?]+)/.exec(nextPath);
  const lessonCourse = lessonMatch ? getCourse(lessonMatch[1]) : undefined;
  const lessonTitle = lessonCourse ? findLesson(lessonCourse, lessonMatch![2])?.lesson.title : undefined;
  const context = lessonTitle
    ? `Na registratie ga je verder met: ${lessonTitle} (${lessonCourse!.title}).`
    : courseParam
      ? `Je koos: ${courseParam.title}. Na registratie staat de cursus voor je klaar.`
      : params.from === "demo"
        ? "Je komt uit de demo. Met een eigen account bewaar je je voortgang, notities en materiaal."
        : null;
  const isFounding = planParam === "founding" && foundingOffer.active;

  return (
    <div className="grid w-full max-w-4xl gap-10 lg:grid-cols-[1.1fr_1fr]">
      <div>
        <h1 className="text-3xl font-bold">{plan.id === "explore" ? "Start gratis" : `Start met ${plan.name}`}</h1>
        <p className="mt-2.5 text-sm text-fg-muted">
          {plan.id === "explore"
            ? "Een account is genoeg om te beginnen. Geen betaalgegevens nodig."
            : "Maak eerst je account aan. Na het bevestigen van je e-mailadres rond je het lidmaatschap af."}
        </p>
        {context && <p className="mt-3 rounded-[10px] bg-bg-muted px-4 py-3 text-sm text-fg">{context}</p>}
        {!supabaseConfigured && (
          <p className="mt-6 rounded-md border border-line bg-bg-muted/60 px-4 py-3 text-sm text-fg-muted">
            Registreren werkt zodra de database is gekoppeld. Zie <code className="font-mono text-xs">.env.example</code>.
          </p>
        )}
        <div className="mt-8 space-y-5">
          <GoogleButton next={planParam === "explore" ? "/app/onboarding" : `/app/onboarding?plan=${planParam}`} label="Doorgaan met Google" />
          <RegisterForm plan={planParam} next={lessonTitle ? nextPath : courseParam ? `/app/courses/${courseParam.slug}` : undefined} />
        </div>
        <p className="mt-8 text-center text-sm text-fg-subtle">
          Heb je al een account?{" "}
          <Link href="/login" className="text-accent-text underline underline-offset-4">Inloggen</Link>
        </p>
      </div>

      <aside className="surface p-7">
        <p className="font-mono text-label uppercase tracking-[0.14em] text-accent-text">{isFounding ? "Founding Member" : plan.name}</p>
        <p className="mt-2 font-display text-2xl font-bold">
          {plan.id === "explore" ? "€ 0" : isFounding ? `${formatEuro(foundingOffer.yearly)} / jaar` : `${formatEuro(plan.yearly!)} / jaar`}
        </p>
        {plan.id !== "explore" && !isFounding && plan.monthly && <p className="text-sm text-fg-subtle">of {formatEuro(plan.monthly)} per maand</p>}
        {isFounding && <p className="text-sm text-fg-subtle">{aheadOffer().terms}</p>}
        <p className="mt-3 text-sm text-fg-muted">{plan.headline}</p>
        <ul className="mt-5 space-y-2">
          {plan.includes.slice(0, 7).map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-fg-muted">
              <Check className="mt-0.5 size-4 shrink-0 text-accent-text" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
        {plan.id !== "explore" && (
          <p className="mt-5 text-xs text-fg-subtle">
            Je begint altijd met een Explore-account. Betaling volgt pas na e-mailbevestiging; je kunt ook eerst rondkijken.
          </p>
        )}
      </aside>
    </div>
  );
}
