// Draws the "carte marine" hero: swell lines that bend around a dental arch.
// Two versions: raw (scan debris + noise) and clean (arch only).
// Usage: node contours.mjs <outdir>
import { writeFileSync } from 'node:fs';

const W = 1440, H = 880, G = 5;
const out = process.argv[2] || '.';

// deterministic noise
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const NG = 64, lat = Array.from({ length: NG * NG }, rnd);
const vnoise = (x, y) => {
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi;
  const s = t => t * t * (3 - 2 * t);
  const g = (i, j) => lat[((j % NG + NG) % NG) * NG + ((i % NG + NG) % NG)];
  const a = g(xi, yi), b = g(xi + 1, yi), c = g(xi, yi + 1), d = g(xi + 1, yi + 1);
  return a + (b - a) * s(fx) + (c - a) * s(fy) + (a - b - c + d) * s(fx) * s(fy);
};

// arch centre line: incisors at the top, molars lower down
const cx = 1035, y0 = 215, A = 285, D = 330, TM = 1.42;
const arch = t => [cx + A * Math.sin(t), y0 + D * (1 - Math.cos(t)) / (1 - Math.cos(TM))];
// sample the curve for arc length
const S = [];
for (let i = 0; i <= 400; i++) { const t = -TM + (2 * TM * i) / 400; S.push({ t, p: arch(t) }); }
let L = [0];
for (let i = 1; i < S.length; i++) L.push(L[i - 1] + Math.hypot(S[i].p[0] - S[i - 1].p[0], S[i].p[1] - S[i - 1].p[1]));
const total = L[L.length - 1];
const at = s => { // point + unit tangent at arc length s
  let i = L.findIndex(v => v >= s); if (i < 1) i = 1;
  const a = S[i - 1].p, b = S[i].p, f = (s - L[i - 1]) / (L[i] - L[i - 1] || 1);
  const dx = b[0] - a[0], dy = b[1] - a[1], n = Math.hypot(dx, dy) || 1;
  return { x: a[0] + dx * f, y: a[1] + dy * f, tx: dx / n, ty: dy / n };
};

// teeth, from the middle out: incisors, lateral, canine, 2 premolars, 2 molars
const widths = [52, 44, 50, 50, 50, 74, 70];
const scale = (total / 2 - 18) / widths.reduce((a, b) => a + b, 0);
const teeth = [];
for (const side of [-1, 1]) {
  let s = total / 2 + side * 4;
  widths.forEach((w0, k) => {
    const w = w0 * scale, c = at(s + side * w / 2);
    const across = k < 2 ? 0.34 : k < 3 ? 0.42 : 0.5;
    const cusps = k >= 5 ? 4 : k >= 3 ? 2 : 0;
    teeth.push({ ...c, sa: w * 0.31, sc: w * across * 0.85, h: k < 3 ? 0.95 : 1.05, cusps, w });
    s += side * w;
  });
}
const tooth = (x, y, T) => {
  const dx = x - T.x, dy = y - T.y;
  const u = dx * T.tx + dy * T.ty, v = -dx * T.ty + dy * T.tx;
  const q = (u * u) / (2 * T.sa * T.sa) + (v * v) / (2 * T.sc * T.sc);
  let z = T.h * Math.exp(-q * q); // flat crown, steep sides: rings gather at the tooth outline
  if (T.cusps) {
    const offs = T.cusps === 4 ? [[-.22, -.2], [.22, -.2], [-.22, .2], [.22, .2]] : [[0, -.2], [0, .2]];
    for (const [a, b] of offs) {
      const uu = u - a * T.w, vv = v - b * T.w, r = T.w * 0.13;
      z += 0.22 * Math.exp(-(uu * uu + vv * vv) / (2 * r * r));
    }
  }
  return z;
};
const distArch = (x, y) => { let m = 1e9; for (let i = 0; i < S.length; i += 2) { const d = Math.hypot(x - S[i].p[0], y - S[i].p[1]); if (d < m) m = d; } return m; };

// debris only in the raw scan: cheek fold, tongue, loose fragments
const debris = [];
for (let i = 0; i < 9; i++) {
  const c = at(rnd() * total), side = rnd() < 0.5 ? -1 : 1, off = 70 + rnd() * 70;
  debris.push({ x: c.x - c.ty * off * side, y: c.y + c.tx * off * side, s: 14 + rnd() * 26, h: 0.25 + rnd() * 0.45 });
}
const cheek = []; // a long fold outside the right molars
for (let s = total * 0.72; s < total * 0.98; s += 10) { const c = at(s); cheek.push({ x: c.x - c.ty * -95, y: c.y + c.tx * -95 }); }

function field(x, y, raw) {
  let z = (y / H) * 2.9;                                       // sloping sea floor
  z += 0.055 * Math.sin(x / 150 + 1.3 * Math.sin(y / 230));    // long swell
  z += 0.025 * Math.sin(x / 61 - y / 103);                     // short chop
  let a = 0;
  for (const T of teeth) a += tooth(x, y, T);
  const d = distArch(x, y);
  a += 0.3 * Math.exp(-(d * d) / (2 * 58 * 58));              // gum ridge
  if (raw) {
    const t = Math.hypot((x - cx) / 120, (y - 470) / 95);
    a += 0.75 * Math.exp(-t * t / 2);                          // tongue
    for (const b of debris) { const r2 = (x - b.x) ** 2 + (y - b.y) ** 2; a += b.h * Math.exp(-r2 / (2 * b.s * b.s)); }
    let m = 1e9; for (const p of cheek) m = Math.min(m, (x - p.x) ** 2 + (y - p.y) ** 2);
    a += 0.55 * Math.exp(-m / (2 * 30 * 30));
    const near = Math.exp(-(d * d) / (2 * 210 * 210));
    a += near * 0.11 * (vnoise(x / 17, y / 17) - 0.5) + near * 0.06 * (vnoise(x / 6, y / 6) - 0.5);
  }
  return z + 1.0 * a;
}

function contours(raw) {
  const nx = Math.ceil(W / G) + 1, ny = Math.ceil(H / G) + 1;
  const F = new Float64Array(nx * ny);
  let lo = 1e9, hi = -1e9;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const v = field(i * G, j * G, raw); F[j * nx + i] = v; lo = Math.min(lo, v); hi = Math.max(hi, v);
  }
  const step = 0.1, levels = [];
  for (let k = Math.ceil(lo / step); k * step < hi; k++) levels.push(k);
  const paths = { minor: [], index: [] };
  for (const k of levels) {
    const lv = k * step + 1e-6, segs = [];
    for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const a = F[j * nx + i], b = F[j * nx + i + 1], c = F[(j + 1) * nx + i + 1], d = F[(j + 1) * nx + i];
      const pts = [];
      const e = (p, q, x1, y1, x2, y2) => { if ((p < lv) !== (q < lv)) { const f = (lv - p) / (q - p); pts.push([x1 + (x2 - x1) * f, y1 + (y2 - y1) * f]); } };
      const X = i * G, Y = j * G;
      e(a, b, X, Y, X + G, Y); e(b, c, X + G, Y, X + G, Y + G); e(c, d, X + G, Y + G, X, Y + G); e(d, a, X, Y + G, X, Y);
      if (pts.length === 2) segs.push(pts);
      else if (pts.length === 4) { segs.push([pts[0], pts[1]]); segs.push([pts[2], pts[3]]); }
    }
    // join segments into polylines
    const key = p => p[0].toFixed(2) + ',' + p[1].toFixed(2);
    const ends = new Map();
    segs.forEach((s, n) => { for (const p of s) { const kk = key(p); (ends.get(kk) || ends.set(kk, []).get(kk)).push(n); } });
    const used = new Uint8Array(segs.length);
    for (let n = 0; n < segs.length; n++) {
      if (used[n]) continue; used[n] = 1;
      let line = [segs[n][0], segs[n][1]];
      for (const dir of [1, 0]) {
        for (;;) {
          const tip = dir ? line[line.length - 1] : line[0];
          const nb = (ends.get(key(tip)) || []).find(m => !used[m]);
          if (nb === undefined) break;
          used[nb] = 1;
          const s = segs[nb], nxt = key(s[0]) === key(tip) ? s[1] : s[0];
          dir ? line.push(nxt) : line.unshift(nxt);
        }
      }
      if (line.length < 4) continue;
      // one pass of Chaikin smoothing, then thin out
      const sm = [line[0]];
      for (let q = 0; q < line.length - 1; q++) {
        const p0 = line[q], p1 = line[q + 1];
        sm.push([p0[0] * .75 + p1[0] * .25, p0[1] * .75 + p1[1] * .25], [p0[0] * .25 + p1[0] * .75, p0[1] * .25 + p1[1] * .75]);
      }
      sm.push(line[line.length - 1]);
      const pts = sm.filter((p, q) => q % 2 === 0 || q === sm.length - 1);
      const d = 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
      (k % 5 === 0 ? paths.index : paths.minor).push(d);
    }
  }
  return paths;
}

for (const raw of [true, false]) {
  const p = contours(raw);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#5fc7fe" stroke-linejoin="round" stroke-linecap="round">` +
    `<path stroke-opacity=".42" stroke-width="1" d="${p.minor.join('')}"/>` +
    `<path stroke-opacity=".9" stroke-width="1.5" d="${p.index.join('')}"/></svg>`;
  const f = `${out}/${raw ? 'chart-raw' : 'chart-clean'}.svg`;
  writeFileSync(f, svg);
  console.log(f, (svg.length / 1024).toFixed(0) + ' KB', p.minor.length + p.index.length, 'lines');
}
