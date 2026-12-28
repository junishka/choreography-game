// The shell's side of the score. It remembers what should be sounding, so that cues given
// before the browser allows audio (or while a save is loading) are honoured on unlock.
export class SilentScore {
  constructor() { this.calls = []; }
  unlock() { this.note('unlock'); } cue(id) { this.note('cue', id); } silence() { this.note('silence'); }
  setMemory(m) { this.note('setMemory', m); } setVoices(v) { this.note('setVoices', v); } setMuted(b) { this.note('setMuted', b); } setVolume(v) { this.note('setVolume', v); }
  danceStart(d) { this.note('danceStart', d); } danceEnd() { this.note('danceEnd'); }
  note(...a) { this.calls.push(a); if (this.calls.length > 200) this.calls.shift(); }
}

// Which ensemble voices play follows from the decisions: restored and remade parts sound, a part that was
// left is a deliberate stillness, and one not yet recovered is simply absent. Ink variable -> voice id in score.js.
export const DECISIONS = { laying_out: 'laying-out', herring: 'herring', mooring_noor: 'mooring-noor', mooring_piet: 'mooring-piet', ebb: 'ebb', reeds: 'reeds', holding: 'the-holding' };
export const voicesFrom = (get, order = Object.values(DECISIONS)) => order.map(id => ({ restore: true, remake: 'remade', leave: 'still' })[get(Object.keys(DECISIONS).find(k => DECISIONS[k] === id))] ?? false);

export class Score {
  constructor(impl) { this.impl = impl; this.unlocked = false; this.cueId = null; this.memory = 0; this.muted = false; this.volume = .8; this.voices = null; }
  tell(method, ...args) { try { const r = this.impl[method]?.(...args); r?.catch?.(e => console.warn('score', method, e)); return r; } catch (e) { console.warn('score', method, e); } }
  unlock() { // must be called inside a user gesture
if (this.unlocked || navigator.userActivation?.isActive === false) return; this.unlocked = true; // some keys, Shift for one, do not count for the browser, and asking too early leaves score.js waiting for ever
    this.tell('unlock'); this.tell('setMuted', this.muted); this.tell('setVolume', this.volume); this.tell('setMemory', this.memory);
    if (this.voices) this.tell('setVoices', this.voices); this.tell('setTape', this.dry ? 0 : null); if (this.cueId) this.tell('cue', this.cueId);
  }
  cue(id) { if (id === this.cueId) return; this.cueId = id; if (id === 'inward-wing') this.dry = true; if (this.unlocked) this.tell('cue', id); }
  silence() { if (this.cueId === null) return; this.cueId = null; if (this.unlocked) this.tell('silence'); }
  setMemory(m) { this.memory = m; if (this.unlocked) this.tell('setMemory', m); }
  setDry(b) { this.dry = !!b; if (this.unlocked) this.tell('setTape', b ? 0 : null); } // from the wing in 13 on, no tape
  setMuted(b) { this.muted = b; if (this.unlocked) this.tell('setMuted', b); }
  setVolume(v) { this.volume = v; if (this.unlocked) this.tell('setVolume', v); }
  setVoices(v) { if (String(v) === String(this.voices)) return; this.voices = v; if (this.unlocked) this.tell('setVoices', v); }
  danceStart(d) { this.setMemory(d.memory); if (this.unlocked) this.tell('danceStart', d); }
  now() { try { return this.unlocked ? this.impl.clock?.() ?? null : null; } catch { return null; } } // where the music is, as heard; null if nothing plays
  state() { try { return this.unlocked ? this.impl.getState?.() : null; } catch { return null; } }
  // Seconds since now, by the score's own clock while it is sounding and by the wall otherwise, never backwards.
  // A cue that has not begun yet holds it for up to .6 s, so the first step and the first note come together.
  clock(held = () => false) {
    let t = 0, wall = null, last = null, waited = 0;
    return () => {
      wall ??= performance.now(); const now = performance.now(), real = (now - wall) / 1000, dt = Math.min(1, real); wall = now; if (held()) { last = null; return t; }
      const s = this.now(), P = s && !s.finished ? (s.pulse + s.phase) * .4 : null, d = P != null && last != null ? P - last : null; last = P;
      if (d === 0) { waited += dt; t += waited > .6 ? dt : 0; } else { waited = 0; t += d > 0 && Math.abs(d - real) < .5 ? d : dt; } // a new cue starts its pulses again: that is not a jump in the dance
      return t;
    };
  }
  danceEnd() { if (this.unlocked) this.tell('danceEnd'); }
}
