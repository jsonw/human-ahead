/**
 * Internal link crawler: starts at / and the sitemap, follows every
 * same-origin <a href>, reports non-2xx/3xx responses. Public routes only
 * (app/admin require a session and are covered by Playwright).
 *   npm run check:links  (expects the dev or prod server on BASE_URL)
 */
export {};

const base = (process.env.BASE_URL ?? "http://localhost:3210").replace(/\/$/, "");
const seen = new Set<string>();
const queue: string[] = ["/"];
const broken: Array<[string, number | string, string]> = [];
const SKIP = /^(mailto:|tel:|javascript:|#)/;

async function fetchText(url: string) {
  const res = await fetch(url, { redirect: "manual", headers: { "user-agent": "ha-linkcheck" } });
  const type = res.headers.get("content-type") ?? "";
  return { status: res.status, html: type.includes("html") || type.includes("xml") ? await res.text() : "" };
}

try {
  const sm = await fetchText(`${base}/sitemap.xml`);
  for (const m of sm.html.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const u = new URL(m[1]);
    queue.push(u.pathname);
  }
} catch {
  /* sitemap optional */
}

while (queue.length) {
  const pathName = queue.shift()!;
  const clean = pathName.split("#")[0];
  if (seen.has(clean) || clean.startsWith("/app") || clean.startsWith("/admin") || clean.startsWith("/api") || clean.startsWith("/demo")) continue;
  seen.add(clean);
  let res: { status: number; html: string };
  try {
    res = await fetchText(`${base}${clean}`);
  } catch (e) {
    broken.push([clean, e instanceof Error ? e.message : "fetch failed", "crawl"]);
    continue;
  }
  if (res.status >= 400) {
    broken.push([clean, res.status, "crawl"]);
    continue;
  }
  for (const m of res.html.matchAll(/href="([^"]+)"/g)) {
    const href = m[1];
    if (SKIP.test(href)) continue;
    let target: URL;
    try {
      target = new URL(href, base);
    } catch {
      continue;
    }
    if (target.origin !== base) continue;
    const p = target.pathname;
    if (!seen.has(p)) queue.push(p);
  }
}

console.log(`Checked ${seen.size} internal URLs.`);
if (broken.length) {
  for (const [u, s] of broken) console.error(`broken ${s}  ${u}`);
  process.exit(1);
}
