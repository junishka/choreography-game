import { DANCES, DANCE_DEFAULT_SECONDS, SCENES } from './config.js';
import { paint } from './paint.js';
import motion from './placeholder-motion.js';

SCENES['~stage'] = { base: '#0d1413', light: '#8d8672', floor: '#575342', shape: 'pool', x: .5, y: .5, angle: -50 };
// "Stage, no dancer": any id ending in -left, or marked empty in config.js.
const isEmpty = id => DANCES[id]?.empty ?? /-left$/.test(id);
const strangers = new Set();
const span = ({ id, from, to }) => { if (!DANCES[id] && from == null && !strangers.has(id)) { strangers.add(id); console.info(`dance "${id}" has no entry in config.js; using the default passage`); } const d = DANCES[id] || {}; const a = from ?? d.from ?? 0; return [a, to ?? d.to ?? a + DANCE_DEFAULT_SECONDS]; };

// Both stages: play({id, memory, from, to, clock}) -> Promise, setMemory(m), stop(). clock() gives seconds since the
// passage began and is the only time either of them uses. stop() resolves a running play().

// Stand-in: a rough 2D figure from thinned motion data, with smear driven by memory.
export class PlaceholderStage {
  constructor(host) { this.host = host; this.memory = .3; }
  setup() {
    this.canvas = document.createElement('canvas'); this.host.append(this.canvas); this.g = this.canvas.getContext('2d');
    this.ground = document.createElement('canvas'); paint(this.ground, '~stage');
    this.q = new Int16Array(Uint8Array.from(atob(motion.data), c => c.charCodeAt(0)).buffer);
    this.J = Object.fromEntries(motion.joints.map((n, i) => [n, i])); this.frames = this.q.length / motion.joints.length / 2;
  }
  prepare() { if (!this.canvas) this.setup(); }
  setMemory(m) { this.memory = m; }
  stop() { cancelAnimationFrame(this.raf); this.finish?.(); this.finish = null; }
  play({ id, memory = .3, from, to, clock }) {
    this.stop(); if (!this.canvas) this.setup(); this.memory = memory; const empty = isEmpty(id);
    const [a, b] = span({ id, from, to }), d = Math.min(devicePixelRatio || 1, 2);
    this.canvas.width = this.host.clientWidth * d; this.canvas.height = this.host.clientHeight * d; this.cx = null;
    this.g.drawImage(this.ground, 0, 0, this.canvas.width, this.canvas.height);
    return new Promise(done => {
      this.finish = done; let t0;
      const tick = now => { t0 ??= now; const t = a + (clock ? clock() : (now - t0) / 1000); if (t >= b) return this.stop(); this.raf = requestAnimationFrame(tick); empty ? this.drawEmpty() : this.draw(t); };
      this.raf = requestAnimationFrame(tick);
    });
  }
  drawEmpty() { // the shoes, and nobody
    const { g } = this, W = this.canvas.width, H = this.canvas.height, k = H / 760; g.drawImage(this.ground, 0, 0, W, H);
    for (let i = 0; i < 7; i++) { const x = W / 2 + (i - 3) * 92 * k, y = H * (.86 + (i % 2) * .018);
      for (const s of [-1, 1]) { g.fillStyle = 'rgba(4,5,5,.5)'; g.beginPath(); g.ellipse(x + s * 9 * k + 24 * k, y + 5 * k, 34 * k, 4 * k, .06, 0, 7); g.fill(); g.fillStyle = s < 0 ? '#6e4a30' : '#94683f'; g.beginPath(); g.ellipse(x + s * 9 * k, y, 6.5 * k, 13 * k, s * .16, 0, 7); g.fill(); } }
  }
  draw(t) {
    const { g, q, J } = this, W = this.canvas.width, H = this.canvas.height, n = motion.joints.length, k = H * .36 / 1000, m = this.memory;
    const f = (t * motion.fps) % (this.frames - 1), i = Math.floor(f), u = f - i;
    const at = (o, name, ax) => { const p = Math.min(this.frames - 1, Math.max(0, i + o)), z = p => q[(p * n + J[name]) * 2 + ax]; return z(p) + (z(Math.min(p + 1, this.frames - 1)) - z(p)) * u; };
    const px = at(0, 'pelvis', 0); this.cx = this.cx == null ? px : this.cx + (px - this.cx) * .03;
    const P = (o, name) => [W / 2 + (at(o, name, 0) - this.cx) * k, H * .9 - at(o, name, 1) * k];
    g.globalAlpha = 1 - m * .88; g.drawImage(this.ground, 0, 0, W, H); g.globalAlpha = 1; g.lineCap = 'round'; g.lineJoin = 'round';
    const foot = P(0, 'pelvis')[0]; g.fillStyle = 'rgba(5,6,6,.5)'; g.beginPath(); g.ellipse(foot + 60 * k, H * .905, 420 * k, 34 * k, 0, 0, 7); g.fill();
    const limb = (names, w, col, o) => { const p = names.map(x => P(o, x));
      for (let s = 0; s < 4; s++) { const e = (s - 1.5) * w * .2 * k; g.strokeStyle = col[s % col.length]; g.lineWidth = w * k * (s ? .5 : 1);
        g.beginPath(); p.forEach(([x, y], z) => g[z ? 'lineTo' : 'moveTo'](x + e, y)); g.stroke(); } };
    const back = ['#5d362c', '#7a4a3b', '#93604c'], flesh = ['#8f5a47', '#b97d64', '#d9a88c', '#a4614c'], cloth = ['#4b1417', '#6d1c1f', '#8a2a27', '#3a1013'];
    for (const o of m > .5 ? [-3, 0] : [0]) { g.globalAlpha = (o ? .3 : 1) * (1 - m * .45);
      limb(['rHip', 'rKnee', 'rAnkle', 'rToe'], 92, back, o); limb(['rShoulder', 'rElbow', 'rWrist', 'rHand'], 62, back, o);
      limb(['neck', 'head'], 80, flesh, o); limb(['lShoulder', 'chest', 'rShoulder'], 110, cloth, o); limb(['chest', 'spine', 'pelvis'], 205, cloth, o); limb(['lHip', 'pelvis', 'rHip'], 160, cloth, o);
      limb(['lHip', 'lKnee', 'lAnkle', 'lToe'], 100, flesh, o); limb(['lShoulder', 'lElbow', 'lWrist', 'lHand'], 64, flesh, o);
      const [hx, hy] = P(o, 'head'), [nx, ny] = P(o, 'nose'); g.fillStyle = '#a86f58'; g.beginPath(); g.ellipse((hx * 2 + nx) / 3, (hy * 2 + ny) / 3, 88 * k, 112 * k, 0, 0, 7); g.fill();
      g.fillStyle = '#2b1712'; g.beginPath(); g.ellipse(hx * 1.4 - nx * .4, hy - 34 * k, 92 * k, 88 * k, 0, 0, 7); g.fill(); }
    g.globalAlpha = 1;
  }
}

// The real renderer, as a page in an iframe. The protocol is in README.md.
export class RendererStage {
  constructor(host, url) {
    this.host = host; this.fallback = new PlaceholderStage(host); this.token = 0;
    this.frame = document.createElement('iframe'); this.frame.src = url; this.frame.title = 'Dance'; this.frame.tabIndex = -1; host.append(this.frame);
    this.ready = new Promise(ok => addEventListener('message', e => {
      if (e.source !== this.frame.contentWindow || !e.data?.marking) return;
      if (e.data.marking === 'ready') ok(true);
      if (e.data.marking === 'failed') ok(false);
      if (e.data.marking === 'done' && e.data.token === this.token) { this.finish?.(); this.finish = null; }
    }));
  }
  send(m) { this.frame.contentWindow?.postMessage(m, '*'); }
  setMemory(value, part) { this.send({ marking: 'memory', value, part }); this.fallback.setMemory(value); }
  stop() { cancelAnimationFrame(this.raf); this.send({ marking: 'stop' }); this.fallback.stop(); this.finish?.(); this.finish = null; }
  async play(d) {
    const token = ++this.token, stopped = new Promise(ok => this.finish = ok);
    this.waiting = true; const up = await Promise.race([this.ready, stopped.then(() => 'stopped'), new Promise(ok => setTimeout(ok, 15000, false))]);
    this.waiting = false; this.onready?.(); if (up === 'stopped') return;
    this.frame.hidden = !up; if (!up) return this.fallback.play(d);
    const [from, to] = span(d), clock = d.clock, { place, at, paint, past, look } = d; this.send({ marking: 'play', token, id: d.id, memory: d.memory, from, to, empty: isEmpty(d.id), place, at: typeof at === 'object' ? at : undefined, paint, past, look, time: clock ? clock() : undefined });
    if (clock) { const tick = () => { if (token !== this.token || !this.finish) return; this.send({ marking: 'time', value: clock() }); this.raf = requestAnimationFrame(tick); }; this.raf = requestAnimationFrame(tick); }
    return stopped;
  }
}
