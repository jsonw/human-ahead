"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { MotionConfig } from "motion/react";

/**
 * Register van podiumkaarten: een scènestap noemt een id (`exhibit`), de speler toont de kaart
 * onder het model. Scènes blijven zo data (ze gaan als JSON naar de browser); de kaarten zelf
 * laden pas als een les ze gebruikt. Nieuw patroon, eerst gevalideerd in één referentieles
 * (wat-is-geo-en-wat-verandert-er-werkelijk); nog niet uitrollen over het curriculum.
 */
const loading = () => <div aria-hidden className="h-48 animate-pulse rounded-[12px] border border-line bg-bg-elevated motion-reduce:animate-none" />;

const geo = (name: string) =>
  dynamic(
    () => (name === "GeoContentLab" ? import("@/lab/geo/GeoContentLab").then((m) => m.GeoContentLab) : import("@/lab/geo/GeoExhibits").then((m) => (m as unknown as Record<string, ComponentType>)[name])),
    { loading },
  );

const REGISTRY: Record<string, ComponentType> = {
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

export const EXHIBIT_IDS = Object.keys(REGISTRY);

export function hasExhibit(id: string | undefined): id is string {
  return Boolean(id && REGISTRY[id]);
}

/** De kaart bij een id, met beweging volgens de voorkeur van de lezer. Onbekend id: niets. */
export function ExhibitSlot({ id }: { id: string }) {
  const Inner = REGISTRY[id];
  if (!Inner) return null;
  return (
    <MotionConfig reducedMotion="user">
      <Inner />
    </MotionConfig>
  );
}
