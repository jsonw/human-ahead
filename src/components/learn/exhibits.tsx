"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { MotionConfig } from "motion/react";
import type { ExhibitId } from "@/components/learn/exhibit-ids";

/**
 * Register van podiumkaarten: een scènestap noemt een id (`exhibit`), de speler toont de kaart
 * onder het model. Scènes blijven zo data (ze gaan als JSON naar de browser); de kaarten zelf
 * laden pas als een les ze gebruikt. Begonnen in de GEO-referentieles; daarna per les toegevoegd.
 */
const loading = () => <div aria-hidden className="h-48 animate-pulse rounded-[12px] border border-line bg-bg-elevated motion-reduce:animate-none" />;

const geo = (name: string) =>
  dynamic(
    () => (name === "GeoContentLab" ? import("@/lab/geo/GeoContentLab").then((m) => m.GeoContentLab) : import("@/lab/geo/GeoExhibits").then((m) => (m as unknown as Record<string, ComponentType>)[name])),
    { loading },
  );

const jargon = (name: string) => dynamic(() => import("@/lab/jargon/JargonExhibits").then((m) => (m as unknown as Record<string, ComponentType>)[name]), { loading });

const bouw = (name: string) => dynamic(() => import("@/lab/assistant/AssistantExhibits").then((m) => (m as unknown as Record<string, ComponentType>)[name]), { loading });

const pos = (name: string) => dynamic(() => import("@/lab/positionering/PositioneringExhibits").then((m) => (m as unknown as Record<string, ComponentType>)[name]), { loading });

const REGISTRY: Record<ExhibitId, ComponentType> = {
  // Positionering en kanaal (werkplaats)
  "pos-bouwer": pos("PosBouwer"),
  "pos-test": pos("PosTest"),
  "pos-bewijs": pos("PosBewijs"),
  "pos-waarmaken": pos("PosWaarmaken"),
  "pos-kanaal": pos("PosKanaal"),
  "pos-kaart": pos("PosKaart"),
  // We bouwen een bedrijfsassistent (referentieles voor de leerlus)
  "bouw-doel": bouw("BouwDoel"),
  "bouw-nulmeting": bouw("BouwNulmeting"),
  "bouw-kennis": bouw("BouwKennis"),
  "bouw-instructie": bouw("BouwInstructie"),
  "bouw-test": bouw("BouwTest"),
  "bouw-regel": bouw("BouwRegel"),
  "bouw-retest": bouw("BouwRetest"),
  "bouw-recap": bouw("BouwRecap"),
  // AI zonder jargon (ai-vier-lagen)
  "jargon-claims": jargon("JargonClaims"),
  "jargon-regels": jargon("JargonRegels"),
  "jargon-ml": jargon("JargonMl"),
  "jargon-genai": jargon("JargonGenai"),
  "jargon-agent": jargon("JargonAgent"),
  "jargon-sort": jargon("JargonSort"),
  "jargon-recap": jargon("JargonRecap"),
  // Wat is GEO en wat verandert er werkelijk?
  "geo-vraag": geo("GeoVraag"),
  "geo-definitie": geo("GeoDefinitie"),
  "geo-overlap": geo("GeoOverlap"),
  "geo-trechter": geo("GeoTrechter"),
  "geo-passage": geo("GeoPassage"),
  "geo-vergelijk": geo("GeoVergelijk"),
  "geo-verbeter": geo("GeoVerbeter"),
  "geo-onzeker": geo("GeoOnzeker"),
  "geo-meten": geo("GeoMeten"),
  "geo-lab": geo("GeoContentLab"),
  "geo-recap": geo("GeoRecap"),
};


export function hasExhibit(id: string | undefined): id is ExhibitId {
  return Boolean(id && id in REGISTRY);
}

/** De kaart bij een id, met beweging volgens de voorkeur van de lezer. Onbekend id: niets. */
export function ExhibitSlot({ id }: { id: ExhibitId }) {
  const Inner = REGISTRY[id];
  if (!Inner) return null;
  return (
    <MotionConfig reducedMotion="user">
      <Inner />
    </MotionConfig>
  );
}
