"use client";

import type { ReactNode } from "react";
import { markTone, type WpMeta, type WpParams } from "./evaluate";
import type { Workplace, WpDoc, WpHue, WpStation } from "./types";

/**
 * Tekening van een werkplek (Visual Storytelling 2.0). Alles is een functie van de parameters; geen
 * eigen toestand. Alleen SVG en tokens. Afgeleid van de referentiescène "Drie terugkerende taken".
 */

export const WP_W = 1200;
export const WP_H = 740;
export const DESK_Y = 548;
export const DOCS_Y = 64;
export const SW = 360;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const fmtHours = (min: number) => `${(min / 60).toFixed(1).replace(".", ",")} uur`;

/** Plek van de bureaus: drie, twee of één, gelijk verdeeld over de breedte. */
export function stationX(count: number, i: number) {
  if (count === 3) return [30, 420, 810][i];
  if (count === 2) return [225, 615][i];
  return 420;
}

/** Kader van één bureau (scherm, persoon, stapel) in wereldcoördinaten. */
export function stationFrame(wp: Workplace, id: string) {
  const i = wp.stations.findIndex((s) => s.id === id);
  if (i < 0) return null;
  const x = stationX(wp.stations.length, i);
  // Van de bovenrand van het scherm tot onder de naam: zo groot mogelijk, zodat documenttekst leesbaar is.
  return { x: x - 10, y: DOCS_Y + 98, w: SW + 20, h: DESK_Y + 62 - (DOCS_Y + 98) };
}

type DocBox = { x: number; y: number; w: number; h: number };
/** Plek van de documenten op het scherm van een bureau (y in wereldcoördinaten). */
function docBoxes(st: WpStation, x: number): DocBox[] {
  const y = DOCS_Y + 140;
  if (st.docs.length === 1) return [{ x: x + 14, y, w: 332, h: 226 }];
  const a = st.split ?? 172;
  return [
    { x: x + 14, y, w: a, h: 226 },
    { x: x + 26 + a, y, w: 320 - a, h: 226 },
  ];
}

/** Waar regel `i` van een document staat (linksboven van de tekst), voor het dragen. */
function rowPoint(doc: WpDoc, box: DocBox, i: number) {
  if (doc.kind === "fields") return { x: box.x + 16, y: box.y + 52 + i * 46 };
  if (doc.kind === "table") return { x: box.x + 14, y: box.y + 42 + i * 40 };
  if (doc.kind === "inbox") return { x: box.x + 16, y: box.y + 44 + i * 44 };
  return { x: box.x + 16, y: box.y + 36 + i * 46 };
}

export type DocIndex = Record<string, { doc: WpDoc; box: DocBox; station: number }>;
export function indexDocs(wp: Workplace): DocIndex {
  const idx: DocIndex = {};
  wp.stations.forEach((st, si) => {
    const boxes = docBoxes(st, stationX(wp.stations.length, si));
    st.docs.forEach((d, di) => (idx[d.id] = { doc: d, box: boxes[di], station: si }));
  });
  return idx;
}

const tint = (t: WpHue | "paper") => (t === "paper" ? "var(--bg-muted)" : `var(--tint-${t})`);
const markFill = { ok: "var(--ok-soft)", warn: "var(--tint-lemon)", error: "var(--error-soft)" } as const;

/** De werkplek. `dim(i)` is de dekking van bureau i; `active` het bureau waar het nu om gaat. */
export function WorkplaceSvg({ wp, p, meta, dim, active }: { wp: Workplace; p: WpParams; meta: WpMeta; dim: (i: number) => number; active: string | null }) {
  const idx = indexDocs(wp);
  const people = p.people ?? 0;
  return (
    <g fontFamily="var(--font-sans)">
      {/* Eén doorlopend werkblad, een plek per persoon. */}
      <rect x={18} y={DESK_Y} width={WP_W - 36} height={10} rx={3} fill="var(--line-strong)" opacity={0.55 * people + 0.2} />
      {wp.stations.map((st, i) => {
        const x = stationX(wp.stations.length, i);
        return (
          <g key={st.id} opacity={dim(i)} style={{ transition: "opacity .5s ease" }} data-wp-station={st.id} data-object={active === st.id ? st.id : undefined}>
            <g opacity={people}>
              <rect x={x + 2} y={DOCS_Y + 104} width={SW - 4} height={282} rx={12} fill="var(--bg-elevated)" stroke="var(--edge)" strokeWidth={1.8} />
              <text x={x + 16} y={DOCS_Y + 126} fontSize={12} fontWeight={600} fill="var(--fg-subtle)">
                {st.app}
              </text>
              <rect x={x + SW / 2 - 7} y={DOCS_Y + 386} width={14} height={DESK_Y - DOCS_Y - 392} fill="var(--bg-elevated)" stroke="var(--edge)" strokeWidth={1.6} />
              <rect x={x + SW / 2 - 40} y={DESK_Y - 7} width={80} height={7} rx={3} fill="var(--bg-elevated)" stroke="var(--edge)" strokeWidth={1.6} />
            </g>
            {st.pile && <Pile x={x + SW - 92} y={DESK_Y} label={st.pile} show={people} />}
            <Person x={x + 26} y={DESK_Y} name={st.name} task={st.role} show={people} hue={st.hue} figure={st.figure} />
            {st.docs.map((d) => (
              <DocView key={d.id} doc={d} box={idx[d.id].box} p={p} meta={meta} reply={st.docs.find((x) => x.kind === "reply")?.id ?? ""} />
            ))}
            <Notes st={st} x={x} p={p} meta={meta} />
          </g>
        );
      })}
      <Scans idx={idx} p={p} meta={meta} />
      <Carries idx={idx} p={p} meta={meta} />
      <WeekMeter wp={wp} p={p} />
    </g>
  );
}

/** Notitie bij een markering, boven het scherm: "Besteld 10, gefactureerd 12". De laatste die nu geldt. */
function Notes({ st, x, p, meta }: { st: WpStation; x: number; p: WpParams; meta: WpMeta }) {
  const own = st.docs.flatMap((d) => meta.notes[d.id] ?? []).filter((n) => markTone(p[`mark:${n.ref}`] ?? 0) === n.tone);
  if (!own.length) return null;
  const n = own[own.length - 1];
  return (
    <text x={x + SW - 14} y={DOCS_Y + 126} textAnchor="end" fontSize={13} fontWeight={700} fill={n.tone === "error" ? "var(--error-text)" : n.tone === "ok" ? "var(--ok-text)" : "var(--warn-text)"}>
      {n.text}
    </text>
  );
}

/** Een stapel werk op het bureau: wat er elke dag binnenkomt. */
function Pile({ x, y, label, show }: { x: number; y: number; label: string; show: number }) {
  return (
    <g opacity={show}>
      {[0, 1, 2].map((k) => (
        <rect key={k} x={x + k * 3} y={y - 14 - k * 7} width={64} height={12} rx={2} fill="var(--bg-elevated)" stroke="var(--edge)" strokeWidth={1.4} />
      ))}
      <text x={x + 34} y={y + 22} textAnchor="middle" fontSize={12.5} fill="var(--fg-muted)">
        {label}
      </text>
    </g>
  );
}

function Person({ x, y, name, task, show, hue, figure = "person" }: { x: number; y: number; name: string; task: string; show: number; hue: WpHue; figure?: "person" | "none" }) {
  return (
    <g opacity={show} transform={`translate(0 ${(1 - show) * 12})`}>
      {figure === "person" && (
        <>
      <path d={`M ${x - 22} ${y} q 0 -38 22 -38 q 22 0 22 38 z`} fill={`var(--tint-${hue})`} stroke="var(--edge)" strokeWidth={2} />
      <circle cx={x} cy={y - 52} r={14} fill="var(--bg-elevated)" stroke="var(--edge)" strokeWidth={2} />
        </>
      )}
      <text x={x - 22} y={y + 34} fontSize={16} fontWeight={700} fill="var(--fg)">
        {name}
      </text>
      <text x={x - 22} y={y + 54} fontSize={14} fill="var(--fg-muted)">
        {task}
      </text>
    </g>
  );
}

/** Papier met inktrand en een titelbalk. */
function Paper({ box, title, tone, show, children }: { box: DocBox; title: string; tone: WpHue | "paper"; show: number; children?: ReactNode }) {
  const { x, y, w, h } = box;
  return (
    <g opacity={show} transform={`translate(0 ${(1 - show) * 16})`}>
      <rect x={x} y={y} width={w} height={h} rx={8} fill="var(--bg-elevated)" stroke="var(--edge)" strokeWidth={1.8} />
      <rect x={x} y={y} width={w} height={30} rx={8} fill={tint(tone)} stroke="var(--edge)" strokeWidth={1.8} />
      <rect x={x + 1} y={y + 22} width={w - 2} height={8} fill={tint(tone)} />
      <text x={x + 12} y={y + 20} fontSize={13.5} fontWeight={700} fill="var(--fg)">
        {title}
      </text>
      {children}
    </g>
  );
}

function rowMark(_meta: WpMeta, p: WpParams, ref: string) {
  return markTone(p[`mark:${ref}`] ?? 0);
}

/** Gelezen regels zijn in orde, tenzij een markering iets anders zegt. */
function scanned(p: WpParams, meta: WpMeta, docId: string, i: number) {
  const s = Math.max(p[`scan:${docId}`] ?? 0, meta.scanPair[docId] ? (p[`scan:${meta.scanPair[docId]}`] ?? 0) : 0);
  return s > i + 0.6;
}

function DocView({ doc, box, p, meta, reply }: { doc: WpDoc; box: DocBox; p: WpParams; meta: WpMeta; reply: string }) {
  const show = p[`show:${doc.id}`] ?? 0;
  if (show <= 0) return null;
  const wide = box.w > 200;
  const rowW = box.w - 20;
  switch (doc.kind) {
    case "lines":
      return (
        <Paper box={box} title={doc.title} tone={doc.tone} show={show}>
          {doc.rows.map((v, i) => {
            const m = rowMark(meta, p, `${doc.id}:${i}`);
            const y = box.y + 50 + i * 46;
            return (
              <g key={v}>
                <rect x={box.x + 10} y={y - 14} width={rowW} height={26} rx={5} fill={m ? markFill[m] : "transparent"} style={{ transition: "fill .3s" }} />
                <text x={box.x + 16} y={y + 4} fontSize={14} fill="var(--fg)">
                  {v}
                </text>
              </g>
            );
          })}
        </Paper>
      );
    case "fields":
      return (
        <Paper box={box} title={doc.title} tone={doc.tone} show={show}>
          {doc.rows.map((r, i) => {
            const f = p[`write:${doc.id}:${i}`] ?? 0;
            const m = rowMark(meta, p, `${doc.id}:${i}`);
            const y = box.y + 50 + i * 46;
            const clip = `wpc-${doc.id}-${i}`;
            return (
              <g key={r.label}>
                <text x={box.x + 12} y={y - 6} fontSize={11.5} fill="var(--fg-muted)">
                  {r.label}
                </text>
                <rect x={box.x + 10} y={y - 2} width={rowW} height={24} rx={5} fill={m ? markFill[m] : "var(--bg)"} stroke="var(--line-strong)" />
                <clipPath id={clip}>
                  <rect x={box.x + 12} y={y - 2} width={(rowW - 4) * f} height={24} />
                </clipPath>
                <text x={box.x + 16} y={y + 15} fontSize={14} fill="var(--fg)" clipPath={`url(#${clip})`}>
                  {r.value}
                </text>
                {f > 0 && f < 1 && <rect x={box.x + 16 + (rowW - 14) * f} y={y + 2} width={1.6} height={16} fill="var(--edge)" />}
                {m === "warn" || m === "error" ? (
                  <g transform={`translate(${box.x + rowW + 2} ${y + 10})`}>
                    <circle r={11} fill={m === "warn" ? "var(--warn)" : "var(--error)"} stroke="var(--edge)" strokeWidth={1.6} />
                    <text textAnchor="middle" y={5} fontSize={14} fontWeight={800} fill="var(--fg-inverse)">
                      !
                    </text>
                  </g>
                ) : null}
              </g>
            );
          })}
        </Paper>
      );
    case "table":
      return (
        <Paper box={box} title={doc.title} tone={doc.tone} show={show}>
          {doc.rows.map((r, i) => {
            // Een regel met een eigen markering wordt niet vanzelf groen bij het lezen.
            const m = rowMark(meta, p, `${doc.id}:${i}`) ?? (!meta.marks[`${doc.id}:${i}`] && scanned(p, meta, doc.id, i) ? "ok" : null);
            const y = box.y + 56 + i * 40;
            return (
              <g key={r.label}>
                <rect x={box.x + 8} y={y - 15} width={box.w - 16} height={26} rx={5} fill={m ? markFill[m] : "transparent"} style={{ transition: "fill .3s" }} />
                <text x={box.x + 14} y={y + 3} fontSize={13.5} fill="var(--fg)">
                  {r.label}
                </text>
                <text x={box.x + box.w - 14} y={y + 3} textAnchor="end" fontSize={13.5} fontWeight={700} fill={m === "error" ? "var(--error-text)" : "var(--fg)"}>
                  {r.value}
                </text>
              </g>
            );
          })}
        </Paper>
      );
    case "inbox": {
      const n = p[`stack:${doc.id}`] ?? 0;
      // Een bericht is beantwoord zodra het antwoord ernaast vaak genoeg is verstuurd.
      const sent = Math.floor((p[`write:${reply}`] ?? 0) + 0.001);
      return (
        <Paper box={box} title={doc.title} tone={doc.tone} show={show}>
          {doc.rows.map((r, i) => {
            const o = clamp(n - i);
            if (o <= 0) return null;
            const y = box.y + 38 + i * 44;
            return (
              <g key={r.from} opacity={o} transform={`translate(0 ${(1 - o) * -10})`}>
                <rect x={box.x + 8} y={y} width={box.w - 16} height={38} rx={6} fill={i < sent ? "var(--ok-soft)" : "var(--tint-lemon)"} stroke="var(--line-strong)" />
                <text x={box.x + 16} y={y + 16} fontSize={11.5} fill="var(--fg-muted)">
                  {r.from}
                </text>
                <text x={box.x + 16} y={y + 31} fontSize={11.5} fontWeight={600} fill="var(--fg)">
                  {r.text}
                </text>
              </g>
            );
          })}
        </Paper>
      );
    }
    case "reply": {
      const v = p[`write:${doc.id}`] ?? 0;
      const sent = Math.floor(v + 0.001);
      const typing = v - sent;
      const shown = doc.text.slice(0, Math.round(doc.text.length * (typing > 0.001 ? typing : sent >= 1 ? 1 : 0)));
      const m = rowMark(meta, p, `${doc.id}:0`);
      return (
        <Paper box={box} title={doc.title} tone={doc.tone} show={show}>
          <rect x={box.x + 6} y={box.y + 36} width={box.w - 12} height={wide ? 96 : 120} rx={6} fill={m ? markFill[m] : "transparent"} style={{ transition: "fill .3s" }} />
          <foreignObject x={box.x + 10} y={box.y + 38} width={box.w - 20} height={wide ? 92 : 116}>
            <p style={{ fontSize: 13.5, lineHeight: 1.4, color: "var(--fg)", margin: 0 }}>{shown}</p>
          </foreignObject>
          {doc.source && sent >= 1 && (
            <text x={box.x + 12} y={box.y + 170} fontSize={12} fill="var(--fg-muted)">
              {doc.source}
            </text>
          )}
          {doc.counter && (
            <text x={box.x + 12} y={box.y + 196} fontSize={13} fontWeight={700} fill="var(--fg)">
              {doc.counter}: {sent}×
            </text>
          )}
        </Paper>
      );
    }
  }
}

/** De leesband: regel voor regel over beide documenten tegelijk. */
function Scans({ idx, p, meta }: { idx: DocIndex; p: WpParams; meta: WpMeta }) {
  const out: ReactNode[] = [];
  for (const a of Object.keys(meta.scanPair)) {
    const b = meta.scanPair[a];
    const s = p[`scan:${a}`] ?? 0;
    if (!idx[a] || !idx[b] || s <= 0 || s >= 4 || idx[a].box.x > idx[b].box.x) continue;
    const A = idx[a].box;
    const B = idx[b].box;
    const y = A.y + 41 + Math.min(Math.floor(s), 3) * 40;
    out.push(<rect key={a} x={A.x - 4} y={y} width={B.x + B.w - A.x + 8} height={28} rx={6} fill="none" stroke="var(--edge)" strokeWidth={2} />);
  }
  return <>{out}</>;
}

/** Wat er reist: het gegeven zelf, van de bron naar het veld, in een boog. */
function Carries({ idx, p, meta }: { idx: DocIndex; p: WpParams; meta: WpMeta }) {
  return (
    <>
      {Object.entries(meta.carryFrom).map(([to, from]) => {
        const c = p[`carry:${to}`] ?? 0;
        if (c <= 0 || c >= 1) return null;
        const [td, ti] = to.split(":");
        const [fd, fi] = from.split(":");
        if (!idx[td] || !idx[fd]) return null;
        const target = idx[td].doc;
        const source = idx[fd].doc;
        // Wat er reist: de waarde zoals die in het veld komt, anders de regel uit de bron.
        const text = target.kind === "fields" && target.rows[Number(ti)]?.value ? target.rows[Number(ti)].value : source.kind === "lines" ? source.rows[Number(fi)] : source.kind === "fields" || source.kind === "table" ? source.rows[Number(fi)]?.value : "";
        const a = rowPoint(idx[fd].doc, idx[fd].box, Number(fi));
        const b = rowPoint(idx[td].doc, idx[td].box, Number(ti));
        const cx = a.x + (b.x - a.x) * c;
        const cy = a.y + (b.y - a.y) * c - Math.sin(Math.PI * c) * 34;
        return (
          <g key={to} transform={`translate(${cx} ${cy})`}>
            <rect width={Math.min(150, 14 + (text ?? "").length * 7.6)} height={24} rx={6} fill="var(--tint-sky)" stroke="var(--edge)" strokeWidth={1.4} />
            <text x={8} y={16.5} fontSize={13} fontWeight={600} fill="var(--fg)">
              {text}
            </text>
          </g>
        );
      })}
    </>
  );
}

const DAYS = ["Maandag", "Dinsdag", "Woensdag", "Donderdag", "Vrijdag", "Vrijdag"];

/** De meetweek onder het werkblad: streepjes per keer, een balk voor de tijd. */
function WeekMeter({ wp, p }: { wp: Workplace; p: WpParams }) {
  const week = p.week ?? 0;
  if (week <= 0) return null;
  const k = clamp(week / 5);
  const maxMin = Math.max(1, ...wp.stations.map((s) => (s.week ? s.week.times * s.week.minutes : 0)));
  return (
    <g data-wp-week>
      <text x={WP_W / 2} y={726} textAnchor="middle" fontSize={13} fill="var(--fg-muted)">
        {DAYS[Math.min(5, Math.floor(week))]} · voorbeeldcijfers
      </text>
      {wp.stations.map((st, i) => {
        const w = st.week;
        if (!w) return null;
        const n = Math.round(w.times * k);
        const min = w.times * w.minutes * k;
        const bx = stationX(wp.stations.length, i) + 4;
        return (
          <g key={st.id}>
            <Tally n={n} x={bx} y={636} />
            <rect x={bx} y={668} width={((SW - 20) * min) / maxMin} height={14} rx={4} fill={`var(--tint-${st.hue})`} stroke="var(--edge)" strokeWidth={1.4} />
            {k >= 1 && (
              <text x={bx} y={702} fontSize={13} fill="var(--fg)">
                <tspan fontWeight={700}>{fmtHours(w.times * w.minutes)}</tspan>
                <tspan fill="var(--fg-muted)"> · {w.errors}</tspan>
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
}

/** Streepjes, per vijf een bundel. Bij veel keren een kleinere stap, zodat ze op het bureau passen. */
function Tally({ n, x, y }: { n: number; x: number; y: number }) {
  const step = n > 75 ? 2.2 : n > 50 ? 2.8 : 3.6;
  const group = step * 4 + 7.6;
  return (
    <>
      {Array.from({ length: n }, (_, j) => {
        const grp = Math.floor(j / 5);
        const inG = j % 5;
        const x0 = x + grp * group + inG * step;
        return inG === 4 ? <line key={j} x1={x0 - step * 4 - 1.6} y1={y + 16} x2={x0 + 2} y2={y + 4} stroke="var(--edge)" strokeWidth={1.6} /> : <line key={j} x1={x0} y1={y} x2={x0} y2={y + 20} stroke="var(--edge)" strokeWidth={1.6} />;
      })}
    </>
  );
}

/** Overzicht (alle taken onder elkaar): naam, taak, het bewijs van eerder en de meetweek. Leesbaar op elk scherm. */
export function OverviewRow({ st, p, dim, maxMin }: { st: WpStation; p: WpParams; dim: number; maxMin: number }) {
  const k = clamp((p.week ?? 0) / 5);
  const hasWeek = (p.week ?? 0) > 0 && st.week;
  const evOn = st.evidence && st.docs.some((d) => (p[`show:${d.id}`] ?? 0) > 0.5);
  const w = st.week;
  return (
    <svg viewBox={`0 0 360 ${hasWeek ? 158 : evOn ? 96 : 72}`} className="block h-auto w-full" style={{ opacity: dim, transition: "opacity .5s ease" }} aria-hidden fontFamily="var(--font-sans)">
      <path d="M 14 70 q 0 -30 18 -30 q 18 0 18 30 z" fill={`var(--tint-${st.hue})`} stroke="var(--edge)" strokeWidth={1.8} />
      <circle cx={32} cy={28} r={11} fill="var(--bg-elevated)" stroke="var(--edge)" strokeWidth={1.8} />
      <text x={62} y={30} fontSize={17} fontWeight={700} fill="var(--fg)">
        {st.name}
      </text>
      <text x={62} y={50} fontSize={14} fill="var(--fg-muted)">
        {st.role}
      </text>
      {evOn && st.evidence && (
        <g>
          <rect x={62} y={60} width={286} height={26} rx={6} fill={`var(--tint-${st.evidence.tone})`} stroke="var(--edge)" strokeWidth={1.2} />
          <text x={72} y={78} fontSize={13} fontWeight={600} fill="var(--fg)">
            {st.evidence.text}
          </text>
        </g>
      )}
      {hasWeek && w && (
        <g>
          <Tally n={Math.round(w.times * k)} x={16} y={100} />
          <rect x={16} y={128} width={(328 * w.times * w.minutes * k) / maxMin} height={10} rx={3} fill={`var(--tint-${st.hue})`} stroke="var(--edge)" strokeWidth={1.2} />
          {k >= 1 && (
            <text x={16} y={154} fontSize={13} fill="var(--fg)">
              <tspan fontWeight={700}>{fmtHours(w.times * w.minutes)}</tspan>
              <tspan fill="var(--fg-muted)"> · {w.errors}</tspan>
            </text>
          )}
        </g>
      )}
    </svg>
  );
}
