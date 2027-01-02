// What is heard in chapter five besides the music, and above all the breath. The score has none of it, and it isn't changed: these are made here, with the browser's own sound, and go out beside it.
//   air(w)              the one place they come from. Null while no sound has been let in; everything below is then silent and harmless
//   breathOf(w, who)    a breath that goes on for as long as it is told to: .at(way, u, move, level) every frame. way: 'out' or 'in'; u: how far through it, 0 to 1; move: 1 while it goes, 0 while it is held.
//                       Held at the top or empty at the bottom there is nothing to hear, for as long as the player likes, and it goes on from there. who: 'berit', 'sunniva' (older, lower, slower to open), 'six' (six people, soft, not quite together)
//   sound5(w, what)     one sound: bell, lift, doors, tape, cry, click. wheels(w, v): the bed's wheels, at that speed, every frame
// The breath out begins at once and gets thinner over its five; the breath in begins with almost nothing and opens over its four. It is Berit's own, near, with no voice in it, and it is the count of this chapter
import { TUNE } from './tuning.js';
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

let kit = null, asked = 0, on = true;
const quiet = () => { const t = performance.now(); if (t - asked > 300) { asked = t; const b = document.querySelector('.hush'); on = !b || b.getAttribute('aria-pressed') !== 'false'; } return !on; }; /* the player's own switch for the sound: front.js */

export function air(w) {
  const c = w.sound?.score?.context; if (!c || c.state !== 'running') return null;
  if (kit?.c !== c) {
    const out = c.createGain(), press = c.createDynamicsCompressor(); out.gain.value = 0; press.threshold.value = -14; press.ratio.value = 4; out.connect(press).connect(c.destination);
    const n = c.sampleRate * 3, buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0); let a = 0, b = 0, s = 7; const r = () => { s = Math.imul(s ^ s >>> 15, 0x2c1b3c6d) + 0x9e3779b9 | 0; return (s >>> 0) / 2147483648 - 1; };
    for (let i = 0; i < n; i++) { const v = r(); a = .97 * a + .03 * v * 3; b = .6 * b + .4 * v; d[i] = a * .5 + b * .5; } for (let i = 0; i < 4000; i++) { const k = i / 4000; d[i] = d[i] * k + d[n - 4000 + i] * (1 - k); }
    kit = { c, out, noise: buf, end: 3 - 4000 / c.sampleRate, breaths: {} };
  }
  kit.out.gain.setTargetAtTime(quiet() ? 0 : TUNE.volume, c.currentTime, .05); return kit;
}

const VOICES = { berit: { lo: 480, hi: 1280, q: 1.9, level: .58, pan: 0, throat: 340, cap: 1850 }, sunniva: { lo: 360, hi: 980, q: 1.8, level: .36, pan: -.3, throat: 260, cap: 1500 }, six: { lo: 320, hi: 860, q: 1.2, level: .34, pan: 0, throat: 230, cap: 1400 } };
class Breath {
  constructor(who) { this.who = who; this.v = VOICES[who]; }
  make(K) {
    const c = K.c, v = this.v; this.K = K; this.src = c.createBufferSource(); this.src.buffer = K.noise; this.src.loop = true; this.src.loopEnd = K.end; this.src.playbackRate.value = this.who === 'six' ? .8 : 1;
    this.a = c.createBiquadFilter(); this.a.type = 'bandpass'; this.a.Q.value = v.q; this.b = c.createBiquadFilter(); this.b.type = 'bandpass'; this.b.Q.value = 2.6; this.b.frequency.value = v.throat; this.lp = c.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.frequency.value = v.cap; this.lp.Q.value = .7; const low = c.createGain(); low.gain.value = .85; this.g = c.createGain(); this.g.gain.value = 0; const p = c.createStereoPanner(); p.pan.value = v.pan;
    this.src.connect(this.a).connect(this.g); this.src.connect(this.b).connect(low).connect(this.g); this.g.connect(this.lp).connect(p).connect(K.out); this.src.start();
    if (this.who === 'six') { const d = c.createDelay(.5), q = c.createStereoPanner(), g = c.createGain(); d.delayTime.value = .09; q.pan.value = .5; p.pan.value = -.5; g.gain.value = .8; this.g.connect(d).connect(g).connect(q).connect(K.out); }
  }
  at(way, u, move, level = 1) {
    const K = air(this.w); if (!K) return; if (this.K !== K) this.make(K); const t = K.c.currentTime, v = this.v; u = clamp(u);
    const g = way === 'out' ? Math.min(1, .25 + u * 14) * Math.pow(1 - u, 1.1) * .95 + .02 * (1 - u) : (.1 + .9 * Math.pow(u, .8)) * (1 - Math.max(0, u - .9) * 6) * .8, f = way === 'out' ? v.lo * (1.45 - .65 * u) : v.lo * 1.15 + (v.hi - v.lo * 1.15) * u;
    this.g.gain.setTargetAtTime(g * move * level * v.level, t, move ? .035 : .09); this.a.frequency.setTargetAtTime(f, t, .05); this.last = performance.now(); this.said = { way, u, move, g: g * move };
  }
  hush() { if (this.K) this.g.gain.setTargetAtTime(0, this.K.c.currentTime, .12); this.said = null; }
}
export function breathOf(w, who) { const L = w.breaths5 ||= {}, B = L[who] ||= new Breath(who); B.w = w; return B; }
export function stale(w) { const t = performance.now(); for (const B of Object.values(w.breaths5 || {})) if (B.said && t - B.last > 150) B.hush(); if (w.wheels5 && t - w.wheels5.t > 150) wheels(w, 0); } /* whoever has stopped being told to breathe is quiet */

const tone = (K, type, f, t, len, level, to) => { const o = K.c.createOscillator(), g = K.c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(level, t + .012); g.gain.exponentialRampToValueAtTime(level * .001 + 1e-5, t + len); o.connect(g).connect(K.out); o.start(t); o.stop(t + len + .05); return g; };
const rush = (K, t, len, level, f0, f1, q = 1, type = 'bandpass', shape = null) => { const s = K.c.createBufferSource(), a = K.c.createBiquadFilter(), g = K.c.createGain(); s.buffer = K.noise; s.loop = true; a.type = type; a.Q.value = q; a.frequency.setValueAtTime(f0, t); a.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(0, t); for (const [k, v] of shape || [[.15, 1], [.8, .8], [1, 0]]) g.gain.linearRampToValueAtTime(level * v, t + len * k); s.connect(a).connect(g).connect(K.out); s.start(t, Math.random() * 2); s.stop(t + len + .05); };
const MADE = {
  bell(K, t) { for (const [f, l] of [[880, .09], [1320, .05], [2637, .015]]) tone(K, 'sine', f, t, 1.6, l); },
  lift(K, t) { rush(K, t, 1.5, .13, 180, 120, .7); rush(K, t + 1.35, .25, .16, 110, 70, 1); },
  click(K, t) {
    const c = K.c, tap = (at, len, f0, f1, level) => { const o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(f0, at); o.frequency.exponentialRampToValueAtTime(f1, at + len); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(level, at + .002); g.gain.exponentialRampToValueAtTime(1e-5, at + len); o.connect(g).connect(K.out); o.start(at); o.stop(at + len + .01); };
    rush(K, t, .012, .26, 2400, 1350, 1.7, 'bandpass', [[.08, 1], [.38, .28], [1, 0]]); tap(t, .024, 410, 210, .065);
    rush(K, t + .095, .011, .19, 2950, 1850, 1.9, 'bandpass', [[.08, 1], [.38, .24], [1, 0]]); tap(t + .095, .016, 540, 340, .042);
  }, /* the button of the lift, in and out again */
  doors(K, t) { rush(K, t, .7, .1, 300, 200, .7); },
  buzz(K, t) { for (const d of [0, .55]) for (const f of [196, 247]) { const o = K.c.createOscillator(), g = K.c.createGain(), a = K.c.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = f; a.type = 'lowpass'; a.frequency.value = 700; g.gain.setValueAtTime(0, t + d); g.gain.linearRampToValueAtTime(.045, t + d + .04); g.gain.setValueAtTime(.045, t + d + .32); g.gain.linearRampToValueAtTime(0, t + d + .4); o.connect(a).connect(g).connect(K.out); o.start(t + d); o.stop(t + d + .45); } },
  tape(K, t) { rush(K, t, .75, .22, 1800, 4200, .6, 'bandpass', [[.05, .7], [.2, .3], [.35, 1], [.5, .4], [.8, 1], [1, 0]]); },
  // the breath first, and then the yell, both behind a door: nothing above the middle of it gets through
  cry(K, t) {
    const c = K.c, glot = K.glot ||= (() => { const re = new Float32Array(15), im = new Float32Array(15); for (let h = 1; h < 15; h++) { im[h] = 1 / Math.pow(h, 1.05); re[h] = .24 / Math.pow(h, 1.25); } return c.createPeriodicWave(re, im); })();
    // heavy closed corridor door: steep rolloff above ~1.1 kHz, no sub-bass, subtle tiled-corridor reflections
    const door = c.createGain(), hp = c.createBiquadFilter(), lp1 = c.createBiquadFilter(), lp2 = c.createBiquadFilter(), body = c.createBiquadFilter(), out = c.createGain();
    hp.type = 'highpass'; hp.frequency.value = 230; hp.Q.value = .65;
    lp1.type = 'lowpass'; lp1.frequency.value = 1150; lp1.Q.value = .65;
    lp2.type = 'lowpass'; lp2.frequency.value = 1620; lp2.Q.value = .6;
    body.type = 'peaking'; body.frequency.value = 540; body.Q.value = 1.1; body.gain.value = 2.5;
    out.gain.value = .098;
    door.connect(hp).connect(lp1).connect(lp2).connect(body).connect(out).connect(K.out);
    for (const [dt, pan, lv] of [[.034, -.22, .22], [.076, .25, .14]]) {
      const d = c.createDelay(.2), f = c.createBiquadFilter(), g = c.createGain(), p = c.createStereoPanner();
      d.delayTime.value = dt; f.type = 'lowpass'; f.frequency.value = 860; g.gain.value = lv; p.pan.value = pan;
      out.connect(d).connect(f).connect(g).connect(p).connect(K.out);
    }
    const gasp = (at, len, lv, off) => {
      const n = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), fl = c.createGain(), m = c.createBufferSource(), mf = c.createBiquadFilter(), mg = c.createGain();
      n.buffer = K.noise; n.loop = true; n.loopEnd = K.end;
      f.type = 'bandpass'; f.Q.value = 1.5; f.frequency.setValueAtTime(520, at); f.frequency.exponentialRampToValueAtTime(1040, at + len * .85);
      g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(lv * .55, at + len * .16); g.gain.linearRampToValueAtTime(lv, at + len * .82); g.gain.linearRampToValueAtTime(0, at + len);
      fl.gain.value = 1; m.buffer = K.noise; m.loop = true; m.loopEnd = K.end; mf.type = 'bandpass'; mf.frequency.value = 34; mf.Q.value = 1.2; mg.gain.value = 6.5;
      m.connect(mf).connect(mg).connect(fl.gain); n.connect(f).connect(g).connect(fl).connect(door);
      n.start(at, off % K.end); m.start(at, (off + 1.13) % K.end); n.stop(at + len + .04); m.stop(at + len + .04);
    };
    gasp(t, .44, 1.05, .17);
    const bursts = [
      { at: t + .58, len: .86, f: 468, lv: .92, heave: 0, gap: .28, off: .41, f1: [920, 1220, 940], air: .44 },
      { at: t + 1.72, len: 1.22, f: 496, lv: 1.0, heave: 1, gap: .34, off: 1.07, f1: [940, 1240, 900], air: .46 },
      { at: t + 3.28, len: .62, f: 456, lv: .84, heave: 0, gap: .26, off: 1.79, f1: [880, 1120, 860], air: .50 },
      { at: t + 4.16, len: .54, f: 428, lv: .58, heave: 0, gap: 0, off: 2.31, f1: [820, 980, 780], air: .74 },
    ];
    for (const b of bursts) {
      const s = b.at, e = s + b.len, tract = c.createGain();
      // glottal source + irregular noise-driven pitch drift, crying tremor, and opening catch roughness
      const o = c.createOscillator(), og = c.createGain(), shim = c.createGain();
      o.setPeriodicWave(glot);
      o.frequency.setValueAtTime(b.f * .84, s);
      o.frequency.exponentialRampToValueAtTime(b.f * (b.lv < .7 ? 1.03 : 1.12), s + Math.min(.13, b.len * .19));
      if (b.heave) {
        o.frequency.linearRampToValueAtTime(b.f * 1.01, s + b.len * .45);
        o.frequency.linearRampToValueAtTime(b.f * 1.13, s + b.len * .61);
        o.frequency.exponentialRampToValueAtTime(b.f * .81, e);
      } else {
        o.frequency.linearRampToValueAtTime(b.f * (b.lv < .7 ? .96 : 1.03), s + b.len * .58);
        o.frequency.exponentialRampToValueAtTime(b.f * .79, e);
      }
      og.gain.setValueAtTime(0, s); og.gain.linearRampToValueAtTime(b.lv * .85, s + .035); og.gain.linearRampToValueAtTime(b.lv, s + .12);
      if (b.heave) { og.gain.linearRampToValueAtTime(b.lv * .68, s + b.len * .46); og.gain.linearRampToValueAtTime(b.lv * .98, s + b.len * .61); }
      og.gain.linearRampToValueAtTime(b.lv * .68, s + b.len * .8); og.gain.linearRampToValueAtTime(0, e);
      shim.gain.value = 1;
      o.connect(og).connect(shim).connect(tract);
      // rough subharmonic catch at burst onset (and slight mid-cry voice crack on longest heave)
      const sub = c.createOscillator(), sg = c.createGain();
      sub.type = 'sawtooth';
      sub.frequency.setValueAtTime(b.f * .42, s); sub.frequency.exponentialRampToValueAtTime(b.f * .55, s + .14); sub.frequency.exponentialRampToValueAtTime(b.f * .4, e);
      sg.gain.setValueAtTime(0, s); sg.gain.linearRampToValueAtTime(b.lv * .46, s + .02); sg.gain.exponentialRampToValueAtTime(b.lv * .055, s + .16);
      if (b.heave) { sg.gain.setValueAtTime(b.lv * .05, s + b.len * .44); sg.gain.linearRampToValueAtTime(b.lv * .24, s + b.len * .54); sg.gain.exponentialRampToValueAtTime(b.lv * .03, s + b.len * .72); }
      sg.gain.linearRampToValueAtTime(0, e);
      sub.connect(sg).connect(tract);
      // stochastic noise modulators scaled to K.noise filtered RMS: organic slow drift, irregular tremor, opening vocal-fold grit, shimmer
      const mod = (type, f, q, depth, to, at0, at1, off, to2, scale2 = 0) => {
        const ns = c.createBufferSource(), fl = c.createBiquadFilter(), ga = c.createGain();
        ns.buffer = K.noise; ns.loop = true; ns.loopEnd = K.end; fl.type = type; fl.frequency.value = f; fl.Q.value = q;
        ga.gain.setValueAtTime(depth, at0); if (at1 != null) ga.gain.exponentialRampToValueAtTime(Math.max(1e-4, depth * .18), at1);
        ns.connect(fl).connect(ga).connect(to);
        if (to2) { const g2 = c.createGain(); g2.gain.value = scale2; fl.connect(g2).connect(to2); }
        ns.start(s, off % K.end); ns.stop(e + .04);
      };
      mod('lowpass', 4.5, .7, 640, o.frequency, s, null, b.off, sub.frequency, 320);
      mod('bandpass', 13, 1.4, 460, o.frequency, s, null, b.off + .53, sub.frequency, 230);
      mod('bandpass', 54, 1.1, 600, o.frequency, s, s + .22, b.off + 1.19);
      mod('bandpass', 12, 1.3, 6.8, shim.gain, s, null, b.off + 1.67);
      // continuous breathy aspiration + rough ignition air inside the same vocal tract
      const airN = c.createBufferSource(), af = c.createBiquadFilter(), ag = c.createGain();
      airN.buffer = K.noise; airN.loop = true; airN.loopEnd = K.end; af.type = 'bandpass'; af.frequency.value = 1380; af.Q.value = .75;
      ag.gain.setValueAtTime(0, s); ag.gain.linearRampToValueAtTime(b.lv * 1.35, s + .025); ag.gain.linearRampToValueAtTime(b.lv * b.air, s + .15);
      ag.gain.linearRampToValueAtTime(b.lv * (b.air + .18), s + b.len * .8); ag.gain.linearRampToValueAtTime(0, e);
      airN.connect(af).connect(ag).connect(tract);
      // parallel newborn vocal-tract formants (F1 sweeping with mouth opening, F2 cry vowel, chest warmth)
      const ch = c.createBiquadFilter(), cg = c.createGain(); ch.type = 'lowpass'; ch.frequency.value = 560; cg.gain.value = .25;
      tract.connect(ch).connect(cg).connect(door);
      const [a0, a1, a2] = b.f1;
      for (const [f0, f1, f2, q, lv, drift] of [[a0, a1, a2, 5.2, 1.35, 1], [2150, 2550, 2050, 6.2, .95, 0], [3400, 3650, 3250, 7, .3, 0]]) {
        const fm = c.createBiquadFilter(), fg = c.createGain(); fm.type = 'bandpass'; fm.Q.value = q; fg.gain.value = lv;
        fm.frequency.setValueAtTime(f0, s); fm.frequency.exponentialRampToValueAtTime(f1, s + Math.min(.16, b.len * .22)); fm.frequency.exponentialRampToValueAtTime(f2, e);
        if (drift) mod('lowpass', 4, .7, 2200, fm.frequency, s, null, b.off + 2.4);
        tract.connect(fm).connect(fg).connect(door);
      }
      o.start(s); sub.start(s); airN.start(s, (b.off + .83) % K.end);
      o.stop(e + .04); sub.stop(e + .04); airN.stop(e + .04);
      if (b.gap) gasp(e + .035, b.gap - .06, .54 * b.lv, b.off + 2.1);
    }
  },
};
export function sound5(w, what) { const K = air(w); if (!K) return false; MADE[what]?.(K, K.c.currentTime + .02); return true; }
export function wheels(w, v) {
  const K = air(w); if (!K) return; let W = w.wheels5; if (W?.K !== K) { const c = K.c, s = c.createBufferSource(), a = c.createBiquadFilter(), g = c.createGain(); s.buffer = K.noise; s.loop = true; a.type = 'lowpass'; a.Q.value = 3; g.gain.value = 0; s.connect(a).connect(g).connect(K.out); s.start(); W = w.wheels5 = { K, s, a, g }; }
  W.t = v ? performance.now() : 1e15; const t = K.c.currentTime; W.g.gain.setTargetAtTime(Math.min(.16, v * .14), t, .08); W.a.frequency.setTargetAtTime(110 + v * 190, t, .1); W.s.playbackRate.setTargetAtTime(.5 + Math.min(1, v) * .5, t, .1);
}
