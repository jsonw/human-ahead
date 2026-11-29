import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import { site } from "@/config/site";
import { miniScene } from "@/engine/mini";
import { ISO_CAM } from "@/engine/iso";
import { primitiveMarkup } from "@/engine/primitives";
import { LIGHT_TOKENS, resolveVars } from "@/engine/tokens";
import { objectDefSchema } from "@/engine/types";

export const runtime = "edge";

/**
 * OG-beeld: /og?title=…&kind=article|course|guide|tool|page&sub=…
 *
 * Papier, het merk linksboven, de kop in Bricolage Grotesque en rechts
 * een mini-scène (assistent, model, antwoord) uit dezelfde bibliotheek als
 * de lessen. Kleuren komen uit `src/engine/tokens.ts`; de renderer kent
 * geen CSS-variabelen.
 */
const T = LIGHT_TOKENS;

const mark = resolveVars(primitiveMarkup(objectDefSchema.parse({ id: "logo", kind: "logo", at: { x: 0, y: 0 } }), ISO_CAM));
const markUri = `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-52 -96 104 128">${mark}</svg>`)}`;

const scene = miniScene(
  [
    { kind: "assistant", at: [0, 0] },
    { kind: "ai-model", at: [3.4, 0], active: true },
    { kind: "output", at: [1.7, 3.4] },
  ],
  16,
);
const sceneUri = `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${scene.viewBox}">${resolveVars(scene.markup)}</svg>`)}`;

let fontPromise: Promise<ArrayBuffer | null> | null = null;
/** Bricolage Grotesque 600 via Google Fonts; een oude user-agent levert TTF op, dat de renderer kan lezen. */
function loadFont() {
  fontPromise ??= (async () => {
    try {
      const css = await fetch("https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600&display=swap", { headers: { "User-Agent": "Mozilla/5.0 (Windows NT 6.1; WOW64; rv:12.0) Gecko/20100101 Firefox/12.0" } }).then((r) => r.text());
      const url = /src: url\(([^)]+)\) format\('(?:truetype|opentype)'\)/.exec(css)?.[1];
      if (!url) return null;
      return await fetch(url).then((r) => r.arrayBuffer());
    } catch {
      return null;
    }
  })();
  return fontPromise;
}

export async function GET(request: NextRequest) {
  const p = request.nextUrl.searchParams;
  const title = (p.get("title") ?? site.name).slice(0, 110);
  const sub = (p.get("sub") ?? "").slice(0, 120);
  const kind = p.get("kind") ?? "page";
  const label = { article: "Artikel", guide: "Guide", course: "Cursus", tool: "Tool", page: "Human Ahead" }[kind] ?? "Human Ahead";
  const big = title.length < 50;
  const font = await loadFont();
  const display = font ? "Bricolage Grotesque" : "ui-sans-serif, system-ui, sans-serif";

  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: "flex", background: T["--bg"], color: T["--fg"], fontFamily: "ui-sans-serif, system-ui, sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 0 64px 72px", width: 760 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={markUri} width={34} height={42} alt="" />
            <div style={{ fontSize: 26, fontWeight: 600, fontFamily: display, letterSpacing: -0.6 }}>Human Ahead</div>
            <div style={{ marginLeft: 14, fontSize: 15, color: T["--fg-subtle"], letterSpacing: 1.6, textTransform: "font-medium", fontFamily: "ui-monospace, monospace" }}>{label}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ fontSize: big ? 66 : 52, fontWeight: 600, lineHeight: 1.04, letterSpacing: big ? -2 : -1.4, fontFamily: display }}>{title}</div>
            {sub && <div style={{ fontSize: 26, color: T["--fg-muted"], lineHeight: 1.35 }}>{sub}</div>}
          </div>
          <div style={{ fontSize: 18, color: T["--fg-subtle"], fontFamily: "ui-monospace, monospace", letterSpacing: 1 }}>humanahead.nl · leren · bouwen · meten</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 440, height: 630 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={sceneUri} width={360} height={Math.round((360 * scene.height) / scene.width)} alt="" />
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: font ? [{ name: "Bricolage Grotesque", data: font, weight: 600, style: "normal" }] : undefined },
  );
}
