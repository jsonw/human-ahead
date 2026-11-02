"use client";

import { openCookieSettings } from "./CookieConsent";

export function CookieSettingsButton() {
  return (
    <button type="button" onClick={openCookieSettings} className="hover:text-fg">
      Cookie-instellingen
    </button>
  );
}
