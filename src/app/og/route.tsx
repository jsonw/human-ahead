import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";
import { site } from "@/config/site";

export const runtime = "edge";

/**
 * Branded Open Graph images: /og?title=…&kind=article|course|guide|page&sub=…
 * Legible at small sizes: big title, one accent line, the wordmark, the
 * Ahead Path as a device. No external fonts (system stack) so it is fast
 * and never blocked by a font fetch.
 */
export function GET(request: NextRequest) {
  const p = request.nextUrl.searchParams;
  const title = (p.get("title") ?? site.name).slice(0, 110);
  const sub = (p.get("sub") ?? "").slice(0, 120);
  const kind = p.get("kind") ?? "page";
  const label = { article: "Artikel", guide: "Guide", course: "Cursus", tool: "Tool", page: "Human Ahead" }[kind] ?? "Human Ahead";
  const big = title.length < 50;
  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#f3eadd", color: "#1e1b17", fontFamily: "ui-sans-serif, system-ui, sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: "#1e1b17", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 24 }}>A</div>
          <div style={{ fontSize: 26, fontWeight: 700 }}>Human Ahead</div>
          <div style={{ marginLeft: 16, fontSize: 18, color: "#5b5249", letterSpacing: 2, textTransform: "uppercase" }}>{label}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: big ? 68 : 54, fontWeight: 800, lineHeight: 1.05, letterSpacing: -1.5, maxWidth: 1000 }}>{title}</div>
          {sub && <div style={{ fontSize: 28, color: "#3e3830", lineHeight: 1.3, maxWidth: 960 }}>{sub}</div>}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{ width: 54, height: 4, borderRadius: 2, background: i < 5 ? "#6b4dbe" : "#6b4dbe", opacity: 0.3 + i * 0.14 }} />)}
            <div style={{ width: 0, height: 0, borderTop: "7px solid transparent", borderBottom: "7px solid transparent", borderLeft: "12px solid #6b4dbe" }} />
          </div>
          <div style={{ fontSize: 20, color: "#5b5249" }}>humanahead.nl · Learn · Build · Measure · Improve</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
