"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { readConsent } from "@/lib/consent";

/**
 * First-party page analytics, only after analytics consent. Sends the path
 * (no query string, no referrer, no user agent) to our own endpoint.
 */
export function Analytics() {
  const pathname = usePathname();
  useEffect(() => {
    const send = () => {
      if (!readConsent()?.analytics) return;
      if (pathname.startsWith("/app") || pathname.startsWith("/admin")) return; // product events are server-side
      try {
        navigator.sendBeacon?.("/api/analytics", new Blob([JSON.stringify({ name: "page_view", props: { path: pathname } })], { type: "application/json" }));
      } catch {
        /* ignore */
      }
    };
    send();
    window.addEventListener("ha:consent:changed", send);
    return () => window.removeEventListener("ha:consent:changed", send);
  }, [pathname]);
  return null;
}

/** Call from client components for CTA clicks and practice events (walkthrough-usability-test.md); respects consent. */
export function trackClient(name: "cta_click" | "demo_started" | "practice_choice" | "practice_completed", props: Record<string, string | number | boolean> = {}) {
  if (!readConsent()?.analytics) return;
  try {
    navigator.sendBeacon?.("/api/analytics", new Blob([JSON.stringify({ name, props })], { type: "application/json" }));
  } catch {
    /* ignore */
  }
}
