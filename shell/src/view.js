// The book: Pell's prompt book, open. The script is typed on the right-hand page; everything from inside Berit
// is written by hand on the left, and only a voice crosses the fold.
import { VOICES, VOICE_SPARES, SECTIONS, TEXT } from './config.js';
import { html, hash } from './parse.js';
import { paint, sceneFor } from './paint.js';
import { pen, paper, MADE, inkGrain } from './craft.js';
import { decisionDrawing, turning } from './drawings.js';

let root = null; // one shell to a page
export const setRoot = r => { root = r; };
export const $ = id => root.querySelector('#' + id);
const system = matchMedia('(prefers-reduced-motion: reduce)'); export const reduced = { chosen: false, get matches() { return this.chosen || system.matches; } };
export const wait = ms => new Promise(r => setTimeout(r, ms));
export const el = (tag, cls, inner) => { const e = document.createElement(tag); if (cls) e.className = cls; if (inner != null) e.innerHTML = inner; return e; };

export function voice(name) { const v = VOICES[name] || VOICE_SPARES[hash(name) % VOICE_SPARES.length]; return { ...v, faces: MADE.hands?.[name] || [v.face] }; } // a letter missing from a real alphabet falls back to the stand-in
const titleCase = n => n.toLowerCase().replace(/(^|\s)\p{L}/gu, c => c.toUpperCase());
function dress(node, v, heed = 0) {
  const s = node.style, h = Math.min(6, heed) / 6; // followed often: larger, and nearer the fold
  s.setProperty('--vc', v.color); s.setProperty('--hand', [...v.faces, v.face].map(f => `'${f}'`).join()); s.setProperty('--vs', (v.size * (1 + h * .16)).toFixed(3)); s.setProperty('--vl', v.lead); s.setProperty('--from', (v.from + (.8 - v.from) * h * .5).toFixed(3)); s.setProperty('--tilt', v.tilt + 'deg'); s.setProperty('--press', v.press + 'em'); if (v.caps) node.classList.add('caps');
}
// Words are wrapped so that they can arrive one at a time. With several cuts of a hand, the same letter takes
// the next cut each time it comes round, so no two in a line are alike.
function words(text, v) {
  const box = el('span', '', html(text)), walk = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), texts = [], seen = {}; while (walk.nextNode()) texts.push(walk.currentNode);
  for (const t of texts) { const f = document.createDocumentFragment(); for (const w of t.data.split(/(\s+)/)) { if (!w) continue; if (/^\s+$/.test(w)) { f.append(w); continue; } const s = el('span', 'w');
    if (v?.faces.length > 1) { s.append(el('span', 'sr', html(w)), ...[...w].map(ch => { const c = el('span', ''), k = ch.toLowerCase(); seen[k] = (seen[k] ?? -1) + 1; c.textContent = ch; c.setAttribute('aria-hidden', 'true'); c.style.fontFamily = `'${v.faces[seen[k] % v.faces.length]}', '${v.face}'`; return c; })); } else s.textContent = w; f.append(s); } t.replaceWith(f); }
  return box.innerHTML;
}

// What a decision looks like once it is in the book. was: earlier decisions about the same section, rubbed out badly.
export function written(how, section, was = []) {
  const s = SECTIONS[section] || { title: 'the piece', length: '' }, old = was.map(h => `<span class="rubbed" aria-hidden="true">${written(h, section)}</span>`).join('');
  const now = how === 'restore' ? `<span class="typed">${s.title}</span><span class="over">${s.title}</span>` : how === 'leave' ? `<span class="gap">${pen('bracket')}<span class="over">${s.length}</span>${pen('bracket', 0, 'close')}</span>` : `<span class="typed struck">${s.title}${pen('strike')}</span><span class="over above">${s.title}</span>`;
  return `<span class="written ${how}">${old}<span class="mark">${now}</span></span>`;
}
export const howOf = (text, i = 0) => /^\W*restor/i.test(text) ? 'restore' : /^\W*leav/i.test(text) ? 'leave' : /^\W*remak/i.test(text) ? 'remake' : ['restore', 'leave', 'remake'][i % 3];

export class View {
  constructor() { inkGrain(root); this.script = $('script'); this.foot = $('foot'); this.marks = {}; this.reset(); }
  reset() { this.reserve = null; this.script.replaceChildren(); this.pages = []; this.sceneOf = ''; this.last = null; this.lastNode = null; this.gap = false; this.newPage(); }
  nth(name) { return this.marks[name] = (this.marks[name] ?? -1) + 1; }

  // ---- pages ----
  get page() { return this.pages.at(-1); }
  newPage(kind = '') {
    const sc = sceneFor(this.sceneOf), p = el('section', 'spread ' + kind, '<div class="flow"></div>'); p.flow = p.firstChild; p.style.setProperty('--paper', paper(sc.paper, sc.stock)); p.style.setProperty('--leaf', paper(sc.paper, sc.stock));
    this.script.append(p); this.pages.push(p); p.append(el('span', 'folio', String(this.pages.length))); p.flow.append(this.foot); this.last = null; this.marks = {}; this.show(this.pages.length - 1); return p;
  }
  show(i, turn = false) {
    i = Math.max(0, Math.min(this.pages.length - 1, i)); if (turn && i !== this.at && !reduced.matches && !this.quick) { const t = $('turning'); t.innerHTML = turning; t.hidden = false; t.classList.toggle('back', i < this.at); setTimeout(() => t.hidden = true, 90); }
    this.at = i; this.pages.forEach((p, k) => p.hidden = k !== i); $('back').hidden = i === 0; $('on').hidden = i === this.pages.length - 1;
  }
  lookingBack() { return this.at !== this.pages.length - 1; }
  full() { const f = this.page.flow; return Math.max(...[...f.children].slice(-4).map(c => c.offsetTop + c.offsetHeight)) > f.clientHeight - ($('choices').childElementCount ? -2 : this.reserve ??= parseFloat(getComputedStyle(f).fontSize) * 2.9); } // there is always room left for the way on
  empty() { return this.page.flow.childElementCount < 2; }
  put(node) { // sets a line; a line that will not go on the page starts the next one
    this.page.flow.insertBefore(node, this.foot); this.space();
    if (this.full() && this.page.flow.firstElementChild !== node) { node.remove(); this.newPage(); this.show(this.pages.length - 1, true); this.page.flow.insertBefore(node, this.foot); }
    this.space();
    this.script.querySelector('.now')?.classList.remove('now'); node.classList.add('now'); this.lastNode = node;
  }

  // Puts one transcript entry on the page. Live play and coming back both go through here.
  place(e) {
    if (e.quiet) { this.gap = true; return null; }
    if (e.k === 'o') { const m = MADE.objects?.[e.id]; this.gap = true; if (m) this.put(el('p', 'sketch', `<img src="${m}" alt="">`)); return null; }
    if (e.k === 'pb') { if (!this.empty()) this.newPage(); return null; }
    if (e.k === 'sc') { this.sceneOf = e.id; if (this.empty()) { this.script.lastChild.remove(); this.pages.pop(); } this.newPage(); return null; }
    if (e.k === 'ch') { if (this.empty()) { this.script.lastChild.remove(); this.pages.pop(); } this.newPage('heading'); const n = el('h2', 'chapter', `<span class="t">${html(e.t)}</span>${pen('underline')}`); this.put(n); this.gap = false; return { node: n, e }; }
    if (this.page.classList.contains('heading')) this.newPage();
    let node, body; const run = !this.gap && this.last?.k === e.k && this.last.who === e.who;
    if (e.k === 'b') node = el('p', 'held', pen('hold', this.nth('hold')));
    else if (e.k === 'd') { node = el('p', 'danced'); const b = el('button', '', `<span>watch again${pen('underline')}</span>`); b.type = 'button'; b.dataset.dance = JSON.stringify(e); node.append(b); }
    else if (e.k === 'dec') { node = el('p', 'decided', written(e.how, e.section, e.was)); body = el('span', 't', words(e.t)); node.append(body); }
    else if (e.k === 'c') { node = el('p', 'chosen', pen('tick', this.nth('tick'))); body = el('span', 't', words(e.t)); node.append(body); if (e.voice) { const v = voice(e.voice), u = el('span', 'urge', html(titleCase(e.voice))); dress(u, v); node.append(u); } }
    else if (e.k === 'v') {
      const v = voice(e.who); node = el('p', 'voice' + (run ? ' run' : '')); dress(node, v, e.h); node.dataset.who = e.who; if (v.ruled) node.classList.add('ruled');
      node.append(el('span', 'who' + (run ? ' sr' : ''), html(titleCase(e.who)))); node.append(' '); body = el('span', 't', words(e.t, v)); node.append(body); if (v.ruled) node.insertAdjacentHTML('beforeend', pen('rule'));
    } else { node = el('p', (e.k === 's' ? 'speech' : 'narration') + (run ? ' run' : '')); if (e.k === 's') node.append(el('span', 'who' + (run ? ' sr' : ''), html(e.who)), ' '); body = el('span', 't', words(e.t)); node.append(body); }
    if ((e.k === 'n' || e.k === 's') && !e.x) this.asked = e.k === 's' ? `${e.who.toUpperCase()}. ${e.t}` : e.t; // what a decision is an answer to
    if (this.gap) { node.classList.add('gapped'); this.gap = false; }
    this.put(node); if (this.page.flow.firstElementChild === node) node.querySelector('.who')?.classList.remove('sr'); // a page always says who is speaking
    this.last = e; return { node, body, e };
  }

  // Words arrive one after another, by a cut, the way they are struck or written. Can be skipped.
  reveal({ node, body, e }) {
    if (!body || reduced.matches) return { done: wait(40), skip() {} };
    const ws = [...body.querySelectorAll('.w')], pace = e.k === 'v' ? voice(e.who).pace : Math.min(38, 1100 / ws.length); let at = 0;
    ws.forEach(w => { w.style.animationDelay = `${at | 0}ms`; at += pace * (/[.,;:?!]$/.test(w.textContent) ? 2.400 : 1); }); // the hand stops at a stop
    node.classList.add('arriving'); let finish; const done = new Promise(r => finish = r), end = () => { clearTimeout(timer); node.classList.remove('arriving'); ws.forEach(w => w.style.animationDelay = ''); finish(); }, timer = setTimeout(end, at + 60);
    return { done, skip: end };
  }

  scene(id) { if (id === this.sceneId) return; this.sceneId = id; paint($('ground').firstChild, id); root.dataset.scene = id; }

  // Choices are numbered in Pell's pencil; the voice that wants one has written its name across from it.
  // Returns true if the line above had to move to a new page with them.
  choices(list, pick) {
    this.clearChoices(); const box = $('choices');
    list.forEach((c, i) => {
      const b = el('button', 'choice', `<span class="num">${pen('ring', i)}<span>${i + 1}</span></span><span class="t">${html(c.t)}${pen('underline', i)}</span>`); b.type = 'button';
      if (c.voice) { const v = voice(c.voice), u = el('span', 'urge', html(titleCase(c.voice)) + pen('underline', i)); dress(u, v, c.heed); b.append(u); }
      b.onclick = () => pick(c); box.append(b);
    });
    this.space();
    if (this.full() && this.page.flow.childElementCount > 2) { // the choices take the last words said with them to the next page
      const all = [...this.page.flow.children].filter(n => n !== this.foot && n !== this.spacer), i = all.findLastIndex(n => !n.matches('.held, .danced')), go = all.slice(Math.max(0, i)); if (!go.length || go.length === all.length) return false; this.newPage(); go.forEach(n => this.page.flow.insertBefore(n, this.foot)); this.space(); go[0].querySelector('.who')?.classList.remove('sr'); this.show(this.pages.length - 1, true); return true; }
    return false;
  }

  // Three equal panels across both pages. Holding writes it in; letting go leaves the line half drawn.
  decision(list, { section, was, single, tried, opinions }, pick) {
    this.clearChoices(); const line = this.asked || '', p = this.newPage('deciding'), box = $('choices'); this.show(this.pages.length - 1, true); box.className = 'three'; box.setAttribute('aria-label', line);
    p.flow.insertBefore(el('p', 'asked', html(line)), this.foot);
    list.forEach((c, i) => {
      const how = howOf(c.t, i), m = /^(.{3,28}?)[.!?]\s+(.+)$/s.exec(c.t) || [0, c.t, ''], b = el('button', 'panel', `<span class="drawing">${decisionDrawing(how, section)}</span><span class="word">${html(m[1])}</span><span class="as">${html(m[2])}</span><span class="writing">${written(how, section, was)}</span>`); b.type = 'button'; b.dataset.how = how; if (tried?.length && !tried.includes(c.at)) b.classList.add('untried');
      // Walking about, she has heard what each voice thinks where its act is. Without a set it is written under the drawing.
      const said = opinions?.(how) || []; for (const o of said) { const v = voice(o.who), u = el('span', 'opinion', `<span class="who">${html(titleCase(o.who))}:</span> ${html(o.t)}`); dress(u, v); b.append(u); }
      if (c.voice && !said.length) { const u = el('span', 'urge', html(titleCase(c.voice))); dress(u, voice(c.voice), c.heed); b.append(u); }
      let done = 0, from = 0, raf = 0; const mark = b.querySelector('.writing > .written > .mark'), draw = () => mark.style.setProperty('--done', done.toFixed(3)); draw();
      const tick = t => { const now = done + (t - from) / 2000; from = t; done = Math.min(1, now); draw(); if (done >= 1) { stop(); pick(c, how); } else raf = requestAnimationFrame(tick); };
      const start = () => { if (raf) return; if (single()) { done = 1; draw(); return pick(c, how); } b.classList.add('writing-in'); from = performance.now(); raf = requestAnimationFrame(tick); };
      const stop = () => { cancelAnimationFrame(raf); raf = 0; b.classList.remove('writing-in'); };
      b.addEventListener('pointerdown', e => { if (e.button) return; try { b.setPointerCapture(e.pointerId); } catch { /* synthetic */ } start(); }); for (const t of ['pointerup', 'pointercancel', 'blur']) b.addEventListener(t, stop);
      b.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); if (!e.repeat) start(); } }); b.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); stop(); } });
      b.addEventListener('contextmenu', e => e.preventDefault()); b.addEventListener('click', e => { if (e.detail === 0 && !raf && done < 1 && e.isTrusted && !b.matches(':focus-visible')) { done = 1; draw(); pick(c, how); } }); // a screen reader's click has no hold in it
      box.append(b);
    });
    box.append(el('p', 'how', single() ? TEXT.press : TEXT.hold));
  }
  space() { this.spacer?.remove(); if (this.foot.previousElementSibling?.matches('.voice, .held, .danced') && $('choices').querySelector('.choice .urge')) this.page.flow.insertBefore(this.spacer = el('i', 'spacer'), this.foot); } // so that a name is not written over the line before
  clearChoices() { this.spacer?.remove(); const b = $('choices'); b.replaceChildren(); b.className = ''; b.setAttribute('aria-label', 'Choices'); }
  endDecision() { const p = this.page; if (!p.classList.contains('deciding')) return; this.clearChoices(); this.foot.remove(); p.remove(); this.pages.pop(); if (!this.pages.length) this.newPage(); else { this.page.flow.append(this.foot); this.show(this.pages.length - 1); } this.last = null; }
  notice(t, ms = 9000) { const n = $('notice'); n.textContent = t || ''; n.hidden = !t; clearTimeout(this.nt); if (t) this.nt = setTimeout(() => n.hidden = true, ms); }
}
