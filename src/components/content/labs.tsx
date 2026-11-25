"use client";

import { MotionConfig } from "motion/react";
import dynamic from "next/dynamic";
import type { ComponentType } from "react";

/**
 * Labs in een les. Elk lab laadt pas als de les het gebruikt (code-split
 * per lab), en alle Motion-animaties volgen de voorkeur voor minder
 * beweging van de lezer (`reducedMotion="user"`).
 */
const loading = () => <div aria-hidden className="stage my-8 h-72 animate-pulse rounded-[10px] border border-line motion-reduce:animate-none" />;

function wrap<P extends object>(load: () => Promise<ComponentType<P>>): ComponentType<P> {
  // Alleen in de browser: een lab werkt toch pas met JavaScript, en zonder serverrender streamt Next
  // geen apart Suspense-segment dat in de lestekst als extra (verborgen) kind kan achterblijven.
  const Inner = dynamic(load, { loading, ssr: false });
  // De omhullende div blijft hetzelfde DOM-element vóór en ná het laden, zodat de
  // lesspeler (die stappen toont door directe kinderen te verbergen) hem kan verbergen.
  return function Lab(props: P) {
    return (
      <div data-lab-wrap>
        <MotionConfig reducedMotion="user">
          <Inner {...props} />
        </MotionConfig>
      </div>
    );
  };
}

export const TokenizerLab = wrap(() => import("@/lab/TokenizerLab").then((m) => m.TokenizerLab));
export const NextTokenLab = wrap(() => import("@/lab/NextTokenLab").then((m) => m.NextTokenLab));
export const EmbeddingSpace = wrap(() => import("@/lab/EmbeddingSpace").then((m) => m.EmbeddingSpace));
export const AttentionLab = wrap(() => import("@/lab/AttentionLab").then((m) => m.AttentionLab));
export const PatternOrFactLab = wrap(() => import("@/lab/PatternOrFactLab").then((m) => m.PatternOrFactLab));
