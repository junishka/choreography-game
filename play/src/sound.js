// The one place that touches the score. Everything that counts reads the time here, in counts (two pulses, 0.8 s) since the cue began.
import { createScore } from '../../score/score.js';
import SAMPLES from '../../score/samples/chapter1.js';
import { TUNE } from './tuning.js';
const LED_BY = 'band'; // THE ONE LINE: 'band' is the outside musician's second sketch in its own sounds, 'piano' is the same notes with the piano on the tune. Build and reload
export function createSound() {
  let score = null, own = null, dim = null, cueing = null; try { score = createScore({ volume: TUNE.volume, memorySeconds: .6, arrangement: LED_BY, recordings: SAMPLES, warn() {} }); } catch (e) { console.warn('no score', e); }
  const safe = f => { try { return f(); } catch { return null; } };
  return {
    // Where the music is, as heard: { id, count, since, started }. id is the cue asked for. count is the music's own running count, which goes on through a pause and into
    // a cue that follows on (one that begins from its top starts it at nought again); since is counts from the beginning of the cue that is sounding (a pause begins it
    // again: do not follow it); started is false until that cue's first note. Null with no music or with the sound blocked. For the watched dance (danceStage() in company.js)
    place() { const c = score && safe(() => score.clock()); return !c || !cueing || score.context?.state !== 'running' ? null : { id: cueing, count: (c.pulse + c.phase) / 2, since: (c.sinceCue + c.phase) / 2, started: !!c.started }; },
    unlock: () => score && safe(() => score.unlock()), get score() { return score; },
    cue(id, o) { cueing = id === 'off' ? null : id; own = null; if (score) safe(() => score.cue(id, o)); if (o?.now) own = performance.now() + 60; },
    memory(m) { dim = m; score && safe(() => score.setMemory(m)); }, eleven(x) { score && safe(() => score.setEleven(x)); },
    // on: the count (as counts() gives it) this should be heard on. Ask when that count is less than ahead() away; without it, at once
    foot(surface, level = .5, on) { this.make('foot', { surface, level, on }); }, make(kind, { on, ...o } = {}) { score && safe(() => { const c = on == null ? null : this.counts(); score.sound(kind, c == null ? o : { ...o, heardAt: performance.now() + (on - c) * 800 }); }); },
    ahead: () => ((score && safe(() => score.latency()) || 0) + .04) / .8, // counts between asking for a sound and hearing it, and a frame or two
    // counts since the cue began, as heard, at a moment on performance.now(). Falls back to the page's own clock with the sound blocked
    counts(at = performance.now()) { const c = score && safe(() => score.clock()); if (c && c.sinceCue >= 0 && score.context?.state === 'running' && cueing) { const now = performance.now(), v = (c.sinceCue + c.phase) / 2; return v - (now - at) / 800; } return own == null ? null : (at - own) / 800; },
    now: () => ({ id: cueing, dim }), again(k) { if (k?.dim != null) this.memory(k.dim); if (k?.id) this.cue(k.id); }, // what is on, for a saved game: it begins again when the sound is let in
    playing: id => id ? cueing === id : !!cueing, volume(v) { score && safe(() => score.setVolume(v)); },
  };
}
