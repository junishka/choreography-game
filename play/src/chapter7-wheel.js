// The round at the wheel, `holding-wheel`: the rule of the chapter with no dance on it. ← and → are Berit's two hands. Eight hand-overs: four of them five pulses apart, and then, because the water has begun to push, four of them two apart.
// When both hands are on for a moment the wheel comes round an eighth. When neither is, it runs back a quarter and Emeric stops it with his knee. He has one hand on it until her second one is on, and then he lets go and takes up the radio.
// WHEEL is where the wheel is in the place (metres). wheelHands() puts somebody's hands on its rim, and is used by chapter7.js for Emeric too, before the round and after it
import { clamp, smooth } from './draw.js';
import { Phrase7 } from './chapter7-phrase.js';
import { LEARN7 } from './chapter7-clip.js';
import { sound7 } from './chapter7-air.js';

const H = [['left', 1, 6], ['right', 6, 11], ['left', 11, 16], ['right', 16, 21], ['left', 21, 23], ['right', 23, 25], ['left', 25, 27], ['right', 27, 29], ['left', 29, 31]].map(([key, a, b]) => ({ key, a, b, word: '' }));
export const WHEELS7 = { 'holding-wheel': { kind: 'wheel', pulses: [1, 30], pace: LEARN7, main: H, over: [], walkTo: 'Walk to the wheel.' } };
const EIGHTH = Math.PI / 4;
// where on the rim a hand is: a, how far up from level, on the side of whoever holds it (side -1: to the left of the wheel)
export const rim = (W, side, a) => ({ x: W.x + side * Math.cos(a) * W.r, y: W.y + Math.sin(a) * W.r, z: W.z + .03 });
export const grip = (W, side, a) => ({ ...rim(W, side, a), dir: [.45, .85, 0], palm: [.7, -.5, 0], curl: .9 });

export class Wheel7 extends Phrase7 {
  lay() { const w = this.w, W = this.W = w.set.wheel, S = w.wheel7 ||= { turn: 0, to: 0 }; S.pin = 0; this.place = { x: w.b.x, z: w.b.z }; this.startAt = this.stand = { x: W.x - W.r - .3, z: W.z + .1, face: 0 }; this.hand = { l: null, r: null }; this.count = 0; this.back = 0; }
  here() { return this.came = 1; }
  passed() { const S = this.w.wheel7; S.to += EIGHTH; this.count++; sound7(this.w, 'turn'); if (this.count === 1) this.w.after_(.5, () => { this.w.free7 = 1; }); } /* her second hand is on: his comes off */
  go(dt) { const was = this.hang?.what; super.go(dt); const S = this.w.wheel7; if (this.hang?.what === 'gap' && was !== 'gap') { S.to -= EIGHTH * 2; this.back = 1; sound7(this.w, 'back'); this.say('off2'); this.told.off1 = this.told.off1 || 0; } if (this.hang?.what === 'gap' && this.hang.t > .28) S.knee = 1; else if (!this.hang) S.knee = 0; }
  say(k) { if (k === 'off1' && this.hang?.what === 'gap') return; super.say(this.hang?.what === 'gap' && this.told.off2 && k === 'off2' ? 'off1' : k); }
  show() {
    const w = this.w, b = w.b, S = w.wheel7, W = this.W; if (this.state === 'place') { b.hands = { l: null, r: null }; return; } b.vx = b.vz = 0;
    for (const [c, k] of [['l', 'left'], ['r', 'right']]) { const on = this.auto ? this.at_().M.key === k && this.running : this.held(k) && this.state !== 'ready', g = this.hand[c]; if (on && !g) this.hand[c] = { a: .95, turn: S.turn }; if (!on) this.hand[c] = null; const h = this.hand[c], a = h ? h.a - (S.turn - h.turn) : .95; b.hands[c] = h ? grip(W, -1, clamp(a, -1.1, 1.25)) : { p: [.3, 1.18, c === 'l' ? -.14 : .14], dir: [.8, .5, 0], palm: [.3, -.8, 0], curl: .35 }; }
    b.want.fold = .1 + .06 * smooth(0, 1, Math.abs(S.to - S.turn)); b.look = { x: W.x, y: W.y, z: W.z }; b.face = 0;
  }
  finish(v) { super.finish(v); const b = this.w.b; this.w.after_(.9, () => { b.hands = { l: null, r: null }; b.want.fold = 0; b.look = null; }); }
  mark() { super.mark(); if (this.auto) this.pace = .3; }
  view() { const W = this.W; return this.w.hold_([[{ x: W.x, z: W.z }, 1.45, 1.75]], .56); }
}
export function wheelTurns(w, dt) { const S = w.wheel7; if (!S) return; const back = S.to < S.turn; S.turn += clamp(S.to - S.turn, -dt * (back ? 5.5 : 1.9), dt * 1.9); }
