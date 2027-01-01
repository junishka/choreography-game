// Chapter eight's tracked passage: frames 3612 to 3904 of motion/motion.json, Inward, and the small version of it that is danced standing up.
// It is counted in pulses: twenty-five, five fives (design/chapter8/plan.md, section 1). A pass is the first so many of the fives.
//   frame8(p)        the frame at pulse p. 1 is the first instant of the first pulse, 26 the end of the last
//   STEPS8           the eight things that are held, one after another, and for how long
//   standing8(...)   a place (as pose7 in chapter7-clip.js has them) in which somebody does any part of the whole dance small, on both feet: only the back, the head and the arms
//   sitting8(...)    the same dance sitting down and folded, and less of it
import { clamp, lerp } from './draw.js';

export const FIRST8 = 3612, LAST8 = 3904, FIVES8 = 5;
export const SUNG8 = .4, LEARN8 = .5; /* seconds to a pulse, at the dance's own speed and while it is learned */
const AT = [[1, 3612], [6, 3671], [8, 3694], [9, 3706], [11, 3729], [12, 3741], [16, 3788], [21, 3846], [26, 3904]];
export function frame8(p) { const q = clamp(p, 1, 26), i = Math.max(1, AT.findIndex(a => a[0] >= q)), [a, f] = AT[i - 1], [b, g] = AT[i]; return lerp(f, g, (q - a) / (b - a)); }
// keys: what is down. The last of them is nothing at all: to let go is the move
export const STEPS8 = [
  { five: 1, a: 1, b: 6, keys: ['space'], word: 'head' }, { five: 2, a: 6, b: 8, keys: ['up'], word: 'back' }, { five: 2, a: 8, b: 9, keys: ['down'], word: 'fold' }, { five: 2, a: 9, b: 11, keys: ['up'], word: 'arms' },
  { five: 3, a: 11, b: 12, keys: ['right'], word: 'high' }, { five: 3, a: 12, b: 16, keys: ['left', 'right'], word: 'both' }, { five: 4, a: 16, b: 21, keys: ['left'], word: 'look' }, { five: 5, a: 21, b: 26, keys: [], word: 'let go' },
];

const LEG = /Hip|Knee|Ankle|Heel|Toe|pelvis/, ARM = /Elbow|Wrist|Hand|Thumb|Index|Pinky/;
// how much: of the arms. Any frame of the dance, standing where she stands and facing `face`. ref is 161 so that what the film's cuts moved does not come into it
export function standing8(w, x, z, { much = .5, face = 0, scale = 1, shift = 0 } = {}) {
  const m = w.m, n = m.n * 3, I = m.i, S = w.passage.stood, D = m.data, o = 161 * n + I.pelvis * 3, turned = new Float32Array(n), A = new Float32Array(n), B = new Float32Array(n);
  const own = (w, q) => {
    const h = w.passage.heading(q), C = Math.cos(-h), N = Math.sin(-h), p = I.pelvis * 3, px = q[p], py = q[p + 1], pz = q[p + 2]; for (let i = 0; i < n; i += 3) { const a = q[i] - px, b = q[i + 2] - pz; turned[i] = a * C - b * N + S[p]; turned[i + 1] = q[i + 1] - py + S[p + 1]; turned[i + 2] = a * N + b * C + S[p + 2]; }
    w.passage.mix(S, turned, much * .42, A); w.passage.mix(S, turned, much, B); const set = (T, base) => { const d = [0, 1, 2].map(k => S[base + k] - T[base + k]); for (let i = 0; i < n; i++) T[i] += d[i % 3]; }; set(A, p); set(B, p);
    const c = Math.cos(face), s = Math.sin(face); for (const k of m.names) { const i = I[k] * 3; let v; if (LEG.test(k)) v = [S[i], S[i + 1], S[i + 2]]; else if (ARM.test(k)) { const e = I[k[0] + 'Shoulder'] * 3; v = [0, 1, 2].map(d => A[e + d] + B[i + d] - B[e + d]); } else v = [A[i], A[i + 1], A[i + 2]]; const a = v[0] - S[p], b = v[2] - S[p + 2]; q[i] = D[o] + a * c - b * s; q[i + 1] = v[1] + shift; q[i + 2] = D[o + 2] + a * s + b * c; }
  };
  return { x, z, ref: 161, turn: 0, scale, own };
}
// folded up on the floor or on a chair, and that much of the dance in it
export function sitting8(w, x, z, { much = .6, turn = 0, scale = 1, up = 0 } = {}) {
  const n = w.m.n * 3, F = w.m.data.slice(FIRST8 * n, FIRST8 * n + n), A = new Float32Array(n), G = Float32Array.from(F); w.passage.calm(G, .4);
  const own = (w, q, f) => { if (f < FIRST8) return; w.passage.mix(G, q, much, A); const p = w.m.i.pelvis * 3, dx = q[p] - A[p], dz = q[p + 2] - A[p + 2]; for (let i = 0; i < n; i += 3) { q[i] = A[i] + dx; q[i + 1] = A[i + 1] + up; q[i + 2] = A[i + 2] + dz; } };
  return { x, z, ref: FIRST8, turn, scale, own: much < .99 || up ? own : undefined };
}
