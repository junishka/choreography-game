// The bodies as a text. They are the same for everybody and every time, and shaping them takes six seconds of one core: so the build does it once (make.mjs) and the game only unpacks them, which takes a few hundredths of a second.
// Places are kept to a twentieth of a millimetre and every number as what it differs from the one before it, or, in the faces, from its like in the face before: most of them fit into a byte. What comes out is what went in, but for that rounding.
import { inTurn } from './order.js';

const STEP = { P: 5e-5, S: [1 / 2048, 1, 5e-5, 1 / 2048], A: [5e-5, 1e-3, 1 / 2048] }, WIDE = { P: 3, S: 4, A: 3 };

export function pack(all) { // all: [{ who, p }] as build() in model.js gives them
  const head = [], bytes = []; const put = v => { v = v < 0 ? -2 * v - 1 : 2 * v; do { const x = v % 128; v = Math.floor(v / 128); bytes.push(v ? x + 128 : x); } while (v); };
  for (const { who, p } of all) { const { P, N, I, W, S, A, T, ...rest } = inTurn(p), n = P.length / 3, from = bytes.length;
    for (const [k, V] of [['P', P], ['S', S], ['A', A]]) { if (!V) continue; const w = WIDE[k]; for (let c = 0; c < w; c++) { const s = STEP[k][c] || STEP[k]; let was = 0; for (let i = 0; i < n; i++) { const q = Math.round(V[i * w + c] / s); put(q - was); was = q; } } }
    for (let i = 0; i < n; i++) { const x = N[i * 3], y = N[i * 3 + 1], z = N[i * 3 + 2], l = Math.abs(x) + Math.abs(y) + Math.abs(z) || 1; let a = x / l, b = y / l; if (z < 0) [a, b] = [(1 - Math.abs(b)) * (a < 0 ? -1 : 1), (1 - Math.abs(a)) * (b < 0 ? -1 : 1)]; const q = Math.round((a + 1) * 2047), r = Math.round((b + 1) * 2047); bytes.push(q >> 4, (q & 15) << 4 | r >> 8, r & 255); } // the way it looks: two numbers of twelve bits
    if (I) for (let i = 0; i < n; i++) { let m = 4; while (m > 1 && W[i * 4 + m - 1] < 1e-4) m--; bytes.push(m); for (let j = 0; j < m; j++) { bytes.push(I[i * 4 + j]); if (j < m - 1) { const q = Math.round(W[i * 4 + j] * 65535); bytes.push(q >> 8, q & 255); } } }
    { const was = [0, 0, 0, 0], like = i => T[i] === T[i + 3] && T[i + 2] === T[i + 4] ? 0 : T[i] === T[i + 3] && T[i + 1] === T[i + 5] ? 1 : -1, runs = []; let i = 0; while (i < T.length) { const t = i + 5 < T.length ? like(i) : -1, L = runs.at(-1); if (L && L[0] === t) L[1]++; else runs.push([t, 1, i]); i += t < 0 ? 3 : 6; } // two and two of them are one square, turned one way or the other; and a few are left over at the edges
      put(runs.length); for (const [t, m, o] of runs) { put(t); put(m); for (let r = 0; r < m; r++) { const f = o + r * (t < 0 ? 3 : 6), Q = t < 0 ? [T[f], T[f + 1], T[f + 2]] : t ? [T[f], T[f + 1], T[f + 2], T[f + 4]] : [T[f], T[f + 1], T[f + 2], T[f + 5]]; Q.forEach((v, j) => { put(v - was[j]); was[j] = v; }); } } }
    while (bytes.length % 3) bytes.push(0); head.push({ who, ...rest, at: from, len: bytes.length - from, corners: n, faces: T.length, has: (S ? 1 : 0) + (A ? 2 : 0) + (I ? 4 : 0) }); }
  return JSON.stringify(head) + '\n' + Buffer.from(bytes).toString('base64'); }

export function packed(text) { // what there is, each with who it is of; and open(): the part itself
  const cut = text.indexOf('\n'); return JSON.parse(text.slice(0, cut)).map(({ who, at, len, corners: n, faces, has, ...rest }) => ({ who, name: rest.name, when: rest.when, open() {
    const s = atob(text.substr(cut + 1 + at / 3 * 4, len / 3 * 4)), b = new Uint8Array(len); for (let i = 0; i < len; i++) b[i] = s.charCodeAt(i); let i = 0;
    const get = () => { let x = b[i++]; if (x > 127) { x &= 127; let k = 128, y; do { y = b[i++]; x += (y & 127) * k; k *= 128; } while (y > 127); } return x & 1 ? -(x + 1) / 2 : x / 2; }, numbers = k => { const w = WIDE[k], V = new Float32Array(n * w); for (let c = 0; c < w; c++) { const s = STEP[k][c] || STEP[k]; let was = 0; for (let j = c; j < n * w; j += w) V[j] = (was += get()) * s; } return V; };
    const p = { ...rest, P: numbers('P') }; if (has & 1) p.S = numbers('S'); if (has & 2) p.A = numbers('A');
    const N = p.N = new Float32Array(n * 3); for (let j = 0; j < n * 3; j += 3) { const q = b[i] << 4 | b[i + 1] >> 4, r = (b[i + 1] & 15) << 8 | b[i + 2]; i += 3; let x = q / 2047 - 1, y = r / 2047 - 1; const z = 1 - Math.abs(x) - Math.abs(y); if (z < 0) { const u = x; x = (1 - Math.abs(y)) * (u < 0 ? -1 : 1); y = (1 - Math.abs(u)) * (y < 0 ? -1 : 1); } const l = 1 / Math.sqrt(x * x + y * y + z * z); N[j] = x * l; N[j + 1] = y * l; N[j + 2] = z * l; }
    if (has & 4) { const I = p.I = new Uint8Array(n * 4), W = p.W = new Float32Array(n * 4); for (let j = 0; j < n * 4; j += 4) { const m = b[i++]; let left = 1; for (let k = 0; k < m; k++) { I[j + k] = b[i++]; if (k < m - 1) { const w = (b[i] << 8 | b[i + 1]) / 65535; i += 2; W[j + k] = w; left -= w; } else W[j + k] = left; } } }
    const T = p.T = new Uint32Array(faces); let o = 0, A = 0, B = 0, C = 0, D = 0; for (let r = get(); r > 0; r--) { const t = get(), m = get(); for (let k = 0; k < m; k++) { A += get(); B += get(); C += get(); T[o] = A; T[o + 1] = B; T[o + 2] = C; if (t < 0) { o += 3; continue; } D += get(); T[o + 3] = A; if (t) { T[o + 4] = D; T[o + 5] = B; } else { T[o + 4] = C; T[o + 5] = D; } o += 6; } }
    return p; } })); }
