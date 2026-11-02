import { isIP } from "node:net";
import { lookup } from "node:dns/promises";

/**
 * SSRF-safe fetch for the GEO Readiness Audit.
 *
 * - http(s) only; no credentials in the URL
 * - hostname resolved and rejected when it points at loopback, private,
 *   link-local (incl. cloud metadata 169.254.169.254), multicast or
 *   reserved ranges — IPv4 and IPv6, including IPv4-mapped IPv6
 * - redirects followed manually (max 3) and re-validated every hop
 * - hard timeout and a response-size cap
 */

export type SafeFetchResult = { ok: true; url: string; status: number; html: string; headers: Headers; redirects: number } | { ok: false; error: string };

const MAX_BYTES = 1_500_000;
const MAX_REDIRECTS = 3;
const TIMEOUT_MS = 8_000;

export function isPrivateIp(ip: string): boolean {
  const v = isIP(ip);
  if (v === 4) {
    const [a, b] = ip.split(".").map(Number);
    if (a === 10 || a === 127 || a === 0) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT
    if (a >= 224) return true; // multicast / reserved
    return false;
  }
  if (v === 6) {
    const lower = ip.toLowerCase();
    if (lower === "::1" || lower === "::") return true;
    if (lower.startsWith("fe80:") || lower.startsWith("fc") || lower.startsWith("fd")) return true;
    if (lower.startsWith("ff")) return true;
    const mapped = lower.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
    if (mapped) return isPrivateIp(mapped[1]);
    return false;
  }
  return true; // not an IP: caller must resolve first
}

export function validateAuditUrl(input: string): { ok: true; url: URL } | { ok: false; error: string } {
  let url: URL;
  try {
    url = new URL(input.trim());
  } catch {
    return { ok: false, error: "Dit is geen geldige URL." };
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return { ok: false, error: "Alleen http(s)-adressen." };
  if (url.username || url.password) return { ok: false, error: "URL's met inloggegevens zijn niet toegestaan." };
  const host = url.hostname.toLowerCase();
  if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local") || host.endsWith(".internal") || !host.includes(".")) {
    return { ok: false, error: "Interne adressen kunnen niet worden geaudit." };
  }
  if (isIP(host) && isPrivateIp(host)) return { ok: false, error: "Interne adressen kunnen niet worden geaudit." };
  return { ok: true, url };
}

async function resolvesToPublic(hostname: string): Promise<boolean> {
  if (isIP(hostname)) return !isPrivateIp(hostname);
  try {
    const records = await lookup(hostname, { all: true });
    if (records.length === 0) return false;
    return records.every((r) => !isPrivateIp(r.address));
  } catch {
    return false;
  }
}

export async function safeFetch(input: string): Promise<SafeFetchResult> {
  const v = validateAuditUrl(input);
  if (!v.ok) return v;
  let current = v.url;
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    if (!(await resolvesToPublic(current.hostname))) return { ok: false, error: "Het adres verwijst naar een niet-publiek netwerk." };
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const res = await fetch(current, {
        redirect: "manual",
        signal: controller.signal,
        headers: { "user-agent": "HumanAhead-GEO-Audit/1.0 (+https://humanahead.nl/redactie)", accept: "text/html,application/xhtml+xml" },
      });
      if (res.status >= 300 && res.status < 400) {
        const loc = res.headers.get("location");
        if (!loc) return { ok: false, error: "Redirect zonder bestemming." };
        const nextUrl = new URL(loc, current);
        const nv = validateAuditUrl(nextUrl.toString());
        if (!nv.ok) return nv;
        current = nv.url;
        continue;
      }
      const type = res.headers.get("content-type") ?? "";
      if (!type.includes("html") && !type.includes("xml")) return { ok: false, error: "De pagina levert geen HTML op." };
      const reader = res.body?.getReader();
      if (!reader) return { ok: false, error: "Lege respons." };
      const chunks: Uint8Array[] = [];
      let size = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > MAX_BYTES) {
          reader.cancel();
          break;
        }
        chunks.push(value);
      }
      const html = new TextDecoder("utf-8", { fatal: false }).decode(concat(chunks));
      return { ok: true, url: current.toString(), status: res.status, html, headers: res.headers, redirects: hop };
    } catch (e) {
      return { ok: false, error: e instanceof Error && e.name === "AbortError" ? "De pagina reageerde niet binnen 8 seconden." : "De pagina kon niet worden opgehaald." };
    } finally {
      clearTimeout(timer);
    }
  }
  return { ok: false, error: "Te veel redirects." };
}

function concat(chunks: Uint8Array[]) {
  const total = chunks.reduce((n, c) => n + c.byteLength, 0);
  const out = new Uint8Array(total);
  let off = 0;
  for (const c of chunks) {
    out.set(c, off);
    off += c.byteLength;
  }
  return out;
}

/** Lightweight HEAD/GET existence probe for robots.txt and sitemap.xml (same guards). */
export async function safeProbe(input: string): Promise<{ status: number; body: string } | null> {
  const v = validateAuditUrl(input);
  if (!v.ok) return null;
  if (!(await resolvesToPublic(v.url.hostname))) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5_000);
  try {
    const res = await fetch(v.url, { redirect: "manual", signal: controller.signal, headers: { "user-agent": "HumanAhead-GEO-Audit/1.0" } });
    const text = res.status === 200 ? (await res.text()).slice(0, 20_000) : "";
    return { status: res.status, body: text };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
