import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * Onze typeschaal gebruikt semantische namen (text-h1, text-copy). Zonder
 * deze uitbreiding ziet tailwind-merge `text-copy` aan voor een tekstkleur
 * en gooit het een eerder opgegeven `text-fg` weg — waardoor kleuren stil
 * verdwijnen. Hier vertellen we welke `text-*` namen een lettergrootte zijn.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["display", "h1", "h2", "h3", "lead", "copy", "ui", "label", "micro"] }],
    },
  },
});

/** Merge Tailwind classes; later classes win. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a number the Dutch way: 1.840 */
export function formatNumber(value: number) {
  return value.toLocaleString("nl-NL");
}

/** Format euros: € 349 or € 29,08 */
/**
 * Een aantal als woord, zoals in lopende tekst ("Negen cursussen"). Tot en met
 * twintig in letters, daarboven in cijfers. Zo blijft een kop kloppen als er
 * een cursus bijkomt.
 */
export function countWord(n: number, capital = false) {
  const words = ["nul", "één", "twee", "drie", "vier", "vijf", "zes", "zeven", "acht", "negen", "tien", "elf", "twaalf", "dertien", "veertien", "vijftien", "zestien", "zeventien", "achttien", "negentien", "twintig"];
  const w = words[n] ?? String(n);
  return capital ? w.charAt(0).toUpperCase() + w.slice(1) : w;
}

export function formatEuro(value: number, decimals: 0 | 2 = 0) {
  return (
    "€ " +
    value.toLocaleString("nl-NL", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })
  );
}

/** Format a date in Dutch: 12 oktober 2026 */
export function formatDate(value: string | Date) {
  const date = typeof value === "string" ? new Date(value) : value;
  return date.toLocaleDateString("nl-NL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Estimated reading time in minutes from a word count. */
export function readingTime(words: number) {
  return Math.max(1, Math.round(words / 220));
}

/** Only allow internal paths for redirects — never open redirects. */
export function safeInternalPath(value: unknown, fallback = "/app") {
  if (typeof value !== "string") return fallback;
  if (!value.startsWith("/") || value.startsWith("//")) return fallback;
  return value;
}

/** Turn a title into a URL slug. */
export function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
