import { describe, expect, it } from "vitest";
import { evaluate, parsePage } from "@/lib/geo/audit";
import { isPrivateIp, validateAuditUrl } from "@/lib/geo/safe-fetch";

const good = `<!doctype html><html lang="nl"><head><title>Is een warmtepomp zinvol voor mijn jaren-80-woning?</title>
<meta name="description" content="Een warmtepomp is in een goed geïsoleerde woning meestal rendabel; wij leggen uit hoe we dat beoordelen.">
<link rel="canonical" href="https://vandijk.example/warmtepomp"><meta property="og:title" content="x"><meta property="og:image" content="https://vandijk.example/og.jpg">
<script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"LocalBusiness","name":"Van Dijk"},{"@type":"FAQPage"},{"@type":"BreadcrumbList"},{"@type":"Service"}]}</script></head>
<body><main><h1>Is een warmtepomp zinvol voor mijn jaren-80-woning?</h1><p>Een warmtepomp is in een goed geïsoleerde woning uit 1990 of later meestal rendabel; in een slecht geïsoleerde woning van vóór 1975 vaak niet zonder extra maatregelen. Hieronder leggen we uit hoe we dat beoordelen.</p>
<h2>Wanneer wel?</h2><p>${"tekst ".repeat(120)}</p><h2>Wanneer niet?</h2><p>${"tekst ".repeat(120)}</p><h2>Wat kost het?</h2><p>Gemiddeld 12.500 euro, 40 projecten, 35% besparing. <a href="https://www.rvo.nl">RVO</a></p>
<p>Geschreven door Kees van Dijk · <time datetime="2026-09-01">1 september 2026</time></p>
<a href="/diensten">Diensten</a><a href="/over-ons">Over ons</a><a href="/cv">CV</a><a href="/elektra">Elektra</a><a href="/contact">Contact</a><a href="/cases">Cases</a>
<a href="tel:0331234567">Bel ons</a><button>Offerte aanvragen</button></main></body></html>`;

describe("GEO audit parser", () => {
  it("extracts the observable facts", () => {
    const f = parsePage(good, "https://vandijk.example/warmtepomp");
    expect(f.title).toContain("warmtepomp");
    expect(f.h1).toHaveLength(1);
    expect(f.hasOrgSchema).toBe(true);
    expect(f.hasFaqSchema).toBe(true);
    expect(f.hasBreadcrumbSchema).toBe(true);
    expect(f.links.internal).toBeGreaterThanOrEqual(5);
    expect(f.links.external).toBe(1);
    expect(f.hasAuthorSignal).toBe(true);
    expect(f.hasDateSignal).toBe(true);
    expect(f.hasCta).toBe(true);
    expect(f.lang).toBe("nl");
  });
  it("scores a well-formed page high and an empty page low", () => {
    const ctx = { status: 200, redirects: 0, robotsTxt: { status: 200, body: "User-agent: *\nAllow: /" }, sitemap: { status: 200 }, finalUrl: "https://vandijk.example/warmtepomp" };
    const strong = evaluate(parsePage(good, ctx.finalUrl), ctx);
    expect(strong.overall).toBeGreaterThanOrEqual(85);
    const weak = evaluate(parsePage("<html><body><div id='root'></div></body></html>", ctx.finalUrl), { ...ctx, status: 404, robotsTxt: null, sitemap: null });
    expect(weak.overall).toBeLessThan(30);
    expect(weak.findings[0].impact).toBe("high");
    expect(weak.findings.every((f) => f.lesson?.startsWith("/app/courses/seo-geo-ai-search/"))).toBe(true);
  });
});

describe("SSRF guard", () => {
  it("blocks private, loopback, link-local and metadata ranges", () => {
    for (const ip of ["127.0.0.1", "10.0.0.5", "172.16.3.4", "192.168.1.1", "169.254.169.254", "0.0.0.0", "100.64.1.1", "::1", "fe80::1", "fd00::1", "::ffff:10.0.0.1"]) expect(isPrivateIp(ip)).toBe(true);
    for (const ip of ["8.8.8.8", "1.1.1.1", "2606:4700::1111"]) expect(isPrivateIp(ip)).toBe(false);
  });
  it("rejects non-http schemes, credentials and internal hostnames", () => {
    expect(validateAuditUrl("file:///etc/passwd").ok).toBe(false);
    expect(validateAuditUrl("ftp://example.com").ok).toBe(false);
    expect(validateAuditUrl("http://user:pw@example.com").ok).toBe(false);
    expect(validateAuditUrl("http://localhost:3210").ok).toBe(false);
    expect(validateAuditUrl("http://intranet").ok).toBe(false);
    expect(validateAuditUrl("http://169.254.169.254/latest/meta-data").ok).toBe(false);
    expect(validateAuditUrl("https://humanahead.nl/").ok).toBe(true);
  });
});
