import { useId } from "react";
import { courseHue, type Hue } from "@/content/hues";
import { KIND_LABEL, type CredentialKind } from "@/content/credentials";
import { cn } from "@/lib/utils";
import { INNER, OUTLINE, SYMBOL } from "@/components/credentials/badge-geometry";

/**
 * De badge van een Human Ahead-bewijs (docs/human-ahead/achievement-design-system.md).
 *
 * Eén systeem, vier vormen die het soort bewijs dragen, zodat een afgeronde cursus niet lijkt op
 * een getoetste: zegel (cursus afgerond), zeshoek (kennis getoetst), ruit (leerroute), schild
 * (toegepast project). Kleur = pigment van de cursus. De soort staat als tekst langs de rand;
 * de titel staat níet in de badge maar ernaast, zodat hij leesbaar blijft.
 *
 * Toestanden: earned (vol), progress (contour met voortgangsboog), available (contour),
 * locked (contour, slot), revoked (grijs, doorgestreept). Nooit alleen kleur: vorm, tekst en
 * symbool dragen de toestand ook.
 */
export type BadgeState = "earned" | "progress" | "available" | "locked" | "revoked";

export function CredentialBadge({
  kind,
  subject,
  hue: hueProp,
  state = "earned",
  progress = 0,
  size = 120,
  className,
  title,
}: {
  kind: CredentialKind;
  /** Cursus-slug voor het pigment (leerroutes en projecten mogen een hue meegeven). */
  subject?: string;
  hue?: Hue;
  state?: BadgeState;
  /** 0–1, alleen bij state "progress". */
  progress?: number;
  size?: number;
  className?: string;
  /** Toegankelijke naam; zonder: decoratief (de tekst ernaast draagt de betekenis). */
  title?: string;
}) {
  const id = useId().replace(/:/g, "");
  const hue = hueProp ?? (subject ? courseHue(subject) : "lavender");
  const full = state === "earned";
  const muted = state === "revoked";
  const fill = full ? `var(--tint-${hue})` : "var(--bg-elevated)";
  const ink = muted ? "var(--fg-subtle)" : `var(--ink-${hue})`;
  const label = KIND_LABEL[kind].toUpperCase();
  const arc = "M36 100a64 64 0 0 0 128 0";
  const len = 2 * Math.PI * 92;
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={cn("shrink-0", className)} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true} data-badge={kind} data-state={state}>
      <defs>
        <path id={`arc-${id}`} d={arc} />
      </defs>
      {/* Plint: dezelfde verschoven onderlaag als de objecten op het podium. */}
      <path d={OUTLINE[kind]} transform="translate(0 5)" fill={full ? `var(--line-${hue})` : "var(--bg-muted)"} stroke="var(--edge)" strokeWidth="2.5" strokeLinejoin="round" opacity={muted ? 0.5 : 1} />
      <path d={OUTLINE[kind]} fill={fill} stroke={muted ? "var(--fg-subtle)" : "var(--edge)"} strokeWidth="2.5" strokeLinejoin="round" strokeDasharray={state === "available" || state === "locked" ? "6 5" : undefined} />
      <path d={INNER[kind]} fill="none" stroke={ink} strokeWidth="1.6" strokeLinejoin="round" opacity={full ? 0.9 : 0.55} />
      {/* Fijne ring van streepjes: de vakmatige rand van een zegel, alleen bij een behaald bewijs. */}
      {full && kind === "completion" && <circle cx="100" cy="100" r="74" fill="none" stroke={ink} strokeWidth="5" strokeDasharray="1.2 5.4" opacity="0.55" />}
      <path d={SYMBOL[kind]} fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity={full ? 1 : 0.6} />
      <text fontFamily="var(--font-mono)" fontSize="11" letterSpacing="2.2" fill={ink} opacity={full ? 1 : 0.75}>
        <textPath href={`#arc-${id}`} startOffset="50%" textAnchor="middle">
          {label}
        </textPath>
      </text>
      {/* Merkteken bovenaan: Human Ahead als uitgever. */}
      <g transform="translate(91 52)" fill={muted ? "var(--fg-subtle)" : "var(--edge)"} opacity={full ? 1 : 0.6}>
        <rect x="0" y="0" width="5" height="16" rx="1" />
        <rect x="13" y="0" width="5" height="16" rx="1" />
        <rect x="0" y="6" width="18" height="4" rx="1" />
      </g>
      {state === "progress" && <circle cx="100" cy="100" r="92" fill="none" stroke="var(--edge)" strokeWidth="3" strokeLinecap="round" strokeDasharray={`${(Math.max(0, Math.min(1, progress)) * len).toFixed(1)} ${len.toFixed(1)}`} transform="rotate(-90 100 100)" />}
      {state === "locked" && (
        <g transform="translate(150 148)">
          <circle r="16" fill="var(--bg-elevated)" stroke="var(--edge)" strokeWidth="2" />
          <rect x="-7" y="-2" width="14" height="10" rx="2" fill="var(--edge)" />
          <path d="M-4.5-2v-3a4.5 4.5 0 0 1 9 0v3" fill="none" stroke="var(--edge)" strokeWidth="2" />
        </g>
      )}
      {muted && <path d="M40 160 160 40" stroke="var(--error)" strokeWidth="5" strokeLinecap="round" />}
    </svg>
  );
}
