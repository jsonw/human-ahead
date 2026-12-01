"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Award, CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { setLessonComplete } from "@/app/app/actions";
import { useShellOptional } from "@/components/learn/AppShell";
import { getBadge } from "@/content/gamification";
import { cn } from "@/lib/utils";
import { CredentialReveal } from "@/components/credentials/CredentialReveal";
import type { CredentialKind } from "@/content/credentials";

export type Reward = { xp: number; badges: string[]; moduleDone?: string; courseDone?: boolean; certificate?: string; weekGoal?: boolean; credentials?: Array<{ kind: CredentialKind; subject: string; title: string; code?: string }> };

/**
 * Afronden: één primaire knop per moment. Eerst "Rond af"; daarna staat er wat je verdiende
 * (XP, badges, module of cursus af, het certificaat) en wordt de knop "Volgende les".
 * Ongedaan maken blijft een rustige tekstlink. In de demo zegt de bevestiging eerlijk dat
 * niets bewaard blijft.
 */
export function LessonCompleteButton({
  courseSlug,
  lessonSlug,
  initial,
  next,
  courseHref,
  compact = false,
}: {
  courseSlug: string;
  lessonSlug: string;
  initial: boolean;
  /** De volgende les; zonder: terug naar het cursusoverzicht. */
  next?: { href: string; title: string } | null;
  courseHref?: string;
  /** Alleen de afrondknop, zonder vervolgknop (tekstles: de navigatie staat eronder). */
  compact?: boolean;
}) {
  const router = useRouter();
  const shell = useShellOptional();
  const demo = Boolean(shell?.user.isDemo);
  const [done, setDone] = useState(initial);
  const [reward, setReward] = useState<Reward | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const toggle = (value: boolean) => {
    setDone(value);
    setError(null);
    start(async () => {
      const res = await setLessonComplete(courseSlug, lessonSlug, value);
      if (!res.ok) {
        setDone(!value);
        setError(res.message ?? "Opslaan mislukt.");
        return;
      }
      setReward(value ? { xp: res.xp ?? 0, badges: res.badges ?? [], moduleDone: res.moduleDone, courseDone: res.courseDone, certificate: res.certificate, weekGoal: res.weekGoal, credentials: res.credentials } : null);
      router.refresh();
    });
  };

  const primary = "inline-flex h-11 items-center justify-center gap-2 rounded-[10px] bg-bg-inverse px-5 text-[15px] font-medium text-fg-inverse transition-opacity hover:opacity-[0.88] disabled:opacity-60";
  const nextHref = next?.href ?? courseHref;

  return (
    <div className="flex flex-col gap-3">
      {done && <RewardNote reward={reward} demo={demo} onUndo={() => toggle(false)} pending={pending} />}
      <div className={cn("flex flex-wrap items-center gap-3", compact && "justify-start")}>
        {!done ? (
          <button type="button" onClick={() => toggle(true)} disabled={pending} aria-pressed={false} className={primary}>
            {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <CheckCircle2 className="size-4" aria-hidden />}
            Rond deze les af
          </button>
        ) : !compact && nextHref ? (
          <Link href={nextHref} className={primary}>
            {next ? "Volgende les" : "Naar het cursusoverzicht"}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        ) : (
          <button type="button" aria-pressed className="inline-flex h-11 items-center gap-2 rounded-[10px] px-4 text-[15px] font-medium text-ok-text ring-1 ring-inset ring-ok" onClick={() => toggle(false)} disabled={pending}>
            <CheckCircle2 className="size-4" aria-hidden />
            Afgerond
          </button>
        )}
      </div>
      {error && <p role="alert" className="text-xs text-error-text">{error}</p>}
    </div>
  );
}

/** Wat je verdiende bij het afronden: XP, weekdoel, badges, bewijzen of certificaat. Ook gebruikt na de afrondingsquiz. */
export function RewardNote({ reward, demo, onUndo, pending }: { reward: Reward | null; demo: boolean; onUndo?: () => void; pending?: boolean }) {
  return (
    <div role="status" className="rounded-[12px] bg-ok-soft px-4 py-3 text-[15px] leading-[1.5] text-fg">
      <p className="flex items-center gap-2 font-semibold text-ok-text">
        <CheckCircle2 className="size-4" aria-hidden />
        {reward?.courseDone ? "Cursus afgerond." : reward?.moduleDone ? `Module afgerond: ${reward.moduleDone}` : "Les afgerond"}
        {reward && reward.xp > 0 && <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-bg-inverse px-2.5 py-0.5 text-[13px] text-fg-inverse font-medium"><Sparkles className="size-3" aria-hidden />+{reward.xp} XP</span>}
      </p>
      {reward?.weekGoal && <p className="mt-1">Weekdoel gehaald.</p>}
      {reward && reward.badges.length > 0 && <p className="mt-1">Nieuwe badge: <strong>{reward.badges.map((b) => getBadge(b)?.name ?? b).join(", ")}</strong></p>}
      {reward?.credentials && reward.credentials.length > 0 && <CredentialReveal items={reward.credentials} />}
      {reward?.certificate && !reward.credentials?.length && (
        <p className="mt-1">
          Je certificaat staat klaar.{" "}
          <Link href={`/verify/${reward.certificate}`} className="inline-flex items-center gap-1 font-medium underline underline-offset-4">
            <Award className="size-3.5" aria-hidden />
            Bekijk je certificaat
          </Link>
        </p>
      )}
      <p className="mt-1 text-[13.5px] text-fg-muted">
        {demo ? "In de demo wordt dit na de sessie gewist. Begin gratis om je voortgang te bewaren." : "Je voortgang is opgeslagen."}{" "}
        {onUndo && (
          <button type="button" onClick={onUndo} disabled={pending} className="underline underline-offset-4 hover:text-fg">
            Ongedaan maken
          </button>
        )}
      </p>
    </div>
  );
}
