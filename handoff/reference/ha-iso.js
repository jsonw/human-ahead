window.HAIsoInstall = function (React) {
  if (window.__HAIso) return window.__HAIso;
  const E = React.createElement;
  const INK = '#1E1B17', INK2 = '#5B5249', INK3 = '#A39886', PAPER = '#F3EADD', PAPER2 = '#E6DAC8';
  const MAT = {
    amber: { top: '#F7E3C1', left: '#EDCB98', right: '#DAB27B', accent: '#B5761C', name: 'Amber · People' },
    violet: { top: '#EAE2F6', left: '#D0C2EB', right: '#B5A3DB', accent: '#6B4DBE', name: 'Violet · AI' },
    blue: { top: '#E0ECF8', left: '#BED4EE', right: '#9EBBDF', accent: '#2D66AF', name: 'Blue · Data' },
    green: { top: '#E4F1D7', left: '#C4DFAE', right: '#A4C78C', accent: '#3D7D32', name: 'Green · Apps' },
    clay: { top: '#F4DFCF', left: '#E7C1A6', right: '#D3A384', accent: '#A65F36', name: 'Clay · Governance' },
    paper: { top: '#FCF8F1', left: '#EADFCF', right: '#D7C8B3', accent: '#1E1B17', name: 'Paper · Automation' },
    ink: { top: '#3B362F', left: '#29251F', right: '#191612', accent: PAPER, name: 'Ink' },
    lemon: { top: '#F8EDC6', left: '#EDD891', right: '#D9BE68', accent: '#8A6A10', name: 'Lemon · Events' },
    skin: { top: '#FBEADB', left: '#F1D2B9', right: '#DDB496', accent: '#B5761C', name: 'Skin' },
    rose: { top: '#F6DDE3', left: '#E9BCC8', right: '#D69CAD', accent: '#A84463', name: 'Rose · Design & content' },
    red: { top: '#F4D2CC', left: '#E7ACA3', right: '#D38A80', accent: '#B23A2C', name: 'Red · Error' },
  };
  const FAM = { people: 'amber', ai: 'violet', data: 'blue', apps: 'green', auto: 'paper', gov: 'clay', design: 'rose' };
  const SEM = { selected: INK, processing: '#6B4DBE', success: '#3D7D32', error: '#B23A2C', warning: '#B5761C' };
  const MO = { enter: 560, stagger: 90, exit: 380, draw: 420, perUnit: 22, cam: 900, state: 260, move: 700, speed: 2.8, label: 240 };

  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const outQ = t => 1 - Math.pow(1 - t, 4);
  const io = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const h2r = h => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const mix = (a, b, t) => { const A = h2r(a), B = h2r(b); return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',') + ')'; };

  function mkCam(c) {
    c = c || {};
    const az = ((c.az != null ? c.az : 45) * Math.PI) / 180, el = ((c.el != null ? c.el : 30) * Math.PI) / 180;
    return { ca: Math.cos(az), sa: Math.sin(az), se: Math.sin(el), ce: Math.cos(el), s: c.s || 24 };
  }
  const P = (c, x, y, z) => { const rx = x * c.ca - y * c.sa, ry = x * c.sa + y * c.ca; return [rx * c.s, (ry * c.se - z * c.ce) * c.s]; };
  const D = (c, x, y, z) => (x * c.sa + y * c.ca) * c.ce + z * c.se;
  const ps = a => a.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');

  // ---------- glyphs (top-face icons, also Layer-2 concept icons) ----------
  const L = (...p) => ({ l: p });
  const LF = (...p) => ({ l: p, z: 1, f: 1 });
  const C = (u, v, r, f) => ({ c: [u, v], r, f });
  const R = (u0, v0, u1, v1, f) => ({ l: [[u0, v0], [u1, v0], [u1, v1], [u0, v1]], z: 1, f });
  const ring = (n, fn) => { const o = []; for (let i = 0; i < n; i++) o.push(fn(i, (i / n) * Math.PI * 2)); return o; };
  const GLY = {
    neural: [L([.22, .35], [.5, .22]), L([.22, .35], [.5, .5]), L([.22, .35], [.5, .78]), L([.22, .65], [.5, .22]), L([.22, .65], [.5, .5]), L([.22, .65], [.5, .78]), L([.5, .22], [.78, .5]), L([.5, .5], [.78, .5]), L([.5, .78], [.78, .5]), C(.22, .35, .06, 1), C(.22, .65, .06, 1), C(.5, .22, .06, 1), C(.5, .5, .06, 1), C(.5, .78, .06, 1), C(.78, .5, .075, 1)],
    chat: [L([.2, .3], [.8, .3]), L([.2, .5], [.7, .5]), L([.2, .7], [.5, .7])],
    target: [C(.5, .5, .32), C(.5, .5, .12, 1), L([.5, .06], [.5, .2]), L([.5, .8], [.5, .94]), L([.06, .5], [.2, .5]), L([.8, .5], [.94, .5])],
    lines: [L([.3, .2], [.82, .2]), L([.3, .36], [.82, .36]), L([.3, .52], [.74, .52]), L([.3, .68], [.62, .68])],
    caret: [L([.3, .22], [.8, .22]), L([.3, .38], [.74, .38]), L([.3, .54], [.52, .54]), R(.57, .49, .63, .6, 1)],
    answer: [L([.3, .2], [.82, .2]), L([.3, .36], [.82, .36]), L([.3, .52], [.7, .52]), L([.46, .74], [.56, .82], [.76, .64])],
    ticks: ring(9, i => L([.06 + i * .11, .84], [.06 + i * .11, .94])),
    clock: [C(.5, .5, .34), L([.5, .5], [.5, .28]), L([.5, .5], [.68, .58])],
    fork: [L([.5, .9], [.5, .55]), L([.5, .55], [.22, .2]), L([.5, .55], [.78, .2]), C(.22, .2, .07, 1), C(.78, .2, .07, 1), C(.5, .9, .07, 1)],
    check: [L([.24, .52], [.42, .7], [.78, .3])],
    magnifier: [C(.44, .44, .24), L([.62, .62], [.82, .82])],
    envelope: [R(.16, .26, .84, .74), L([.16, .26], [.5, .52], [.84, .26])],
    contacts: [C(.27, .27, .08), L([.42, .27], [.8, .27]), C(.27, .5, .08), L([.42, .5], [.74, .5]), C(.27, .73, .08), L([.42, .73], [.68, .73])],
    grid: [R(.12, .12, .88, .88), L([.37, .12], [.37, .88]), L([.63, .12], [.63, .88]), L([.12, .37], [.88, .37]), L([.12, .63], [.88, .63])],
    gear: [{ l: ring(32, (i, a) => { const r = [.4, .4, .29, .29][i % 4]; return [.5 + r * Math.cos(a), .5 + r * Math.sin(a)]; }), z: 1 }, C(.5, .5, .12)],
    lightning: [LF([.56, .12], [.28, .56], [.48, .56], [.4, .88], [.74, .42], [.54, .42], [.64, .12])],
    arrow: [L([.22, .5], [.78, .5]), L([.6, .32], [.78, .5], [.6, .68])],
    alert: [L([.5, .2], [.5, .6]), C(.5, .78, .07, 1)],
    star: [{ l: ring(10, (i, a) => { const r = i % 2 ? .17 : .4; return [.5 + r * Math.cos(a - Math.PI / 2), .5 + r * Math.sin(a - Math.PI / 2)]; }), z: 1, f: 1 }],
    tape: [L([.5, 0], [.5, 1]), L([0, .5], [1, .5])],
    tapeV: [L([.5, 0], [.5, 1])],
    brackets: [L([.38, .22], [.2, .5], [.38, .78]), L([.62, .22], [.8, .5], [.62, .78])],
    window: [L([.04, .2], [.96, .2]), C(.1, .11, .03, 1), C(.16, .11, .03, 1), C(.22, .11, .03, 1), R(.1, .32, .46, .86), L([.56, .38], [.9, .38]), L([.56, .52], [.86, .52]), L([.56, .66], [.8, .66])],
    windows: [R(.14, .1, .3, .24), R(.42, .1, .58, .24), R(.7, .1, .86, .24), R(.14, .34, .3, .48), R(.42, .34, .58, .48), R(.7, .34, .86, .48), R(.14, .58, .3, .72), R(.7, .58, .86, .72), R(.4, .62, .6, 1)],
    spine: [R(.25, .12, .75, .3)],
    person: [C(.5, .34, .16), L([.2, .86], [.26, .66], [.5, .56], [.74, .66], [.8, .86])],
    hash: [L([.4, .18], [.34, .82]), L([.66, .18], [.6, .82]), L([.18, .38], [.84, .38]), L([.16, .62], [.82, .62])],
    ctx: [L([.3, .2], [.16, .2], [.16, .8], [.3, .8]), L([.7, .2], [.84, .2], [.84, .8], [.7, .8]), R(.3, .4, .44, .6, 1), R(.56, .4, .7, .6, 1)],
    book: [R(.18, .18, .34, .82), R(.42, .18, .58, .82), { l: [[.64, .24], [.78, .18], [.9, .78], [.76, .84]], z: 1 }],
    stamp: [C(.5, .5, .36), L([.32, .52], [.46, .66], [.7, .38])],
    disc: [C(.5, .5, .3), C(.5, .5, .14)],
    scatter: [C(.25, .3, .06, 1), C(.4, .62, .06, 1), C(.62, .28, .06, 1), C(.74, .7, .06, 1), C(.55, .48, .06, 1), C(.2, .76, .06, 1)],
    plug: [R(.3, .4, .7, .8), L([.4, .4], [.4, .2]), L([.6, .4], [.6, .2]), L([.5, .8], [.5, .94])],
    flow: [R(.1, .38, .3, .62), R(.4, .38, .6, .62), R(.7, .38, .9, .62), L([.3, .5], [.4, .5]), L([.6, .5], [.7, .5])],
    queue: [R(.1, .36, .28, .64, 1), R(.34, .36, .52, .64, 1), R(.58, .36, .76, .64), L([.82, .5], [.94, .5])],
    shield: [{ l: [[.5, .12], [.82, .24], [.78, .6], [.5, .88], [.22, .6], [.18, .24]], z: 1 }, L([.36, .5], [.46, .6], [.64, .4])],
    headset: [L([.24, .58], [.24, .4], [.32, .24], [.5, .16], [.68, .24], [.76, .4], [.76, .58]), R(.16, .5, .3, .74, 1), R(.7, .5, .84, .74, 1), L([.77, .74], [.72, .86], [.56, .88])],
    qmark: [L([.36, .32], [.4, .22], [.5, .17], [.6, .22], [.64, .32], [.6, .42], [.5, .48], [.5, .6]), C(.5, .75, .055, 1)],
    keypad: [0, 1, 2].flatMap(r => [0, 1, 2].map(c => C(.28 + c * .22, .28 + r * .22, .055, 1))),
    tag: [{ l: [[.16, .34], [.6, .34], [.84, .5], [.6, .66], [.16, .66]], z: 1 }, C(.3, .5, .05, 1)],
    wave: [[.14, .44], [.26, .34], [.38, .2], [.5, .3], [.62, .4], [.74, .26], [.86, .44]].map(p => L([p[0], p[1]], [p[0], 1 - p[1]])),
    rating: [.24, .5, .76].map(cx => ({ l: ring(10, (i, a) => { const r = i % 2 ? .05 : .12; return [cx + r * Math.cos(a - Math.PI / 2), .5 + r * Math.sin(a - Math.PI / 2)]; }), z: 1, f: 1 })),
    slots: [R(.12, .12, .68, .26), R(.12, .4, .68, .54), R(.12, .68, .68, .82), C(.82, .19, .045, 1), C(.82, .47, .045, 1), C(.82, .75, .045, 1)],
    shapes: [C(.3, .32, .14), R(.56, .2, .82, .46), { l: [[.3, .56], [.48, .86], [.12, .86]], z: 1 }, { l: [[.69, .56], [.84, .72], [.69, .88], [.54, .72]], z: 1, f: 1 }],
    drawers: [R(.1, .08, .9, .3), R(.1, .38, .9, .6), R(.1, .68, .9, .9), L([.4, .19], [.6, .19]), L([.4, .49], [.6, .49]), L([.4, .79], [.6, .79])],
    calendar: [R(.14, .22, .86, .86), L([.14, .38], [.86, .38]), L([.32, .12], [.32, .28]), L([.68, .12], [.68, .28]), ...[0, 1].flatMap(r => [0, 1, 2].map(c => C(.3 + c * .2, .54 + r * .18, .045, 1)))],
    bars: [R(.16, .6, .3, .86, 1), R(.42, .4, .56, .86, 1), R(.68, .2, .82, .86, 1), L([.1, .88], [.9, .88])],
    keyhole: [C(.5, .38, .11, 1), { l: [[.45, .42], [.55, .42], [.6, .72], [.4, .72]], z: 1, f: 1 }],
    ticket: [R(.12, .22, .88, .78), L([.32, .22], [.32, .78]), L([.42, .38], [.78, .38]), L([.42, .52], [.72, .52]), L([.42, .66], [.62, .66])],
    funnel: [{ l: [[.14, .2], [.86, .2], [.58, .55], [.58, .86], [.42, .78], [.42, .55]], z: 1 }],
    cloud: [C(.34, .58, .16), C(.55, .46, .21), C(.74, .6, .13)],
    rank: [R(.14, .2, .86, .34, 1), R(.14, .43, .68, .57), R(.14, .66, .46, .8)],
    chunks: [R(.18, .14, .82, .34), R(.18, .42, .82, .62), R(.18, .7, .82, .9), L([.28, .24], [.62, .24]), L([.28, .52], [.66, .52]), L([.28, .8], [.56, .8])],
    layers: [{ l: [[.5, .14], [.86, .32], [.5, .5], [.14, .32]], z: 1 }, L([.14, .5], [.5, .68], [.86, .5]), L([.14, .68], [.5, .86], [.86, .68])],
    folder: [{ l: [[.12, .26], [.4, .26], [.48, .35], [.88, .35], [.88, .8], [.12, .8]], z: 1 }],
    clip: [R(.22, .16, .78, .88), R(.38, .1, .62, .2, 1), L([.32, .4], [.38, .46], [.48, .34]), L([.55, .41], [.7, .41]), L([.32, .64], [.38, .7], [.48, .58]), L([.55, .65], [.7, .65])],
    palette: [C(.5, .5, .36), C(.34, .38, .065, 1), C(.5, .28, .065, 1), C(.66, .38, .065, 1), C(.62, .62, .09)],
    route: [L([.1, .5], [.4, .5]), L([.4, .5], [.88, .22]), L([.4, .5], [.88, .5]), L([.4, .5], [.88, .78]), C(.4, .5, .07, 1)],
    grid9: [0, 1, 2].flatMap(r => [0, 1, 2].map(c => R(.14 + c * .26, .14 + r * .26, .32 + c * .26, .32 + r * .26))),
    article: [R(.16, .14, .84, .44), L([.16, .56], [.84, .56]), L([.16, .7], [.76, .7]), L([.16, .84], [.6, .84])],
    image: [R(.12, .2, .88, .8), C(.34, .38, .07), L([.12, .72], [.36, .5], [.52, .64], [.66, .46], [.88, .7])],
    play: [R(.12, .2, .88, .8), { l: [[.42, .36], [.64, .5], [.42, .64]], z: 1, f: 1 }],
    wire: [L([.04, .2], [.96, .2]), R(.1, .3, .9, .48), R(.1, .56, .46, .9), R(.54, .56, .9, .9)],
    summary: [L([.2, .22], [.8, .22]), L([.2, .36], [.8, .36]), L([.2, .5], [.8, .5]), L([.42, .62], [.5, .72], [.58, .62]), L([.3, .84], [.7, .84])],
    triage: [L([.5, .12], [.5, .4]), L([.5, .4], [.2, .62]), L([.5, .4], [.5, .62]), L([.5, .4], [.8, .62]), R(.1, .66, .3, .86), R(.4, .66, .6, .86), R(.7, .66, .9, .86)],
    building: [R(.22, .14, .78, .9), R(.32, .26, .44, .38), R(.56, .26, .68, .38), R(.32, .48, .44, .6), R(.56, .48, .68, .6), R(.44, .72, .56, .9)],
  };

  const pd = (a, z) => 'M' + a.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + (z ? 'Z' : '');
  function drawGlyph(g, map, ink, w, out, key) {
    const items = typeof g === 'string' ? GLY[g] : g;
    if (!items) return;
    let sd = '', fd = '';
    items.forEach(it => {
      if (it.l) { const d = pd(it.l.map(q => map(q[0], q[1])), it.z); if (it.f) fd += d; else sd += d; }
      else if (it.c) { const d = pd(ring(it.f ? 12 : 20, (j, a) => map(it.c[0] + it.r * Math.cos(a), it.c[1] + it.r * Math.sin(a))), 1); if (it.f) fd += d; else sd += d; }
    });
    if (sd) out.push(E('path', { key: key + 'gs', d: sd, fill: 'none', stroke: ink, strokeWidth: w, strokeLinecap: 'round', strokeLinejoin: 'round' }));
    if (fd) out.push(E('path', { key: key + 'gf', d: fd, fill: ink, stroke: ink, strokeWidth: w * 0.4, strokeLinejoin: 'round' }));
  }

  // ---------- primitives ----------
  const FACES = [
    { n: [0, 0, 1], k: 'top', v: b => [[b.x, b.y, b.z + b.h], [b.x + b.w, b.y, b.z + b.h], [b.x + b.w, b.y + b.d, b.z + b.h], [b.x, b.y + b.d, b.z + b.h]], m: (b, u, v) => [b.x + u * b.w, b.y + v * b.d, b.z + b.h] },
    { n: [0, 1, 0], k: 'left', v: b => [[b.x, b.y + b.d, b.z + b.h], [b.x + b.w, b.y + b.d, b.z + b.h], [b.x + b.w, b.y + b.d, b.z], [b.x, b.y + b.d, b.z]], m: (b, u, v) => [b.x + u * b.w, b.y + b.d, b.z + b.h - v * b.h] },
    { n: [1, 0, 0], k: 'right', v: b => [[b.x + b.w, b.y + b.d, b.z + b.h], [b.x + b.w, b.y, b.z + b.h], [b.x + b.w, b.y, b.z], [b.x + b.w, b.y + b.d, b.z]], m: (b, u, v) => [b.x + b.w, b.y + b.d - u * b.d, b.z + b.h - v * b.h] },
    { n: [0, -1, 0], k: 'back', v: b => [[b.x + b.w, b.y, b.z + b.h], [b.x, b.y, b.z + b.h], [b.x, b.y, b.z], [b.x + b.w, b.y, b.z]], m: (b, u, v) => [b.x + b.w - u * b.w, b.y, b.z + b.h - v * b.h] },
    { n: [-1, 0, 0], k: 'back2', v: b => [[b.x, b.y, b.z + b.h], [b.x, b.y + b.d, b.z + b.h], [b.x, b.y + b.d, b.z], [b.x, b.y, b.z]], m: (b, u, v) => [b.x, b.y + u * b.d, b.z + b.h - v * b.h] },
  ];
  const shade = (m, nrx, nz) => (nz > 0.5 ? m.top : mix(m.left, m.right, clamp((nrx / 0.7071 + 1) / 2)));
  const SW = 1.15, GW = 1.1;

  function drawBox(b, c, out, key) {
    for (const f of FACES) {
      const [nx, ny, nz] = f.n;
      const nrx = nx * c.ca - ny * c.sa, nry = nx * c.sa + ny * c.ca;
      if (nry * c.ce + nz * c.se <= 1e-4) continue;
      const vs = f.v(b).map(p => P(c, p[0], p[1], p[2]));
      out.push(E('polygon', { key: key + f.k, points: ps(vs), fill: shade(b.m, nrx, nz), stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' }));
      const g = b.g && b.g[f.k];
      if (g) drawGlyph(g, (u, v) => { const p = f.m(b, u, v); return P(c, p[0], p[1], p[2]); }, b.gc || (b.m === MAT.ink ? PAPER : INK), GW, out, key + f.k);
    }
  }
  function hull(pts) {
    const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lo = [], up = [];
    for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
    for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
    return lo.slice(0, -1).concat(up.slice(0, -1));
  }
  function drawCyl(k, c, out, key) {
    const N = 24, top = [], bot = [];
    for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2, x = k.x + k.r * Math.cos(a), y = k.y + k.r * Math.sin(a); top.push(P(c, x, y, k.z + k.h)); bot.push(P(c, x, y, k.z)); }
    const gid = 'hag-' + (k.m.top + k.m.left + k.m.right).replace(/#/g, '');
    out.push(E('defs', { key: key + 'd' }, E('linearGradient', { id: gid, x1: 0, y1: 0, x2: 1, y2: 0 }, E('stop', { offset: '0', stopColor: k.m.left }), E('stop', { offset: '0.5', stopColor: mix(k.m.left, k.m.right, 0.5) }), E('stop', { offset: '1', stopColor: k.m.right }))));
    out.push(E('polygon', { key: key + 'h', points: ps(hull(top.concat(bot))), fill: 'url(#' + gid + ')', stroke: INK, strokeWidth: SW, strokeLinejoin: 'round' }));
    out.push(E('polygon', { key: key + 't', points: ps(top), fill: k.m.top, stroke: INK, strokeWidth: SW }));
    const g = k.g && k.g.top;
    if (g) drawGlyph(g, (u, v) => P(c, k.x - k.r + u * 2 * k.r, k.y - k.r + v * 2 * k.r, k.z + k.h), k.gc || (k.m === MAT.ink ? PAPER : INK), GW, out, key);
  }
  function drawSph(k, c, out, key) {
    const p = P(c, k.x, k.y, k.z), r = k.r * c.s;
    out.push(E('circle', { key: key + 'c', cx: p[0], cy: p[1], r, fill: k.m.left, stroke: INK, strokeWidth: SW }));
    out.push(E('circle', { key: key + 'h', cx: p[0] - r * 0.22, cy: p[1] - r * 0.24, r: r * 0.62, fill: k.m.top }));
  }
  function drawGround(g, c, out, key) {
    const pts = [[g.x, g.y], [g.x + g.w, g.y], [g.x + g.w, g.y + g.d], [g.x, g.y + g.d]].map(p => P(c, p[0], p[1], g.z));
    out.push(E('polygon', { key, points: ps(pts), fill: g.m.accent, fillOpacity: 0.06, stroke: g.m.accent, strokeWidth: 1.3, strokeDasharray: '6 4' }));
  }
  function drawPart(p, c, out, key) { if (p.k === 'box') drawBox(p, c, out, key); else if (p.k === 'cyl') drawCyl(p, c, out, key); else if (p.k === 'sph') drawSph(p, c, out, key); else drawGround(p, c, out, key); }
  const pCenter = p => (p.k === 'sph' ? [p.x, p.y, p.z] : p.k === 'box' ? [p.x + p.w / 2, p.y + p.d / 2, p.z + p.h / 2] : p.k === 'cyl' ? [p.x, p.y, p.z + p.h / 2] : [p.x + p.w / 2, p.y + p.d / 2, p.z]);

  // ---------- object library ----------
  const B = (x, y, z, w, d, h, m, g, ex) => Object.assign({ k: 'box', x, y, z, w, d, h, m, g }, ex);
  const Cy = (x, y, z, r, h, m, g, ex) => Object.assign({ k: 'cyl', x, y, z, r, h, m, g }, ex);
  const Sp = (x, y, z, r, m) => ({ k: 'sph', x, y, z, r, h: r, m });
  const pawn = (cx, cy, z, m, s = 1) => [Cy(cx, cy, z, 0.46 * s, 0.62 * s, m), Sp(cx, cy, z + 0.62 * s, 0.46 * s, m), Sp(cx, cy, z + 1.46 * s, 0.3 * s, MAT.skin)];
  const segX = (x, y, z, w, d, h, m) => { const n = Math.max(1, Math.round(w)), o = []; for (let i = 0; i < n; i++) o.push(B(x + (i * w) / n, y, z, w / n, d, h, m)); return o; };
  const card = (strip, glyph) => [B(0, 0, 0, 2, 2.6, 0.16, MAT.paper, { top: glyph }), B(0, 0, 0.16, 0.32, 2.6, 0.05, strip)];
  const MP = MAT.paper;
  const LIB = {
    user: { fam: 'people', name: 'Individual user', glyph: 'person', fp: [2, 2], b: m => [Cy(1, 1, 0, 0.85, 0.16, MP), ...pawn(1, 1, 0.16, m)] },
    employee: { fam: 'people', name: 'Employee', glyph: 'person', fp: [2, 2], b: m => [Cy(1, 1, 0, 0.85, 0.16, MP), ...pawn(1, 1, 0.16, m), B(0.8, 1.44, 0.5, 0.4, 0.1, 0.32, MAT.violet)] },
    customer: { fam: 'people', name: 'Customer', glyph: 'person', fp: [2, 2], b: m => [Cy(1, 1, 0, 0.85, 0.16, MP), ...pawn(0.9, 0.9, 0.16, m), B(1.35, 1.3, 0.16, 0.6, 0.6, 0.5, MP, { top: 'tape' })] },
    owner: { fam: 'people', name: 'Business owner', glyph: 'star', fp: [2, 2], b: m => [B(0, 0, 0, 2, 2, 0.5, MAT.ink, { top: 'star' }), ...pawn(1, 1, 0.5, m)] },
    team: { fam: 'people', name: 'Team', glyph: 'person', fp: [4, 2.2], b: m => [B(0, 0, 0, 4, 2.2, 0.18, MP), ...pawn(0.8, 1.1, 0.18, m, 0.78), ...pawn(2, 1.1, 0.18, m, 0.78), ...pawn(3.2, 1.1, 0.18, m, 0.78)] },
    org: { fam: 'people', name: 'Organization', glyph: 'building', fp: [3, 3], b: m => [B(0, 0, 0, 3, 3, 2.4, m, { left: 'windows', right: 'windows' }), B(0.3, 0.3, 2.4, 2.4, 2.4, 0.22, MP)] },
    model: { fam: 'ai', name: 'AI model', glyph: 'neural', fp: [3, 3], b: m => [B(0, 0, 0, 3, 3, 1.1, m), B(0.4, 0.4, 1.1, 2.2, 2.2, 0.22, m, { top: 'neural' })] },
    assistant: { fam: 'ai', name: 'AI assistant', glyph: 'chat', fp: [2.6, 2.6], b: m => [B(0, 0, 0, 2.6, 2.6, 1, m), B(0.35, 0.35, 1, 1.9, 1.9, 0.2, m, { top: 'neural' }), B(0.7, -0.3, 2.0, 1.9, 1.3, 0.16, MP, { top: 'chat' })] },
    agent: { fam: 'ai', name: 'AI agent', glyph: 'target', fp: [3, 3], b: m => [B(0, 0, 0, 3, 3, 0.9, m), B(0.2, 0.2, 0.9, 0.55, 0.55, 0.35, MP), B(2.25, 0.2, 0.9, 0.55, 0.55, 0.35, MP), B(0.2, 2.25, 0.9, 0.55, 0.55, 0.35, MP), B(2.25, 2.25, 0.9, 0.55, 0.55, 0.35, MP), Cy(1.5, 1.5, 0.9, 0.75, 0.75, m, { top: 'target' })] },
    prompt: { fam: 'ai', name: 'Prompt', glyph: 'caret', fp: [2, 2.6], b: () => card(MAT.amber, 'caret') },
    context: { fam: 'ai', name: 'Context window', glyph: 'ctx', fp: [4, 2.4], b: (m, o) => { const [w, d] = o.size || [4, 2.4]; return [B(0, 0, 0, w, d, 0.14, MP, { top: 'ticks' }), ...segX(0, 0, 0.14, w, 0.14, 0.42, m), ...segX(0, d - 0.14, 0.14, w, 0.14, 0.42, m), B(0, 0.14, 0.14, 0.14, d - 0.28, 0.42, m), B(w - 0.14, 0.14, 0.14, 0.14, d - 0.28, 0.42, m)]; } },
    memory: { fam: 'ai', name: 'Memory', glyph: 'clock', fp: [2.4, 2.4], b: m => [0, 0.42, 0.84].map((z, i) => B(0, 0, z, 2.4, 2.4, 0.28, m, { top: i === 2 ? 'clock' : null })) },
    decision: { fam: 'ai', name: 'Decision', glyph: 'fork', fp: [2.4, 2.4], b: m => [B(0, 0, 0, 2.4, 2.4, 0.5, m), B(0.5, 0.5, 0.5, 1.4, 1.4, 0.45, m, { top: 'fork' })] },
    output: { fam: 'ai', name: 'Model output', glyph: 'answer', fp: [2, 2.6], b: () => card(MAT.violet, 'answer') },
    document: { fam: 'data', name: 'Document', glyph: 'lines', fp: [2, 2.6], b: () => card(MAT.blue, 'lines') },
    kb: { fam: 'data', name: 'Knowledge base', glyph: 'book', fp: [3.4, 2], b: m => [B(0, 0, 0, 3.4, 2, 0.45, m), ...[0, 1, 2, 3, 4].map(i => B(0.25 + i * 0.6, 0.2, 0.45, 0.42, 1.6, i % 2 ? 0.85 : 1.05, i % 2 ? MP : m, { left: 'spine' }))] },
    database: { fam: 'data', name: 'Database', glyph: 'disc', fp: [2.2, 2.2], b: m => [0, 0.54, 1.08].map((z, i) => Cy(1.1, 1.1, z, 1.05, 0.42, m, { top: i === 2 ? 'disc' : null })) },
    retrieval: { fam: 'data', name: 'Search / retrieval', glyph: 'magnifier', fp: [2.6, 2.6], b: m => [B(0, 0, 0, 2.6, 2.6, 0.8, m), Cy(1.3, 1.3, 0.8, 0.75, 0.16, MP, { top: 'magnifier' })] },
    embedding: { fam: 'data', name: 'Embedding / vector', glyph: 'scatter', fp: [2.42, 2.42], b: m => [0.5, 0.9, 0.35, 1.1, 0.6, 0.8, 0.3, 0.7, 1.0].map((h, i) => B((i % 3) * 0.88, Math.floor(i / 3) * 0.88, 0, 0.66, 0.66, h, i === 4 ? MAT.violet : m)) },
    package: { fam: 'data', name: 'Data package', glyph: 'tape', fp: [1.4, 1.4], b: m => [B(0, 0, 0, 1.4, 1.4, 1, m, { top: 'tape', left: 'tapeV', right: 'tapeV' })] },
    email: { fam: 'apps', name: 'Email', glyph: 'envelope', fp: [2.6, 2.2], b: m => [B(0, 0, 0, 2.6, 2.2, 0.8, m), B(0.3, 0.3, 0.8, 2, 1.6, 0.08, MP, { top: 'envelope' })] },
    crm: { fam: 'apps', name: 'CRM', glyph: 'contacts', fp: [3, 2.4], b: m => [B(0, 0, 0, 3, 2.4, 0.8, m), B(0.3, 0.3, 0.8, 2.4, 1.8, 0.08, MP, { top: 'contacts' })] },
    sheet: { fam: 'apps', name: 'Spreadsheet', glyph: 'grid', fp: [2.6, 2.6], b: m => [B(0, 0, 0, 2.6, 2.6, 0.3, m), B(0.2, 0.2, 0.3, 2.2, 2.2, 0.06, MP, { top: 'grid' })] },
    browser: { fam: 'apps', name: 'Browser', glyph: 'window', fp: [2.8, 1.6], b: m => [B(0.9, 0.5, 0, 1, 0.7, 0.18, MP), B(1.25, 0.72, 0.18, 0.3, 0.2, 0.3, MP), B(0, 0.7, 0.48, 2.8, 0.25, 1.7, m, { left: 'window' })] },
    api: { fam: 'apps', name: 'API connection', glyph: 'brackets', fp: [3.1, 1.2], b: m => [B(0, 0, 0, 1.2, 1.2, 0.9, m, { top: 'brackets' }), B(1.2, 0.33, 0.3, 0.7, 0.16, 0.16, MAT.ink), B(1.2, 0.71, 0.3, 0.7, 0.16, 0.16, MAT.ink), B(1.9, 0, 0, 1.2, 1.2, 0.9, MP, { top: 'brackets' })] },
    tool: { fam: 'apps', name: 'External tool', glyph: 'gear', fp: [2.4, 2.4], b: m => [B(0, 0, 0, 2.4, 2.4, 0.6, m), Cy(1.2, 1.2, 0.6, 0.85, 0.28, MP, { top: 'gear' })] },
    trigger: { fam: 'auto', name: 'Automation trigger', glyph: 'lightning', fp: [1.8, 1.8], b: m => [B(0, 0, 0, 1.8, 1.8, 0.7, m), Cy(0.9, 0.9, 0.7, 0.55, 0.22, MAT.ink, { top: 'lightning' })] },
    workflow: { fam: 'auto', name: 'Workflow', glyph: 'flow', fp: [5.2, 1.4], b: m => [B(0, 0, 0, 5.2, 1.4, 0.18, MP), ...[0, 1, 2].map(i => B(0.3 + i * 1.8, 0.25, 0.18, 0.9, 0.9, 0.7, i === 1 ? MAT.violet : m, { top: 'arrow' }))] },
    queue: { fam: 'auto', name: 'Queue', glyph: 'queue', fp: [4.6, 1.6], b: m => [B(0, 0, 0, 4.6, 1.6, 0.14, MP), ...segX(0, 0, 0.14, 4.6, 0.14, 0.35, m), ...segX(0, 1.46, 0.14, 4.6, 0.14, 0.35, m), ...[0, 1, 2, 3].map(i => B(0.35 + i * 1.05, 0.4, 0.14, 0.8, 0.8, 0.6, MAT.blue, { top: 'tape' }))] },
    approval: { fam: 'gov', name: 'Human approval', glyph: 'stamp', fp: [2.2, 2.2], b: m => [B(0.2, 0.2, 0, 1.8, 1.8, 0.35, m), Cy(1.1, 1.1, 0.35, 0.32, 0.6, m), Cy(1.1, 1.1, 0.95, 0.6, 0.28, m, { top: 'check' })] },
    boundary: { fam: 'gov', name: 'Permission boundary', glyph: 'shield', fp: [6, 4], b: (m, o) => { const [w, d] = o.size || [6, 4]; return [{ k: 'ground', x: 0, y: 0, z: 0.01, w, d, m }, B(0, 0, 0, 0.3, 0.3, 0.9, m), B(w - 0.3, 0, 0, 0.3, 0.3, 0.9, m), B(0, d - 0.3, 0, 0.3, 0.3, 0.9, m), B(w - 0.3, d - 0.3, 0, 0.3, 0.3, 0.9, m)]; } },
    warning: { fam: 'gov', name: 'Warning / error', glyph: 'alert', fp: [1.8, 1.8], b: () => [B(0, 0, 0, 1.8, 1.8, 0.3, MP), B(0.4, 0.4, 0.3, 1, 1, 1, MAT.red, { top: 'alert', left: 'alert', right: 'alert' })] },
    // people & customer contact
    headset: { fam: 'people', name: 'KCC agent', glyph: 'headset', fp: [2, 2], b: m => [Cy(1, 1, 0, 0.85, 0.16, MP), ...pawn(1, 1, 0.16, m), Sp(1.3, 1.02, 1.62, 0.11, MAT.ink), Sp(0.7, 0.98, 1.62, 0.11, MAT.ink), B(0.7, 0.96, 1.9, 0.6, 0.08, 0.05, MAT.ink), B(1.3, 1.1, 1.5, 0.06, 0.38, 0.05, MAT.ink)] },
    kccdesk: { fam: 'people', name: 'Agent workstation', glyph: 'headset', fp: [3, 3.2], b: m => [B(0, 0, 0, 3, 1.5, 0.62, MP), B(0.6, 0.15, 0.62, 1.8, 0.14, 1.05, MAT.green, { left: 'window' }), B(0.2, 0.9, 0.62, 0.8, 0.45, 0.05, MAT.ink), Cy(1.5, 2.4, 0, 0.7, 0.14, MP), ...pawn(1.5, 2.4, 0.14, m), Sp(1.8, 2.42, 1.6, 0.11, MAT.ink), Sp(1.2, 2.38, 1.6, 0.11, MAT.ink), B(1.2, 2.36, 1.88, 0.6, 0.08, 0.05, MAT.ink)] },
    caller: { fam: 'people', name: 'Customer question', glyph: 'qmark', fp: [2, 2], b: m => [Cy(1, 1, 0, 0.85, 0.16, MP), ...pawn(1, 1, 0.16, m), B(1.0, -0.6, 2.15, 1.5, 1.1, 0.14, MP, { top: 'qmark' })] },
    crowd: { fam: 'people', name: 'Customer queue', glyph: 'person', fp: [5, 1.8], b: m => [B(0, 0, 0, 5, 1.8, 0.14, MP), ...pawn(0.8, 0.9, 0.14, m, 0.8), ...pawn(2.4, 0.9, 0.14, m, 0.8), ...pawn(4, 0.9, 0.14, m, 0.8), B(0.4, 1.35, 0.14, 0.8, 0.3, 0.05, MAT.blue), B(2, 1.35, 0.14, 0.8, 0.3, 0.05, MAT.blue), B(3.6, 1.35, 0.14, 0.8, 0.3, 0.05, MAT.blue)] },
    learner: { fam: 'people', name: 'Learner', glyph: 'person', fp: [2.6, 2], b: m => [Cy(1, 1, 0, 0.85, 0.16, MP), ...pawn(1, 1, 0.16, m), B(1.6, 0.7, 0, 0.9, 0.7, 0.06, MP), B(1.6, 0.7, 0.06, 0.9, 0.06, 0.55, MAT.ink, { left: 'chat' })] },
    coach: { fam: 'people', name: 'Expert / coach', glyph: 'star', fp: [2, 2], b: m => [Cy(1, 1, 0, 0.85, 0.16, MP), ...pawn(1, 1, 0.16, m), Cy(1.75, 0.35, 0.16, 0.3, 0.1, MAT.amber, { top: 'star' })] },
    meeting: { fam: 'people', name: 'Meeting', glyph: 'person', fp: [3.4, 3.4], b: m => [...pawn(1.7, 0.3, 0, m, 0.7), ...pawn(0.3, 1.7, 0, m, 0.7), Cy(1.7, 1.7, 0, 1, 0.5, MP, { top: 'lines' }), ...pawn(3.1, 1.7, 0, m, 0.7), ...pawn(1.7, 3.1, 0, m, 0.7)] },
    // channels
    phone: { fam: 'apps', name: 'Phone line', glyph: 'keypad', fp: [1.8, 1.6], b: m => [B(0, 0, 0, 1.8, 1.6, 0.4, m), B(0.25, 0.55, 0.4, 1.3, 0.9, 0.04, MP, { top: 'keypad' }), B(0.1, 0.05, 0.4, 1.6, 0.4, 0.22, MP)] },
    chat: { fam: 'apps', name: 'Chat widget', glyph: 'chat', fp: [2.4, 1.8], b: m => [B(0, 0.6, 0, 1.8, 1.2, 0.14, MP, { top: 'chat' }), B(0.6, 0, 0.42, 1.8, 1.1, 0.14, m, { top: 'chat' })] },
    ticket: { fam: 'apps', name: 'Support ticket', glyph: 'ticket', fp: [2.4, 1.6], b: m => [B(0, 0, 0, 2.4, 1.6, 0.16, MP, { top: 'ticket' }), B(0, 0, 0.16, 0.55, 1.6, 0.05, m), Cy(2.05, 0.35, 0.16, 0.16, 0.1, MAT.red)] },
    voice: { fam: 'apps', name: 'Voice / transcript', glyph: 'wave', fp: [2.6, 1.2], b: m => [B(0, 0, 0, 2.6, 1.2, 0.14, MP), ...[0.3, 0.55, 0.9, 0.6, 0.35, 0.75, 0.4].map((h, i) => B(0.2 + i * 0.32, 0.45, 0.14, 0.18, 0.3, h, m))] },
    csat: { fam: 'apps', name: 'Rating / CSAT', glyph: 'rating', fp: [2.2, 1.4], b: m => [B(0, 0, 0, 2.2, 1.4, 0.16, MP, { top: 'rating' }), B(0, 0, 0.16, 0.3, 1.4, 0.05, MAT.amber)] },
    // knowledge, docs & archives
    archive: { fam: 'data', name: 'Archive cabinet', glyph: 'drawers', fp: [1.8, 1.6], b: m => [B(0, 0, 0, 1.8, 1.6, 2.1, m, { left: 'drawers' })] },
    folder: { fam: 'data', name: 'Folder', glyph: 'folder', fp: [2.4, 1.9], b: m => [B(0, 0.1, 0, 2.4, 1.8, 0.12, m), B(0.1, 0, 0.12, 2.2, 1.7, 0.08, MP, { top: 'lines' }), B(0, 0.3, 0.2, 2.4, 1.6, 0.08, m), B(0, 0.3, 0.28, 0.9, 0.3, 0.04, m)] },
    docstack: { fam: 'data', name: 'Document stack', glyph: 'lines', fp: [2.4, 3], b: m => [B(0.3, 0, 0, 2, 2.6, 0.1, MP), B(0.15, 0.2, 0.16, 2, 2.6, 0.1, MP), B(0, 0.4, 0.32, 2, 2.6, 0.12, MP, { top: 'lines' }), B(0, 0.4, 0.44, 0.32, 2.6, 0.05, m)] },
    box: { fam: 'data', name: 'Archive box', glyph: 'tape', fp: [2.2, 1.6], b: m => [B(0, 0, 0, 2.2, 1.6, 0.9, MP, { left: [R(.36, .3, .64, .62)] }), B(-0.06, -0.06, 0.9, 2.32, 1.72, 0.2, m)] },
    chunks: { fam: 'data', name: 'Chunks', glyph: 'chunks', fp: [2, 2.6], b: m => [0, 0.95, 1.9].map(y => B(0, y, 0, 2, 0.7, 0.14, MP, { top: [L([.3, .5], [.8, .5])] })).concat([0, 0.95, 1.9].map(y => B(0, y, 0.14, 0.3, 0.7, 0.05, m))) },
    calendar: { fam: 'data', name: 'Calendar', glyph: 'calendar', fp: [2.2, 2.2], b: m => [B(0, 0, 0, 2.2, 2.2, 0.24, MP, { top: 'calendar' }), B(0, 0, 0.24, 2.2, 0.4, 0.06, m)] },
    report: { fam: 'data', name: 'Report / chart', glyph: 'bars', fp: [2.6, 2], b: m => [B(0, 0, 0, 2.6, 2, 0.14, MP), B(0.3, 0.6, 0.14, 0.45, 0.8, 0.4, m), B(1.05, 0.6, 0.14, 0.45, 0.8, 0.8, m), B(1.8, 0.6, 0.14, 0.45, 0.8, 1.2, MAT.violet)] },
    ranker: { fam: 'data', name: 'Reranker', glyph: 'rank', fp: [2.6, 2], b: m => [B(0, 0, 0, 2.6, 2, 0.14, MP), B(0.2, 0.2, 0.14, 2.2, 0.42, 0.3, MAT.violet), B(0.2, 0.8, 0.14, 1.6, 0.42, 0.3, m), B(0.2, 1.4, 0.14, 1, 0.42, 0.3, m)] },
    // AI additions
    classifier: { fam: 'ai', name: 'Classifier / triage', glyph: 'triage', fp: [3.4, 1.8], b: m => [B(0, 0, 0, 3.4, 1.8, 0.16, m), ...[0, 1, 2].map(i => B(0.2 + i * 1.05, 0.25, 0.16, 0.9, 1.3, 0.32, MP)), B(0.45, 0.6, 0.48, 0.4, 0.4, 0.3, MAT.amber), B(1.5, 0.6, 0.48, 0.4, 0.4, 0.3, MAT.blue), B(2.55, 0.6, 0.48, 0.4, 0.4, 0.3, MAT.red)] },
    summary: { fam: 'ai', name: 'Summary', glyph: 'summary', fp: [2.6, 3], b: m => [B(0, 0, 0, 2, 2.6, 0.16, MP, { top: 'lines' }), B(1.1, 1.7, 0.16, 1.5, 1.2, 0.16, MP, { top: [L([.25, .35], [.8, .35]), L([.25, .6], [.6, .6])] }), B(1.1, 1.7, 0.32, 0.25, 1.2, 0.05, m)] },
    // architecture & infrastructure
    server: { fam: 'auto', name: 'Server / compute', glyph: 'slots', fp: [1.6, 1.6], b: () => [B(0, 0, 0, 1.6, 1.6, 2.4, MP, { left: 'slots', right: 'slots' }), B(0, 0, 2.4, 1.6, 1.6, 0.08, MAT.ink)] },
    cloud: { fam: 'auto', name: 'Cloud platform', glyph: 'cloud', fp: [3.2, 2.6], b: () => [B(0.2, 0.4, 0, 2.8, 2, 0.12, MP), Cy(1, 1.2, 0.12, 0.8, 0.45, MAT.blue), Cy(2.1, 0.9, 0.12, 0.85, 0.7, MP), Cy(2.4, 1.85, 0.12, 0.6, 0.35, MAT.blue)] },
    cluster: { fam: 'auto', name: 'Containers / services', glyph: 'grid9', fp: [3, 3], b: () => [B(0, 0, 0, 3, 3, 0.16, MP), ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => B(0.2 + (i % 3) * 0.95, 0.2 + Math.floor(i / 3) * 0.95, 0.16, 0.7, 0.7, 0.6, [MP, MAT.blue, MP, MAT.violet, MP, MAT.green, MP, MAT.blue, MP][i]))] },
    gateway: { fam: 'auto', name: 'Gateway / router', glyph: 'route', fp: [2.4, 2.4], b: m => [B(0, 0, 0, 2.4, 2.4, 0.6, m), Cy(1.2, 1.2, 0.6, 0.62, 0.3, MAT.ink, { top: 'route' })] },
    monitor: { fam: 'auto', name: 'Monitoring dashboard', glyph: 'bars', fp: [2.8, 1.6], b: () => [B(0.9, 0.5, 0, 1, 0.7, 0.18, MP), B(1.25, 0.72, 0.18, 0.3, 0.2, 0.3, MP), B(0, 0.7, 0.48, 2.8, 0.25, 1.7, MAT.ink, { left: 'bars' })] },
    eval: { fam: 'auto', name: 'Evaluation / test', glyph: 'clip', fp: [2, 2.6], b: () => [B(0, 0, 0, 2, 2.6, 0.16, MP, { top: 'clip' }), B(0.7, -0.05, 0.16, 0.6, 0.3, 0.14, MAT.ink)] },
    key: { fam: 'auto', name: 'API key / secret', glyph: 'keyhole', fp: [2.8, 1.2], b: () => [Cy(0.6, 0.6, 0, 0.55, 0.26, MAT.amber, { top: [C(.5, .5, .16)] }), B(1.1, 0.48, 0, 1.6, 0.24, 0.26, MAT.amber), B(2.3, 0.72, 0, 0.18, 0.28, 0.26, MAT.amber), B(1.9, 0.72, 0, 0.18, 0.2, 0.26, MAT.amber)] },
    hub: { fam: 'auto', name: 'Integration hub (MCP)', glyph: 'plug', fp: [3, 3], b: () => [B(1.3, 0.2, 0, 0.4, 2.6, 0.12, MP), B(0.2, 1.3, 0, 2.6, 0.4, 0.12, MP), B(1.2, 0, 0.12, 0.6, 0.6, 0.5, MAT.green), B(0, 1.2, 0.12, 0.6, 0.6, 0.5, MAT.blue), B(2.4, 1.2, 0.12, 0.6, 0.6, 0.5, MAT.violet), B(1.2, 2.4, 0.12, 0.6, 0.6, 0.5, MAT.amber), Cy(1.5, 1.5, 0, 0.7, 0.7, MAT.ink, { top: 'plug' })] },
    guardrail: { fam: 'gov', name: 'Guardrail / filter', glyph: 'funnel', fp: [2.2, 2.2], b: m => [Cy(1.1, 1.1, 0, 0.35, 0.5, m), Cy(1.1, 1.1, 0.5, 0.68, 0.4, m), Cy(1.1, 1.1, 0.9, 1.05, 0.3, m, { top: [C(.5, .5, .2)] })] },
    vault: { fam: 'gov', name: 'Vault / sensitive data', glyph: 'keyhole', fp: [2, 2], b: m => [B(0, 0, 0, 2, 2, 1.6, m, { left: 'keyhole' }), B(0.15, 0.15, 1.6, 1.7, 1.7, 0.1, MP)] },
    // design & content
    canvas: { fam: 'design', name: 'Design canvas', glyph: 'shapes', fp: [3, 2.2], b: m => [B(0, 0, 0, 3, 2.2, 0.14, MP, { top: 'shapes' }), B(0, 0, 0.14, 3, 0.3, 0.05, m)] },
    palette: { fam: 'design', name: 'Palette / tokens', glyph: 'palette', fp: [3.2, 1.2], b: () => [B(0, 0, 0, 3.2, 1.2, 0.14, MP), ...['amber', 'violet', 'blue', 'green'].map((k, i) => B(0.2 + i * 0.75, 0.3, 0.14, 0.6, 0.6, 0.5 + (i % 2) * 0.2, MAT[k]))] },
    layers: { fam: 'design', name: 'Components / layers', glyph: 'layers', fp: [2.8, 2.8], b: m => [B(0.8, 0.8, 0, 2, 2, 0.12, MP), B(0.4, 0.4, 0.45, 2, 2, 0.12, MAT.blue), B(0, 0, 0.9, 2, 2, 0.12, m, { top: 'shapes' })] },
    wireframe: { fam: 'design', name: 'Wireframe / mockup', glyph: 'wire', fp: [2.8, 1.6], b: () => [B(0.9, 0.5, 0, 1, 0.7, 0.18, MP), B(1.25, 0.72, 0.18, 0.3, 0.2, 0.3, MP), B(0, 0.7, 0.48, 2.8, 0.25, 1.7, MP, { left: 'wire' })] },
    article: { fam: 'design', name: 'Article / content', glyph: 'article', fp: [2, 2.6], b: m => [B(0, 0, 0, 2, 2.6, 0.16, MP, { top: 'article' }), B(0, 0, 0.16, 0.32, 2.6, 0.05, m)] },
    image: { fam: 'design', name: 'Image', glyph: 'image', fp: [2.4, 1.8], b: m => [B(0, 0, 0, 2.4, 1.8, 0.16, MP, { top: 'image' }), B(0, 0, 0.16, 0.3, 1.8, 0.05, m)] },
    video: { fam: 'design', name: 'Video', glyph: 'play', fp: [2.4, 1.8], b: m => [B(0, 0, 0, 2.4, 1.8, 0.16, MAT.ink, { top: 'play' }), B(0, 0, 0.16, 0.3, 1.8, 0.05, m)] },
    logo: { fam: 'auto', name: 'Human Ahead mark', fp: [3.5, 0.9], b: (m, o) => { const pm = o.alt ? MAT.paper : MAT.ink; return [B(0, 0, 0, 0.9, 0.9, 2.6, pm), B(0.9, 0.15, 1.0, 1.7, 0.6, 0.6, MAT.violet), B(2.6, 0, 0, 0.9, 0.9, 2.6, pm), Sp(3.05, 0.45, 3.3, 0.45, MAT.amber)]; } },
    token: { fam: 'ai', name: 'Token block', glyph: 'hash', fp: [0.8, 0.8], b: m => [B(0, 0, 0, 0.8, 0.8, 0.5, m)] },
    cube: { fam: 'auto', name: 'Material cube', fp: [2, 2], b: m => [B(0, 0, 0, 2, 2, 2, m)] },
    slab: { fam: 'auto', name: 'Slab', fp: [4, 4], b: (m, o) => { const [w, d] = o.size || [4, 4]; return [B(0, 0, 0, w, d, o.h || 0.2, m, { top: o.glyph || null }, { lay: o.lay })]; } },
    stone: { fam: 'auto', name: 'Module stone', fp: [2.2, 2.2], b: (m, o) => [B(0, 0, 0, 2.2, 2.2, o.h || 0.6, m, { top: o.glyph || null })] },
  };
  const LIBRARY = [
    ['People & customer contact', ['user', 'employee', 'customer', 'caller', 'crowd', 'headset', 'kccdesk', 'owner', 'learner', 'coach', 'team', 'meeting', 'org']],
    ['AI & intelligence', ['model', 'assistant', 'agent', 'prompt', 'context', 'memory', 'decision', 'classifier', 'output', 'summary']],
    ['Knowledge, docs & archives', ['document', 'docstack', 'chunks', 'kb', 'database', 'retrieval', 'embedding', 'ranker', 'archive', 'box', 'folder', 'calendar', 'report', 'package']],
    ['Apps & channels', ['email', 'chat', 'phone', 'voice', 'ticket', 'csat', 'crm', 'sheet', 'browser', 'api', 'tool']],
    ['Architecture & infrastructure', ['server', 'cloud', 'cluster', 'gateway', 'hub', 'monitor', 'eval', 'key']],
    ['Design & content', ['canvas', 'palette', 'layers', 'wireframe', 'article', 'image', 'video']],
    ['Automation & governance', ['trigger', 'workflow', 'queue', 'approval', 'guardrail', 'vault', 'boundary', 'warning']],
  ];

  // ---------- scene compile ----------
  const fpOf = o => o.size || LIB[o.type].fp;
  const matOf = o => MAT[o.mat || FAM[o.fam || LIB[o.type].fam]];
  const cOf = o => { const f = fpOf(o); return [o.at[0] + f[0] / 2, o.at[1] + f[1] / 2]; };
  const vis = (o, s) => (o.in || 0) <= s && (o.out == null || s < o.out);
  const stAt = (m, s, d) => { if (!m) return d; if (typeof m === 'string') return m; let r = d, k = -1; for (const key in m) { const n = +key; if (n <= s && n > k) { k = n; r = m[key]; } } return r; };
  const isFlow = (l, s) => l.flow === '*' || (Array.isArray(l.flow) && l.flow.includes(s));
  const lid = l => l.id || l.from + '>' + l.to;
  const plen = p => { let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return L; };
  const pAt = (p, d) => { for (let i = 1; i < p.length; i++) { const s = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); if (d <= s || i === p.length - 1) { const t = s ? clamp(d / s) : 0; return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t]; } d -= s; } return p[0]; };
  const CACHE = new WeakMap();
  function compile(sc) {
    let c = CACHE.get(sc); if (c) return c;
    c = { by: {}, parts: {}, top: {}, paths: {}, lens: {} };
    sc.objects.forEach(o => { c.by[o.id] = o; const p = LIB[o.type].b(matOf(o), o); c.parts[o.id] = p; c.top[o.id] = Math.max(...p.map(q => (q.z || 0) + (q.h || 0))); });
    (sc.links || []).forEach(l => { const id = lid(l); let p = l.path; if (!p) { const a = cOf(c.by[l.from]), b = cOf(c.by[l.to]); p = l.yFirst ? [a, [a[0], b[1]], b] : [a, [b[0], a[1]], b]; } c.paths[id] = p; c.lens[id] = plen(p); });
    CACHE.set(sc, c); return c;
  }
  function bbox(sc, step, cam, ids, pos) {
    const c = compile(sc); const k = mkCam(cam); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    sc.objects.forEach(o => {
      if (!vis(o, step) || (ids && !ids.includes(o.id))) return;
      const f = fpOf(o), z = (pos && pos[o.id] ? pos[o.id][2] : o.z || 0), t = c.top[o.id] + z;
      [[0, 0], [f[0], 0], [f[0], f[1]], [0, f[1]]].forEach(q => [z, t].forEach(zz => { const p = P(k, o.at[0] + q[0], o.at[1] + q[1], zz); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1] + (zz === z && o.label ? 40 : 0)); }));
    });
    if (x0 > x1) return [-200, -120, 400, 240];
    return [x0, y0, x1 - x0, y1 - y0];
  }

  // ---------- draw ----------
  function badge(x, y, col, kind, key) {
    const g = kind === 'success' ? E('polyline', { points: ps([[x - 3.2, y], [x - 0.8, y + 2.4], [x + 3.4, y - 2.6]]), fill: 'none', stroke: '#fff', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' })
      : E('g', null, E('line', { x1: x, y1: y - 3.6, x2: x, y2: y + 0.8, stroke: '#fff', strokeWidth: 1.7, strokeLinecap: 'round' }), E('circle', { cx: x, cy: y + 3.3, r: 1, fill: '#fff' }));
    return E('g', { key }, E('circle', { cx: x, cy: y, r: 7.5, fill: col, stroke: PAPER, strokeWidth: 1.5 }), g);
  }
  function draw(sc, st) {
    const cs = compile(sc), cam = mkCam(st.cam || sc.cam), T = st.clock, RM = st.reduced;
    const KC = st.cache, camK = cam.ca.toFixed(4) + cam.se.toFixed(4) + cam.s;
    if (KC && KC.size > 4000) KC.clear();
    const items = [], over = [];
    const info = {}, flows = []; let anim = false;
    sc.objects.forEach(o => {
      const v = vis(o, st.step), tr = st.trans[o.id];
      let op = 1, dz = 0;
      if (tr) {
        const e = T - tr.t0;
        if (tr.k === 'in') { if (!v) return; const p = RM ? 1 : clamp(e / MO.enter); if (p < 1) anim = true; dz = (1 - outQ(p)) * 1.3; op = clamp(p / 0.55); }
        else { const p = RM ? 1 : clamp(e / MO.exit); if (p >= 1 || v) { if (!v) return; } else { anim = true; op = 1 - io(p); dz = io(p) * 0.6; } }
      } else if (!v) return;
      let state = st.selected === o.id ? 'selected' : stAt(o.st, st.step, 'default');
      if (st.keep && st.selected && !st.keep.includes(o.id)) state = 'dim';
      const sT = st.stT[o.id], sp = RM || sT == null ? 1 : clamp((T - sT) / MO.state);
      if (sp < 1) anim = true;
      const lift = ((state === 'active' || state === 'selected') ? 0.12 * outQ(sp) : 0) + (st.hover === o.id ? 0.08 : 0);
      if (state === 'dim') op *= 0.3;
      const pos = st.pos && st.pos[o.id] ? st.pos[o.id] : [o.at[0], o.at[1], o.z || 0];
      const z0 = pos[2] + dz + lift;
      const ev = st.onSelect ? { onClick: e => { e.stopPropagation(); st.onSelect(o.id); }, onMouseEnter: () => st.onHover(o.id), onMouseLeave: () => st.onHover(null), style: { cursor: 'pointer' } } : null;
      const pk = '|' + pos[0].toFixed(3) + ',' + pos[1].toFixed(3) + ',' + z0.toFixed(3) + '|' + op.toFixed(3) + '|' + (ev ? 1 : 0) + camK;
      cs.parts[o.id].forEach((p, pi) => {
        const q = Object.assign({}, p, { x: p.x + pos[0], y: p.y + pos[1], z: (p.z || 0) + z0 });
        const lay = p.k === 'ground' ? -2.5 : p.lay != null ? p.lay : q.z < 0.01 && (p.h || 0) <= 0.25 ? -1 : 0;
        const cc = pCenter(q), ck = o.id + '#' + pi + pk;
        let el = KC && KC.get(ck);
        if (!el) { const els = []; drawPart(q, cam, els, o.id + pi); el = E('g', Object.assign({ key: o.id + '_' + pi, opacity: op }, ev), els); if (KC) KC.set(ck, el); }
        items.push({ lay, dep: D(cam, cc[0], cc[1], cc[2]), el });
      });
      const f = fpOf(o);
      if (['active', 'selected', 'processing', 'success', 'error', 'warning'].includes(state)) {
        const col = state === 'active' ? matOf(o).accent === INK ? INK2 : matOf(o).accent : SEM[state];
        const m = 0.35, zz = pos[2] + 0.005;
        const pts = [[-m, -m], [f[0] + m, -m], [f[0] + m, f[1] + m], [-m, f[1] + m]].map(q => P(cam, pos[0] + q[0], pos[1] + q[1], zz));
        const dash = state === 'selected' ? '5 3' : state === 'processing' ? '3 4' : null;
        items.push({ lay: -1.5, dep: 0, el: E('polygon', { key: o.id + 'ring', points: ps(pts), fill: col, fillOpacity: state === 'selected' ? 0.05 : 0.1, stroke: col, strokeWidth: 1.4, strokeDasharray: dash, opacity: op * sp, strokeLinejoin: 'round' }) });
      }
      const tz = z0 + cs.top[o.id]; let bx0 = 1e9, by0 = 1e9, bx1 = -1e9, by1 = -1e9;
      [[0, 0], [f[0], 0], [f[0], f[1]], [0, f[1]]].forEach(q => [z0, tz].forEach(zz => { const pp = P(cam, pos[0] + q[0], pos[1] + q[1], zz); bx0 = Math.min(bx0, pp[0]); bx1 = Math.max(bx1, pp[0]); by0 = Math.min(by0, pp[1]); by1 = Math.max(by1, pp[1]); }));
      info[o.id] = { o, op, state, z0, pos, f, bb: { x: bx0, y: by0, w: bx1 - bx0, h: by1 - by0 } };
    });
    // ---- label placement with collision avoidance ----
    const placed = [], objBB = Object.values(info).filter(i => i.op > 0.2 && LIB[i.o.type].fam !== undefined && i.o.type !== 'slab' && i.o.type !== 'boundary' && i.o.type !== 'context').map(i => ({ id: i.o.id, r: { x: i.bb.x + i.bb.w * 0.12, y: i.bb.y + i.bb.h * 0.12, w: i.bb.w * 0.76, h: i.bb.h * 0.76 } }));
    const ov = (a, b, m) => a.x < b.x + b.w + m && a.x + a.w + m > b.x && a.y < b.y + b.h + m && a.y + a.h + m > b.y;
    const free = (r, self, withObj) => !placed.some(q => ov(r, q, 3)) && (!withObj || !objBB.some(q => q.id !== self && ov(r, q.r, 0)));
    const HALO = { stroke: PAPER, strokeWidth: 3.2, strokeLinejoin: 'round', paintOrder: 'stroke' };
    if (sc.labels !== false) {
      const PR = { selected: 4, error: 3, warning: 3, processing: 3, active: 3, success: 2, default: 1, dim: 0 };
      const cand = Object.values(info).filter(i => i.o.label && i.op > 0.02).map(i => {
        const { o, state, z0, pos, f } = i;
        const cr = [[0, 0], [f[0], 0], [f[0], f[1]], [0, f[1]]].map(q => P(cam, pos[0] + q[0], pos[1] + q[1], z0));
        const lowest = cr.reduce((a, b) => (b[1] > a[1] ? b : a)), cx = cr.reduce((s2, q) => s2 + q[0], 0) / 4;
        const txt = o.label.toUpperCase(), showSub = o.sub && state !== 'dim' && (sc.subs === 'all' || ['active', 'selected', 'processing', 'success', 'error', 'warning'].includes(state));
        return { i, x: cx, y: lowest[1] + 18, ay: lowest[1] + 3, txt, w: txt.length * 7.1 + 10, sub: showSub ? o.sub : null, sw: showSub ? o.sub.length * 5.9 + 8 : 0, pr: PR[state] || 1 };
      }).sort((a, b) => b.pr - a.pr || a.y - b.y);
      const tries = [[0, 0], [0, 14], [0, 28], [-0.6, 8], [0.6, 8], [0, 44], [-0.9, 22], [0.9, 22]];
      cand.forEach(c => {
        let use = null;
        for (const pass of [0, 1, 2, 3]) {
          const sub = pass < 2 || pass === 2 ? (pass === 3 ? null : c.sub) : null;
          const subUse = pass >= 2 ? (pass === 2 ? c.sub : null) : c.sub;
          const withObj = pass % 2 === 0;
          const sb = pass >= 2 ? null : c.sub; // passes 2/3 drop the sub-label
          const w = Math.max(c.w, sb ? c.sw : 0), hh = sb ? 31 : 16;
          for (const t of tries) {
            const x = c.x + t[0] * w, y = c.y + t[1];
            const r = { x: x - w / 2, y: y - 12, w, h: hh };
            if (free(r, c.i.o.id, withObj || pass < 2 ? withObj : false)) { use = { x, y, r, sub: sb, t }; break; }
          }
          if (use) break;
        }
        if (!use) use = { x: c.x, y: c.y, r: { x: c.x - c.w / 2, y: c.y - 12, w: c.w, h: 16 }, sub: null, t: [0, 0] };
        placed.push(use.r);
        const { o, op, state } = c.i, sel = state === 'selected', x = use.x, y = use.y;
        const moved = Math.abs(use.t[0]) > 0 || use.t[1] > 6;
        over.push(E('g', { key: 'lb' + o.id, opacity: state === 'dim' ? op : op, style: { pointerEvents: 'none' } },
          moved ? E('polyline', { points: ps([[c.x, c.ay], [x, y - 12]]), fill: 'none', stroke: INK3, strokeWidth: 0.8, strokeDasharray: '2 2' }) : null,
          sel ? E('rect', { x: x - c.w / 2, y: y - 11, width: c.w, height: 16, rx: 3, fill: INK }) : null,
          E('text', Object.assign({ x, y: y + 1, textAnchor: 'middle', fontFamily: 'JetBrains Mono, monospace', fontSize: 10.5, fontWeight: 500, letterSpacing: 0.8, fill: sel ? PAPER : INK }, sel ? {} : HALO), c.txt),
          use.sub ? E('text', Object.assign({ x, y: y + 17, textAnchor: 'middle', fontFamily: 'Instrument Sans, sans-serif', fontSize: 11.5, fill: INK2 }, HALO), use.sub) : null));
      });
      Object.values(info).forEach(({ o, op, state, z0, pos, f }) => {
        if (['success', 'error', 'warning'].includes(state)) {
          const t = P(cam, pos[0] + f[0] / 2, pos[1] + f[1] / 2, z0 + cs.top[o.id]);
          over.push(E('g', { key: 'bd' + o.id, opacity: op }, badge(t[0], t[1] - 16, SEM[state], state, 'b')));
        }
      });
    }
    // links
    (sc.links || []).forEach(l => {
      const id = lid(l), a = cs.by[l.from], b = cs.by[l.to];
      const v = (l.on || 0) <= st.step && (l.off == null || st.step < l.off) && (!a || vis(a, st.step)) && (!b || vis(b, st.step));
      const tr = st.ltrans[id]; let p = 1, op = 1;
      if (tr && tr.k === 'in') { if (!v) return; p = RM ? 1 : clamp((T - tr.t0) / tr.dur); if (p < 1) anim = true; }
      else if (tr && tr.k === 'out' && !v) { op = 1 - clamp((T - tr.t0) / MO.exit); if (op <= 0 || RM) return; anim = true; }
      else if (!v) return;
      const z = l.z || 0, wp = cs.paths[id], sp = wp.map(q => P(cam, q[0], q[1], z));
      const sl = plen(sp), flow = v && isFlow(l, st.step);
      const keep = !st.keep || !st.selected || (st.keep.includes(l.from) && st.keep.includes(l.to));
      const lo = op * (keep ? 1 : 0.25);
      const lk = 'L' + id + '|' + p.toFixed(3) + '|' + lo.toFixed(3) + '|' + (flow ? 1 : 0) + camK + (st.pos ? JSON.stringify([st.pos[l.from], st.pos[l.to]]) : '');
      let lel = KC && KC.get(lk);
      if (lel) items.push({ lay: -2, dep: 0, el: lel });
      else items.push({ lay: -2, dep: 0, el: (lel = E('g', { key: 'l' + id, opacity: lo },
        E('polyline', { points: ps(sp), fill: 'none', stroke: PAPER2, strokeWidth: 7, strokeLinecap: 'round', strokeLinejoin: 'round', strokeDasharray: p < 1 ? sl * p + ' ' + sl : null }),
        E('polyline', { points: ps(sp), fill: 'none', stroke: flow ? INK : INK3, strokeWidth: flow ? 1.4 : 1.1, strokeLinecap: 'round', strokeLinejoin: 'round', strokeDasharray: l.dash ? '4 4' : p < 1 ? sl * p + ' ' + sl : null, opacity: l.dash ? p : 1 }))) });
      if (KC && !KC.has(lk)) KC.set(lk, lel);
      if (l.label && p >= 1 && keep) {
        const w = l.label.length * 5.9 + 12, ts = [l.lt != null ? l.lt : 0.5, 0.5, 0.35, 0.65, 0.22, 0.78, 0.12, 0.88];
        for (const tt of ts) {
          const m = P(cam, ...pAt(wp, cs.lens[id] * tt), z), r = { x: m[0] - w / 2, y: m[1] - 8, w, h: 16 };
          if (free(r, null, true)) {
            placed.push(r);
            over.push(E('g', { key: 'll' + id, opacity: op, style: { pointerEvents: 'none' } }, E('rect', { x: r.x, y: r.y, width: w, height: 16, rx: 3, fill: PAPER, stroke: INK3, strokeWidth: 0.8 }), E('text', { x: m[0], y: m[1] + 3.3, textAnchor: 'middle', fontFamily: 'JetBrains Mono, monospace', fontSize: 9.5, fill: INK2 }, l.label)));
            break;
          }
        }
      }
      if (flow && p >= 1 && !l.dash && keep) flows.push({ id, wp, z, L: cs.lens[id], start: tr && tr.k === 'in' ? tr.t0 + tr.dur : st.flowT[id] || 0, pm: MAT[l.fam || 'amber'] });
    });
    if (sc.grid) {
      const g = sc.grid, ln = [];
      for (let x = g[0]; x <= g[2]; x++) ln.push([P(cam, x, g[1], 0), P(cam, x, g[3], 0)]);
      for (let y = g[1]; y <= g[3]; y++) ln.push([P(cam, g[0], y, 0), P(cam, g[2], y, 0)]);
      items.push({ lay: -3, dep: 0, el: E('path', { key: 'grid', d: ln.map(q => pd(q)).join(''), stroke: INK, strokeOpacity: 0.08, strokeWidth: 0.8, fill: 'none' }) });
    }
    items.sort((a, b) => a.lay - b.lay || a.dep - b.dep);
    (sc.notes || []).forEach((n, i) => {
      if (st.step < (n.on || 0) || (n.off != null && st.step >= n.off)) return;
      const p = P(cam, n.p[0], n.p[1], n.p[2] || 0), w = n.t.length * 6.1 + 4;
      const base = [n.dx || 40, n.dy || -30];
      const opts = [base, [base[0], base[1] - 18], [base[0], base[1] + 18], [-base[0], base[1]], [base[0], base[1] - 36], [-base[0], base[1] - 18], [base[0] * 1.6, base[1]], [-base[0], base[1] + 18], [base[0], base[1] - 54], [-base[0] * 1.6, base[1]]];
      let use = null;
      for (const pass of [true, false]) {
        for (const [dx, dy] of opts) {
          const tx = p[0] + dx, ty = p[1] + dy, x0 = dx > 0 ? tx + 10 : tx - 10 - w;
          const r = { x: x0, y: ty - 8, w, h: 15 };
          if (free(r, null, pass)) { use = { dx, dy, tx, ty, r }; break; }
        }
        if (use) break;
      }
      if (!use) return;
      placed.push(use.r);
      const { dx, tx, ty } = use;
      over.push(E('g', { key: 'n' + i, style: { pointerEvents: 'none' } },
        E('circle', { cx: p[0], cy: p[1], r: 2.2, fill: INK }),
        E('polyline', { points: ps([p, [tx, ty], [tx + (dx > 0 ? 8 : -8), ty]]), fill: 'none', stroke: INK, strokeWidth: 0.8 }),
        E('text', { x: tx + (dx > 0 ? 12 : -12), y: ty + 3.5, textAnchor: dx > 0 ? 'start' : 'end', fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fill: INK2, stroke: PAPER, strokeWidth: 3, paintOrder: 'stroke', strokeLinejoin: 'round' }, n.t)));
    });
    return { floor: items.filter(i => i.lay < -1).map(i => i.el), upper: items.filter(i => i.lay >= -1).map(i => i.el), over, anim, flows };
  }
  function drawFlows(flows, camIn, T, RM) {
    const cam = mkCam(camIn), out = [];
    flows.forEach(f => {
      const { id, wp, z, L, start, pm } = f;
      const n = Math.max(2, Math.round(L / 3.2)), age = clamp((T - start) / 300);
      for (let i = 0; i < n; i++) {
        const d = RM ? ((i + 0.5) * L) / n : ((((T - start) / 1000) * MO.speed + (i * L) / n) % L + L) % L;
        const fade = clamp(d / 0.8) * clamp((L - d) / 0.8) * (RM ? 1 : age); if (fade <= 0.02) continue;
        const q = pAt(wp, d), r = 0.2, zz = z + 0.02, hh = 0.36;
        const t1 = P(cam, q[0] - r, q[1] - r, zz + hh), t2 = P(cam, q[0] + r, q[1] - r, zz + hh), t3 = P(cam, q[0] + r, q[1] + r, zz + hh), t4 = P(cam, q[0] - r, q[1] + r, zz + hh);
        const b3 = P(cam, q[0] + r, q[1] + r, zz), b2 = P(cam, q[0] + r, q[1] - r, zz), b4 = P(cam, q[0] - r, q[1] + r, zz);
        out.push(E('g', { key: 'p' + id + i, opacity: fade }, E('polygon', { points: ps(hull([t1, t2, t3, t4, b2, b3, b4])), fill: pm.left, stroke: INK, strokeWidth: 0.9, strokeLinejoin: 'round' }), E('polygon', { points: ps([t1, t2, t3, t4]), fill: pm.top, stroke: INK, strokeWidth: 0.9, strokeLinejoin: 'round' })));
      }
    });
    return out;
  }

  const REG = {}, RID = new WeakMap(); let RN = 0;
  function reg(sc) { let id = RID.get(sc); if (!id) { id = 's' + RN++; RID.set(sc, id); REG[id] = sc; } return id; }
  // ---------- shared ticker ----------
  const TK = { subs: new Set(), raf: 0, last: 0 };
  function tkLoop() {
    const now = performance.now();
    TK.raf = setTimeout(tkLoop, 30);
    if (now - (TK.chk || 0) > 500) {
      TK.chk = now; const W = window.innerWidth, Hh = window.innerHeight;
      TK.subs.forEach(s => { const el = s.ref.current; if (!el) return; const r = el.getBoundingClientRect(); s.inView = r.width > 180 && r.right > 0 && r.bottom > 0 && r.left < W && r.top < Hh; });
    }
    let n = 0; TK.subs.forEach(s => { if (s.inView) n++; });
    const gap = n > 6 ? 180 : n > 3 ? 110 : n > 1 ? 66 : 40;
    if (now - TK.last < gap) return;
    TK.last = now;
    TK.subs.forEach(s => { try { s.tick(now); } catch (e) { /* keep loop alive */ } });
  }
  const tkAdd = s => { TK.subs.add(s); if (!TK.raf) TK.raf = setTimeout(tkLoop, 30); };
  const tkDel = s => { TK.subs.delete(s); if (!TK.subs.size) { clearTimeout(TK.raf); TK.raf = 0; } };

  // ---------- stage component ----------
  class IsoStage extends React.Component {
    constructor(p) {
      super(p);
      this.clock = p.static ? 100000 : 0; this.trans = {}; this.ltrans = {}; this.stT = {}; this.flowT = {}; this.flowOn = {}; this.prevSt = {};
      this.key = null; this.pos = {}; this.ref = React.createRef(); this.inView = false; this.state = { hover: null, f: 0 }; this.cam = null;
    }
    componentDidMount() {
      if (this.props.static) return;
      this.last = performance.now();
      this.tick = now => {
        const dt = Math.min(100, now - this.last); this.last = now;
        if (!this.inView) { if (this.frozenKey !== this.key) { this.frozenKey = this.key; this.clock += 1e5; this.setState(s => ({ f: s.f + 1 })); } return; }
        const camMoving = this.cam && now - this.cam.t0 < MO.cam + 50;
        if ((this.props.playing === false || !this.anim) && !camMoving && !this.moving) return;
        if (this.props.playing !== false) this.clock += dt;
        this.setState(s => ({ f: s.f + 1 }));
      };
      tkAdd(this);
    }
    componentWillUnmount() { tkDel(this); if (this.io) this.io.disconnect(); }
    scn() { return this.props.sid ? REG[this.props.sid] : this.props.scene; }
    shouldComponentUpdate(np, ns) { if (!np.static) return true; if (ns.hover !== this.state.hover) return true; for (const k in np) { const v = np[k]; if ((v === null || typeof v !== 'object') && typeof v !== 'function' && v !== this.props[k]) return true; } return false; }
    sync() {
      const p = this.props, sc = this.scn(), s = p.step || 0, T = this.clock, k = s + '|' + (p.replay || 0);
      if (this.key === k && this.scene === sc) return;
      const cs = compile(sc), nv = {}, nl = {};
      sc.objects.forEach(o => { if (vis(o, s)) nv[o.id] = 1; });
      (sc.links || []).forEach(l => { if ((l.on || 0) <= s && (l.off == null || s < l.off) && (!l.from || nv[l.from]) && (!l.to || nv[l.to])) nl[lid(l)] = 1; });
      const first = this.key === null, replay = !first && this.replayV !== p.replay;
      const anim = !p.static && !p.reduced;
      const ov = first ? (p.intro && anim ? {} : nv) : replay ? {} : this.prevVis;
      const ol = first ? (p.intro && anim ? {} : nl) : replay ? {} : this.prevL;
      let i = 0;
      if (anim) {
        for (const id in nv) if (!ov[id]) this.trans[id] = { k: 'in', t0: T + i++ * MO.stagger };
        for (const id in ov) if (!nv[id]) this.trans[id] = { k: 'out', t0: T };
        const base = T + (i ? (i - 1) * MO.stagger + MO.enter * 0.55 : 120);
        let j = 0;
        for (const id in nl) if (!ol[id]) this.ltrans[id] = { k: 'in', t0: base + j++ * 110, dur: MO.draw + cs.lens[id] * MO.perUnit };
        for (const id in ol) if (!nl[id]) this.ltrans[id] = { k: 'out', t0: T };
      }
      sc.objects.forEach(o => { const v = stAt(o.st, s, 'default'); if (this.prevSt[o.id] !== v) { if (!first && anim) this.stT[o.id] = T + (this.trans[o.id] && this.trans[o.id].k === 'in' && this.trans[o.id].t0 >= T ? MO.enter * 0.5 : 160); this.prevSt[o.id] = v; } });
      (sc.links || []).forEach(l => { const id = lid(l), f = isFlow(l, s); if (f && !this.flowOn[id]) this.flowT[id] = T + 200; this.flowOn[id] = f; });
      this.prevVis = nv; this.prevL = nl; this.key = k; this.scene = sc; this.replayV = p.replay;
    }
    positions() {
      const T = this.clock, now = performance.now(), out = {}; let moving = false;
      this.scn().objects.forEach(o => {
        const tgt = [o.at[0], o.at[1], o.z || 0], cur = this.pos[o.id];
        if (!cur || this.props.static || this.props.reduced) { this.pos[o.id] = { from: tgt, to: tgt, t0: 0 }; out[o.id] = tgt; return; }
        if (cur.to.join() !== tgt.join()) { const c = this.lerpPos(cur, now); this.pos[o.id] = { from: c, to: tgt, t0: now }; }
        const v = this.lerpPos(this.pos[o.id], now); if (now - this.pos[o.id].t0 < MO.move) moving = true; out[o.id] = v;
      });
      this.moving = moving; return out;
    }
    lerpPos(p, now) { const t = io(clamp((now - p.t0) / MO.move)); return p.from.map((v, i) => v + (p.to[i] - v) * t); }
    render() {
      this.sync();
      const p = this.props, sc = this.scn(), now = performance.now();
      const pos = this.positions();
      let tgt;
      if (p.view) tgt = p.view;
      else {
        const asp = p.aspect || sc.aspect || 1.6, pad = p.pad != null ? p.pad : sc.pad != null ? sc.pad : 34, minW = p.minW || sc.minW || 380;
        const b = bbox(sc, p.step || 0, p.cam || sc.cam, p.focus || (sc.focus && sc.focus[p.step || 0]), pos);
        let w = Math.max(b[2] + pad * 2, minW), hh = b[3] + pad * 2, cx = b[0] + b[2] / 2, cy = b[1] + b[3] / 2;
        if (w / hh < asp) w = hh * asp; else hh = w / asp;
        const z = p.zoom || 1; w /= z; hh /= z;
        tgt = [cx - w / 2, cy - hh / 2, w, hh];
      }
      let vb = tgt;
      if (!p.static && !p.reduced && !p.view) {
        const key = tgt.map(v => v.toFixed(1)).join();
        if (!this.cam) this.cam = { from: tgt, to: tgt, t0: 0, key };
        else if (this.cam.key !== key) { this.cam = { from: this.cur || tgt, to: tgt, t0: now, key }; }
        const t = io(clamp((now - this.cam.t0) / MO.cam));
        vb = this.cam.from.map((v, i) => v + (this.cam.to[i] - v) * t);
      }
      this.cur = vb;
      if (!this.kc) this.kc = new Map();
      const mk = [this.key, p.selected, this.state.hover, p.keep && p.keep.join(), p.cam && p.cam.az, p.cam && p.cam.el, p.reduced, this.moving ? Math.round(now / 16) : 0].join('|');
      let r = this.memo;
      if (!r || r.mk !== mk || r.anim || r.sc !== sc) {
      r = draw(sc, { cache: p.static ? null : this.kc, step: p.step || 0, clock: this.clock, trans: this.trans, ltrans: this.ltrans, stT: this.stT, flowT: this.flowT, cam: p.cam, selected: p.selected, hover: this.state.hover, reduced: p.reduced, onSelect: p.onSelect, onHover: id => this.setState({ hover: id }), keep: p.keep, pos });
      r.mk = mk; r.sc = sc; this.memo = r;
      }
      const fl = r.flows.length ? drawFlows(r.flows, p.cam || sc.cam, this.clock, p.reduced) : null;
      this.anim = r.anim || (r.flows.length > 0 && !p.reduced);
      return E('svg', { ref: this.ref, viewBox: vb.map(v => v.toFixed(1)).join(' '), width: '100%', height: '100%', preserveAspectRatio: 'xMidYMid meet', style: { display: 'block', userSelect: 'none', overflow: 'visible' }, onClick: p.onSelect ? () => p.onSelect(null) : undefined }, r.floor, E('g', { key: 'flows', style: { pointerEvents: 'none' } }, fl), r.upper, r.over);
    }
  }

  function Glyph(props) {
    const s = props.size || 24, out = [];
    drawGlyph(props.name, (u, v) => [2 + u * 20, 2 + v * 20], props.color || 'currentColor', props.sw || 1.5, out, 'k');
    return E('svg', { width: s, height: s, viewBox: '0 0 24 24', style: { display: 'block' } }, out);
  }

  // ---------- scenes ----------
  const S = {};
  S.assistant = {
    objects: [
      { id: 'user', type: 'user', at: [0, 0], label: 'You', st: { 0: 'active', 1: 'default', 4: 'success' } },
      { id: 'prompt', type: 'prompt', at: [3.5, -0.3], label: 'Prompt', sub: '“What is our refund policy?”', st: { 0: 'active', 1: 'default' } },
      { id: 'model', type: 'model', at: [8, -0.5], in: 1, label: 'AI model', sub: 'predicts text', st: { 1: 'processing', 3: 'active', 4: 'default' } },
      { id: 'kb', type: 'kb', at: [7.8, -5.6], in: 2, label: 'Knowledge base', sub: 'company documents', st: { 2: 'active', 3: 'default' } },
      { id: 'output', type: 'output', at: [14, -0.3], in: 3, label: 'Answer', sub: 'cites the policy page', st: { 3: 'active', 4: 'success' } },
    ],
    links: [
      { from: 'user', to: 'prompt', flow: [0] },
      { from: 'prompt', to: 'model', on: 1, flow: [1], label: 'tokens' },
      { id: 'q', from: 'model', to: 'kb', on: 2, flow: [2], path: [[9.1, 1], [9.1, -4.6]], fam: 'violet', label: 'search', lt: 0.4 },
      { id: 'r', from: 'kb', to: 'model', on: 2, flow: [2], path: [[9.9, -4.6], [9.9, 1]], fam: 'blue' },
      { from: 'model', to: 'output', on: 3, flow: [3], fam: 'violet', label: 'answer' },
      { id: 'back', from: 'output', to: 'user', on: 4, flow: [4], path: [[15, 1], [15, 4.2], [1, 4.2], [1, 1]], fam: 'violet' },
    ],
    focus: { 0: ['user', 'prompt'], 1: ['prompt', 'model'], 2: ['model', 'kb'], 3: ['model', 'output'], 4: ['output', 'user'] },
    steps: [
      ['You ask a question', 'Your message is the input. Everything that follows starts from these words.'],
      ['The model reads the prompt', 'The text is split into tokens. The model processes them to predict a useful continuation.'],
      ['It can consult a knowledge source', 'Some assistants search documents first, so the answer can use information the model was not trained on.'],
      ['It generates an answer', 'The answer is written token by token, based on the prompt and any retrieved passages.'],
      ['The answer returns to you', 'You read it, check it and decide what to do next. The assistant does not act on its own.'],
    ],
  };
  // full-scene variant without focus for overviews
  S.assistantWide = Object.assign({}, S.assistant, { focus: null });

  const tok = (id, i, mat, step, st) => ({ id, type: 'token', mat, at: [0.4 + i * 1.1, 0.8], z: 0.14, in: step, st });
  S.context = {
    objects: [
      { id: 'win', type: 'context', size: [9.4, 2.4], at: [0, 0], label: 'Context window', sub: 'fixed capacity · 8 blocks', st: { 0: 'active', 1: 'default', 4: 'warning', 5: 'default' } },
      tok('t0', 0, 'violet', 1), tok('t1', 1, 'violet', 1), tok('t2', 2, 'amber', 2), tok('t3', 3, 'amber', 2),
      tok('t4', 4, 'blue', 3), tok('t5', 5, 'blue', 3), tok('t6', 6, 'blue', 3), tok('t7', 7, 'blue', 4),
      { id: 'x1', type: 'token', mat: 'blue', at: [10.4, 0.8], in: 4, st: { 4: 'error', 5: 'dim' } },
      { id: 'x2', type: 'token', mat: 'blue', at: [11.6, 0.8], in: 4, st: { 4: 'error', 5: 'dim' } },
      { id: 'model', type: 'model', at: [3.2, -6.2], in: 5, label: 'AI model', sub: 'reads the window only', st: { 5: 'processing' } },
    ],
    links: [{ from: 'win', to: 'model', on: 5, flow: [5], path: [[4.7, 1.2], [4.7, -4.7]], fam: 'violet' }],
    notes: [
      { p: [1, 0.8, 0.7], t: 'instructions', on: 1, dx: -30, dy: -34 },
      { p: [3.2, 0.8, 0.7], t: 'your message', on: 2, dx: -24, dy: -70 },
      { p: [6.5, 0.8, 0.7], t: 'document text', on: 3, dx: 30, dy: -52 },
      { p: [11.4, 1.2, 0.7], t: 'does not fit', on: 4, dx: 40, dy: -30 },
    ],
    steps: [
      ['A fixed amount of space', 'Each request has a context window: a limit on how much text the model can consider at once, measured in tokens.'],
      ['Instructions take space', 'System instructions are placed first. They count against the same limit as everything else.'],
      ['Your message is added', 'The conversation so far and your new message go in next.'],
      ['Supporting material', 'Documents or search results fill more of the window.'],
      ['The limit is reached', 'Text that does not fit is left out. The application has to shorten, summarise or choose what to include.'],
      ['The model reads only what is inside', 'The response is based on the content in the window. Excluded text has no influence on it.'],
    ],
  };

  S.rag = {
    objects: [
      { id: 'user', type: 'user', at: [0, 0], label: 'You', st: { 0: 'active', 1: 'default', 5: 'success' } },
      { id: 'q', type: 'prompt', at: [3.4, -0.3], label: 'Question', sub: '“Can I return a used item?”', st: { 0: 'active', 1: 'default' } },
      { id: 'ret', type: 'retrieval', at: [7.6, -0.3], in: 1, label: 'Retrieval', sub: 'question → vector', st: { 1: 'processing', 2: 'default' } },
      { id: 'db', type: 'database', at: [7.8, -5.2], in: 1, label: 'Vector index', sub: '2,400 passages', st: { 1: 'active', 2: 'default' } },
      { id: 'd1', type: 'document', at: [12, -5.4], in: 2, label: 'Returns §2', sub: 'score 0.91', st: { 2: 'success', 3: 'default' } },
      { id: 'd2', type: 'document', at: [14.6, -5.4], in: 2, label: 'Returns §4', sub: 'score 0.87', st: { 2: 'success', 3: 'default' } },
      { id: 'd3', type: 'document', at: [17.2, -5.4], in: 2, label: 'Shipping §1', sub: 'score 0.42', st: { 2: 'dim' } },
      { id: 'ctx', type: 'context', size: [5, 2.4], at: [13, -0.2], in: 3, label: 'Context', sub: 'passages + question', st: { 3: 'active', 4: 'default' } },
      { id: 'k1', type: 'token', mat: 'blue', at: [13.6, 0.6], z: 0.14, in: 3 },
      { id: 'k2', type: 'token', mat: 'blue', at: [14.7, 0.6], z: 0.14, in: 3 },
      { id: 'k3', type: 'token', mat: 'amber', at: [15.8, 0.6], z: 0.14, in: 3 },
      { id: 'model', type: 'model', at: [20.5, -0.5], in: 4, label: 'AI model', sub: 'grounded generation', st: { 4: 'processing', 5: 'default' } },
      { id: 'ans', type: 'output', at: [26, -0.3], in: 5, label: 'Answer + sources', sub: 'cites §2 and §4', st: { 5: 'success' } },
    ],
    links: [
      { from: 'user', to: 'q', flow: [0] },
      { from: 'q', to: 'ret', on: 1, flow: [1] },
      { from: 'ret', to: 'db', on: 1, flow: [1], path: [[8.9, 1], [8.9, -4.1]], fam: 'blue', label: 'similarity search', lt: 0.45 },
      { id: 'docs', from: 'db', to: 'd3', on: 2, flow: [2], path: [[8.9, -4.1], [18.2, -4.1]], fam: 'blue' },
      { id: 'c1', from: 'd1', to: 'ctx', on: 3, flow: [3], path: [[13, -4.1], [13, 1]], fam: 'blue' },
      { id: 'c2', from: 'd2', to: 'ctx', on: 3, flow: [3], path: [[15.6, -4.1], [15.6, 1]], fam: 'blue' },
      { id: 'cq', from: 'q', to: 'ctx', on: 3, flow: [3], path: [[4.4, 1], [4.4, 3.8], [16.6, 3.8], [16.6, 1]], label: 'question' },
      { from: 'ctx', to: 'model', on: 4, flow: [4], path: [[15.5, 1], [22, 1]] },
      { from: 'model', to: 'ans', on: 5, flow: [5], fam: 'violet' },
      { id: 'cite', from: 'ans', to: 'd2', on: 5, dash: true, path: [[27, 1], [27, -2.2], [15.6, -2.2], [15.6, -2.8]], label: 'citation' },
    ],
    steps: [
      ['A question arrives', 'You ask something the model cannot answer reliably from training alone.'],
      ['Search the knowledge source', 'The question is converted into a vector and compared against an index of document passages.'],
      ['Relevant passages are found', 'The closest matches are returned. Low-relevance passages are dropped.'],
      ['Context is assembled', 'The selected passages and the original question are placed in the context window.'],
      ['The model generates', 'The model writes an answer grounded in the supplied passages.'],
      ['Sources are shown', 'The answer cites the passages it used, so a person can verify each claim.'],
    ],
  };

  S.agent = {
    objects: [
      { id: 'user', type: 'user', at: [0, 0], label: 'You', st: { 0: 'active', 1: 'default', 5: 'success' } },
      { id: 'goal', type: 'prompt', at: [3.4, -0.3], label: 'Goal', sub: '“Send Friday’s order summary”', st: { 0: 'active', 1: 'default' } },
      { id: 'agent', type: 'agent', at: [7.6, -0.5], label: 'AI agent', sub: 'plans and calls tools', st: { 1: 'processing', 2: 'active', 3: 'processing', 5: 'default' } },
      { id: 'plan', type: 'decision', at: [7.9, -5.8], in: 1, label: 'Plan', sub: '3 steps', st: { 1: 'active', 2: 'default' } },
      { id: 'browser', type: 'browser', at: [14, -8.6], in: 2, label: 'Browser', st: { 2: 'dim' } },
      { id: 'crm', type: 'crm', at: [14, -5], in: 2, label: 'CRM', sub: '42 orders', st: { 2: 'active', 3: 'success', 4: 'default' } },
      { id: 'sheet', type: 'sheet', at: [14.2, -1.2], in: 2, label: 'Spreadsheet', sub: 'totals calculated', st: { 2: 'active', 3: 'success', 4: 'default' } },
      { id: 'email', type: 'email', at: [14.2, 3.2], in: 2, label: 'Email', sub: 'draft ready', st: { 2: 'dim', 4: 'active', 5: 'success' } },
      { id: 'appr', type: 'approval', at: [19.6, 3.2], in: 4, label: 'Approval', sub: 'held for review', st: { 4: 'processing', 5: 'success' } },
      { id: 'rev', type: 'employee', at: [23.4, 3.3], in: 4, label: 'Reviewer', sub: 'Sam, ops lead', st: { 4: 'active', 5: 'default' } },
    ],
    links: [
      { from: 'user', to: 'goal', flow: [0] },
      { from: 'goal', to: 'agent', flow: [0] },
      { from: 'agent', to: 'plan', on: 1, flow: [1], path: [[9.1, 1], [9.1, -4.6]], fam: 'violet' },
      { id: 'tb', from: 'agent', to: 'browser', on: 2, path: [[9.1, 1], [12, 1], [12, -7.8], [15.4, -7.8]] },
      { id: 'tc', from: 'agent', to: 'crm', on: 2, flow: [3], path: [[9.1, 1], [12, 1], [12, -3.8], [15.5, -3.8]], fam: 'violet', label: 'get_orders()', lt: 0.75 },
      { id: 'ts', from: 'agent', to: 'sheet', on: 2, flow: [3], path: [[9.1, 1], [15.5, 1]], fam: 'blue', label: 'sum_totals()', lt: 0.6 },
      { id: 'te', from: 'agent', to: 'email', on: 2, flow: [4], path: [[9.1, 1], [12, 1], [12, 4.3], [15.5, 4.3]], fam: 'violet' },
      { from: 'email', to: 'appr', on: 4, flow: [4], path: [[15.5, 4.3], [20.7, 4.3]], fam: 'green' },
      { from: 'appr', to: 'rev', on: 4, flow: [4, 5], path: [[20.7, 4.3], [24.4, 4.3]], fam: 'amber' },
    ],
    notes: [{ p: [9.1, -4.6, 0.95], t: '1 orders · 2 totals · 3 email', on: 1, off: 2, dx: 50, dy: -36 }],
    steps: [
      ['A goal, not a single question', 'The agent receives an outcome to achieve. It has to work out the steps itself.'],
      ['The agent makes a plan', 'It breaks the goal into steps and decides what information each step needs.'],
      ['It selects tools', 'Only tools that match the plan are used. Each tool has defined permissions.'],
      ['It executes and checks results', 'The agent calls the CRM and the spreadsheet, reads the results and continues.'],
      ['A person reviews the risky step', 'Sending email to other people is held until someone approves it.'],
      ['Approved, then sent', 'The reviewer approves. The email is sent and the agent reports back.'],
    ],
  };

  const PROMPT_PARTS = [
    { k: 'role', label: 'Role', mat: 'amber', text: 'You are writing for our customer success team.' },
    { k: 'context', label: 'Context', mat: 'blue', text: 'The product is Ledgerly, an invoicing tool for freelancers, launching on 3 March.' },
    { k: 'format', label: 'Format', mat: 'violet', text: 'Under 120 words: a subject line and three short paragraphs.' },
    { k: 'example', label: 'Example', mat: 'green', text: 'Match the tone of the attached launch email.' },
  ];
  const QUALITY = [
    ['warning', 'Generic and unfocused', 'The model has to guess the audience, product and length.'],
    ['warning', 'Right audience, vague content', 'Tone fits, but facts are invented to fill gaps.'],
    ['active', 'Accurate, loosely structured', 'Facts are correct. Length and layout still vary.'],
    ['active', 'Accurate and well structured', 'Facts, audience and format are fixed. Style is close.'],
    ['success', 'Ready to review', 'All four elements are specified. Little left to guess.'],
  ];
  function promptScene(on) {
    const n = PROMPT_PARTS.filter(p => on[p.k]).length, q = QUALITY[n];
    const objs = [
      { id: 'prompt', type: 'prompt', at: [0, 0], label: 'Prompt', sub: n + ' of 4 elements', st: 'active' },
      { id: 'model', type: 'model', at: [5, -0.2], label: 'AI model' },
      { id: 'out', type: 'output', at: [10.5, 0], label: 'Output', sub: q[1], st: q[0] },
    ];
    let i = 0;
    PROMPT_PARTS.forEach(p => { if (!on[p.k]) return; objs.push({ id: 'pp_' + p.k, type: 'token', mat: p.mat, at: [0.5 + (i % 2) * 0.75, 0.3 + Math.floor(i / 2) * 1.1], z: 0.21 }); i++; });
    return { objects: objs, links: [{ from: 'prompt', to: 'model', flow: '*' }, { from: 'model', to: 'out', flow: '*', fam: 'violet' }], subs: 'all', minW: 520 };
  }

  S.smb = {
    objects: [
      { id: 'cust', type: 'customer', at: [0, 0], label: 'Customer', sub: '“My order arrived damaged”', st: { 0: 'active', 1: 'default', 5: 'success' } },
      { id: 'inbox', type: 'email', at: [3.6, -0.1], label: 'Support inbox', st: { 1: 'active', 2: 'default' } },
      { id: 'trig', type: 'trigger', at: [8.2, 0.1], in: 1, label: 'Trigger', sub: 'new email', st: { 1: 'active', 2: 'default' } },
      { id: 'ai', type: 'assistant', at: [11.8, -0.3], in: 2, label: 'AI assistant', sub: 'classifies + drafts', st: { 2: 'processing', 3: 'default' } },
      { id: 'crm', type: 'crm', at: [11.6, -6], in: 2, label: 'CRM', sub: 'order #4821 · €180', st: { 2: 'active', 3: 'default', 5: 'success' } },
      { id: 'rule', type: 'decision', at: [16.9, -0.2], in: 3, label: 'Refund > €100?', sub: 'yes → needs a person', st: { 3: 'active', 4: 'default' } },
      { id: 'appr', type: 'approval', at: [21.5, -4.1], in: 4, label: 'Approval', sub: 'refund €180', st: { 4: 'processing', 5: 'success' } },
      { id: 'owner', type: 'owner', at: [25.4, -4], in: 4, label: 'Owner', sub: 'reviews on phone', st: { 4: 'active', 5: 'default' } },
      { id: 'reply', type: 'output', at: [21.6, 2.4], in: 4, label: 'Reply draft', sub: 'apology + refund', st: { 4: 'default', 5: 'success' } },
    ],
    links: [
      { from: 'cust', to: 'inbox', flow: [0] },
      { from: 'inbox', to: 'trig', on: 1, flow: [1], fam: 'green' },
      { from: 'trig', to: 'ai', on: 2, flow: [2], fam: 'green' },
      { id: 'lk', from: 'ai', to: 'crm', on: 2, flow: [2, 5], path: [[12.7, 1], [12.7, -4.8]], fam: 'violet', label: 'look up order', lt: 0.45 },
      { from: 'ai', to: 'rule', on: 3, flow: [3], fam: 'violet' },
      { id: 'ra', from: 'rule', to: 'appr', on: 4, flow: [4], path: [[18.1, 1], [18.1, -3], [22.6, -3]], fam: 'violet' },
      { from: 'appr', to: 'owner', on: 4, flow: [4], path: [[22.6, -3], [26.4, -3]], fam: 'amber' },
      { id: 'rr', from: 'rule', to: 'reply', on: 4, path: [[18.1, 1], [18.1, 3.7], [22.6, 3.7]], fam: 'violet' },
      { id: 'send', from: 'reply', to: 'cust', on: 5, flow: [5], path: [[22.6, 3.7], [22.6, 6.4], [1, 6.4], [1, 1]], fam: 'violet', label: 'reply sent', lt: 0.5 },
    ],
    notes: [{ p: [18.1, 1, 0.95], t: 'policy: refunds over €100 need a person', on: 3, off: 4, dx: 40, dy: -60 }],
    steps: [
      ['A customer writes in', 'A damaged-order complaint arrives in the shared support inbox.'],
      ['A trigger starts the workflow', 'New emails in the inbox start the automation. Nobody has to forward them.'],
      ['The assistant reads and looks up the order', 'It identifies the request type and pulls the order details from the CRM.'],
      ['A rule decides the route', 'Refunds above €100 require a person. Smaller ones can be handled automatically.'],
      ['The owner reviews', 'The assistant prepares a reply and a refund. The owner sees both before anything is sent.'],
      ['Approved and resolved', 'The reply goes to the customer and the CRM records the refund.'],
    ],
  };

  S.kcc = {
    objects: [
      { id: 'caller', type: 'caller', at: [0, 0], label: 'Customer', sub: '“Where is my refund?”', st: { 0: 'active', 1: 'default', 6: 'success' } },
      { id: 'phone', type: 'phone', at: [3.6, 0.2], label: 'Phone line', st: { 0: 'active', 1: 'default' } },
      { id: 'voice', type: 'voice', at: [7, 0.4], in: 1, label: 'Live transcript', sub: 'speech → text', st: { 1: 'processing', 2: 'default' } },
      { id: 'tri', type: 'classifier', at: [11, 0.1], in: 2, label: 'Triage', sub: 'refund · priority high', st: { 2: 'processing', 3: 'default' } },
      { id: 'kb', type: 'kb', at: [12.6, -7], in: 3, label: 'Knowledge articles', sub: '2 matching articles', st: { 3: 'active', 4: 'default' } },
      { id: 'ai', type: 'assistant', at: [16.4, -0.3], in: 4, label: 'Agent assist', sub: 'suggests an answer', st: { 4: 'processing', 5: 'default' } },
      { id: 'desk', type: 'kccdesk', at: [20.6, -0.6], in: 5, label: 'KCC agent', sub: 'checks, edits, replies', st: { 5: 'active', 6: 'default' } },
      { id: 'crm', type: 'crm', at: [20.6, -6.2], in: 6, label: 'CRM', sub: 'call summary saved', st: { 6: 'success' } },
    ],
    links: [
      { from: 'caller', to: 'phone', flow: [0] },
      { from: 'phone', to: 'voice', on: 1, flow: [1], fam: 'green' },
      { from: 'voice', to: 'tri', on: 2, flow: [2], fam: 'green' },
      { id: 'tk', from: 'tri', to: 'kb', on: 3, flow: [3], path: [[12.3, 1], [12.3, -6], [14.3, -6]], fam: 'violet' },
      { id: 'ka', from: 'kb', to: 'ai', on: 4, flow: [4], path: [[15.2, -6], [17.7, -6], [17.7, 1]], fam: 'blue' },
      { from: 'tri', to: 'ai', on: 4, flow: [4], fam: 'violet' },
      { from: 'ai', to: 'desk', on: 5, flow: [5], fam: 'violet', label: 'suggestion' },
      { id: 'dc', from: 'desk', to: 'crm', on: 6, flow: [6], path: [[22.1, 0.6], [22.1, -5]], fam: 'amber' },
    ],
    notes: [{ p: [22.1, 1.6, 1.8], t: 'the agent decides what is sent', on: 5, off: 6, dx: 50, dy: -40 }],
    steps: [
      ['A customer calls', 'A question about a delayed refund comes in on the phone line.'],
      ['Speech becomes text', 'The call is transcribed live, so software can read what is being said.'],
      ['Triage classifies the call', 'The model labels the topic and urgency and routes it to the right queue.'],
      ['Relevant articles are found', 'The knowledge base is searched for the refund policy and the order process.'],
      ['Agent assist drafts an answer', 'The assistant combines the transcript and the articles into a suggested reply.'],
      ['The KCC agent stays in charge', 'The agent reads the suggestion, adjusts it and answers the customer in their own words.'],
      ['Wrap-up is automatic', 'A summary of the call is written to the CRM. The agent only checks it.'],
    ],
  };

  S.hero = {
    objects: [
      { id: 'user', type: 'owner', at: [0, 0], label: 'You', st: { 4: 'success' } },
      { id: 'q', type: 'prompt', at: [3.2, -0.3], label: 'Request', sub: '“Chase unpaid invoices”', st: { 0: 'active', 1: 'default' } },
      { id: 'ai', type: 'assistant', at: [7.2, -0.3], in: 1, label: 'AI assistant', sub: 'plans the task', st: { 1: 'processing', 2: 'default' } },
      { id: 'sheet', type: 'sheet', at: [7.2, -5.6], in: 2, label: 'Invoices', sub: '3 overdue', st: { 2: 'active', 3: 'default' } },
      { id: 'wf', type: 'workflow', at: [12.4, 0.3], in: 3, label: 'Follow-up workflow', sub: 'draft · check · send', st: { 3: 'processing', 4: 'default' } },
      { id: 'mail', type: 'email', at: [19.6, -0.1], in: 4, label: 'Reminders', sub: '3 sent', st: { 4: 'success' } },
    ],
    links: [
      { from: 'user', to: 'q', flow: [0] },
      { from: 'q', to: 'ai', on: 1, flow: [1] },
      { id: 'hs', from: 'ai', to: 'sheet', on: 2, flow: [2], path: [[8.5, 1], [8.5, -4.3]], fam: 'blue' },
      { from: 'ai', to: 'wf', on: 3, flow: [3], fam: 'violet' },
      { from: 'wf', to: 'mail', on: 4, flow: [4], fam: 'green' },
    ],
    minW: 860,
  };

  function agentScene(ex, sel) {
    const L1 = 0.4 + ex * 1.6, L2 = 0.74 + ex * 3.4;
    const o = [
      { id: 'plat', type: 'slab', size: [15, 14], at: [-7.5, -7], h: 0.4, lay: -1, mat: 'paper' },
      { id: 'instr', type: 'slab', size: [5.8, 5.8], at: [-2.9, -2.9], z: 0.4, h: 0.2, glyph: 'lines', label: ex ? 'Instructions' : null, lay: ex ? null : null },
      { id: 'ctx', type: 'context', size: [5, 5], at: [-2.5, -2.5], z: 0.6 + ex * 1.6, label: ex ? 'Context window' : null },
      { id: 'model', type: 'model', at: [-1.5, -1.5], z: L2, label: 'Model' },
      { id: 'email', type: 'email', at: [3.8, -6.2], z: L1, label: 'Email tool' },
      { id: 'crm', type: 'crm', at: [3.6, -2.6], z: L1, label: 'CRM tool' },
      { id: 'sheet', type: 'sheet', at: [3.8, 1.2], z: L1, label: 'Sheet tool' },
      { id: 'know', type: 'database', at: [-6.6, -6.2], z: L1, label: 'Knowledge' },
      { id: 'mem', type: 'memory', at: [-6.8, -2.4], z: L1, label: 'Memory' },
      { id: 'appr', type: 'approval', at: [-1.1, 4], z: L1, label: 'Approval' },
      { id: 'rev', type: 'employee', at: [-6.4, 3.8], z: 0.4, label: 'Reviewer' },
    ];
    const cs = ['email', 'crm', 'sheet', 'know', 'mem', 'appr'];
    const cpt = { email: [5.1, -5.1], crm: [5.1, -1.4], sheet: [5.1, 2.5], know: [-5.5, -5.1], mem: [-5.6, -1.2], appr: [0, 5.1] };
    const links = cs.map(k => ({ id: 'm' + k, from: 'model', to: k, z: 0.42, path: [[0, 0], [cpt[k][0], 0], cpt[k]], flow: sel && (sel === k || sel === 'model' || sel === 'ctx') ? '*' : null, fam: k === 'know' ? 'blue' : k === 'mem' ? 'violet' : k === 'appr' ? 'amber' : 'green' }));
    links.push({ id: 'ar', from: 'appr', to: 'rev', z: 0.42, path: [[0, 5.1], [-5.4, 5.1], [-5.4, 4.8]], flow: sel === 'appr' || sel === 'rev' ? '*' : null, fam: 'amber' });
    links.forEach(l => { if (!l.flow) delete l.flow; });
    return { objects: o.map(x => (x.label === null ? Object.assign({}, x, { label: undefined }) : x)), links };
  }
  const AGENT_INFO = {
    instr: ['Instructions', 'Standing guidance written by whoever builds the agent: goal, tone, rules and limits. Read at the start of every run.', 'Prompting · Lesson 4'],
    ctx: ['Context window', 'The working space for the current run. Holds the instructions, the request, tool results and retrieved text. Limited in size.', 'Context windows · Lesson 2'],
    model: ['Model', 'Decides the next step: write a reply, or call a tool. It can only use what is in its context.', 'How an AI assistant works · Lesson 1'],
    email: ['Email tool', 'Sends messages on the agent’s behalf. High consequence, so routed through approval.', 'Agents and tools · Lesson 3'],
    crm: ['CRM tool', 'Reads customer and order records. Read-only permission in this setup.', 'Agents and tools · Lesson 3'],
    sheet: ['Spreadsheet tool', 'Reads and writes a single shared sheet. Results return to the context.', 'Agents and tools · Lesson 3'],
    know: ['External knowledge', 'Documents and data the agent can search. Passages are retrieved when needed, not memorised.', 'Understanding RAG · Lesson 3'],
    mem: ['Memory', 'Notes kept between runs, such as preferences or past decisions. Retrieved into context when relevant.', 'Agents and tools · Lesson 5'],
    appr: ['Human approval', 'A checkpoint. Actions with consequences wait here until a person approves them.', 'Automation for SMBs · Lesson 4'],
    rev: ['Reviewer', 'The person accountable for approved actions.', 'Automation for SMBs · Lesson 4'],
    plat: ['Agent runtime', 'The environment the agent runs in. Defines which tools exist at all.', 'Agents and tools · Lesson 1'],
  };

  function pathScene(cur) {
    const mods = [['Foundations', 'neural', 'violet'], ['Prompting', 'caret', 'amber'], ['Context', 'ctx', 'violet'], ['Knowledge & RAG', 'magnifier', 'blue'], ['Agents', 'target', 'violet'], ['Automation', 'lightning', 'green']];
    const objects = mods.map((m, i) => ({ id: 'm' + i, type: 'stone', at: [i * 3.6, -i * 1.4], h: 0.4 + i * 0.32, glyph: m[1], mat: i <= cur ? m[2] : 'paper', label: m[0], sub: i < cur ? 'completed' : i === cur ? 'in progress · 3 of 5' : 'locked', st: i < cur ? 'success' : i === cur ? 'selected' : 'dim' }));
    const links = mods.slice(1).map((m, i) => ({ id: 'p' + i, from: 'm' + i, to: 'm' + (i + 1), flow: i + 1 === cur ? '*' : null, fam: 'violet' }));
    links.forEach(l => { if (!l.flow) delete l.flow; });
    return { objects, links, subs: 'all', minW: 600 };
  }

  const one = (type, extra) => ({ objects: [Object.assign({ id: 'o', type, at: [0, 0] }, extra)], labels: false, minW: 10, pad: 14, aspect: 1.25 });

  window.__HAIso = { reg, IsoStage, Glyph, MAT, FAM, SEM, MO, LIB, LIBRARY, GLY, SCENES: S, promptScene, PROMPT_PARTS, QUALITY, agentScene, AGENT_INFO, pathScene, one, INK, INK2, PAPER };
  return window.__HAIso;
};
