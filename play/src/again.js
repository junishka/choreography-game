// "Watch the dance again", on a chapter's closing card (the first player, 30 December: she wants to see the dance again).
//   offerAgain(w, card, before, A)   puts the button on the card, in front of the button `before`. In closing2() and closing3(); a chapter four gives its own in the same way
//   A: { id: the dance as the story names it, memory, dress(w): what is put on and lit first, and its music kept ready for when they are in their places, stands(w): where each of them begins, from what the dance has laid out: [[body, { x, z, face }], ...], at: the place it is danced in, when the card may lie somewhere else: they are taken there behind the first held picture and home again behind the last, held(w): what is still being danced under the card, end(w, held): the dance let go of, and that taken up again }
// Behind a held picture everybody is put where the showing begins, with nothing to press, and it is the showing itself: the same dance, music and near view. When it is over the picture is held again, everybody is back where the chapter left them, and the card is there as it was.
// Nothing of it is saved (w.again: main.js) and the story hears nothing. M or Esc ends it as M does the first time: they stop dancing and walk to the end of it
import { HOW } from './how.js';
const stance = b => ({ x: b.x, z: b.z, heading: b.heading, face: b.face, want: { ...b.want }, look: b.look }), stand = (b, s) => { b.clip = b.clip3 = null; b.place(s.x, s.z, s.heading); b.face = s.face; b.look = s.look; for (const k in s.want) b.want[k] = b[k] = s.want[k]; };

export function offerAgain(w, card, before, A) {
  const b = document.createElement('button'); b.textContent = 'Watch the dance again'; b.style.marginRight = '8px'; b.onclick = () => { if (!w.again) play(w, card, A); }; card.insertBefore(b, before);
}

function play(w, card, A) {
  const people = Object.entries(w.people || {}).map(([n, P]) => [n, stance(P.b), P.gone, P.hold]), me = stance(w.b), shown = JSON.stringify(w.shown || {}), music = w.sound.now(), held = A.held?.(w), home = A.at && A.at !== w.set.id && { id: w.set.id, people: w.people, coat: w.coat, seen: w.seen, prints: w.prints }, go = id => { w.go(id); w.edge = 1; };
  w.again = 1; w.zones = () => {}; /* and nothing in her says anything about where she stands: that would be the story's */ card.hidden = true; w.said = null; w.next = ''; for (const k in w.keys) w.keys[k] = false; w.path = null;
  const slip = document.createElement('div'); slip.id = 'again'; slip.setAttribute('role', 'status'); slip.textContent = HOW.watch + ' M ends it.'; slip.style.cssText = "grid-area: 1 / 1; align-self: start; justify-self: center; z-index: 1; margin-top: 16px; padding: 9px 16px 7px; background: #ece2c6; border: 1.5px solid #3b2f26; font: 17px/1.4 'Special Elite', monospace; pointer-events: none;"; card.parentNode.append(slip);
  let on = 0, over = 0; const skip = () => { if (on && w.finale) w.finale.t = w.finale.len; };
  const key = e => { const k = e.key.toLowerCase(); if (e.metaKey || e.ctrlKey || e.altKey || k === 'tab') return; e.stopImmediatePropagation(); e.preventDefault(); if (!e.repeat && (k === 'm' || k === 'escape')) skip(); }, touch = e => { if (e.target === w.cv) { e.stopImmediatePropagation(); e.preventDefault(); } };
  addEventListener('keydown', key, true); addEventListener('pointerdown', touch, true);
  w.cut(() => {
    for (const [n] of people) w.people[n].hold = null; if (home) go(A.at); A.dress?.(w); w.sound.cue('off');
    w.playDance(A.id, A.memory); for (const [b, s] of A.stands(w)) { b.path = null; b.place(s.x, s.z, s.face ?? 0); b.face = s.face ?? 0; } w.straight = .4; w.cam = w.camAt(); on = 1;
  }, .5);
  const look = () => {
    if (!on || w.finale) return requestAnimationFrame(look); if (!over) { over = 1; slip.remove(); w.after_(1.6, () => w.cut(() => { /* the last of it is seen */
      A.end(w, held); if (home) { go(home.id); Object.assign(w, { people: home.people, coat: home.coat, seen: home.seen, prints: home.prints }); } w.shown = JSON.parse(shown); for (const [n, s, gone, hold] of people) { const P = w.people[n]; P.path = null; stand(P.b, s); P.gone = gone; P.hold = hold; } stand(w.b, me); w.sound.cue('off'); if (music.id) w.sound.again(music); w.straight = .4; w.cam = w.camAt();
      removeEventListener('keydown', key, true); removeEventListener('pointerdown', touch, true); w.again = 0; delete w.zones; card.hidden = false; card.focus({ preventScroll: true });
    }, .5)); }
  };
  requestAnimationFrame(look);
}
