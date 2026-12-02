"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * "Minder beweging" zonder hydratatiefout (02-12-2026). `useReducedMotion` van motion geeft op de server
 * null en in de browser meteen de echte waarde; een onderdeel dat daarop iets anders rendert (tekst, een
 * pauzeknop) wijkt dan af van de server-HTML. Hier is de waarde tijdens het hydrateren altijd false en
 * daarna de echte instelling; React rendert dan opnieuw, zonder fout.
 */
export function useReducedMotionSafe(): boolean {
  return useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
}
