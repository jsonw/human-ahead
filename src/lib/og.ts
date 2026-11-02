import { site } from "@/config/site";

/** Builds the dynamic OG image URL for a page. */
export function ogImage(opts: { title: string; sub?: string; kind?: "article" | "guide" | "course" | "tool" | "page" }) {
  const p = new URLSearchParams({ title: opts.title, kind: opts.kind ?? "page" });
  if (opts.sub) p.set("sub", opts.sub);
  return `${site.url}/og?${p.toString()}`;
}

export function ogMeta(opts: { title: string; sub?: string; kind?: "article" | "guide" | "course" | "tool" | "page" }) {
  const url = ogImage(opts);
  return { openGraph: { images: [{ url, width: 1200, height: 630, alt: opts.title }] }, twitter: { card: "summary_large_image" as const, images: [url] } };
}
