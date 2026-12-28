// The running order: the tale says what is next, the world says whether she has got there. ?test=count | shop | list
import { TUNE } from './tuning.js';
import { Motion } from './body.js';
import { World } from './world.js';
import { createSound } from './sound.js';
import { createTale } from './story.js';
import { createBook } from './book.js';
import { BLANK } from './barks.js';
import { HOW } from './how.js';
import { SETS } from './sets.js';
import { loadArt, which } from './art.js';
import { genShop, boxShop, quay, pattenRow } from './shop-gen.js';
const sets = which.split(/[+ ]/); if (sets.includes('gen')) SETS['tull-shop'] = genShop; if (sets.includes('box')) { SETS['tull-shop'] = boxShop; SETS['tide-steps'] = quay; SETS['patten-row'] = pattenRow; }
import { prepare, effort } from './drawn.js';
const $ = id => document.getElementById(id), test = new URLSearchParams(location.search).get('test'), KEY = 'marking-play-3', cv = $('stage');
const store = { get() { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } }, set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* private window */ } }, clear() { try { localStorage.removeItem(KEY); } catch { /* same */ } } };
const art = loadArt(window.MARKING_ART, () => { w.layers = {}; w.sized = null; w.size(); book.redraw(); });
prepare(window.MARKING_MOTION); const sound = createSound(), w = new World(cv, new Motion(window.MARKING_MOTION), sound, art), log = { runs: 0, putDown: 0, wentBack: 0, turned: 0, rounds: [], changes: [], seconds: 0 };
const tried = {}, keep = c => c && (c.do === 'hold' || c.decision); // things that are kept hold of, not tapped
let tale = null, line = null, choices = [], gate = null, inBout = null, over = false, cardN = 0, cardLine = null, press = null, tabbed = null, going = null, aim = '';
const listMode = test === 'list', knows = {}, bookOn = test !== 'count', book = createBook($('book'), { next: () => next(), turn: () => turnCard() });
$('desk').classList.toggle('alone', !bookOn); new ResizeObserver(() => w.size()).observe(cv); w.size();

// ---- story ----
const figure = new URLSearchParams(location.search).get('figure'); if (figure === 'plain') for (const f of [w.figA, w.figB, w.figC]) f.R = null; // the flat stand-in, for machines without WebGL2 and for quick tests
const near = id => { const s = w.spot(id); return !!s && Math.abs(s.x - w.b.x) < TUNE.near + .15; }, waiting = () => line && !line.held, spotOf = c => !listMode && c.at && w.spot(c.at) && !c.away;
function pull() { if (over) return; line = tale.next(); if (!line) return offer(); const s = line.tags.scene; if (s && !SETS[s]) return end(); if (!listMode && before(line)) { w.busy = false; line.held = true; if (line.tags.until) aimAt(line.tags.until); feet(); return; } show(line); }
function before(l) { // where a line waits for her to get somewhere
  const s = l.tags.scene, now = w.set.id;
  if (s === 'tull-shop' && now !== s) { const back = now === 'tide-steps'; if (back) { w.lamp = false; w.tide = 0; w.keep = null; w.b.release(); } w.go(s, back ? SETS[s].at.back : null, 0); if (back) { w.edge = 1; return false; } gate = { test: () => w.b.x > SETS[s].at.gate, way: SETS[s].way, to: SETS[s].at.gate + .3 }; return true; }
  if (s === 'tide-steps' && now !== s) { gate = { way: w.spot('shop-door').look, door: true }; w.hot = { 'shop-door': {} }; return true; }
  if (l.tags.act === 'pole-out') { gate = { test: () => w.b.x > 11.2, to: 11.5, way: [12.9, 2, .5] }; return true; }
  if (s && s !== now) w.go(s); return false; }
const aimAt = text => book.aim(aim = text === 'none' ? '' : text);
function show(l) {
  const t = l.tags, act = t.act; if (t.aim) aimAt(t.aim); l.held = false; gate = null; w.busy = true; w.hot = {}; if (t.scene && listMode) { w.go(t.scene); w.edge = 1; }
  if (t.music) sound.cue(t.music); if (t.object) { const id = t.object; if (cardLine !== id) { book.card(id, w.state(id)); cardLine = id; } w.paintIn(id); (w.shown ||= {})[id] = 1; }
  if (t.scene === 'tide-steps') { (w.shown ||= {})['pattens-row'] = 1; w.state('pattens-row').on = 1; } if (act === 'joris-set') { (w.shown ||= {})['joris-set'] = 1; w.state('joris-set').on = 1; sound.make('patten', { level: .5 }); }
  if (t.light === 'tide-steps') w.lamp = true; if (t.light === 'bench') w.moveAmb('bench'); if (t.move === 'ambrose') w.moveAmb(t['move.']?.to);
  if (act === 'coat-down') w.coatOff('stone', listMode); if (act === 'kneeler-down') w.coatOff('rail', listMode);
  if (act === 'pole-out') w.feeding = true; if (act === 'pole-down') { w.feeding = false; w.amb.hands = { l: null, r: null }; } if (act === 'sit') { w.amb.want.kneel = 0; w.amb.want.sit = 1; w.walkTo(w.amb.x + .9, w.amb.z, false, () => { w.b.want.sit = 1; }); } if (act === 'stand') w.b.want.sit = w.amb.want.sit = 0;
  if (l.text) book.line(l); if (t.dance) { const m = parseFloat(t['dance.']?.memory); w.playDance(t.dance, Number.isFinite(m) ? m : .5); l.wait = /warped/.test(t.dance); }
  if (t.learn && !listMode && !tale.more) { const c = tale.choices().find(x => x.learned); if (c) learn(t, c); } feet(); }
function learn(t, c) { const a = { ...t['learn.'], sure: +tale.get(t['learn.']?.writes) || 0 }, ok = w.startBout(t.learn, a, (v, B) => { inBout = null; log.rounds.push(...(B.log || []).map(r => r.seq.join('+'))); log.changes.push(...(B.changes || [])); if (v != null && a.writes) tale.set(a.writes, Math.max(a.sure, Math.min(v, +a.most || .8))); if ((B.log || []).some(r => r.match)) cardN = Math.max(cardN, B.data.plain ? 1 : 2); if (B.data.plain) sound.cue('off'); tale.choose(c.i); pull(); }); if (!ok) return; inBout = t.learn; w.busy = false; if (w.bout.data.kind === 'count') { w.b.release(); w.amb.want.kneel = 0; w.walkTo(w.bout.x0, w.bout.z0); } }
function offer() { choices = tale.choices(); w.busy = false; line = null; w.hot = {}; if (!choices.length) return end(); if (!listMode) for (const c of choices) if (c.at && w.spot(c.at)) w.hot[c.at] = c; const a = tale.say('aim_now'); if (a) aimAt(a); if (!choices.some(c => c.learned)) save(); feet(); }
function choose(c) { if (!choices.includes(c)) return; choices = []; w.hot = {}; going = null; if (!c.learned) book.space();  if (keep(c)) told[c.decision ? 'decide' : 'hold'] = 1; tale.choose(c.i); if (c.do === 'carry' && w.spot(c.at)?.take) w.take(c.at); pull(); }
let reads = 0;
const watching = () => !!line && ((line.wait && w.show && w.show.t < 10.4 && !listMode) || (w.dance && w.dance.t < 9.6)); // a dance is on, and going on would cut it
function next() { if (inBout || over || !waiting() || watching()) return; if (++reads > 1) told.read = 1; pull(); }
const atDoor = () => w.set.id === 'tull-shop' && !gate?.door && !over && (w.bout ? !w.onTape : !waiting()) && near('shop-door') && !w.path;
let earlyAt = 0; function early(what) { const r = tale?.bark(w.set.id, what, 'early'); if (!r) return; const text = r.replace(/^Ambrose:\s*/, ''); if (performance.now() - earlyAt > 1500) { w.say(r); book.aside({ who: 'Ambrose', text }); } earlyAt = performance.now(); } // the door before its time, or a thing when he is waiting: he says what is still to do
let asks = []; // what can be chosen now, near or far. A far one, taken, walks her there
function feet() { // the foot of the page
  if (!bookOn) return; const f = []; if (over) f.push({ kind: 'quiet', text: 'begin again', go: again }); else if (inBout) f.push({ kind: 'quiet', text: w.bout?.log ? 'mark it, and skip the counting' : 'mark it, and skip this', key: 'M', go: () => w.bout?.mark() }); else if (waiting() && watching()) { /* nothing to press */ } else if (waiting()) f.push({ kind: 'quiet', text: 'go on', key: 'space', go: next });
  else if (gate?.door) { const n = near('shop-door'); f.push({ kind: n ? 'choice' : 'choice far', text: 'Go out to the steps.', key: n ? 'space' : '1', go: () => near('shop-door') ? act('shop-door') : w.touch('shop-door') }); }
  else if (gate?.to) f.push({ kind: 'choice far', text: line.tags.until || 'Go on.', key: '1', go: () => w.walkTo(gate.to, w.b.z) });
  else for (const c of choices) f.push({ kind: !spotOf(c) || near(c.at) ? 'choice' : 'choice far', text: c.text, key: spotOf(c) && w.nearest() === c.at ? (keep(c) ? 'hold space' : 'space') : String(choices.indexOf(c) + 1), ...(c.decision && spotOf(c) ? { at: c.at, hold: t => { press = { t, id: c.at, c, foot: 1 }; }, free: t => up(t) } : {}), go: () => { if (c.decision && spotOf(c)) { if (w.touching !== c.at && !w.path) w.touch(c.at); } else if (spotOf(c) && w.touching !== c.at) { going = c; w.touch(c.at); } else choose(c); } }); if (atDoor()) f.push({ kind: 'choice', text: 'Go out of the shop.', key: w.nearest() ? '0' : 'space', go: () => early('shop-door') }); asks = f.filter(x => /choice/.test(x.kind)); book.foot(f); }
function act(id) { if (gate?.door && id === 'shop-door') { const l = line; if (w.carry) w.drop(); const [mine, his] = SETS['tide-steps'].begin || [.9, 3.4]; w.go('tide-steps', mine, 0); w.b.z = 1; w.amb.place(his, 1.05, 0); w.moveTo([{ x: 12.5, z: 1.15, face: .1 }]); w.amb.want.kneel = 0; show(l); return; } const c = w.hot[id]; if (c?.text) choose(c); }
function end() { over = true; line = null; w.busy = false; store.clear(); book.space(); aimAt('none'); book.line({ text: 'This is the end of the part that can be played so far. Next, Ambrose and Berit take Laying Out to the theatre.' }); feet(); }
function again() { store.clear(); location.reload(); }
function save() { if (!test && !inBout) store.set({ ink: tale.save(), set: w.set.id, x: w.b.x, states: w.states, lamp: w.lamp, amb: [w.amb.x, w.amb.z], sit: w.b.want.sit, cardN, shown: w.shown, feeding: w.feeding, coat: w.coat, aim, told }); }
function turnCard() { if (!cardLine) return; log.turned++; told.turn = 1; book.turn(w.state(cardLine)); sound.make('knuckle', { level: .2 }); }

// ---- hands ----
w.on.bark = (what, how) => tale ? tale.bark(w.set.id, what, how) : BLANK[what + ' ' + how]; w.on.said = s => { if (w.said && s.who) { w.said.text = `${s.who}: ${w.said.text}`; w.said.life += .8; } if (s.long && bookOn) book.aside({ who: s.voice ? s.who : '', text: s.who ? `${s.who}: ${s.text}` : s.text, met: !s.who }); $('live').textContent = s.who ? `${s.who}: ${s.text}` : s.text; };
w.on.touch = id => { if (w.hot[id]) told[id === 'shop-door' ? 'door' : 'touch'] = 1; if (going?.at === id) { const c = going; going = null; return choose(c); } const c = w.hot[id]; if (c?.decision) { if (!tried[id]) { tried[id] = 1; w.remark({ boathook: 'restore', stove: 'leave', ambrose: 'remake' }[id] || id, 'try'); } } else if (c && c.do !== 'hold') act(id); feet(); }; w.on.dropped = () => { log.putDown++; told.put = 1; feet(); };
const HOLD = 420, stage = B => B && (B.data.kind !== 'count' || B.started || w.onTape), free = id => { const s = w.set.spots[id]; return s?.take && w.state(id).on && !w.state(id).gone && !w.loose[id]; };
function down(t) { // the one button
  sound.unlock(); const B = w.bout; if (stage(B)) { if (TUNE.pressMode && B.holding) { B.up(t); press = null; return; } B.down(t); press = { t, bout: B }; return; }
  if (B) { early(atDoor() ? 'shop-door' : 'thing'); w.walkTo(B.x0, B.z0); return; } if (waiting()) { next(); return; } const id = w.nearest(); press = { t, id, c: id && w.hot[id] }; }
function up(t) { const p = press; press = null; if (!p) return; if (p.bout) { if (!TUNE.pressMode) p.bout.up(t); return; } if (p.done) return; if (!p.id && atDoor()) return early('shop-door'); if (w.touching && w.touching === p.id && keep(p.c)) return; if (p.id && w.touching !== p.id) { w.touch(p.id); return; } if (w.carry) { w.drop(); return; } if (w.pickUp()) return; const s = Object.keys(w.set.spots).find(i => free(i) && Math.abs(w.spot(i).x - w.b.x) < TUNE.near); if (s) takeUp(s); if (!p.id && !gate?.door && w.set.id === 'tull-shop' && (s || Object.keys(w.set.spots).some(near))) early('thing'); }
function takeUp(id) { const s = w.spot(id); w.walkTo(s.x, s.z, false, () => { w.arrive(id); w.take(id); w.b.release(); w.touching = null; feet(); }); }
const DECIDE = 1800; // ms a decision is held before it is made. Letting go before that only tries it
function holding(now) { const p = press, slow = p?.c?.decision && !p.done; book.fill(slow ? p.id : null, slow ? Math.max(0, Math.min(1, (now - p.t - 250) / (DECIDE - 250))) : 0); if (!p || p.done || p.bout || now - p.t < (slow ? DECIDE : HOLD)) return; p.done = true; if (keep(p.c)) { if (w.touching === p.id) choose(p.c); else { going = p.c; w.touch(p.id); } } else if (w.carry) { w.turnOver(); if (cardLine === w.carry) turnCard(); else log.turned++; } else if (cardLine && near(cardLine)) turnCard(); else if (p.id) w.touch(p.id); }
const MAP = { arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right', arrowup: 'up', w: 'up', arrowdown: 'down', s: 'down', shift: 'shift' }, tapped = {};
addEventListener('keydown', e => { if (e.metaKey || e.ctrlKey || e.altKey) return; const K = e.key.toLowerCase(), k = MAP[K], onButton = e.target.closest?.('button, input'); if (K === 'escape') return pause(); if (!$('pause').hidden) return; if (K === ' ' && onButton && !waiting() && !w.bout) return; if (listMode) { if (K === ' ' && !onButton) { e.preventDefault(); if (!e.repeat) next(); } return; }
  if (k) { e.preventDefault(); if (e.repeat) return; sound.unlock(); w.keys[k] = true; tapped[k] = e.timeStamp; if (k === 'left' || k === 'right') knows.went = 1; if (k === 'down' && w.bout) w.bout.floor(true, e.timeStamp); return; }
  if (K === ' ' || (K === 'enter' && !onButton)) { e.preventDefault(); if (!e.repeat) down(e.timeStamp); return; } if (e.repeat) return;
  if (K === 'tab' && !w.bout && !waiting()) { const ids = w.offered().sort((a, b) => w.spot(a).x - w.spot(b).x); if (ids.length) { e.preventDefault(); tabbed = ids[(ids.indexOf(tabbed) + (e.shiftKey ? ids.length - 1 : 1)) % ids.length] || ids[0]; const s = w.spot(tabbed); w.walkTo(s.x, s.z); } } if (/^[0-9]$/.test(K) && !w.bout && !waiting()) asks.find(x => x.key === K)?.go(); if (K === 'm') w.bout?.mark(); if (K === 'c') cardShow(); if (K === 'n') counting = !counting; });
addEventListener('keyup', e => { const K = e.key.toLowerCase(), k = MAP[K]; if (k) { w.keys[k] = false; const quick = e.timeStamp - (tapped[k] || 0) < 240; if ((k === 'up' || k === 'down') && quick && !w.bout && !listMode) { const [a, b] = w.set.z; w.walkTo(w.b.x, Math.max(a, Math.min(b, w.b.z + (k === 'down' ? 1 : -1) * (b - a) / 2))); } if (k === 'down' && w.bout) w.bout.floor(false, e.timeStamp); } else if (K === ' ' || K === 'enter') up(e.timeStamp); });
addEventListener('pointerup', e => { if (press?.foot) up(e.timeStamp); }); // the line may have been redrawn under the mouse
addEventListener('blur', () => { w.keys = {}; const p = press; press = null; if (p?.bout) p.bout.up(performance.now()); });
const at = e => { const r = cv.getBoundingClientRect(), px = e.clientX - r.left; return { px, py: e.clientY - r.top, x: w.cam + px / w.S, V: w.view() }; };
const hit = p => { let best = null, bd = 9; for (const id of new Set([...w.offered(), ...Object.keys(w.set.spots).filter(free), ...(w.set.id === 'tull-shop' ? ['shop-door'] : [])])) { const s = w.spot(id), l = id === 'ambrose' ? [w.amb.x, w.amb.gy + 1, w.amb.z] : s.look, dx = Math.abs(p.V.x(l[0]) - p.px) / w.S, dy = Math.abs(p.V.y(l[1], l[2] || 0) - p.py) / w.S, big = /ambrose|boathook|shop-door|lamp|curtain/.test(id) ? 1.1 : .42, d = dx + dy * .3; if (dx < .4 && dy < big && d < bd) { bd = d; best = id; } } return best; };
cv.addEventListener('pointerdown', e => { if (listMode) return next(); if (e.button || !$('pause').hidden) return; try { cv.setPointerCapture(e.pointerId); } catch { /* fine */ } sound.unlock(); w.pointer = true; const p = at(e), B = w.bout, t = e.timeStamp; if (stage(B)) return down(t); if (B) { early('thing'); return w.walkTo(B.x0, B.z0); }
  const id = hit(p), run = e.detail > 1; if (waiting() && !(p.py > w.F - 10)) return next(); // the floor is always for walking
  if (id === 'shop-door' && !w.hot[id] && !gate?.door) { const s = w.spot(id); w.walkTo(s.x, s.z, run, () => early(id)); return; }
  if (id) { if (w.touching === id || (keep(w.hot[id]) && w.nearest() === id)) { press = { t, id, c: w.hot[id] }; return; } if (w.hot[id]) { if (w.hot[id].do === 'hold') going = w.hot[id]; w.touch(id, run); } else takeUp(id); return; }
  if (Math.abs(p.x - w.b.x) < .3) { if (w.carry && p.py < w.F) { press = { t }; return; } if (p.py > w.F) { w.keys.down = true; w.byMouse = 1; return; } } knows.went = 1; w.walkTo(p.x, (p.py - w.F) / (w.S * .28) + w.set.ground(p.x) / .28, run); });
const lift = e => { w.pointer = false; if (w.byMouse) { w.keys.down = false; w.byMouse = 0; } up(e.timeStamp); }; cv.addEventListener('pointerup', lift); cv.addEventListener('pointercancel', lift); cv.addEventListener('contextmenu', e => e.preventDefault());

// ---- Pell's card, and stopping ----
function cardShow() { const c = $('card'); c.hidden = !c.hidden; if (c.hidden) return; c.innerHTML = '<h2>TULL, Ambrose</h2><p>Eleven, Patten Row. In at springs.</p><p>Laying Out. Seven people.</p>'; const h = document.createElement('p'); h.className = 'hand'; h.textContent = ['count?', 'seven. then what', 'seven and four. five and six under it'][cardN]; c.append(h); }
function pause() { const p = $('pause'); p.hidden = !p.hidden; if (p.hidden) { sound.score?.resume?.(); return; } w.keys = {}; sound.score?.pause?.(); p.innerHTML = '<h2>Stopped. Nobody minds.</h2>'; const inp = (text, type, o, f) => { const l = document.createElement('label'), i = Object.assign(document.createElement('input'), { type, ...o }); i.oninput = () => f(i); l.append(text + ' ', i); p.append(l); }, b = (t, f) => { const x = document.createElement('button'); x.textContent = t; x.onclick = f; p.append(x); return x; };
  inp('how loud', 'range', { min: 0, max: 1, step: .05, value: TUNE.volume }, i => sound.volume(TUNE.volume = +i.value)); inp('press once to begin, once to end', 'checkbox', { checked: TUNE.pressMode }, i => TUNE.pressMode = i.checked); inp('show the count', 'checkbox', { checked: counting }, i => counting = i.checked); b('go on', pause).focus(); b('begin again', again); if (test) { const o = document.createElement('p'); o.textContent = `test: ran ${log.runs}, put things down ${log.putDown}, went back ${log.wentBack}, turned over ${log.turned}, ${Math.round(log.seconds)} s`; p.append(o); } }

// ---- pencilled once beside the thing, rubbed out when it has been done ----
function hints() { const h = [], B = w.bout, n = w.nearest(), hold = TUNE.pressMode ? 'press' : 'hold'; if (listMode) return;
  if (B) { if (B.data.kind === 'lean') { if (!B.held && B.p < .3) h.push({ word: hold, key: 'space' }); } else if (!B.started) { if (w.onTape) h.push({ word: hold, key: 'space' }); } else if (!knows[B.id] && !B.auto) { if (B.stage) knows[B.id] = 1; if (B.holding && B.phrase === 'walk' && B.steps > B.data.layers[0][0] - 1.6 && B.taught < 2) h.push({ word: TUNE.pressMode ? 'press' : 'let go' }); else if (!B.holding && B.seq.length === 1 && B.data.second === 'down' && B.taught < 3) h.push({ word: hold + ' again', key: 'space' }); } }
  else if (knows.touched && !knows.ran && w.set.id === 'tide-steps' && w.runFor > .5 && w.b.runW < .3) h.push({ word: 'run', key: 'shift' });
  if (w.touching) knows.touched = 1; if (w.b.runW > .6) { if (!knows.running) { log.runs++; knows.running = 1; } knows.ran = 1; } else knows.running = 0; w.hints = h.map(x => ({ at: 'feet', ...x })); }
// ---- the same, said in full once, on a slip at the top: the words are in how.js. A count shows its numbers there too, and how the last round went ----
const told = {}; let how = null, howFor = 0, walked = 0, counting = true, tally = null;
function howTo(dt) { const B = w.bout, n = w.nearest(), c = n && w.hot[n]; walked += Math.abs(w.b.vx) * dt; if (walked > 1.2) told.walk = 1; let id = null;
  if (listMode || over || w.edge < 1 && !B) id = null; else if (B) { if (B.auto) told.mark = 1; id = B.log && !B.started && !w.onTape && !w.path ? 'back' : B.offs > 1 && !told.mark ? 'mark' : B.id; }
  else if (waiting()) id = watching() ? 'watch' : 'read'; else if (!told.walk) id = 'walk'; else if (gate?.door) id = null; else if (w.carry) id = 'put'; else if (n === 'shop-door') id = 'door'; else if (choices.some(x => x.decision)) id = 'decide'; else if (choices.some(x => !spotOf(x))) id = 'answer';
  else if (/^Choose/.test(aim) && choices.length > 1) id = 'ways'; else if (choices.length === 1 && keep(choices[0])) id = 'one'; else if (c && keep(c)) id = 'hold'; else if (cardLine && cardLine !== 'rehearsal-tape' && near(cardLine) && !told.turn && choices.length) id = 'turn'; else if (choices.length && w.set.id !== 'patten-row') id = 'touch';
  const ask = /^(answer|ways|one)$/.test(id) ? id + aim : id; if (id !== 'back' && told[ask] || !HOW[id]) id = null; const s = HOW[id], put = (e, x) => { if ($(e).textContent !== x) $(e).textContent = x; };
  if (id !== how) { if (how && howFor > 2.5 && how !== B?.id && !/^(decide|watch|answer|ways|one)$/.test(how)) told[how] = 1; how = id; howFor = 0; put('words', !s ? '' : s.hold ? s[TUNE.pressMode ? 'press' : 'hold'] : s); const e = $('how'); e.style.animation = 'none'; e.offsetWidth; e.style.animation = ''; } howFor += dt;
  const nums = counting && B?.log && B.data.layers && !B.auto && id !== 'back'; $('how').hidden = !id && !nums; $('how').style.setProperty('--k', B?.data.kind === 'lean' ? Math.min(1, B.p / 1.05) : 0); numbers(nums ? B : null); }
const NUM = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
function numbers(B) { const box = $('counts'); if (!B) { if (tally) { tally = null; box.replaceChildren(); $('verdict').textContent = ''; } return; }
  const [want] = B.data.layers, need = HOW[B.id]?.good || 0; if (tally?.B !== B) { tally = { B, rounds: 0, good: 0, held: false }; box.replaceChildren(...want.flatMap((q, g) => [...(g ? [document.createElement('i')] : []), ...Array.from({ length: q }, (_, i) => { const b = document.createElement('b'); b.textContent = i + 1; b.dataset.g = g; b.dataset.i = i + 1; if (i + 1 === q) b.className = 'last'; return b; })])); $('verdict').textContent = ''; }
  const now = B.now(), g = B.phrase === 'walk' ? 0 : 1, live = B.holding && B.phrase !== 'wait' && now != null, k = live ? Math.floor(now - B.start + TUNE.half) : -1; // lit for as long as letting go would be judged as that number
  for (const b of box.children) if (b.dataset.g) { const i = +b.dataset.i, G = +b.dataset.g; b.classList.toggle('lit', live && G === g && i === k); b.classList.toggle('was', live && (G < g || G === g && i < k) || !live && B.seq.length === 1 && G === 0 && !B.setDown); }
  let v = null; if (B.log.length > tally.rounds) { tally.rounds = B.log.length; const r = B.log[B.log.length - 1], say = r.seq.map(x => NUM[x]).join(' and '), Say = say[0].toUpperCase() + say.slice(1); if (r.match) tally.good++; v = r.match ? `${Say}. Good${r.seq.join() !== want.join() ? ': the music counts it that way' : ''}. ${B.over ? 'That is it.' : tally.good < need ? `${tally.good} of ${need}.` : 'Once more.'}` : `That was ${say}. ${B.over ? 'It will do for now.' : `Try for ${want.map(x => NUM[x]).join(' and ')}.`}`; }
  else if (tally.held && !B.holding && !B.seq.length) v = 'That was too short. Keep holding.'; else if (B.seq.length === 1 && !B.holding && !B.setDown && want[1]) v = `Now hold again, for ${NUM[want[1]]}.`; else if (live && k > want[g]) v = 'Too far. Let go.'; else if (live && k === want[g]) v = 'Let go.'; else if (live && k > 1) v = '';
  tally.held = B.holding; if (v != null && $('verdict').textContent !== v) $('verdict').textContent = v; }
let last = performance.now(), nearWas = null; const been = {};
function step(dt, now) { if ($('pause').hidden) { holding(now); w.way = gate?.way || (choices.length ? choices.filter(spotOf).map(c => w.spot(c.at)).sort((a, b) => Math.abs(a.x - w.b.x) - Math.abs(b.x - w.b.x))[0]?.look || w.set.way : null); w.update(dt); log.seconds += dt; if (gate?.test?.()) show(line); const c = choices.find(q => q.away); if (c && !listMode && cardLine && Math.abs(w.spot(cardLine).x - w.b.x) > 1.3) choose(c); const n = w.nearest(); if (n !== nearWas) { nearWas = n; if (n && (been[n] = (been[n] || 0) + 1) > 2) log.wentBack++; } hints(); howTo(dt); if (w.t - (step.f || 0) > .1) { step.f = w.t; feet(); } } w.render(); }
const pace = []; function watch(ms) { if (document.hidden || figure || pace.push(ms) < 50) return; const m = pace.sort((a, b) => a - b)[25]; pace.length = 0; if (m < 55) return; if (effort.k > .5) effort.k *= .7; else for (const f of [w.figA, w.figB, w.figC]) f.R = null; } // coarser figure first, then the flat one
function frame(now) { watch(now - last); const dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now; step(dt, performance.now()); requestAnimationFrame(frame); }

// ---- begin ----
async function start() {
  try { await Promise.race([Promise.all(['Covered By Your Grace', 'La Belle Aurore', 'Nothing You Could Do', 'Over the Rainbow', 'Special Elite', 'IM Fell DW Pica'].map(f => document.fonts.load(`20px '${f}'`))), new Promise(r => setTimeout(r, 2500))]); } catch { /* draws with what there is */ }
  w.ambHere = false;
  if (test === 'count') { w.go('blank'); const round = () => { inBout = 'laying-out'; w.startBout('laying-out', { most: .8 }, (v, B) => { log.rounds.push(...B.log.map(r => r.seq.join('+'))); log.changes.push(...B.changes); w.playDance('laying-out', 1 - (v ?? B.sure)); setTimeout(() => { sound.cue('off'); round(); }, 13500); }); }; round(); w.b.place(w.set.bout.x - .6, w.set.bout.z, 0); w.walkTo(w.set.bout.x, w.set.bout.z); }
  else { let s = !test && store.get(); try { tale = createTale(window.MARKING_STORY, s?.ink); } catch { s = null; tale = createTale(window.MARKING_STORY); }
    if (s?.ink) { Object.assign(w.states, s.states); Object.assign(w, { shown: s.shown, lamp: s.lamp, feeding: s.feeding }); cardN = s.cardN || 0; Object.assign(told, s.told); aimAt(s.aim || 'none'); knows.went = knows.touched = 1; w.go(s.set, s.x, 0); w.edge = 1; w.ambHere = s.set !== 'patten-row'; if (s.coat?.on) w.coat = { ...s.coat, t: 9 }; if (w.ambHere) w.amb.place(...s.amb, .3); if (s.sit) w.b.want.sit = w.amb.want.sit = 1; offer(); } else { w.go('patten-row'); pull(); } }
  window.MARKING = { debugPull: () => { choices = []; w.hot = {}; pull(); }, tune: TUNE, world: w, sound, log, book, get tale() { return tale; }, get line() { return line; }, get choices() { return choices; }, get gate() { return gate; }, get over() { return over; } }; requestAnimationFrame(frame);
}
start();
