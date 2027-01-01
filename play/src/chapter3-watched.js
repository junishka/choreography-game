// What is watched in chapter three:
//   mooring-short          Noor dances counts 1..10 (1590..1836) in boots, her hat on the crate, holds on one leg, then 1856..1868 foot down.
//   mooring-noor-restored  Noor barefoot dances all 24 counts (1590..2182); Berit stands as the post, holds her wrist until 1760, then steps back behind the belt.
//   mooring-noor-left      Silent 24 counts: Berit stands on the belt with her right arm held out (shaking by count 16); Noor watches from the edge of the light.
//   mooring-noor-remade    Noor dances 1590..2182 with the pale rope tied to the bollard until frame 1762, then drops it; counts 9..18 at two-thirds speed.
//   mooring-wrist-again    Short replay of 1744..1787 when the player chooses "Hold her wrist again, and don't let go at all."
import { clamp, smooth, letter } from './draw.js';
import { come3, step3, at3, back3 } from './chapter3-move.js';
import { atRest, START } from './rest.js';
import { FROM3, frame3, postSpot, SUNG3, WRIST_GO } from './chapter3-clip.js';

const remadeCount = t => 1 + (t < 8 * SUNG3 ? t / SUNG3 : t < 21.5 * SUNG3 ? 8 + (t / SUNG3 - 8) * 2 / 3 : 17 + t / SUNG3 - 21.5);

export const WATCHED3 = {
  'mooring-short': {
    len: 9,
    init(w, S) {
      const O = w.set.belt.origin, N = w.people.Noor;
      S.noorPlace = { x: O.x, z: O.z, ref: FROM3, turn: 0, scale: N.b.scale };
    },
    frame(w, S, dt) {
      const N = w.people.Noor, nb = N.b;
      const t = S.t;
      // 0..7.5 s: frames 1590..1836 (10 counts at ~0.75 s/count); 7.5..8.4 s: hold 1836; 8.4..9.0 s: 1856..1868
      let f = 1590;
      if (t < 7.5) f = 1590 + (t / 7.5) * (1836 - 1590);
      else if (t < 8.4) f = 1836;
      else f = 1856 + clamp((t - 8.4) / .6) * (1868 - 1856);
      nb.clip3 = { f, place: S.noorPlace, own: S, loud: t < 7.5 ? .38 : 0, stands: 0, rest: !!S.rests };
      w.b.look = { x: nb.x, y: 1.3, z: nb.z };
    },
  },

  'mooring-noor-restored': {
    len: 19.3,
    init(w, S) {
      const O = w.set.belt.origin, N = w.people.Noor;
      S.noorPlace = { x: O.x, z: O.z, ref: FROM3, turn: 0, scale: N.b.scale };
      S.ps = postSpot(S.noorPlace, N.b.scale); S.berit = { x: S.ps.x, z: S.ps.z, face: S.ps.face };
    },
    frame(w, S, dt) {
      const N = w.people.Noor, nb = N.b, b = w.b, ps = S.ps;
      const c = clamp(1 + S.t / SUNG3, 1, 25);
      const f = frame3(c);
      nb.clip3 = { f, place: S.noorPlace, own: S, loud: c < 24.9 ? .42 : 0, stands: 0, rest: !!S.rests };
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
        if (c >= 9.2 && !S.clear) S.clear = back3(w, b, S.back ||= { x: ps.backX, z: ps.backZ, v: .95, face: Math.PI }, dt); else b.face = Math.PI; /* backwards, on her own feet */
        b.look = { x: nb.x, y: .9, z: nb.z };
      }
    },
  },

  'mooring-noor-left': {
    len: 19.4,
    init(w, S) {
      const O = w.set.belt.origin, N = w.people.Noor;
      S.berit = { x: clamp(w.b.x, w.set.spots['empty-belt'].x - .3, w.set.spots['empty-belt'].x + .3), z: O.z + .5, face: Math.PI }; /* where the player has walked her to */
      S.noorStand = { x: w.set.at.audience.x, z: w.set.at.audience.z, face: -.5 };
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
      // Silent count numbers in threes
      const n = S.count || 1, g0 = Math.floor((n - 1) / 3) * 3;
      const y = w.H * .3, cx = w.W * .5; /* on the night sky: at the bottom they lay on pale stone and could not be read */
      for (let i = 0; i < 3; i++) {
        const k = g0 + i + 1;
        if (k > 24) break;
        letter(g, String(k), cx + (i - 1) * 52, y, k === n ? 32 : 22, { align: 'center', color: k === n ? '#f2e6c8' : '#b4a88f', a: k === n ? .95 : .75, tilt: 0 });
      }
    },
  },

  'mooring-noor-remade': {
    len: 22.9,
    init(w, S) {
      const O = w.set.belt.origin, N = w.people.Noor;
      S.noorPlace = { x: O.x + .4, z: O.z, ref: FROM3, turn: 0, scale: N.b.scale };
      S.berit = { x: 9.1, z: 2.12, face: Math.PI - .2 }; /* behind the rope, and clear of all of it */
      const C = w.set.at.ropeEnd; S.stop = { x: C.x - .25, z: w.set.z[1] + .2, face: 1.2 }; /* she picks up the loose end first */
      S.c = 1;
    },
    frame(w, S, dt) {
      const N = w.people.Noor, nb = N.b, O = w.set.belt.origin;
      // Counts 9..18 run at two-thirds speed, otherwise full speed (0.8 s/count). Read off S.t, which watch3On() keeps on the music: counted up here by itself it never heard of that, and she was a tenth of a count ahead of the band all the way
      S.c = clamp(remadeCount(S.t), 1, 25);
      const f = frame3(S.c);
      nb.clip3 = { f, place: S.noorPlace, own: S, loud: S.c < 24.9 ? .42 : 0, stands: 0, rest: !!S.rests };
      w.b.look = { x: nb.x, y: 1.2, z: nb.z };
      // Rope tied to the bollard: held in Noor's right hand until frame 1762, then dropped where it lies
      S.rope ||= {}; const R = S.rope; R.f = f; R.gone = f > 1762 ? (R.gone || 0) + (S.t >= S.D.len ? 9 : dt) : 0; /* skipped with M: it is on the ground already, and does not hang where her hand was */
      if (!R.gone) { const h = nb.joint('rHand'); R.h = [h[0], h[1], h[2]]; } /* let go of on eight, it falls and lies where it falls */
    },
  },

  'mooring-wrist-again': {
    len: 2.0,
    init(w, S) {
      const O = w.set.belt.origin, N = w.people.Noor;
      S.noorPlace = { x: O.x, z: O.z, ref: FROM3, turn: 0, scale: N.b.scale };
      S.ps = postSpot(S.noorPlace, N.b.scale); S.berit = { x: S.ps.x, z: S.ps.z, face: S.ps.face }; S.from = 1744;
    },
    frame(w, S) {
      const nb = w.people.Noor.b;
      const f = clamp(1744 + (S.t / 1.8) * (1787 - 1744), 1744, 1787);
      nb.clip3 = { f, place: S.noorPlace, own: S, loud: 0, stands: 0, rest: !!S.rests };
      const save = p => { S.lastW = p.slice(); };
      if (f < WRIST_GO) {
        S.beritPost = f <= 1756 || !S.lastW
          ? { live: nb, save, closed: true, recoil: 0 }
          : { target: S.lastW, closed: true, recoil: 0 };
      } else if (S.lastW) {
        S.beritPost = S.rests ? null : { target: S.lastW, closed: true, recoil: .040 };
      }
    },
  },
};

export function begin3(w, id, memory, music) {
  const D = WATCHED3[id];
  if (!D) return false;
  endWatch3(w);
  w.touching = null;
  w.path = null;
  const S = w.watch3 = { id, D, t: 0, done: 0, memory: memory ?? .1, music };
  w.sound.memory(S.memory);
  w.finale = { id, kind: 'watched3', t: 0, len: D.len, c: 0, paint: 0, me: { q: 0, started: true, prints: [] }, set: {}, prints: [], passed: [] };
  w.goes3('Noor', null); if (w.people?.Noor) { w.people.Noor.path = null; w.people.Noor.gone = 0; } if (!w.bout) w.b.release(); w.b.clip3 = null; D.init(w, S); /* and now each walks to where it begins: gather() */
  return true;
}

// both of them walk to where it begins, in sight, and it begins when they are there: with its music, if it has any (tell3 in chapter3.js keeps it back)
function gather(w, S, dt) {
  const N = w.people?.Noor, b = w.b; S.wait = (S.wait || 0) + dt;
  const hers = !S.berit || S.berit.ok || step3(w, b, S.walk ||= { ...S.berit, v: 1.3 }, dt) && at3(b, S.berit) && (S.berit.ok = 1);
  const noor = S.noorCame ||= S.stop && !S.stopped ? (come3(w, 0, S.stop) && (S.stopped = 1), false) : S.noorStand ? come3(w, 0, S.noorStand) : come3(w, S.from || FROM3, S.noorPlace);
  if (S.stopped) { const h = N.b.joint('rHand'); S.rope = { h: [h[0], h[1], h[2]] }; }
  if (!S.berit) b.look = N ? { x: N.b.x, y: 1.3, z: N.b.z } : null;
  if (!(hers && noor) && S.wait < 12) return false;
  S.ready = 1; return true;
}

export function watch3On(w, dt) {
  const S = w.watch3, F = w.finale;
  if (!S) return;
  if (!S.ready) { if (F?.kind === 'watched3' && F.t >= F.len) { S.ready = 1; S.t = S.D.len; S.done = w.t; w.goes3('Noor', null); w.finale = null; if (S.music) w.sound.cue(S.music, { from: 0, now: true }); return; } /* skipped before it began: they stay where they are */ if (!gather(w, S, dt)) return; }
  if (!S.begun && !S.done) { const skip = F?.kind === 'watched3' && F.t >= F.len; if (!skip && S.id !== 'mooring-noor-left' && (S.led = (S.led || 0) + dt) < START) { S.D.frame(w, S, 0); return; } S.begun = 1; if (S.music) w.sound.cue(S.music, { from: 0, now: true }); } /* she stands in her place, and goes into the first shape of it before the music's first note */
  if (F?.kind === 'watched3' && F.t >= F.len) S.t = Math.max(S.t, S.D.len);
  if (!S.done) {
    S.t += dt;
    if (S.id === 'mooring-noor-restored' || S.id === 'mooring-noor-remade') { // the dance goes by the music's own count, as the rounds do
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
    if (S.t >= S.D.len && !S.rests) { S.rests = 1; S.restAt = S.t; return; } /* it is danced: she comes to rest, and then it is over */
    if (S.rests && S.t > S.restAt + .1 && atRest(w) || S.t > S.D.len + 4) {
      if (w.again) S.beritPost = null;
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
  if (!S) return null;
  if (S.id === 'mooring-noor-remade') { const O = w.set.belt.origin, z = w.set.z[1]; return w.hold_([[{ x: O.x - 1.8, z }, .5, 0], [{ x: w.set.at.bollard.x, z }, 0, 1.5]], .44); } /* all of it, from as far as she goes to the bollard, and the picture stays where it is */
  const L = [[w.b, 1.1, 1.1]];
  if (w.people?.Noor) L.push([w.people.Noor.b, 1.2, 1.2]);
  return w.hold_(L, .44);
}
