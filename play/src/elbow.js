// Visible choreography for `elbow` on the stage: when the count is lost, Oskar walks to Berit and takes her elbow,
// while the seven other porters and Casimir walk out of the way to the back wall. Nobody jumps, and Berit is never moved.
import { armTo, OPEN, SHUT } from './body.js';
import { clamp, lerp, smooth } from './draw.js';
import { stride } from './clip.js';
import { PORTERS } from './chapter2-people.js';
import { endWatch } from './watched.js';

const OTHERS = PORTERS.filter(n => n !== 'Oskar');
const WALL_X = [1.7, 2.2, 2.7, 3.2, 3.7, 4.2, 4.7];
const ARM_JOINTS = ['rElbow', 'rWrist', 'rHand', 'rIndex', 'rPinky', 'rThumb'];

// Where Oskar stands to hold Berit's elbow: matches herring-elbow's `by: { x: -.5, z: -.12 }` when she fits in stage bounds
function oskarSpot(w) {
  const b = w.b, S = w.set;
  return { x: clamp(b.x - .5, S.bounds[0] - .1, S.bounds[1] - .35), z: clamp(b.z - .12, .55, S.z[1]) };
}

// Start the visible elbow transition. When `go` is passed (from before()/emptied()), holds the line until Oskar's hand is on her elbow
export function startElbow(w, go) {
  if (w.elbow && !w.elbow.done) return w.elbow.gate;
  endWatch(w);
  w.canon = null;
  const P = w.people || {}, b = w.b;
  for (const n of PORTERS) { if (P[n]) { P[n].b.clip = null; P[n].path = null; w.goes(n, null); } }
  if (P.Casimir) { P.Casimir.b.clip = null; P.Casimir.path = null; w.goes('Casimir', null); }
  b.release();

  // Assign wall spots in sorted x order so the seven porters peel back without crossing each other
  const sorted = OTHERS.filter(n => P[n] && !P[n].gone).sort((a, z) => P[a].b.x - P[z].b.x);
  const walkers = sorted.map((name, i) => {
    const body = P[name].b, tx = WALL_X[i], tz = .55 + (i % 2) * .28, d = Math.hypot(tx - body.x, tz - body.z);
    return { name, tx, tz, delay: .12 + (i % 3) * .12, v: clamp(1.1 + d * .12, 1.15, 1.55), vx: 0, vz: 0, done: false };
  });
  if (P.Casimir && !P.Casimir.gone) {
    walkers.push({ name: 'Casimir', tx: clamp(b.x + 1.65, 7.2, 9.2), tz: .72, delay: .2, v: 1.25, vx: 0, vz: 0, face: Math.PI - .4, done: false });
  }

  const E = w.elbow = {
    t: 0,
    go,
    shown: !go,
    fast: 0,
    done: false,
    oskar: { vx: 0, vz: 0, arrived: false, gripW: 0, taken: false },
    walkers,
    gate: null,
  };
  E.release = () => {
    if (E.shown) return;
    E.shown = true;
    const fn = E.go;
    E.go = null;
    fn?.();
  };
  if (go) {
    E.gate = { skip: () => { E.fast = 1; E.release(); } };
  }
  return E.gate;
}

function clearStaleClip(b) {
  if (!b.clip && !b.clipWas && !b.clipFade && b.clipShown) b.clipShown = null; /* clipWas: the dance has ended in this very frame, and they go from its last pose; without it all eight pairs of arms dropped at once */
}

export function elbowOn(w, dt) {
  const E = w.elbow;
  if (!E || E.done) return;
  const P = w.people || {}, b = w.b;
  E.t += dt;

  // Keep clipShown fresh once clipFade finishes so herring-elbow never blends from a stale dance pose
  clearStaleClip(b);
  for (const n of PORTERS) if (P[n]) clearStaleClip(P[n].b);
  if (P.Casimir) clearStaleClip(P.Casimir.b);

  // Stop owning Oskar once herring-elbow (or another bout/live watch) takes him over
  const B = w.bout, liveWatch = !!(w.watch && !w.watch.gone);
  const oskarOwn = !B && !liveWatch && P.Oskar && !P.Oskar.gone;
  const O = P.Oskar?.b;
  const os = E.oskar;

  if (oskarOwn && O) {
    const spot = oskarSpot(w);
    const dx = spot.x - O.x, dz = spot.z - O.z, dist = Math.hypot(dx, dz);
    // If Oskar is coming from Berit's right, curve slightly behind her so he does not walk through her
    let aimX = spot.x, aimZ = spot.z;
    if (O.x > b.x - .2 && dist > .55) aimZ = Math.min(aimZ, Math.max(.9, b.z - .48));
    const wx = aimX - O.x, wz = aimZ - O.z, wd = Math.hypot(wx, wz) || 1e-6;
    const maxV = E.fast ? 2.5 : 2.05;
    const wantSpeed = dist < .03 ? 0 : Math.min(maxV, Math.sqrt(3.2 * dist));
    const dvx = (dist < .03 ? 0 : wx / wd * wantSpeed) - os.vx;
    const dvz = (dist < .03 ? 0 : wz / wd * wantSpeed) - os.vz;
    const dl = Math.hypot(dvx, dvz), acc = 6.5 * dt;
    if (dl > acc) { os.vx += dvx * acc / dl; os.vz += dvz * acc / dl; } else { os.vx += dvx; os.vz += dvz; }
    const speed = Math.hypot(os.vx, os.vz);

    if (dist > .04 || speed > .08) {
      os.arrived = false;
      const moveAim = speed > .05 ? Math.atan2(os.vz, os.vx) : Math.atan2(dz, dx);
      stride(w, O, dt, Math.min(speed, dist / Math.max(dt, 1e-4)), false, moveAim);
      O.going = speed;
      O.lock = { l: null, r: null }; O.off = { l: [0, 0], r: [0, 0] };
    } else {
      os.arrived = true;
      os.vx = os.vz = 0;
      O.x += clamp(dx, -.8 * dt, .8 * dt);
      O.z += clamp(dz, -.8 * dt, .8 * dt);
      O.face = .22;
      const dh = Math.abs(Math.atan2(Math.sin(.22 - O.heading), Math.cos(.22 - O.heading)));
      O.going = os.gripW < .99 || dh > .08 ? 1e-4 : 0;
    }

    // Once beside her and turning to face her, stand tall beside her and place his right hand on her elbow
    const facing = Math.abs(Math.atan2(Math.sin(.22 - O.heading), Math.cos(.22 - O.heading))) < .65;
    const close = dist < .38 && (os.arrived || facing);
    O.want.fold = close ? .06 : 0;
    O.look = { x: b.x, y: 1.48, z: b.z };
    const wantGrip = close && facing ? 1 : 0;
    os.gripW = clamp(os.gripW + (wantGrip ? dt / .32 : -dt / .24));
    if (os.gripW > .98 && dist < .08 && facing) {
      os.taken = true;
      b.look = { x: O.x, y: 1.5, z: O.z };
      if (!E.shown) E.release();
    }
    if (!E.shown && E.t > 5.5) E.release(); /* safety if player keeps running away during approach */
  } else {
    if (O && os.gripW > 0) { O.want.fold = 0; O.going = 0; os.gripW = 0; }
    if (B?.id === 'herring-elbow') b.look = null;
    if (!E.shown) E.release();
  }

  // Seven other porters and Casimir walk smoothly out of the way to the wall
  const stopWall = liveWatch || (B && B.id !== 'herring-elbow');
  let activeWalkers = 0;
  for (const u of E.walkers) {
    if (u.done) continue;
    const person = P[u.name];
    if (!person || person.gone || stopWall || person.b.clip || w.walks?.[u.name]) { u.done = true; continue; }
    const pb = person.b;
    if (E.t < u.delay) { activeWalkers++; continue; }
    const dx = u.tx - pb.x, dz = u.tz - pb.z, dist = Math.hypot(dx, dz);
    if (dist < .025) {
      u.done = true; u.vx = u.vz = 0;
      pb.going = 0;
      pb.face = u.face ?? Math.atan2(b.z - pb.z, b.x - pb.x);
      pb.look = { x: b.x, y: 1.45, z: b.z };
      continue;
    }
    activeWalkers++;
    let ux = dx / dist, uz = dz / dist;
    /* keep clear of Berit and Oskar while peeling back to the wall */
    for (const ref of [b, O]) {
      if (!ref) continue;
      const rx = pb.x - ref.x, rz = pb.z - ref.z, rd = Math.hypot(rx, rz);
      if (rd < .9 && rd > 1e-4) { const push = (1 - rd / .9) * 1.4; ux += rx / rd * push; uz += (rz / rd - .45) * push; }
    }
    /* keep porters from overlapping each other */
    for (const v of E.walkers) {
      if (v === u || !P[v.name]) continue;
      const ob = P[v.name].b, rx = pb.x - ob.x, rz = pb.z - ob.z, rd = Math.hypot(rx, rz);
      if (rd < .55 && rd > 1e-4) { const push = (1 - rd / .55) * 1.1; ux += rx / rd * push; uz += rz / rd * push; }
    }
    const ul = Math.hypot(ux, uz) || 1;
    const maxV = E.fast ? u.v * 1.35 : u.v;
    const sp = Math.min(maxV, Math.sqrt(3.2 * dist), 3 * dist + .03); /* so slow at the end that the last step is no jump into standing */
    const dvx = ux / ul * sp - u.vx, dvz = uz / ul * sp - u.vz;
    const dl = Math.hypot(dvx, dvz), acc = 4.5 * dt;
    if (dl > acc) { u.vx += dvx * acc / dl; u.vz += dvz * acc / dl; } else { u.vx += dvx; u.vz += dvz; }
    const speed = Math.hypot(u.vx, u.vz);
    stride(w, pb, dt, Math.min(speed, dist / Math.max(dt, 1e-4)), false, speed > .05 ? Math.atan2(u.vz, u.vx) : undefined);
    pb.going = speed;
    pb.lock = { l: null, r: null }; pb.off = { l: [0, 0], r: [0, 0] };
  }

  if (!oskarOwn && !activeWalkers) {
    E.done = true;
    w.elbow = null;
  }
}

// Applied right after wearClip(w, w.b, dt): places Oskar's right hand onto Berit's nearer elbow with the same grip geometry as clip.js:48
export function elbowGrip(w) {
  const E = w.elbow;
  if (!E || E.done || !(E.oskar.gripW > .01)) return;
  const O = w.people?.Oskar?.b;
  if (!O || O.clip?.grip) return;
  const k = smooth(0, 1, E.oskar.gripW);
  const q = w.b.pose, I = w.m.i, e = I.rElbow * 3, l = I.lElbow * 3, X = O.pose[0];
  const j = Math.abs(q[e] - X) < Math.abs(q[l] - X) ? e : l, C = Math.sign(q[j] - X) || 1;
  const tmp = O.pose.slice();
  armTo(tmp, I, 'r', 1, [q[j] - C * 40, q[j + 1] - 20, q[j + 2] + 30], [-.3, -1, .4], [C, .1, 0], [0, -.2, -1], O.scale);
  for (const n of ARM_JOINTS) {
    if (!(n in I)) continue;
    const m = I[n] * 3;
    O.pose[m] = lerp(O.pose[m], tmp[m], k);
    O.pose[m + 1] = lerp(O.pose[m + 1], tmp[m + 1], k);
    O.pose[m + 2] = lerp(O.pose[m + 2], tmp[m + 2], k);
  }
  if (O.fing?.[1]) {
    for (let i = 0; i < 9; i++) O.fing[1][i] = lerp(OPEN[i], SHUT[i], .55 * k);
  }
  O.stir = true;
}
