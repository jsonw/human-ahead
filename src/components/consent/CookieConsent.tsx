"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { CONSENT_COOKIE, readConsent, serializeConsent, type ConsentState } from "@/lib/consent";

/**
 * Consent banner. Three equally weighted choices: accept all, only
 * necessary, customise. Nothing non-essential runs before a choice.
 * Re-openable from the footer ("Cookie-instellingen") via a custom event.
 */

const listeners = new Set<() => void>();
function emit() {
  for (const l of listeners) l();
}
function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}
function snapshot() {
  return typeof document === "undefined" ? "" : document.cookie;
}

export function openCookieSettings() {
  window.dispatchEvent(new CustomEvent("ha:consent:open"));
}

function write(c: Omit<ConsentState, "necessary" | "updatedAt" | "version">) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${serializeConsent(c)}; Path=/; Max-Age=${60 * 60 * 24 * 365}; SameSite=Lax${secure}`;
  emit();
  window.dispatchEvent(new CustomEvent("ha:consent:changed"));
}

export function CookieConsent() {
  const cookie = useSyncExternalStore(subscribe, snapshot, () => "");
  const consent = cookie ? readConsent() : null;
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [prefs, setPrefs] = useState({ preferences: true, analytics: false, marketing: false });

  useEffect(() => {
    const onOpen = () => {
      const current = readConsent();
      if (current) setPrefs({ preferences: current.preferences, analytics: current.analytics, marketing: current.marketing });
      setCustom(true);
      setOpen(true);
    };
    window.addEventListener("ha:consent:open", onOpen);
    return () => window.removeEventListener("ha:consent:open", onOpen);
  }, []);

  const visible = open || consent === null;
  if (!visible) return null;

  const choose = (c: { preferences: boolean; analytics: boolean; marketing: boolean }) => {
    write(c);
    setOpen(false);
    setCustom(false);
  };

  return (
    <div role="dialog" aria-modal="false" aria-labelledby="consent-title" className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-xl rounded-xl border border-line bg-bg-elevated p-5 shadow-float sm:inset-x-auto sm:right-5 sm:bottom-5">
      <p id="consent-title" className="font-display text-base font-bold">Cookies en gegevens</p>
      <p className="mt-1.5 text-sm text-fg-muted">We gebruiken noodzakelijke cookies om je in te loggen. Daarnaast kun je kiezen voor voorkeuren (thema) en privacyvriendelijke, first-party statistieken zonder tracking door derden. Geen advertentiecookies. <Link href="/cookies" className="underline underline-offset-4">Cookieverklaring</Link>.</p>
      {custom && (
        <ul className="mt-4 space-y-2 text-sm">
          <li className="flex items-start gap-3"><input type="checkbox" checked disabled className="mt-1 size-4" /><span><span className="font-medium">Noodzakelijk</span><span className="block text-xs text-fg-subtle">Inloggen, beveiliging, deze keuze. Altijd aan.</span></span></li>
          <li className="flex items-start gap-3"><input id="c-pref" type="checkbox" checked={prefs.preferences} onChange={(e) => setPrefs({ ...prefs, preferences: e.target.checked })} className="mt-1 size-4 accent-[var(--accent)]" /><label htmlFor="c-pref"><span className="font-medium">Voorkeuren</span><span className="block text-xs text-fg-subtle">Licht/donker thema en lokale checklist-vinkjes; blijven in je browser.</span></label></li>
          <li className="flex items-start gap-3"><input id="c-ana" type="checkbox" checked={prefs.analytics} onChange={(e) => setPrefs({ ...prefs, analytics: e.target.checked })} className="mt-1 size-4 accent-[var(--accent)]" /><label htmlFor="c-ana"><span className="font-medium">Statistieken</span><span className="block text-xs text-fg-subtle">Welke pagina&apos;s en knoppen gebruikt worden, first-party, zonder profiel of fingerprint.</span></label></li>
          <li className="flex items-start gap-3"><input id="c-mkt" type="checkbox" checked={prefs.marketing} onChange={(e) => setPrefs({ ...prefs, marketing: e.target.checked })} className="mt-1 size-4 accent-[var(--accent)]" /><label htmlFor="c-mkt"><span className="font-medium">Marketing</span><span className="block text-xs text-fg-subtle">Momenteel niet in gebruik. Mocht dat veranderen, dan vragen we het opnieuw.</span></label></li>
        </ul>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {custom ? (
          <button type="button" onClick={() => choose(prefs)} className="rounded-full bg-bg-inverse px-4 py-2 text-sm font-medium text-fg-inverse">Keuze opslaan</button>
        ) : (
          <>
            <button type="button" onClick={() => choose({ preferences: true, analytics: true, marketing: false })} className="rounded-full bg-bg-inverse px-4 py-2 text-sm font-medium text-fg-inverse">Accepteren</button>
            <button type="button" onClick={() => choose({ preferences: false, analytics: false, marketing: false })} className="rounded-full border border-line-strong bg-bg-elevated px-4 py-2 text-sm font-medium">Alleen noodzakelijk</button>
            <button type="button" onClick={() => setCustom(true)} className="rounded-full px-4 py-2 text-sm font-medium text-fg-muted underline-offset-4 hover:underline">Aanpassen</button>
          </>
        )}
      </div>
    </div>
  );
}
