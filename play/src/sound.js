// The one place that touches the score. Everything that counts reads the time here, in counts (two pulses, 0.8 s) since the cue began.
import { createScore } from '../../score/score.js';
import SAMPLES from '../../score/samples/chapter1.js';
import COMPANY from '../../score/samples/company.js';
import { TUNE } from './tuning.js';
const LED_BY = 'band'; // THE ONE LINE: 'band' is the outside musician's second sketch in its own sounds, 'piano' is the same notes with the piano on the tune. Build and reload
export function createSound() {
  let score = null, own = null, heard = null, lost = null, stopped = null, dim = null, cueing = null; try { score = createScore({ volume: TUNE.volume, memorySeconds: .6, arrangement: LED_BY, recordings: { ...SAMPLES, ...COMPANY }, warn() {} }); } catch (e) { console.warn('no score', e); }
  const safe = f => { try { return f(); } catch { return null; } };
  return {
    // Where the music is, as heard: { id, count, since, started }. id is the cue asked for. count is the music's own running count, which goes on through a pause and into
    // a cue that follows on (one that begins from its top starts it at nought again); since is counts from the beginning of the cue that is sounding (the score's own
    // slow pause, which the game does not use, begins it again: do not follow it); started is false until that cue's first note. Null with no music or with the sound blocked. For the watched dance (danceStage() in company.js)
    place() { const c = score && safe(() => score.clock()); return !c || !cueing || score.context?.state !== 'running' ? null : { id: cueing, count: (c.pulse + c.phase) / 2, since: (c.sinceCue + c.phase) / 2, started: !!c.started }; },
    unlock: () => score && !stopped && safe(() => score.unlock()), // not while stopped: it would start the clock
    // Stopped: the count stands where it is, and so does everything that reads it. Going on, it goes on from there
    pause() { if (stopped) return; stopped = { c: this.counts(), at: performance.now() }; score && safe(() => score.pause({ now: true })); },
    resume() { if (!stopped) return; if (own != null) own += performance.now() - stopped.at; stopped = null; score && safe(() => score.resume()); },
    get score() { return score; },
    cue(id, o) { cueing = id === 'off' ? null : id; own = heard = lost = null; if (score) safe(() => score.cue(id, o)); if (o?.now) own = performance.now() + 60; },
    memory(m) { dim = m; score && safe(() => score.setMemory(m)); }, eleven(x) { score && safe(() => score.setEleven(x)); },
    // on: the count (as counts() gives it) this should be heard on. Ask when that count is less than ahead() away; without it, at once
    foot(surface, level = .5, on) { this.make('foot', { surface, level, on }); }, make(kind, { on, ...o } = {}) { score && safe(() => { const c = on == null ? null : this.counts(); score.sound(kind, c == null ? o : { ...o, heardAt: performance.now() + (on - c) * 800 }); }); },
    ahead: () => ((score && safe(() => score.latency()) || 0) + .04) / .8, // counts between asking for a sound and hearing it, and a frame or two
    // counts since the cue began, as heard, at a moment on performance.now(). Falls back to the page's own clock with the sound blocked.
    // If the sound was heard and has stopped (going on after a pause, or a window that was hidden) it stands for a moment until the sound is back, and only then goes by the page's clock, from the same count
    counts(at = performance.now()) { if (stopped) return stopped.c; const c = score && safe(() => score.clock()); if (c && c.sinceCue >= 0 && score.context?.state === 'running' && cueing) { const now = performance.now(), v = (c.sinceCue + c.phase) / 2, ms = (c.period || .4) * 2000; heard = v; lost = null; return v - (now - at) / ms; } if (heard != null && score.context?.state !== 'running') { const now = performance.now(); lost ??= now; if (now - lost < 1500) return heard; own = now - heard * 800; heard = lost = null; } return own == null ? null : (at - own) / 800; },
    now: () => ({ id: cueing, dim }), again(k) { if (k?.dim != null) this.memory(k.dim); if (k?.id) this.cue(k.id); }, // what is on, for a saved game: it begins again when the sound is let in
    playing: id => id ? cueing === id : !!cueing, volume(v) { score && safe(() => score.setVolume(v)); },
  };
}
