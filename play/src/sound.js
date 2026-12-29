// The one place that touches the score. Everything that counts reads the time here, in counts (two pulses, 0.8 s) since the cue began.
import { createScore } from '../../score/score.js';
import SAMPLES from '../../score/samples/chapter1.js';
import { TUNE } from './tuning.js';
const LED_BY = 'band'; // THE ONE LINE: 'band' is the outside musician's second sketch in its own sounds, 'piano' is the same notes with the piano on the tune. Build and reload
export function createSound() {
  let score = null, own = null, cueing = null; try { score = createScore({ volume: TUNE.volume, memorySeconds: .6, arrangement: LED_BY, recordings: SAMPLES, warn() {} }); } catch (e) { console.warn('no score', e); }
  const safe = f => { try { return f(); } catch { return null; } };
  return {
    unlock: () => score && safe(() => score.unlock()), get score() { return score; },
    cue(id, o) { cueing = id === 'off' ? null : id; own = null; if (score) safe(() => score.cue(id, o)); if (o?.now) own = performance.now() + 60; },
    memory(m) { score && safe(() => score.setMemory(m)); }, eleven(x) { score && safe(() => score.setEleven(x)); },
    foot(surface, level = .5) { score && safe(() => score.sound('foot', { surface, level })); }, make(kind, o) { score && safe(() => score.sound(kind, o)); },
    // counts since the cue began, as heard, at a moment on performance.now(). Falls back to the page's own clock with the sound blocked
    counts(at = performance.now()) { const c = score && safe(() => score.clock()); if (c && c.sinceCue >= 0 && score.context?.state === 'running' && cueing) { const now = performance.now(), v = (c.sinceCue + c.phase) / 2; return v - (now - at) / 800; } return own == null ? null : (at - own) / 800; },
    playing: () => !!cueing, volume(v) { score && safe(() => score.setVolume(v)); },
  };
}
