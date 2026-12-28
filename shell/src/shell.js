import { Story } from '../vendor/inkjs/ink.mjs';
import { TEXT, SECTIONS, HEED } from './config.js';
import { parseLine, parseTag, parseArgs, parseDance, hash, html } from './parse.js';
import { View, $, setRoot, el, wait, reduced, written, howOf } from './view.js';
import { sceneFor } from './paint.js';
import { pen, tape, MADE, hashOf } from './craft.js';
import { lamp, hand, solo, PULSE } from './drawings.js';
import { PlaceholderStage, RendererStage } from './stage.js';
import { Score, SilentScore, voicesFrom } from './score.js';
import * as store from './save.js';
import template from './template.js';

// The shell as a module. main.js mounts it full-page; a world runtime mounts it with world: true and drives it.
// The API is documented in README.md.
export function createShell({ mount, story: storyJson, layout = 'page', world = false, stage: ownStage, score: ownScore, scoreVoices, rendererUrl, saveKey = 'marking', autoStart = true }) {

const root = el('div', 'marking', template); root.dataset.layout = layout; mount.append(root); setRoot(root); store.setKey(saveKey);
const gone = new AbortController(), listen = (t, type, f, o = {}) => t.addEventListener(type, f, { ...o, signal: gone.signal });
const view = new View();
const stage = ownStage || (rendererUrl ? new RendererStage($('stage'), rendererUrl) : new PlaceholderStage($('stage')));
const score = new Score(ownScore || new SilentScore());

// events: on(type, f) -> off. '*' hears everything as f(type, detail).
const heard = new Map();
const on = (type, f) => { if (!heard.has(type)) heard.set(type, new Set()); heard.get(type).add(f); return () => heard.get(type).delete(f); };
const emit = (type, detail = {}) => { for (const f of heard.get(type) || []) try { f(detail); } catch (e) { console.error(e); } for (const f of heard.get('*') || []) try { f(type, detail); } catch (e) { console.error(e); } };
let paused = false, release = null, worldState = null, offered = [], told = '', chapter = '', ledger = {}, deciding = null, trying = ''; // ledger: every decision made about each section, in order
// What a saved place depends on is the shape of the script, not its wording: mending a sentence keeps every save.
const shape = JSON.stringify(typeof storyJson === 'string' ? JSON.parse(storyJson) : storyJson, (k, v) => typeof v === 'string' && v[0] === '^' ? '^' : v), version = hash(shape).toString(36);
let learn = null; // { id, kind, writes } between a "# learn:" line and its "# learned" choice
let places = null; // ids the attached world has in this scene; null: it has not said, so all of them
let tried = null;  // with a world: null until it opens the page for writing, then the list of what was tried
const here = c => !places || places.includes(c.at ?? c.near);
const mine = c => world && (c.decision ? !!c.at && here(c) && !tried : !!(((c.at || c.near) && here(c)) || c.away || c.learned)); // choices the world takes by itself
const getVariable = n => { try { return story.variablesState.$(n); } catch { return undefined; } };
function setVariable(n, v) { story.variablesState.$(n, v); if (mode !== 'title') save(); }
const gate = () => paused ? new Promise(r => { const old = release; release = () => { old?.(); r(); }; }) : null;
const state = () => ({ mode, busy: !!act, paused, scene, waiting: mode === 'choices' && !act ? (offered.length ? (offered.every(mine) ? (learn && offered.some(c => c.learned) ? 'learn' : 'world') : offered.some(mine) ? 'both' : 'player') : null) : null, wantsInput: !paused && (!!act || mode === 'title' || mode === 'text' || (mode === 'choices' && offered.some(c => !mine(c)))) });
// Announced once things have come to rest, never twice the same.
let api = null, ticking = false; const changed = () => { if (ticking) return; ticking = true; queueMicrotask(() => { ticking = false; const s = state(), k = JSON.stringify(s) + offered.map(c => c.t); root.classList.toggle('shut', s.waiting === 'world' || s.waiting === 'learn'); // she is walking, so the book is shut
   if (k !== told) { told = k; emit('state', s); } }); };
const prefs = { size: 1, muted: false, volume: 8 / 11, single: false, printed: false, count: false, still: false, ...store.readPrefs() };

let story, log = [], pending = null, after = [], scene = null, lastPick = null;
let act = null;      // what is happening now: { skip() }. While set, an advance goes to it.
let run = 0;         // bumped on restart/import so that old async work stops
let mode = 'title';  // title | text | choices | end

const snapshot = () => ({ v: 2, sv: version, ink: story.state.ToJson(), log, pending, after, scene, music: score.cueId, memory: score.memory, dry: score.dry, world: worldState, learn, chapter, ledger, deciding, trying, prefs: { ...prefs } });
const save = () => { score.setVoices(voicesFrom(getVariable, scoreVoices)); store.writeSave(snapshot()); emit('save'); };
// The way on: an arrow, or, when a dance is next, "stand by" and a ruled line. The press after that is the go.
const cue = on => { const b = $('cue'), sb = on && after[0]?.name === 'dance'; b.hidden = !on; b.classList.toggle('standby', !!sb); if (on) { b.innerHTML = sb ? `<span>${TEXT.standby}</span>${pen('rule')}` : pen('arrow'); b.setAttribute('aria-label', sb ? 'Stand by. Press to start the dance' : 'Next line'); } changed(); };

function newStory() {
  const s = new Story(storyJson);
  s.onError = (m, type) => { console[type === 1 ? 'warn' : 'error']('ink:', m); if (type !== 1) view.notice(TEXT.broken, 60000); };
  return s;
}

// ---- playing ---------------------------------------------------------------
const during = async (promise, skip) => { const mine = { skip }; act = mine; changed(); await promise; if (paused) await gate(); if (act === mine) act = null; };

async function next() {
  if (act || paused) return;
  cue(false); mode = 'text'; const me = run;
  act = { skip() {} };
  try {
    if (after.length) { await performAfter(me); if (me !== run) return; }
    while (me === run) {
      if (!story.canContinue) { act = null; return settle(); }
      const text = story.Continue().trim(), tags = story.currentTags.map(parseTag);
      if (!text && !tags.length) continue;
      pending = { text, tags }; save();
      if (await perform(me)) break;
    }
  } catch (e) { console.error(e); view.notice(TEXT.broken, 60000); act = null; return; }
  if (me !== run) return;
  act = null; settle();
}

// Performs the pending line; true if it put words on the page.
const decisions = () => Object.fromEntries(Object.keys(SECTIONS).map(k => [k, getVariable(k)]));
const add = e => { if (e.k === 'v') e.h = +getVariable(HEED[e.who]) || 0; log.push(e); return view.place(e); };
// The section a decision was about is whichever decision variable the script has just changed.
function record() {
  if (!deciding) return; const { how, before, t, voice } = deciding, now = decisions(), section = Object.keys(now).find(k => now[k] !== before[k] && ['restore', 'leave', 'remake'].includes(now[k])) || deciding.section, kind = now[section] || how; deciding = null;
  const was = section ? [...(ledger[section] || [])] : []; if (section) (ledger[section] ??= []).push(kind);
  add({ k: 'dec', t, voice, section, how: kind, was }); emit('decision', { section, how: kind, was, text: t, voice });
}
async function perform(me) {
  let { text, tags } = pending; record();
  if (lastPick) { // a choice without [brackets] echoes itself; show it once
    if (text === lastPick.t) text = '';
    else if (text.startsWith(lastPick.t)) { log.pop(); if (!lastPick.quiet) { view.lastNode.remove(); view.last = null; } }
    lastPick = null;
  }
  for (const { name, value } of tags) { emit('tag', { name, value, text }); if (['pace', 'hold', 'move', 'try', 'tide', 'light'].includes(name)) emit(name, parseArgs(value)); }
  trying = tags.find(t => t.name === 'try')?.value.replace(/-/g, '_') || trying; const lesson = tags.find(t => t.name === 'learn'); if (lesson) learn = parseArgs(lesson.value);
  const sc = tags.find(t => t.name === 'scene');
  if (sc && sc.value !== scene) { scene = sc.value; add({ k: 'sc', id: scene }); view.scene(scene); emit('scene', { id: scene }); }
  for (const { name, value } of tags) {
    if (name === 'music') { value === 'off' ? score.silence() : score.cue(value); emit('music', { id: value }); }
    else if (name === 'chapter') { chapter = value; emit('chapter', { title: value }); add({ k: 'ch', t: value }); save(); await press(); }
    else if (name === 'object') { add({ k: 'o', id: value }); emit('object', { id: value }); }
    if (me !== run) return true;
  }
  if (text) { const line = parseLine(text); emit('line', { kind: { n: 'narration', s: 'speech', v: 'voice' }[line.k], who: line.who, text: line.t, tags }); const r = view.reveal(add(line)); await during(r.done, r.skip); if (me !== run) return true; }
  after = tags.filter(t => t.name === 'beat' || t.name === 'dance');
  pending = null; save(); if (lesson) emit('learn', { ...learn });
  if (!text && after.length) { await performAfter(me, false); return false; }
  return !!text;
}

// A beat or a dance on a line comes after that line, on the next advance: "a held pause before the next line".
// They stay in the save until they are over, so leaving in the middle of a dance returns you to just before it.
async function performAfter(me, pressed = true) {
  while (after.length) {
    const { name, value } = after[0];
    if (name === 'beat') { const { node } = view.place({ k: 'b' }); emit('beat'); await beat(node); }
    else { if (!pressed) await press(); if (me !== run) return; const d = parseDance(value); await dance(d); if (me !== run) return; add({ k: 'd', ...d }); }
    if (me !== run) return;
    if (name === 'beat') log.push({ k: 'b' });
    pressed = false; after.shift(); save();
  }
}
const press = async () => { let go; cue(true); await during(new Promise(ok => go = ok), () => go()); cue(false); };

const readChoices = () => story.currentChoices.map(c => { const tags = (c.tags || []).map(parseTag), of = n => tags.find(t => t.name === n)?.value; return { i: c.index, t: c.text.trim(), voice: of('voice'), heed: +getVariable(HEED[of('voice')]) || 0, at: of('at'), near: of('near'), do: of('do') || (of('at') ? 'touch' : undefined), away: tags.some(t => t.name === 'away'), learned: tags.some(t => t.name === 'learned'), decision: tags.some(t => t.name === 'decision'), section: of('decision'), tags }; });
let offeredAt = 0;
function settle() {
  offered = []; record();
  if (after.length || story.canContinue) { mode = 'text'; cue(true); return; }
  offered = readChoices();
  if (!offered.length) { mode = 'end'; if (!$('choices').childElementCount) $('choices').append(el('p', 'theend', TEXT.end)); emit('end'); changed(); return; }
  mode = 'choices'; offeredAt = performance.now(); offer(); emit('choices', { choices: listChoices() }); changed();
}
// Choices the attached world acts out are not buttons here; they are only mentioned.
// Without a world, a lesson is two quiet ways of going on: until it is certain, or not quite.
const inText = c => c.learned && learn?.writes ? [{ ...c, t: TEXT.stay, sure: 1 }, { ...c, t: TEXT.nearly, sure: .5 }] : [c];
function offer() {
  const list = offered.filter(c => !mine(c)).flatMap(inText), take = (c, how) => { if (performance.now() - offeredAt > 350) pick(c, how); }; // 350: a stray extra click on the line before
  if (!list.length) return view.clearChoices();
  if (list.some(c => c.decision)) { // "# decision: laying_out" names the section; otherwise the chapter's title does
    const section = list.find(c => c.section)?.section || trying || Object.keys(SECTIONS).find(k => SECTIONS[k].title === chapter); return view.decision(list, { section, was: ledger[section] || [], single: () => prefs.single, tried, opinions: world ? null : how => remarks(how, 'try').map(parseLine) }, take); }
  if (view.choices(list, take)) { const k = log.findLastIndex(e => ['n', 's', 'v', 'c', 'dec'].includes(e.k) && !e.quiet); if (k >= 0) log.splice(k, 0, { k: 'pb' }); }
}

const remarks = (what, how) => { const f = `bark_${(scene || '').replace(/-/g, '_')}`; if (mode === 'title' || !story.HasFunction(f)) return []; try { return (story.EvaluateFunction(f, [what, how], true).output || '').split('\n').map(l => l.trim()).filter(Boolean); } catch (e) { console.error(e); return []; } };
function pick(c, how) {
  if (c.sure != null) setSure(c.sure); if (c.learned) learn = null;
  const nth = offered.indexOf(c), before = decisions(); tried = null; story.ChooseChoiceIndex(c.i); offered = []; view.endDecision(); view.clearChoices();
  const e = { k: 'c', t: c.t, voice: c.voice }; if (mine(c)) e.quiet = true; // she walked there; no need to write it down
  if (c.decision) deciding = { how: how || howOf(c.t, nth), before, t: c.t, voice: c.voice, section: c.section || trying }; else add(e);
  lastPick = c.decision ? { t: c.t, quiet: true } : e; save(); mode = 'text'; if (!world || document.activeElement !== document.body) $('book').focus({ preventScroll: true });
  emit('chosen', { index: c.i, text: c.t, at: c.at, near: c.near, voice: c.voice });
  act = { skip() {} }; changed(); const me = run; setTimeout(async () => { await gate(); if (me !== run) return; act = null; next(); }, reduced.matches || e.quiet ? 0 : 240);
}

async function beat(node) { // the pause mark is there for as long as the pause is
  let go; const t0 = performance.now(); await during(Promise.race([wait(1800), new Promise(ok => go = ok)]), () => { if (performance.now() - t0 > 700) go(); });
}

// Nothing here fades: the press is the go, and the stage is there on the next frame.
async function dance(d) {
  const s = $('stage'), hint = $('stagehint'), was = document.activeElement; s.hidden = false; root.classList.add('dancing'); hint.textContent = ''; $('counts').textContent = '';
  let asked = false, over = false; emit('dance', { ...d, with: o => Object.assign(d, o) }); // a world can add place, at, paint: the renderer's words for taking over from her
  score.danceStart({ id: d.id, memory: d.memory, from: d.from, to: d.to });
  const slow = [setTimeout(() => { if (stage.waiting) hint.textContent = TEXT.loading; }, 300), setTimeout(() => { if (stage.waiting) hint.textContent = TEXT.fuse; }, 5000)]; stage.onready = () => { hint.textContent = ''; };
  const played = Promise.resolve(stage.play({ ...d, clock: score.clock(() => paused) })); countAlong(d, () => over);
  await during(played, () => { if (asked) { stage.stop(); return; } asked = true; hint.textContent = 'press again to leave'; setTimeout(() => { asked = false; if (hint.textContent === 'press again to leave') hint.textContent = ''; }, 3200); });
  over = true; slow.forEach(clearTimeout); score.danceEnd(); emit('danceend', { id: d.id }); root.classList.remove('dancing'); s.hidden = true; if (was?.isConnected) was.focus?.({ preventScroll: true });
}
// The count, pencilled along the foot of the picture from the score's own clock. Where memory is poor, figures are missing.
function countAlong(d, over) {
  const key = Object.keys(SECTIONS).sort((a, b) => SECTIONS[b].dance.length - SECTIONS[a].dance.length).find(k => d.id.startsWith(SECTIONS[k].dance)), sec = SECTIONS[key], box = $('counts'); if (!sec) return;
  const lost = n => !prefs.count && (hashOf(d.id + n) % 100) / 100 < (d.memory - .15) * 1.1;
  let last = '', put = null; // put: the last number on the page
  const total = sec.phrases?.reduce((a, b) => a + b), label = n => { for (const p of sec.phrases || []) { if (n <= p) return n; n -= p; } return n; };
  const write = n => { const x = label(n), f = el('span', lost(n) ? 'lost' : '', MADE.figures?.[x] ? `<img src="${MADE.figures[x]}" alt="">` : String(x)); if (n > 1 && x === 1) f.classList.add('phrase'); box.append(f); put = n; };
  const tick = () => {
    if (over()) return; requestAnimationFrame(tick); const st = score.state(), at = score.now(); if (!st || !at || at.finished) return;
    let v = sec.solo ? at.solo && { count: at.solo.place, playing: true, key: at.solo.group } : st.voices?.[sec.voice];
    if (v?.playing && total) v = { playing: true, count: Math.floor(at.sinceCue / sec.unit) % total + 1 }; if (!v?.playing || !v.count) return;
    const k = `${v.key ?? ''}:${v.count}`; if (k === last) return; last = k;
    if (put !== null && v.count <= put) { box.replaceChildren(); put = 0; } // the next cycle
    for (let n = put === null ? v.count : put + 1; n <= v.count; n++) write(n); // a slow frame must not lose a number
  };
  requestAnimationFrame(tick);
}

function advance() {
  if (paused) return;
  score.unlock(); rest();
  if (act) return act.skip();
  if (mode === 'title') return begin();
  if (view.lookingBack()) return view.show(view.pages.length - 1, true);
  if (mode === 'choices') { const b = $('choices').querySelector('button'); if (!$('choices').contains(document.activeElement)) b?.focus(); return; }
  if (mode === 'text') next();
}

// ---- starting, resuming -----------------------------------------------------
function clear() { run++; act = null; pending = null; after = []; offered = []; learn = null; places = null; tried = null; chapter = ''; ledger = {}; deciding = null; trying = ''; score.setDry(false); lastPick = null; log = []; scene = null; worldState = null; stage.stop(); score.danceEnd(); score.silence(); view.reset(); view.clearChoices(); cue(false); root.classList.remove('dancing'); $('stage').hidden = true; $('cover').hidden = true; }

// The first ten seconds: a lamp drawn in seven strokes, a shut book, then its title on a strip of tape, then begin.
function title() {
  clear(); mode = 'title'; story = newStory(); changed(); view.scene('~title');
  if (!autoStart) { mode = 'text'; return; }
  const c = $('cover'); c.hidden = false; c.innerHTML = `${lamp()}<div class="shutbook"><div class="strip">${tape()}<h1>${MADE.title?.[0] ? `<img src="${MADE.title[0]}" alt="${TEXT.title}">` : TEXT.title}</h1></div><button type="button">${TEXT.begin}${pen('underline')}</button></div>`;
  const lights = [...c.querySelectorAll('#lamp g path')], glow = [...c.querySelectorAll('#lamp > path')], me = run; // stroke by stroke, then the light, the book, the title, the way in
  for (const [n, at] of [[lights[0], 500], [lights[1], 850], [lights[2], 1150], [lights[3], 1400], ...glow.map(g => [g, 2000]), [c.querySelector('.shutbook'), 2000], [c.querySelector('.strip'), 4600], [c.querySelector('.shutbook button'), 7400]]) if (n && !reduced.matches) { n.classList.add('late'); setTimeout(() => { if (me === run) n.classList.add('up'); }, at); }
  c.querySelector('button').onclick = advance; c.querySelector('button').focus({ preventScroll: true });
}
async function begin() { $('cover').hidden = true; $('book').focus({ preventScroll: true }); next(); }

function resume(s) {
  if (s.sv !== version) throw new Error('older story code');
  const st = newStory(); st.state.LoadJson(s.ink); // throws before anything is lost
  clear(); story = st; log = s.log; pending = s.pending; after = s.after || []; scene = s.scene; worldState = s.world ?? null; learn = s.learn || null; chapter = s.chapter || ''; ledger = s.ledger || {}; deciding = s.deciding || null; trying = s.trying || '';
  if (s.prefs) Object.assign(prefs, s.prefs); applyPrefs();
  score.setDry(s.dry); score.setMemory(s.memory ?? 0); if (s.music) score.cue(s.music);
  view.scene(scene || '~title'); view.quick = true;
  for (const e of log) view.place(e);
  view.quick = false;
  mode = 'text'; $('book').focus({ preventScroll: true });
  if (log.at(-1)?.k === 'c') lastPick = log.at(-1);
  save(); emit('restored', { scene, world: worldState }); if (scene) emit('scene', { id: scene, restored: true });
  if (pending) { act = { skip() {} }; const me = run; perform(me).then(shown => { if (me !== run) return; act = null; shown ? settle() : next(); }); }
  else settle();
}

// ---- the inside front cover ----------------------------------------------------
const menu = $('menu'), line = (id, t) => { $(id).innerHTML = `<span>${t}${pen('underline')}</span>`; };
function dial(id, options, get, set) { // radios, drawn: each option is [value, what is drawn, spoken name]
  const box = $(id); options.forEach(([v, draw, name]) => { const l = el('label', '', `<input type="radio" name="${id}" aria-label="${name}"><span>${draw}${pen('underline')}</span>`); l.firstChild.onchange = () => { set(v); applyPrefs(); keepPrefs(); }; box.append(l); });
  return () => { const k = options.reduce((best, o, i) => typeof o[0] === 'number' ? (Math.abs(o[0] - get()) < Math.abs(options[best][0] - get()) ? i : best) : (o[0] === get() ? i : best), 0); [...box.children].forEach((l, i) => { l.firstChild.checked = i === k; l.classList.toggle('upto', i <= k); }); };
}
const dials = [
  dial('volume', Array.from({ length: 11 }, (_, i) => [(i + 1) / 11, pen('tick', i), `${i + 1} of 11`]), () => prefs.volume, v => { prefs.volume = v; prefs.muted = false; }),
  dial('sound', [[false, 'on', 'on'], [true, 'off', 'off']], () => prefs.muted, v => { prefs.muted = v; }),
  dial('size', [[.88, 'small', 'small'], [1, 'plain', 'plain'], [1.24, 'large', 'large']], () => prefs.size, v => { prefs.size = v; }),
  dial('type', [[false, 'typed', 'typed'], [true, 'printed', 'printed']], () => prefs.printed, v => { prefs.printed = v; }),
  dial('deciding', [[false, 'hold', 'hold and let go'], [true, 'one press', 'one press']], () => prefs.single, v => { prefs.single = v; }),
  dial('count', [[false, 'when sure', 'when it is sure'], [true, 'always', 'always']], () => prefs.count, v => { prefs.count = v; }),
  dial('moving', [[false, 'full', 'full'], [true, 'still', 'still']], () => prefs.still, v => { prefs.still = v; }),
];
let setAs = ''; const setting = () => `${prefs.size}/${prefs.printed}`;
function applyPrefs() {
  root.style.setProperty('--size', prefs.size); root.classList.toggle('printed', prefs.printed); dials.forEach(d => d()); reduced.chosen = prefs.still; root.classList.toggle('still', reduced.matches); emit('prefs', { ...prefs }); $('soundoff').hidden = !prefs.muted; score.setMuted(prefs.muted); score.setVolume(prefs.volume);
  if (setAs && setAs !== setting()) relay(); setAs = setting();
}
const keepPrefs = () => { store.writePrefs(prefs); if (mode !== 'title') { const s = store.readSave(); if (s) store.writeSave({ ...s, prefs: { ...prefs } }); } };
const setPref = (k, v) => { prefs[k] = v; applyPrefs(); keepPrefs(); };
function relay() { // the book is set again: other type, or another size of page
  if (mode === 'title' || act) return; view.quick = true; view.endDecision(); view.clearChoices(); $('foot').remove(); view.reset(); for (const e of log) if (e.k !== 'pb') view.place(e); log = log.filter(e => e.k !== 'pb'); view.quick = false;
  if (mode === 'choices') offer(); else if (mode === 'end') settle();
}
const spokenPlace = () => { const w = sceneFor(scene || '').where; return `${TEXT.kept}${chapter ? `: ${chapter}` : ''}${w ? `, ${w}` : ''}.`; };
function openMenu() {
  const s = mode === 'title' ? null : store.readSave(); $('place').textContent = !store.storageWorks ? TEXT.unkept : s ? spokenPlace() : '';
  $('take').hidden = $('file').hidden = !s; $('code').hidden = true; $('takemsg').textContent = $('loadmsg').textContent = ''; $('incode').value = ''; $('return').hidden = true; $('before').setAttribute('aria-expanded', 'false'); restartRow(false);
  $('running').innerHTML = `<h3>Running order</h3><ol>${Object.entries(SECTIONS).map(([k, x]) => { const l = ledger[k] || []; return `<li>${l.length ? `${written(l.at(-1), k, l.slice(0, -1))}<span class="sr">${x.title}: ${l.at(-1)}</span>` : `<span class="typed">${k === 'inward' ? '' : x.title}</span>`}</li>`; }).join('')}</ol>`;
  menu.showModal(); $('closemenu').focus();
}
function restartRow(asking) {
  const box = $('restartbox'); box.replaceChildren(); const mk = (t, f) => { const b = el('button', '', `<span>${t}${pen('underline')}</span>`); b.type = 'button'; b.onclick = f; box.append(b, ' '); return b; };
  if (!asking) return void mk('Start again from the first page', () => restartRow(true));
  box.append(el('span', 'ask', 'You will lose this place. ')); mk('Start again', () => { store.clearSave(); menu.close(); title(); }); mk('Stay here', () => restartRow(false)).focus();
}
const tapeLabel = (id, t, x = '') => { $(id).innerHTML = `<span>${t}${x}</span>`; };
tapeLabel('menubtn', 'menu', pen('underline')); tapeLabel('soundoff', 'sound', pen('strike')); $('menutitle').textContent = TEXT.title; $('back').innerHTML = $('on').innerHTML = pen('arrow');
for (const [id, t] of [['take', 'Take your place with you'], ['file', 'or keep it in a small file'], ['before', 'I was here before'], ['openfile', 'or open the small file'], ['closemenu', 'Back to the book']]) line(id, t);
$('menubtn').onclick = openMenu; $('closemenu').onclick = () => menu.close(); $('soundoff').onclick = () => { setPref('muted', false); $('book').focus({ preventScroll: true }); };
menu.addEventListener('close', () => { rest(); if (mode === 'title') $('cover').querySelector('button')?.focus(); else $('book').focus({ preventScroll: true }); });
$('take').onclick = async () => { const code = await store.encode(store.readSave()); let ok = false; try { await navigator.clipboard.writeText(code); ok = true; } catch { /* shown below */ }
  if (ok) $('takemsg').textContent = 'You have it. Paste it somewhere that you will find again.'; else { const c = $('code'); c.hidden = false; c.value = code; c.select(); $('takemsg').textContent = 'It would not copy by itself. Copy this and keep it.'; } };
$('file').onclick = async () => { const a = el('a'); a.href = URL.createObjectURL(new Blob([await store.encode(store.readSave())], { type: 'text/plain' })); a.download = 'my place in Marking.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); $('takemsg').textContent = 'It is in your downloads.'; };
$('before').onclick = () => { const r = $('return'); r.hidden = !r.hidden; $('before').setAttribute('aria-expanded', String(!r.hidden)); if (!r.hidden) $('incode').focus(); };
const comeBack = async code => { try { resume(await store.decode(code, version)); menu.close(); store.writePrefs(prefs); } catch (e) { $('incode').value = ''; $('loadmsg').textContent = /code|place/.test(e.message) ? e.message : TEXT.revised; } };
$('incode').onpaste = e => { e.preventDefault(); comeBack(e.clipboardData.getData('text')); }; $('incode').onchange = e => { if (e.target.value.trim()) comeBack(e.target.value); };
$('openfile').onclick = () => $('infile').click(); $('infile').onchange = async e => { const f = e.target.files[0]; if (f) comeBack(await f.text()); e.target.value = ''; };

// ---- left alone ------------------------------------------------------------------
// After twelve seconds one hand holds the edge of something and the other marks: 625 pulses, and then it lets go.
let idleTimer = 0, idleFrame = 0;
function rest() { clearTimeout(idleTimer); cancelAnimationFrame(idleFrame); $('idle').toggleAttribute('hidden', true); if (!gone.signal.aborted) idleTimer = setTimeout(mark, api?.idleAfter ?? 12000); }
function mark() {
  if (reduced.matches || menu.open || document.hidden || mode === 'title' || act || root.classList.contains('shut') || view.page.classList.contains('deciding') || view.lookingBack()) return rest();
  const h = $('idle'); h.toggleAttribute('hidden', false); const t0 = performance.now(); let last = -1; emit('idle');
  const tick = t => { const n = Math.floor((t - t0) / PULSE); if (n !== last) { last = n; h.innerHTML = n < 625 ? hand(solo(Math.max(0, n)).place) : n < 627 ? hand(-1) : ''; if (n >= 627) { h.toggleAttribute('hidden', true); return; } } idleFrame = requestAnimationFrame(tick); }; idleFrame = requestAnimationFrame(tick);
}

// ---- input ----------------------------------------------------------------------
listen(window, 'pointerdown', () => { score.unlock(); rest(); }, { capture: true }); listen(window, 'keydown', () => { score.unlock(); rest(); root.classList.add('keys'); }, { capture: true }); listen(window, 'pointermove', () => root.classList.remove('keys'));
const tabTitle = document.title; listen(document, 'visibilitychange', () => { document.title = document.hidden && mode !== 'title' ? TEXT.kept : tabTitle; });
listen(root, 'click', e => {
  const again = e.target.closest?.('[data-dance]'); if (again) { if (!act && mode !== 'title') dance(JSON.parse(again.dataset.dance)); return; }
  if (e.target.closest?.('#cue')) { advance(); return; } if (e.target.closest?.('#back')) return view.show(view.at - 1, true); if (e.target.closest?.('#on')) return view.show(view.at + 1, true);
  if (menu.open || e.target.closest?.('button, a, input, textarea, dialog, #choices')) return;
  if (e.target.closest?.('#world')) return; // the world's own business
  if (String(getSelection()).length) return; // selecting a line to keep is not asking for the next
  advance();
});
listen(window, 'keydown', e => {
  if (e.defaultPrevented || menu.open || e.metaKey || e.ctrlKey || e.altKey) return;
  const dancing = root.classList.contains('dancing'), inside = e.target.closest?.('button, input, textarea, select, [contenteditable]');
  if (e.key === 'Escape') { e.preventDefault(); return dancing ? stage.stop() : openMenu(); }
  if (paused) return;
  if (e.key === ' ' || e.key === 'Enter') {
    if (inside && !dancing) { if (e.repeat) e.preventDefault(); return; }
    if (!state().wantsInput) return; // nothing to say: the key belongs to the world
    e.preventDefault(); if (!e.repeat) advance(); return;
  }
  if (!root.classList.contains('shut') && mode !== 'title' && ['ArrowLeft', 'PageUp', 'ArrowRight', 'PageDown'].includes(e.key) && !(inside && $('choices').classList.contains('three'))) { e.preventDefault(); return view.show(view.at + (/Left|Up/.test(e.key) ? -1 : 1), true); }
  if (e.key.toLowerCase() === 'm' && !inside && !world) return setPref('muted', !prefs.muted);
  if (mode === 'choices') {
    const bs = [...$('choices').querySelectorAll('button')], i = bs.indexOf(document.activeElement);
    if (/^[1-9]$/.test(e.key)) { const b = $('choices').querySelectorAll('button')[e.key - 1]; if (b) { b.focus(); if (!b.classList.contains('panel')) b.click(); } }
    else if (bs.length && /^Arrow/.test(e.key) && (!world || !root.classList.contains('shut'))) { if (view.lookingBack()) return; e.preventDefault(); const b = i < 0 ? bs[0] : bs[(i + (/Down|Right/.test(e.key) ? 1 : -1) + bs.length) % bs.length]; b.focus(); }
  }
});
let size = '', sizing; const sized = new ResizeObserver(([{ contentRect: b }]) => { const k = `${b.width | 0}x${b.height | 0}`; if (!b.width || k === size) return; if (root.dataset.layout !== 'page' && view.page.classList.contains('deciding')) return; const first = !size; size = k; if (!first) { clearTimeout(sizing); sizing = setTimeout(relay, 160); } }); sized.observe($('desk'));

// ---- driving it from outside -------------------------------------------------------
const listChoices = () => mode === 'choices' ? offered.map(c => ({ index: c.i, text: c.t, at: c.at, near: c.near, do: c.do, away: c.away, learned: c.learned, voice: c.voice, decision: c.decision, tags: c.tags.map(t => t.value ? `${t.name}: ${t.value}` : t.name) })) : [];
const setSure = v => { const now = +getVariable(learn.writes) || 0; setVariable(learn.writes, Math.max(now, Math.min(1, v, learn.most ?? 1))); }; // certainty only ever goes up
function learned(v) { // ends a lesson: v is 0..1, or null if she let it go by
  const c = mode === 'choices' && !act && !paused && offered.find(c => c.learned); if (!c) return false;
  if (v != null && learn?.writes) setSure(v); pick(c); return true;
}
function choose(what) { // index, { at }, { near }, or { tag: 'name: value' }
  if (mode !== 'choices' || act || paused) return false;
  const c = typeof what === 'number' ? offered.find(c => c.i === what) : what?.at !== undefined ? offered.find(c => c.at === what.at) : what?.near !== undefined ? offered.find(c => c.near === what.near) : what?.tag ? offered.find(c => listChoices().find(l => l.index === c.i).tags.includes(what.tag)) : null;
  if (!c) return false; pick(c); return true;
}
let saying = Promise.resolve();
const idle = async () => { while (act || paused) { await wait(60); if (gone.signal.aborted) return; } };
function say(line, { keep = true } = {}) { // 'KNEE: Slower.' said over whatever is happening, without touching the story
  const job = async () => {
    await idle(); if (gone.signal.aborted) return; const e = { ...parseLine(line), x: 1 }, detail = { kind: { n: 'narration', s: 'speech', v: 'voice' }[e.k], who: e.who, text: e.t };
    if (root.classList.contains('shut')) { if (keep) add(e); emit('aside', detail); } // the book is shut: the world letters it beside her, and it is in the book later
    else { const had = mode, r = view.reveal(keep ? add(e) : view.place(e)); emit('line', { ...detail, tags: [], said: true }); await during(r.done, r.skip); if (had === 'choices') changed(); }
    if (keep && mode !== 'title') save();
  };
  return (saying = saying.then(job, job));
}
api = { idleAfter: 12000,
  on, state, choices: listChoices, choose, learned, setVariable, getVariable, version, get lesson() { return learn; }, get prefs() { return { ...prefs, still: reduced.matches }; }, advance, say,
  start() { if (mode === 'title') { begin(); } else if (mode === 'text' && !act) next(); },
  pause() { if (paused) return; paused = true; root.classList.add('paused'); changed(); },
  resume() { if (!paused) return; paused = false; root.classList.remove('paused'); const f = release; release = null; f?.(); changed(); },
  setLayout(l) { root.dataset.layout = l; $('world').hidden = !world && l === 'page'; },
  setWorld(b) { world = b; $('world').hidden = !b && root.dataset.layout === 'page'; if (mode === 'choices' && !act) offer(); changed(); },
  setPlaces(ids) { places = ids; if (mode === 'choices' && !act) offer(); changed(); },
  openDecision(what = []) { if (mode !== 'choices' || act || !offered.some(c => c.decision)) return false; tried = what; offer(); changed(); return true; },
  // Passing remarks: the Ink function bark_<scene>(what, how). Returns false if there is none or it had nothing to say.
  bark(what, how = 'near', o = {}) { const ls = remarks(what, how); ls.forEach(l => say(l, o)); return ls.length > 0; },
  setWorldState(o) { worldState = o; if (mode !== 'title') save(); }, get worldState() { return worldState; },
  get worldElement() { return $('world'); }, get element() { return root; }, get story() { return story; }, get score() { return score; }, get stage() { return stage; },
  exportCode: () => store.encode(JSON.parse(JSON.stringify(snapshot()))), importCode: async c => resume(await store.decode(c, version)), restart() { store.clearSave(); title(); }, openMenu,
  destroy() { clear(); clearTimeout(idleTimer); cancelAnimationFrame(idleFrame); gone.abort(); sized.disconnect(); root.remove(); },
};
$('world').hidden = !world && layout === 'page';
applyPrefs(); setTimeout(() => stage.prepare?.(), 200);
queueMicrotask(() => { // so that a runtime can attach its listeners first
  const saved = store.readSave();
  if (saved) { try { resume(saved); } catch (e) { console.info('save not opened:', e.message); store.setAside(); store.clearSave(); title(); view.notice(TEXT.revised, 30000); } } else title();
});
return api;
}
