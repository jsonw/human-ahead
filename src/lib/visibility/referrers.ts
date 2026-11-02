import { aiReferrerSources, type AiReferrerSource } from "@/config/ai-referrers";

/**
 * Classifies a referrer URL (or hostname) as an AI source. Pure: usable in
 * the collect endpoint, in imports from GA4/Plausible and in tests.
 * Host matching is suffix-based (`chatgpt.com` matches `www.chatgpt.com`);
 * entries containing a path (`bing.com/chat`) must match host + path prefix.
 */
export function classifyReferrer(referrer: string | null | undefined, sources: AiReferrerSource[] = aiReferrerSources): { source: string; host: string } {
  if (!referrer) return { source: "direct", host: "" };
  let host = "";
  let path = "/";
  try {
    const u = new URL(referrer.includes("://") ? referrer : `https://${referrer}`);
    host = u.hostname.toLowerCase();
    path = u.pathname + u.search;
  } catch {
    return { source: "other", host: "" };
  }
  for (const s of sources) {
    for (const pattern of s.hosts) {
      const [pHost, ...rest] = pattern.toLowerCase().split("/");
      const pPath = rest.length ? "/" + rest.join("/") : "";
      const hostMatch = host === pHost || host.endsWith(`.${pHost}`);
      if (hostMatch && (!pPath || path.startsWith(pPath))) return { source: s.id, host };
    }
  }
  return { source: "other", host };
}

/** Human label for a source id. */
export function sourceName(id: string, sources: AiReferrerSource[] = aiReferrerSources) {
  if (id === "direct") return "Direct";
  if (id === "other") return "Overig";
  return sources.find((s) => s.id === id)?.name ?? id;
}
