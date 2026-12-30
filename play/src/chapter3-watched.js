// What is watched in chapter three:
//   mooring-short          Noor dances counts 1..10 (1590..1836) in boots and helmet, holds on one leg, then 1856..1868 foot down.
//   mooring-noor-restored  Noor barefoot dances all 24 counts (1590..2182); Berit stands as the post, holds her wrist until 1760, then steps back behind the belt.
//   mooring-noor-left      Silent 24 counts: Berit stands on the belt with her right arm held out (shaking by count 16); Noor watches from the edge of the light.
//   mooring-noor-remade    Noor dances 1590..2182 with the pale rope tied to the bollard until frame 1762, then drops it; counts 9..18 at two-thirds speed.
//   mooring-wrist-again    Short replay of 1744..1787 when the player chooses "Hold her wrist again, and don't let go at all."
import { clamp, smooth, letter, INK } from './draw.js';
import { FROM3, frame3, postSpot, reachPost, SUNG3, WRIST_GO } from './chapter3-clip.js';
const ROPE3 = 5.15; /* from the bollard, a little more than as far as she goes before she lets go of it */

export const WATCHED3 = {
  'mooring-short': {
    len: 9.2,
    init(w, S) {
      const O = w.set.belt.origin, N = w.people.Noor;
      S.noorPlace = { x: O.x, z: O.z, ref: FROM3, turn: 0, scale: N.b.scale };
      w.b.release();
      w.b.place(w.set.at.watch.x, w.set.at.watch.z, .2);
      w.b.face = .2;
      N.gone = 0;
      N.path = null;
      w.goes3?.('Noor', null);
    },
    frame(w, S, dt) {
      const N = w.people.Noor, nb = N.b;
      const t = S.t;
      // 0..7.5 s: frames 1590..1836 (10 counts at ~0.75 s/count); 7.5..8.4 s: hold 1836; 8.4..9.0 s: 1856..1868
      let f = 1590;
      if (t < 7.5) f = 1590 + (t / 7.5) * (1836 - 1590);
      else if (t < 8.4) f = 1836;
      else f = 1856 + clamp((t - 8.4) / .6) * (1868 - 1856);
      nb.clip3 = { f, place: S.noorPlace, own: S, loud: t < 7.5 ? .38 : 0 };
      w.b.look = { x: nb.x, y: 1.3, z: nb.z };
    },
  },

  'mooring-noor-restored': {
    len: 20.4,
    init(w, S) {
      const O = w.set.belt.origin, N = w.people.Noor;
      S.noorPlace = { x: O.x, z: O.z, ref: FROM3, turn: 0, scale: N.b.scale };
      S.ps = postSpot(S.noorPlace, N.b.scale);
      w.b.release();
      w.b.clip3 = null;
      w.b.place(S.ps.x, S.ps.z, S.ps.face);
      w.b.face = S.ps.face;
      N.gone = 0;
      N.path = null;
      w.goes3?.('Noor', null);
    },
    frame(w, S, dt) {
      const N = w.people.Noor, nb = N.b, b = w.b, ps = S.ps;
      const c = clamp(1 + S.t / SUNG3, 1, 25);
      const f = frame3(c);
      nb.clip3 = { f, place: S.noorPlace, own: S, loud: c < 24.9 ? .42 : 0 };
      // Berit holds Noor's wrist on 7..8 until frame 1760, then steps right clear of both falls
      const waitPt = [b.x - .52, 1.18, b.z - .10];
      const save = p => { S.lastW = p.slice(); };
      if (f >= 1730 && f < WRIST_GO) {
        const k = smooth(1730, 1742, f);
        if (k >= .99) {
          S.beritPost = f <= 1756 || !S.lastW
            ? { live: nb, save, closed: f >= 1736, recoil: 0 }
            : { target: S.lastW, closed: f >= 1736, recoil: 0 };
        } else {
          S.beritPost = { target: waitPt, aimLive: nb, k, save, closed: f >= 1738, recoil: 0 };
        }
      } else if (f >= WRIST_GO && f < 1805 && S.lastW) {
        S.beritPost = { target: S.lastW, closed: true, recoil: .035 };
      } else if (c < 9) {
        S.beritPost = { target: waitPt, closed: false, recoil: 0 };
      } else {
        S.beritPost = null;
        // Step right to the far end of the belt so both falls happen cleanly in front of Berit, never across her shins
        const u = smooth(9.2, 12.2, c);
        b.x = ps.x + (ps.backX - ps.x) * u;
        b.z = ps.z + (ps.backZ - ps.z) * u;
        b.face = Math.PI;
        b.look = { x: nb.x, y: .9, z: nb.z };
      }
    },
  },

  'mooring-noor-left': {
    len: 19.4,
    init(w, S) {
      const O = w.set.belt.origin, N = w.people.Noor;
      w.b.release();
      w.b.clip3 = null;
      w.b.place(O.x - 1.2, O.z + .55, Math.PI);
      w.b.face = Math.PI;
      N.gone = 0;
      N.path = null;
      w.goes3?.('Noor', null);
      N.b.clip3 = null;
      N.b.place(w.set.at.audience.x, w.set.at.audience.z, Math.PI);
      N.b.face = Math.PI;
    },
    frame(w, S) {
      const b = w.b, N = w.people.Noor;
      const c = clamp(1 + S.t / SUNG3, 1, 24.99);
      S.count = Math.floor(c);
      // By count 16 Berit's outstretched arm is visibly trembling
      const shake = c > 15 ? Math.sin(S.t * 26) * .014 * smooth(15, 19, c) : 0;
      S.beritPost = { target: [b.x - .52, 1.24 + shake, b.z - .14 + shake * .5], closed: false, recoil: 0 };
      if (N) N.b.look = { x: b.x, y: 1.35, z: b.z };
    },
    draw(w, S, g) {
      // Silent count numbers in threes along the bottom of the frame
      const n = S.count || 1, g0 = Math.floor((n - 1) / 3) * 3;
      const y = w.H - 36, cx = w.W * .5;
      for (let i = 0; i < 3; i++) {
        const k = g0 + i + 1;
        if (k > 24) break;
        letter(g, String(k), cx + (i - 1) * 52, y, k === n ? 32 : 22, { align: 'center', color: k === n ? '#f2e6c8' : '#968b78', a: k === n ? .95 : .45, tilt: 0 });
      }
    },
  },

  'mooring-noor-remade': {
    len: 23.4,
    init(w, S) {
      const O = w.set.belt.origin, N = w.people.Noor;
      S.noorPlace = { x: O.x + .4, z: O.z, ref: FROM3, turn: 0, scale: N.b.scale };
      w.b.release();
      w.b.clip3 = null;
      w.b.place(w.set.at.watch.x, w.set.at.watch.z, .15);
      w.b.face = .15;
      N.gone = 0;
      N.path = null;
      w.goes3?.('Noor', null);
      S.c = 1;
    },
    frame(w, S, dt) {
      const N = w.people.Noor, nb = N.b, O = w.set.belt.origin;
      // Counts 9..18 run at two-thirds speed, otherwise full speed (0.8 s/count)
      const rate = S.c >= 9 && S.c < 18 ? 2 / 3 : 1;
      S.c = clamp(S.c + dt / SUNG3 * rate, 1, 25);
      const f = frame3(S.c);
      nb.clip3 = { f, place: S.noorPlace, own: S, loud: S.c < 24.9 ? .42 : 0 };
      w.b.look = { x: nb.x, y: 1.2, z: nb.z };
      // Rope tied to the bollard: held in Noor's right hand until frame 1762, then dropped where it lies
      const B = w.set.at.bollard;
      const post = [B.x, B.y, B.z];
      if (f <= 1762) {
        const h = nb.joint('rHand');
        S.droppedAt = [h[0], .03, h[2]];
        S.rope = { A: post, B: h, len: ROPE3, slack: false };
      } else {
        S.rope = { A: post, B: S.droppedAt || [O.x - 1, .03, O.z + .8], len: ROPE3 + .3, slack: true };
      }
    },
  },

  'mooring-wrist-again': {
    len: 2.3,
    init(w, S) {
      const O = w.set.belt.origin, N = w.people.Noor;
      S.noorPlace = { x: O.x, z: O.z, ref: FROM3, turn: 0, scale: N.b.scale };
      S.ps = postSpot(S.noorPlace, N.b.scale);
      w.b.release();
      w.b.clip3 = null;
      w.b.place(S.ps.x, S.ps.z, S.ps.face);
      w.b.face = S.ps.face;
      N.gone = 0;
      N.path = null;
    },
    frame(w, S) {
      const nb = w.people.Noor.b;
      const f = clamp(1744 + (S.t / 1.8) * (1787 - 1744), 1744, 1787);
      nb.clip3 = { f, place: S.noorPlace, own: S, loud: 0 };
      const save = p => { S.lastW = p.slice(); };
      if (f < WRIST_GO) {
        S.beritPost = f <= 1756 || !S.lastW
          ? { live: nb, save, closed: true, recoil: 0 }
          : { target: S.lastW, closed: true, recoil: 0 };
      } else if (S.lastW) {
        S.beritPost = { target: S.lastW, closed: true, recoil: .040 };
      }
    },
  },
};

export function begin3(w, id, memory) {
  const D = WATCHED3[id];
  if (!D) return false;
  endWatch3(w);
  w.touching = null;
  w.path = null;
  const S = w.watch3 = { id, D, t: 0, done: 0, memory: memory ?? .1 };
  w.sound.memory(S.memory);
  w.finale = { id, kind: 'watched3', t: 0, len: D.len, c: 0, paint: 0, me: { q: 0, started: true, prints: [] }, set: {}, prints: [], passed: [] };
  const go = () => { if (w.watch3 === S) { D.init(w, S); S.ready = 1; } };
  w.cut(go, .45);
  return true;
}

export function watch3On(w, dt) {
  const S = w.watch3, F = w.finale;
  if (!S?.ready) return;
  if (F?.kind === 'watched3' && F.t >= F.len) S.t = Math.max(S.t, S.D.len);
  if (!S.done) {
    S.t += dt;
    if (S.id === 'mooring-noor-restored' || S.id === 'mooring-noor-remade') { /* the dance goes by the music's own count, as the rounds do */
      const s = w.sound, m = s.now().id, c = m && m.startsWith('mooring-noor') && s.playing(m) ? s.counts() : null;
      if (c != null && c < 24) { const p = 2 * c, want = p < 0 ? 0 : S.id === 'mooring-noor-remade' ? (p <= 16 ? p * .4 : p <= 34 ? 6.4 + (p - 16) * .6 : 17.2 + (p - 34) * .4) : p * .4; S.t = Math.max(0, S.t + clamp(want - S.t, -dt * .6, dt * .6)); }
    }
    S.D.frame(w, S, dt);
    if (F?.kind === 'watched3') {
      F.t = Math.min(F.len, S.t);
      F.c = S.t / SUNG3;
      // Keep paint at 0 so world.js:197 keeps exact:true on Berit during watched dances
      F.paint = 0;
    }
    if (S.t >= S.D.len) {
      S.done = w.t;
      if (F?.kind === 'watched3') w.finale = null;
      // Leave wrist-again / short clean once finished
      if (S.id === 'mooring-short' || S.id === 'mooring-wrist-again') endWatch3(w);
    }
  }
}

export function endWatch3(w) {
  const S = w.watch3;
  if (!S) return;
  w.watch3 = null;
  const nb = w.people?.Noor?.b;
  if (nb?.clip3?.own === S) nb.clip3 = null;
  if (w.b.clip3?.own === S) w.b.clip3 = null;
  if (w.finale?.kind === 'watched3') w.finale = null;
}

export function watch3View(w) {
  const S = w.watch3;
  if (!S?.ready) return null;
  const L = [[w.b, 1.1, 1.1]];
  if (w.people?.Noor) L.push([w.people.Noor.b, 1.2, 1.2]);
  if (S.id === 'mooring-noor-remade' && w.set.at?.bollard) L.push([{ x: w.set.at.bollard.x, z: w.set.at.bollard.z }, .5, .5]);
  return w.hold_(L, .44);
}
