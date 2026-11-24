"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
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
    <div role="dialog" aria-modal="false" aria-labelledby="consent-title" className="surface-raised fixed inset-x-3 bottom-3 z-[70] max-w-[380px] p-5 sm:inset-x-auto sm:bottom-5 sm:left-5">
      <p id="consent-title" className="font-display text-[16px] font-semibold">Cookies en gegevens</p>
      <p className="mt-1.5 text-[14px] leading-[1.5] text-fg-muted">We gebruiken noodzakelijke cookies om je in te loggen. Daarnaast kun je kiezen voor voorkeuren (thema) en privacyvriendelijke, first-party statistieken zonder tracking door derden. Geen advertentiecookies. <Link href="/cookies" className="underline underline-offset-4">Cookieverklaring</Link>.</p>
      {custom && (
        <ul className="mt-4 space-y-2 text-sm">
          <li className="flex items-start gap-3"><input type="checkbox" checked disabled className="mt-1 size-4" /><span><span className="font-medium">Noodzakelijk</span><span className="block text-xs text-fg-subtle">Inloggen, beveiliging, deze keuze. Altijd aan.</span></span></li>
          <li className="flex items-start gap-3"><input id="c-pref" type="checkbox" checked={prefs.preferences} onChange={(e) => setPrefs({ ...prefs, preferences: e.target.checked })} className="mt-1 size-4 accent-[var(--edge)]" /><label htmlFor="c-pref"><span className="font-medium">Voorkeuren</span><span className="block text-xs text-fg-subtle">Licht/donker thema en lokale checklist-vinkjes; blijven in je browser.</span></label></li>
          <li className="flex items-start gap-3"><input id="c-ana" type="checkbox" checked={prefs.analytics} onChange={(e) => setPrefs({ ...prefs, analytics: e.target.checked })} className="mt-1 size-4 accent-[var(--edge)]" /><label htmlFor="c-ana"><span className="font-medium">Statistieken</span><span className="block text-xs text-fg-subtle">Welke pagina&apos;s en knoppen gebruikt worden, first-party, zonder profiel of fingerprint.</span></label></li>
          <li className="flex items-start gap-3"><input id="c-mkt" type="checkbox" checked={prefs.marketing} onChange={(e) => setPrefs({ ...prefs, marketing: e.target.checked })} className="mt-1 size-4 accent-[var(--edge)]" /><label htmlFor="c-mkt"><span className="font-medium">Marketing</span><span className="block text-xs text-fg-subtle">Momenteel niet in gebruik. Mocht dat veranderen, dan vragen we het opnieuw.</span></label></li>
        </ul>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {custom ? (
          <Button size="sm" onClick={() => choose(prefs)}>Keuze opslaan</Button>
        ) : (
          <>
            <Button size="sm" onClick={() => choose({ preferences: true, analytics: true, marketing: false })}>Accepteren</Button>
            <Button size="sm" variant="secondary" onClick={() => setCustom(true)}>Instellen</Button>
            <Button size="sm" variant="ghost" onClick={() => choose({ preferences: false, analytics: false, marketing: false })}>Alleen noodzakelijk</Button>
          </>
        )}
      </div>
    </div>
  );
}
