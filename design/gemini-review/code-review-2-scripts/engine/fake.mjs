// virtual wall clock + AudioContext whose clock runs only while 'running'
let wall = 1000, q = [], idn = 1; export const W = { now: () => wall };
Object.defineProperty(globalThis, 'performance', { value: { now: () => wall }, configurable: true, writable: true });
globalThis.setTimeout = (fn, ms = 0) => { q.push({ id: idn, at: wall + ms, fn }); return idn++; };
globalThis.setInterval = (fn, ms) => { q.push({ id: idn, at: wall + ms, fn, every: ms }); return idn++; };
globalThis.clearTimeout = globalThis.clearInterval = (id) => { q = q.filter((x) => x.id !== id); };
delete globalThis.Worker;
class Param { constructor(v = 0) { this.v0 = v; this.ev = []; } set value(v) { this.v0 = v; this.ev = []; } get value() { return this.at(ctxs[0]?.currentTime ?? 0); }
  cancelScheduledValues(t) { this.ev = this.ev.filter((e) => e.t < t); } setTargetAtTime(v, t, tau) { this.ev.push({ v, t, tau }); } setValueAtTime(v, t) { this.ev.push({ v, t, tau: 1e-9 }); } linearRampToValueAtTime(v, t) { this.ev.push({ v, t, tau: 1e-9 }); } exponentialRampToValueAtTime(v, t) { this.ev.push({ v, t, tau: 1e-9 }); } setValueCurveAtTime() {}
  at(t) { let v = this.v0; const E = [...this.ev].sort((a, b) => a.t - b.t); for (let i = 0; i < E.length && E[i].t <= t; i++) { const end = Math.min(t, E[i + 1]?.t ?? Infinity); v = E[i].v + (v - E[i].v) * Math.exp(-(end - E[i].t) / E[i].tau); } return v; } }
const node = (kind) => { const p = {}; return new Proxy(p, { get(o, k) { if (k in o) return o[k]; if (k === 'connect') return (d) => d; if (['disconnect', 'addEventListener', 'removeEventListener', 'setPeriodicWave', 'setTargetAtTime'].includes(k)) return () => {};
  if (k === 'start') return (t, off) => { if (off !== undefined && !Number.isFinite(off)) throw new TypeError(`start(): offset is ${off}`); o.started = t; starts.push({ kind, t }); }; if (k === 'stop') return (t) => { o.stopped = t; };
  if (['gain', 'frequency', 'detune', 'Q', 'pan', 'delayTime', 'playbackRate', 'offset', 'threshold', 'knee', 'ratio', 'attack', 'release'].includes(k)) return (o[k] = new Param(k === 'gain' || k === 'playbackRate' ? 1 : 0)); return undefined; } }); };
export const ctxs = [], starts = [];
class AC { constructor() { this.state = 'suspended'; this.currentTime = 0; this.sampleRate = 8000; this.baseLatency = 0; this.outputLatency = globalThis.__lat || 0; this.destination = node('dest'); ctxs.unshift(this); this.log = [];
    return new Proxy(this, { get(o, k) { if (k in o) return o[k]; if (typeof k === 'string' && k.startsWith('create')) { if (k === 'createBuffer') return (c, n, sr) => { const d = Array.from({ length: c }, () => new Float32Array(n)); return { numberOfChannels: c, length: n, sampleRate: sr, duration: n / sr, getChannelData: (i) => d[i], copyToChannel() {} }; }; return () => node(k.slice(6)); } return undefined; }, set(o, k, v) { o[k] = v; return true; } }); }
  async resume() { this.state = 'running'; this.log.push(['resume', +wall.toFixed(0), this.currentTime]); } async suspend() { this.state = 'suspended'; this.log.push(['suspend', +wall.toFixed(0), this.currentTime]); } async close() {}
  async decodeAudioData() { const d = new Float32Array(4000).fill(.5); return { numberOfChannels: 1, length: 4000, sampleRate: 8000, duration: .5, getChannelData: () => d }; } }
globalThis.window = globalThis; globalThis.AudioContext = AC; globalThis.OfflineAudioContext = AC;
const L = {}; globalThis.document = { visibilityState: 'visible', addEventListener: (k, f) => (L[k] ||= []).push(f), removeEventListener() {} };
export const show = (v) => { document.visibilityState = v ? 'visible' : 'hidden'; (L.visibilitychange || []).forEach((f) => f()); };
const flush = async () => { for (let i = 0; i < 12; i++) await Promise.resolve(); };
/** go on by s seconds of wall time in 5 ms slices; each(slice) is called after every one */
export async function go(s, each) { const end = wall + s * 1000; while (wall < end - 1e-6) { const d = Math.min(5, end - wall); wall += d; for (const c of ctxs) if (c.state === 'running') c.currentTime += d / 1000;
    for (const x of q.filter((x) => x.at <= wall)) { if (!q.includes(x)) continue; if (x.every) x.at = wall + x.every; else q = q.filter((y) => y !== x); x.fn(); } await flush(); each?.(); } await flush(); }
export const until = async (t, each) => { const c = ctxs[0]; let n = 0; while (c.currentTime < t - 1e-6 && n++ < 1e5) await go(Math.min(.005, t - c.currentTime), each); };
export { flush };

export const reset = () => { q = []; for (const c of ctxs) c.state = 'closed'; ctxs.length = 0; for (const k in L) delete L[k]; document.visibilityState = 'visible'; };
globalThis.location = { search: '' }; const el = () => new Proxy(function () {}, { get: (o, k) => (k === Symbol.toPrimitive ? () => 0 : k === 'then' ? undefined : k in o ? o[k] : el()), set: (o, k, v) => { o[k] = v; return true; }, apply: () => el(), construct: () => ({}) });
document.createElement = () => el(); globalThis.Image = class { set src(v) {} decode() { return new Promise(() => {}); } }; globalThis.matchMedia = () => ({ matches: false, addEventListener() {} }); globalThis.addEventListener ||= () => {};
