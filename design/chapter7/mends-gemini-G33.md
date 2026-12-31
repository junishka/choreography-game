# G33: chapter seven's plain faults, mended

All mends were made inside chapter seven's own files (`play/src/chapter7*.js` and `story/chapter7.ink`), built with `node run.mjs build`, checked with `node run.mjs tool story/check/later.cjs 7`, and played with `?figure=plain` through `node run.mjs tool ... play/tools/drive7.cjs`. `base/`, shared engine files, other chapters' files, `story/chapter1.ink` to `chapter3.ink`, `play/src/tuning.js`, and `motion/motion.json` were not touched. No figure's body, face, clothes, or hands were redrawn.

---

## 1. Mends, worst first

### 1. `holding-stop` (and `holding-round` / `holding-stay`) printed `5 6 2 3` before `4 5`, ordered `"Hold → on one."` when `→` starts on `4`, and collided move words into the prompt line
- **Fault:** In `holding-stop`, `holding-round`, and `holding-stay`, the count-in printed `5 6 2 3` instead of `5 6 7 8`, the lead-in prompt always said `"on one."` even when the first bar starts on `4`, and the italic move words (`run`, `turn`, `stop`, `bow`) touched the prompt line below the canvas.
- **File and lines:** `play/src/chapter7-phrase.js` lines 167, 179, 184, 194–197, 207.
- **Old lines:**
  - L166 (now 167):
    ```js
    if (this.state === 'lead') { const n = clamp(Math.floor(p - this.lead), 0, 3), both = A2 ? ` and ${N_(A2.key)}` : ''; return `${COUNT_IN[n + 1]} ${this.held(A.key) ? A2 && !this.held(A2.key) ? `${Hold} ${N_(A2.key)} too.` : '' : `${Hold} ${N_(A.key)}${both} on one.`}`.trim(); }
    ```
  - L178 (now 179):
    ```js
    const STEP = 35, HIGH = 104, PAST = 2.6, AHEAD = 15.4;
    ```
  - L183 (now 184):
    ```js
    if (!box) { box = document.createElement('div'); box.id = 'line7'; box.setAttribute('aria-hidden', 'true'); box.style.cssText = 'margin:2px auto 0;line-height:0;'; cv = document.createElement('canvas'); box.append(cv); document.getElementById('counts').after(box); }
    ```
  - L193–195 (now 194–197):
    ```js
    const room = document.getElementById('stage').clientWidth - 60, full = PAST + AHEAD, W = Math.min(STEP * full, room), step = W / full, d = Math.min(2, devicePixelRatio || 1); if (wide !== W + '/' + d) { wide = W + '/' + d; cv.width = W * d; cv.height = HIGH * d; cv.style.width = W + 'px'; cv.style.height = HIGH + 'px'; } /* in a narrow window it is drawn smaller, and as much is seen of what is to come */
    const g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, HIGH); const here = B.state === 'ready' ? B.lead : p, X = q => (q - here + PAST) * step, ink = '#2a2320', red = '#8a1c18', pale = '#85755f', a = here - PAST, z = here + AHEAD, lit = Math.floor(here + 1e-6), rows = B.main.some(s => s.key === 'space'), ROW = k => k === 'space' ? 59 : 27, T = 25;
    g.textAlign = 'center'; const N = B.data.numbers, p1 = B.data.next ? z : B.p1; for (let q = Math.ceil(Math.max(a - 1, B.lead)); q < Math.min(z, p1); q++) { const n = (((q - 1) % 5) + 5) % 5 + 1, own = q >= B.p0; if (N && !N(q)) continue; g.globalAlpha = q < here - .5 ? .4 : 1; g.fillStyle = q === lit ? red : n === 1 ? ink : pale; g.font = `${q === lit ? 23 : n === 1 ? 20 : 17}px 'Covered By Your Grace'`; g.fillText(N ? N(q) : own ? n : n + (n === 1 ? 5 : 0) || n, X(q + .5), 17); } g.globalAlpha = 1;
    ```
  - L205 (now 207):
    ```js
    g.font = "italic 15px 'IM Fell DW Pica', serif"; g.textAlign = 'left'; const said = all.filter(s => s.word && s.a > a - 2 && X(s.b) > 10).map(s => [s, Math.max(X(s.a) + 4, Math.min(8, X(s.b) - 40))]); for (const [i, [s, x]] of said.entries()) { if (said[i + 1] && said[i + 1][1] < x + g.measureText(s.word).width + 3) continue; g.globalAlpha = here >= s.b ? .4 : 1; g.fillStyle = ink; g.fillText(s.word, x, 100); } g.globalAlpha = 1;
    ```
- **New lines:**
  - L167:
    ```js
    if (this.state === 'lead') { const n = clamp(Math.floor(p - this.lead), 0, 3), both = A2 ? ` and ${N_(A2.key)}` : '', at1 = ['', 'one', 'two', 'three', 'four', 'five'][((this.p0 - 1) % 5) + 1]; return `${COUNT_IN[n + 1]} ${this.held(A.key) ? A2 && !this.held(A2.key) ? `${Hold} ${N_(A2.key)} too.` : '' : `${Hold} ${N_(A.key)}${both} on ${at1}.`}`.trim(); }
    ```
  - L179:
    ```js
    const STEP = 35, PAST = 2.6, AHEAD = 15.4;
    ```
  - L184:
    ```js
    if (!box) { box = document.createElement('div'); box.id = 'line7'; box.setAttribute('aria-hidden', 'true'); box.style.cssText = 'margin:2px auto 4px;line-height:0;'; cv = document.createElement('canvas'); box.append(cv); document.getElementById('counts').after(box); }
    ```
  - L194–197:
    ```js
    const rows = B.main.some(s => s.key === 'space'), hasWords = B.main.some(s => s.word) || B.upper.some(s => s.word), H = B.heart ? 52 : rows ? 114 : hasWords ? 82 : 62;
    const room = document.getElementById('stage').clientWidth - 60, full = PAST + AHEAD, W = Math.min(STEP * full, room), step = W / full, d = Math.min(2, devicePixelRatio || 1); if (wide !== W + '/' + H + '/' + d) { wide = W + '/' + H + '/' + d; cv.width = W * d; cv.height = H * d; cv.style.width = W + 'px'; cv.style.height = H + 'px'; } /* in a narrow window it is drawn smaller, and as much is seen of what is to come */
    const g = cv.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H); const here = B.state === 'ready' ? B.lead : p, X = q => (q - here + PAST) * step, ink = '#2a2320', red = '#8a1c18', pale = '#85755f', a = here - PAST, z = here + AHEAD, lit = Math.floor(here + 1e-6), ROW = k => k === 'space' ? 59 : 27, T = 25;
    g.textAlign = 'center'; const N = B.data.numbers, p1 = B.data.next ? z : B.p1, q0 = B.data.from ? B.p0 : B.lead; for (let q = Math.ceil(Math.max(a - 1, q0)); q < Math.min(z, p1); q++) { const n = (((q - 1) % 5) + 5) % 5 + 1, own = q >= B.p0; if (N && !N(q)) continue; g.globalAlpha = q < here - .5 ? .4 : 1; g.fillStyle = q === lit ? red : own && n === 1 ? ink : pale; g.font = `${q === lit ? 23 : own && n === 1 ? 20 : 17}px 'Covered By Your Grace'`; g.fillText(N ? N(q) : own ? n : q - B.lead + 5, X(q + .5), 17); } g.globalAlpha = 1;
    ```
  - L207:
    ```js
    g.font = "italic 15px 'IM Fell DW Pica', serif"; g.textAlign = 'left'; const wy = rows ? 102 : 70, said = all.filter(s => s.word && s.a > a - 2 && X(s.b) > 26).map(s => { const ww = g.measureText(s.word).width, x = X(s.a) + 4; return [s, x >= 24 ? x : X(s.b) - 4 >= 24 + ww ? 24 : -99, ww]; }).filter(([, x]) => x >= 24); for (const [i, [s, x, ww]] of said.entries()) { if (said[i + 1] && said[i + 1][1] < x + ww + 3) continue; g.globalAlpha = here >= s.b ? .4 : 1; g.fillStyle = ink; g.fillText(s.word, x, wy); } g.globalAlpha = 1;
    ```
- **Stills showing it mended:**
  - `out/c7-66-holding-stop-lead-0.1.jpg`: shows count-in `5 6 7 8` before `4 5 | 1 2 3 4 5`, prompt `"Five. Hold → on four."`, and clean separation between `run turn stop bow` and the prompt line.
  - `out/c7-10-holding-wheel-lead--2.9.jpg`, `out/c7-60-holding-go-lead-0.4.jpg`, `out/c7-129-holding-round-lead-5.0.jpg`, `out/c7-141-holding-stay-lead-10.1.jpg`: all show `5 6 7 8` matching `"Five."` to `"Eight."`, with clean spacing between move words and prompts.

---

### 2. In `"From the top"` (`holding-top`), chapter four's stretch (`mooring-piet`) dropped to two blank `hold space` bars instead of its real keys
- **Fault:** `Top7` inherited chapter five's placeholder `hold(4)` / `hold(12)` bars for `mooring-piet`, contradicting `"Each part has the keys you learned it with."`, inherited chapter five's wait text `"They are going to the lifts."` on the stage, and gave no hand-over cue into `Ebb`.
- **File and lines:** `play/src/chapter7-top.js` lines 6, 8–11, 17–23, 27, 40–49.
- **Old lines:**
  - L15 (now 27):
    ```js
    super(w, id, data, o); const all = new Set(this.parts.map(p => p.place)), P0 = this.parts[0].place, s = begins7(w, this.parts[0].frames[0], P0);
    ```
  - (`PARTS7`, `strip3()`, and `telling()` did not exist in `chapter7-top.js`.)
- **New lines:**
  - L6, 8–11, 17–23:
    ```js
    import { TOP } from './top.js';
    import { KEYS3, row3 } from './chapter3-phrase.js';
    import { COUNT3, COUNTS3, SUNG3, FROM3, TO3 } from './chapter3-clip.js';
    import { KEYS4, COUNT4, SUNG4 } from './chapter4-phrase.js';
    import { FIRST5 } from './chapter5-clip.js';
    ...
    const HIS = { stretch: 'mooring-piet', beat: SUNG4 };
    const PARTS7 = [
      ...TOP.map(({ mark, with: _, ...p }) => p),
      { frames: [FROM3, TO3], per: COUNT3, counts: COUNTS3, way: 'steps', keys: KEYS3, stretch: 'mooring-noor', beat: SUNG3, mark: 'mooring' },
      { ...HIS, frames: [TO3, TO3 + 1], per: .5, counts: 2, way: 'rest' },
      { ...HIS, frames: [2183, FIRST5 - 1], per: COUNT4, counts: 16, way: 'steps', keys: { ...KEYS4, 1: { ...KEYS4[1] } } },
    ];
    ```
  - L27:
    ```js
    super(w, id, { parts: PARTS7, ...data }, o); const all = new Set(this.parts.map(p => p.place)), P0 = this.parts[0].place, s = begins7(w, this.parts[0].frames[0], P0);
    ```
  - L40–49:
    ```js
      strip3() {
        const S = super.strip3(), at = this.last.at; if (!S) return S; const L = S.list.slice(at), lit = L.findIndex(q => q.lit) + 1;
        return { ...S, list: [...S.list.slice(0, at), ...row3(KEYS4, 1, 16, lit, n => L[n - 1].was, k => this.running && this.held(k)).map((q, i) => ({ ...q, gap: i % 4 === 0 }))] };
      }
      telling() {
        const T = super.telling(); if (this.over) return T;
        if (this.state === 'ready' && !this.clear()) return ['They are going to the wall.'];
        if (this.g > this.end - .6) return [TUNE.pressMode ? 'Press → to let go, and press ←.' : 'Let go of →, and hold ←.', T[1]];
        return T;
      }
    ```
- **Stills showing it mended:**
  - `out/c7-248-holding-top-run-85.9.jpg`, `out/c7-250-holding-top-run-91.0.jpg`, `out/c7-251-holding-top-run-93.5.jpg`: show chapter four's full 16-count key strip (`hold ↓ hands`, `↑ up`, `hold →` with `+ ↑ jump` / `+ ↓ land`, `↑ arms`, `space leg`, `hold → spin spin`) running live with Berit. (`telling()`'s wait line and final 0.6-count join line were not caught on the exact 2-second shutter tick.)

---

### 3. Touching an extra key in the stay hid the pulse 21 and 26 hand-over prompts, and pressing `↓` just before pulse 21 flashed `"Let go of ↓."`
- **Fault:** In `Phrase7.saying()`, `if (this.bad) return this.bad.text;` ran before the upcoming hand-over prompts (`N` and `V`), locking `"Nothing moves. Touch no other key."` over pulses 21 and 26; `hits()` did not clear `this.bad`; and when `↓` was pressed slightly before pulse 21, the release check for `L` (`down` from pulse 15) matched `N.key` (`down` for pulse 21) and flashed `"Let go of ↓."`.
- **File and lines:** `play/src/chapter7-phrase.js` lines 72, 172–173.
- **Old lines:**
  - L72:
    ```js
    hits() { for (const s of [...this.main, ...this.upper]) if (!s.hit && this.p >= s.a - WIN && this.p < s.b + 1 && this.held(s.key) && this.fresh(s)) { s.hit = 1; if (this.running && this.main.indexOf(s) > 0) this.passed?.(s); } }
    ```
  - L171–172 (now 172–173):
    ```js
    if (this.bad) return this.bad.text; if (N && p > N.a - 1.35 && !(this.held(N.key) && this.fresh(N))) return `Now ${N_(N.key)}${then(M.key)}`; if (V && p > V.a - 1.2 && !this.held(V.key)) return `Keep space. Now ${N_(V.key)}.`;
    if (L && !press && p > M.a + .3 && this.held(M.key) && this.held(L.key) && L.key !== U?.key) return `Let go of ${N_(L.key)}.`; if (B && U && !press && p > U.a + .3 && this.held(U.key) && this.held(B.key)) return `Let go of ${N_(B.key)}.`; if (p >= STAY && !this.data.main) return 'Stay.'; return `Keep ${N_(M.key)}${U ? ` and ${N_(U.key)}` : ''}.`;
    ```
- **New lines:**
  - L72:
    ```js
    hits() { for (const s of [...this.main, ...this.upper]) if (!s.hit && this.p >= s.a - WIN && this.p < s.b + 1 && this.held(s.key) && this.fresh(s)) { s.hit = 1; this.bad = null; if (this.running && this.main.indexOf(s) > 0) this.passed?.(s); } }
    ```
  - L172–173:
    ```js
    if (N && p > N.a - 1.35 && !(this.held(N.key) && this.fresh(N))) return `Now ${N_(N.key)}${then(M.key, U && Math.abs(U.b - N.a) < .01 && this.held(U.key) ? U.key : null)}`; if (V && p > V.a - 1.2 && !this.held(V.key)) return `Keep space. Now ${N_(V.key)}.`; if (this.bad) return this.bad.text;
    if (L && !press && p > M.a + .3 && this.held(M.key) && this.held(L.key) && L.key !== U?.key && !(N && L.key === N.key && p > N.a - 1.35)) return `Let go of ${N_(L.key)}.`; if (B && U && !press && p > U.a + .3 && this.held(U.key) && this.held(B.key)) return `Let go of ${N_(B.key)}.`; if (p >= STAY && !this.data.main) return 'Stay.'; return `Keep ${N_(M.key)}${U ? ` and ${N_(U.key)}` : ''}.`;
    ```
- **Stills showing it mended:**
  - `out/c7-rough-30-holding-stay-run-20.1.jpg`: after touching `←` at pulse 18 (`"Emeric: That was an itch."`), the strip clearly shows `"Now ↓, and then let go of space."` ahead of pulse 21.
  - `out/c7-rough-31-holding-stay-run-21.0.jpg`: shows `"Stay."` at pulse 21.0 with no `"Let go of ↓."` flash.
  - `out/c7-rough-36-holding-stay-run-25.4.jpg`: after touching `←` at pulse 23 (`"Emeric: That was a boat. You looked."`), the strip clearly shows `"Now space, and then let go of ↓."` ahead of pulse 26.

---

### 4. Climax framing, curtain occlusion, and Pell off screen in Restore / Remake / `holding-place`
- **Fault:** In `holding-place` and `holding-restored`, all seven folded dancers bunched at the right edge with two porters cut off and no open space in the middle; Berit stood visibly in front of the left curtain instead of behind it (because `stage.bounds[0]` and `wing.x` kept her to the right of `box-drape-left.webp` after perspective scaling, and `holding-place` did not move her back to `wing.z`); and Pell walked only to `x = 9.25` (off screen right) when asking `"So what comes after the Holding, Lome?"`.
- **Files and lines:** `play/src/chapter7.js` lines 114, 116, 142–145, 156, 167, 231; `play/src/chapter7-watched.js` lines 24, 56.
- **Old lines:**
  - `chapter7.js` L114, 116:
    ```js
    if (act === 'places-holding') { X.six = 'on'; X.cups = 1; const leave = tale.get('holding') === 'leave', seven = w.set.seven; X.em = 'places'; X.stay = leave ? 1 : 0; if (E) { E.b.head7 = null; go('Emeric', leave ? { x: A.stool.x, z: A.stool.z + .5, face: 2.6 } : { x: seven.emeric[0], z: seven.emeric[1], face: 0 }); }
    ...
    if (act === 'pell-looks') { X.pell = 1; go('Pell', { x: 9.25, z: 1.75, face: Math.PI }, { v: .9 }); if (w.b.x < 3) w.atWing(); }
    ```
  - `chapter7.js` L142–144:
    ```js
    stage.seven = { emeric: [2.5, 2.35], six: { Wen: [2.7, 1.15], Mags: [3.4, .75], Oskar: [4.15, 1.1], Porter1: [4.55, 1.95], Porter2: [4.1, 2.85], Porter3: [3.2, 3.1] } };
    Object.assign(stage.at, { edge: { x: 9.25, z: 1.7, face: Math.PI }, side: { x: 9.0, z: .8, face: 2.5 }, up: { x: 5.7, z: 1.95, face: Math.PI }, bag: { x: 9.5, z: 2.35 }, sack: { x: 8.75, z: .35 }, stool: { x: 6.6, z: 1.35, y: .46, face: Math.PI - .7 }, light: { x: 4.7, z: 2.3 } });
    stage.spots['right-pattens'] = { x: 8.6, z: stage.z[1], face: -1.2, look: [8.75, .3, .35] }; stage.spots['pass-door'] = { x: 9.25, z: stage.z[1], face: 0, look: [10, 1.4, .5] };
    ```
  - `chapter7.js` L155 (now 156):
    ```js
    if (!W.toward) W.toward = function (kx, v) { const B = this.bout, z = B?.stand?.z ?? this.set.box?.[3]; if (!ours(this) || z == null) return { x: kx * v, z: 0 }; return { x: kx * v, z: clamp((z - this.b.z) * 1.4, -.5, .5) }; };
    ```
  - `chapter7.js` L166 (now 167, Pell restore):
    ```js
    if (X.pell && w.people.Pell) { w.people.Pell.b.place(9.25, 1.75, Math.PI); w.people.Pell.b.face = Math.PI; }
    ```
  - `chapter7.js` L230 (now 231):
    ```js
    if (S === stage && X.held7 && this.drape) return this.hold_([[{ x: S.at.wing.x, z: 2.4 }, .3, 0], [{ x: 7.75, z: 2.4 }, 0, .4]], .5);
    ```
  - `chapter7-watched.js` L24, 56:
    ```js
    init(w, S) { S.place = solo(w, w.set.seven.emeric[0], w.set.seven.emeric[1]); S.on = { Emeric: begins7(w, 3248, S.place) }; },
    ...
    const S = w.watch7; if (!S) return null; if (S.D.wing) return w.hold_([[{ x: w.set.at.wing.x, z: 2.4 }, .3, 0], [{ x: 7.75, z: 2.4 }, 0, .4]], .5); if (S.id === 'holding-left') return w.hold_([[{ x: w.set.at.wing.x, z: 2.4 }, .3, 0], [{ x: 7.75, z: 2.4 }, 0, .4]], .46);
    ```
- **New lines:**
  - `chapter7.js` L114, 116:
    ```js
    if (act === 'places-holding') { X.six = 'on'; X.cups = 1; const leave = tale.get('holding') === 'leave', seven = w.set.seven; X.em = 'places'; X.stay = leave ? 1 : 0; go('Pell', { x: 8.6, z: 1.25, face: Math.PI }, { v: 1.2 }); if (E) { E.b.head7 = null; go('Emeric', leave ? { x: A.stool.x, z: A.stool.z + .5, face: 2.6 } : { x: seven.emeric[0], z: seven.emeric[1], face: 0 }); }
    ...
    if (act === 'pell-looks') { X.pell = 1; go('Pell', { x: 7.35, z: 1.25, face: Math.PI }, { v: 1.5 }); if (w.b.x < 3) w.atWing(); }
    ```
  - `chapter7.js` L142–145:
    ```js
    stage.seven = { emeric: [1.8, 2.4], six: { Wen: [1.95, 1.15], Mags: [2.9, .8], Oskar: [3.15, 1.15], Porter1: [3.55, 2.0], Porter2: [3.35, 2.9], Porter3: [2.45, 3.1] } };
    stage.bounds = [1.15, stage.bounds[1]];
    Object.assign(stage.at, { edge: { x: 9.25, z: 1.7, face: Math.PI }, side: { x: 9.42, z: 1.05, face: 2.5 }, up: { x: 5.6, z: 2.2, face: Math.PI }, wing: { x: 1.25, z: stage.at.wing.z }, bag: { x: 9.5, z: 2.35 }, sack: { x: 8.75, z: .35 }, stool: { x: 6.6, z: 1.35, y: .46, face: Math.PI - .7 }, light: { x: 4.7, z: 2.3 } });
    stage.spots['stage-right-wing'] = { ...stage.spots['stage-right-wing'], x: 1.25 }; stage.spots['bare-stage'] = { ...stage.spots['bare-stage'], x: 4.0 }; stage.spots['right-pattens'] = { x: 8.6, z: stage.z[1], face: -1.2, look: [8.75, .3, .35] }; stage.spots['pass-door'] = { x: 9.25, z: stage.z[1], face: 0, look: [10, 1.4, .5] };
    ```
  - `chapter7.js` L156:
    ```js
    if (!W.toward) W.toward = function (kx, v) { const B = this.bout, z = B?.stand?.z ?? (this.set === stage && this.hot?.['stage-right-wing'] && this.b.x < 2.2 ? this.set.at.wing.z : this.set.box?.[3]); if (!ours(this) || z == null) return { x: kx * v, z: 0 }; return { x: kx * v, z: clamp((z - this.b.z) * 1.4, -.5, .5) }; };
    ```
  - `chapter7.js` L167:
    ```js
    if (X.pell && w.people.Pell) { w.people.Pell.b.place(7.35, 1.25, Math.PI); w.people.Pell.b.face = Math.PI; }
    ```
  - `chapter7.js` L231:
    ```js
    if (S === stage && X.held7 && this.drape) return this.hold_([[{ x: 1.25, z: 2.4 }, .05, 0], [{ x: 7.55, z: 2.4 }, 0, .2]], .5);
    ```
  - `chapter7-watched.js` L24, 56:
    ```js
    init(w, S) { S.place = solo(w, w.set.seven.emeric[0], w.set.seven.emeric[1]); S.on = { Emeric: begins7(w, 3248, S.place), Berit: wing(w) }; },
    ...
    const S = w.watch7; if (!S) return null; if (S.D.wing) return w.hold_([[{ x: 1.25, z: 2.4 }, .05, 0], [{ x: 7.55, z: 2.4 }, 0, .2]], .5); if (S.id === 'holding-left') return w.hold_([[{ x: 1.25, z: 2.4 }, .05, 0], [{ x: 7.55, z: 2.4 }, 0, .2]], .46);
    ```
- **Stills showing it mended:**
  - `out/c7-curt-13-holding-place-12.2.jpg`: Berit's back half is hidden behind the left curtain with only her front edge, face, and hand showing while Emeric folds in the middle of the stage.
  - `out/c7-curt-77-holding-restored-16.6.jpg`: all seven folded dancers fit completely inside the frame in an open ring with space in the middle, and Berit stands behind the curtain.
  - `out/c7-curt-83-line.jpg`: Pell stands cleanly on screen at the right looking across at Berit with her speech box over her head when `"So what comes after the Holding, Lome?"` prints.
  - `out/c7-curt-85-line.jpg` and `out/c7-curt-87-card.jpg`: curtain swings cleanly over Berit's front edge as she lets go, and the closing card shows Berit behind the curtain, all seven dancers, and Pell on screen.

---

### 5. Pulse 14.2 (`tall` to `sit`) prompt omitted `↑`, `holding-stay` gap fired itch remarks, `holding-go` gap at pulse 4+ fired the wrong remark, and `LATE=1` waited 0.1 s before changing the prompt on a red bar
- **Fault:** At pulse 14–15 (`tall` to `sit`), the prompt said `"Now ↓, and then let go of space."` without mentioning `↑`; a gap before the stay in `holding-stay` fired `"That was an itch."` / `"That was a boat. You looked."`; a gap between `run` and `turn` in `holding-go` fired `"Start the run before the leg's finished."`; and `H && H.t > .1` left the forward prompt visible for 0.1 s after the bar turned red.
- **File and lines:** `play/src/chapter7-phrase.js` lines 124, 163, 169–172.
- **Old lines:**
  - L124:
    ```js
    if (!this.hang || this.hang.what !== H.what || this.hang.n !== H.n) { this.hang = { ...H, t: 0, stop: this.p + (H.what === 'first' ? 0 : .22) }; if (!/first|let/.test(H.what)) { if (H.what !== 'late') this.faults[H.what + H.n] = 1; if (H.what === 'gap') this.say(this.told.off1 ? 'off2' : 'off1'); } } else Object.assign(this.hang, H);
    ```
  - L162 (now 163):
    ```js
    if (this.auto) return ''; if (this.over) return this.heart || this.p1 < 30 || this.data.next ? '' : 'Let go when you like.'; const Hold = this.Hold, H = this.hang, p = this.p, press = TUNE.pressMode, N_ = k => NAME[k], then = k => press ? '.' : `, and then let go of ${N_(k)}.`;
    ```
  - L168–171 (now 169–172):
    ```js
    if (H && H.t > .1) switch (H.what) {
      case 'first': return `${Hold} ${N_(M.key)}.`; case 'gap': return H.or ? `${Hold} ${N_(H.key)} again, or go on with ${N_(H.or)}.` : `${Hold} ${N_(H.key)}${H.was ? '' : ' again'}.`; case 'late': return `${Hold} ${N_(H.key)}${then(H.was)}`; case 'stale': return `Let go of ${N_(H.key)}, and hold it again.`; case 'over': return `Keep space, and hold ${N_(H.key)}${H.again ? ' again' : ''}.`;
    }
    ```
- **New lines:**
  - L124:
    ```js
    if (!this.hang || this.hang.what !== H.what || this.hang.n !== H.n) { this.hang = { ...H, t: 0, stop: this.p + (H.what === 'first' ? 0 : .22) }; if (!/first|let/.test(H.what)) { if (H.what !== 'late') this.faults[H.what + H.n] = 1; if (H.what === 'gap' && this.id !== 'holding-stay') this.say(this.id === 'holding-go' && H.n >= 4 ? 'off2' : this.told.off1 ? 'off2' : 'off1'); } } else Object.assign(this.hang, H);
    ```
  - L163:
    ```js
    if (this.auto) return ''; if (this.over) return this.heart || this.p1 < 30 || this.data.next ? '' : 'Let go when you like.'; const Hold = this.Hold, H = this.hang, p = this.p, press = TUNE.pressMode, N_ = k => NAME[k], then = (k, u) => press ? '.' : `, and then let go of ${N_(k)}${u ? ` and ${N_(u)}` : ''}.`;
    ```
  - L169–171:
    ```js
    if (H) { const U0 = H.what === 'late' && this.upper.find(u => Math.abs(u.b - H.n) < .01 && this.held(u.key)); switch (H.what) {
      case 'first': return `${Hold} ${N_(M.key)}.`; case 'gap': return H.or ? `${Hold} ${N_(H.key)} again, or go on with ${N_(H.or)}.` : `${Hold} ${N_(H.key)}${H.was ? '' : ' again'}.`; case 'late': return `${Hold} ${N_(H.key)}${then(H.was, U0?.key)}`; case 'stale': return `Let go of ${N_(H.key)}, and hold it again.`; case 'over': return `Keep space, and hold ${N_(H.key)}${H.again ? ' again' : ''}.`;
    } }
    ```
- **Stills showing it mended:**
  - `out/c7-rough-22-holding-stay-run-14.4.jpg`: shows `"Now ↓, and then let go of space and ↑."` naming both keys.
  - `out/c7-rough-24-holding-stay-run-15.8.jpg`: shows the red `↓` bar with `"Hold ↓ again, or go on with space."` immediately and no `"That was an itch."` printed on the page during `gap15` / `gap16`. (`LATE=1` and `holding-go` `ROUGH=1` were not replayed.)

---

### 6. Strip labels clipped at the left margin (`g`, `un`, `spac`, `ll`), `space` crowded its 1-pulse bar, and `holding-round` left `space` pale while held during lead-in
- **Fault:** Scrolling off the left edge left stray fragments (`g`, `un`, `spac`, `ll`), `space` crowded its 1-pulse bar in `holding-stay`, and holding `space` during `holding-round`'s lead-in did not fill its bar dark brown.
- **File and lines:** `play/src/chapter7-phrase.js` lines 202, 204, 207.
- **Old lines:**
  - L200 (now 202):
    ```js
    const y = ROW(s.key), now = s.me && (s.me === M || s.me === U) && B.state === 'run', held = now && B.held(s.key), was = here >= s.b, nx = s.me && (s.me === Nx || s.me === V) || s.me && B.state !== 'run' && s.a <= B.p0, due = now && !s.me.hit && here > s.a, last = s.b >= B.p1 - .01 && !B.data.next && s.me, swell = nx ? smooth(s.a - 1.1, s.a, here) * 3 : 0, on = after(s), x0 = X(s.a) + 1.5, x1 = last ? W + 30 : X(s.b + (on && ROW(on.key) !== y ? WIN : 0)) - 1.5; g.globalAlpha = was ? .36 : 1;
    ```
  - L202 (now 204):
    ```js
    g.save(); g.clip(); const kx = clamp(x0 + Math.min(step * .5, (x1 - x0) / 2), 12, Math.max(12, Math.min(W, x1) - 14)); g.fillStyle = held || due || now && B.hang ? '#fff7e4' : ink; g.textAlign = 'center'; const long = s.key === 'space' && x1 - kx > 60; g.font = s.key === 'space' ? "13px 'Special Elite', monospace" : "19px 'Special Elite', monospace"; g.textAlign = long || s.key === 'space' && s.b - s.a > 1.5 ? 'left' : 'center'; g.fillText(NAME[s.key], g.textAlign === 'left' ? Math.max(x0 + 9, 8) : kx, y + (s.key === 'space' ? 17 : 20)); g.restore(); g.globalAlpha = 1;
    ```
- **New lines:**
  - L202:
    ```js
    const y = ROW(s.key), now = s.me && (s.me === M || s.me === U) && B.state === 'run', held = (now || s.me && s.a <= B.p0 && B.state === 'lead') && B.held(s.key), was = here >= s.b, nx = s.me && (s.me === Nx || s.me === V) || s.me && B.state !== 'run' && s.a <= B.p0, due = now && !s.me.hit && here > s.a, last = s.b >= B.p1 - .01 && !B.data.next && s.me, swell = nx ? smooth(s.a - 1.1, s.a, here) * 3 : 0, on = after(s), x0 = X(s.a) + 1.5, x1 = last ? W + 30 : X(s.b + (on && ROW(on.key) !== y ? WIN : 0)) - 1.5; g.globalAlpha = was ? .36 : 1;
    ```
  - L204:
    ```js
    g.save(); g.clip(); const bw = x1 - x0, kx = clamp(x0 + Math.min(step * .5, bw / 2), 12, Math.max(12, Math.min(W, x1) - 14)); g.fillStyle = held || due || now && B.hang ? '#fff7e4' : ink; const long = s.key === 'space' && x1 - kx > 60, sz = s.key === 'space' ? Math.min(13, Math.max(9.5, (bw - 4) * .28)) : 19; g.font = `${sz}px 'Special Elite', monospace`; const left = long || s.key === 'space' && s.b - s.a > 1.5, tx = left ? Math.max(x0 + 9, 26) : kx; g.textAlign = left ? 'left' : 'center'; if (!(was && s.key === 'space' && x1 - tx < 44)) g.fillText(NAME[s.key], tx, y + (s.key === 'space' ? 17 : 20)); g.restore(); g.globalAlpha = 1;
    ```
  - (Move-word clipping in L207 shown under Mend 1.)
- **Stills showing it mended:**
  - `out/c7-61-holding-go-run-3.7.jpg`, `out/c7-68-holding-stop-run-6.8.jpg`, `out/c7-161-holding-run-16.4.jpg`: left margin is clean with no clipped `g`, `un`, `spac`, or `ll`.
  - `out/c7-141-holding-stay-lead-10.1.jpg` and `out/c7-rough-22-holding-stay-run-14.4.jpg`: `space` fits cleanly inside the 1-pulse bar at count `4`.
  - `out/c7-129-holding-round-lead-5.0.jpg`: `space` fills dark brown while held during lead-in.

---

### 7. Wrong page sentences for `holding-stop` and `holding-round`, and missing `"Hold space, and watch."` at the end of `holding-top-heart`
- **Fault:** `holding-stop` told the player to hold `space` `"until you have stood up"` even though that round ends bowed over; `holding-round` said `"change arrows on every number"` and omitted releasing `space` on `↓`; and `holding-top-heart` did not pass `kind: this.data.kind` to its final `Phrase7`, so `"Hold space, and watch."` vanished during its Holding stretch.
- **Files and lines:** `play/src/chapter7.js` lines 134–135; `play/src/chapter7-top.js` line 38.
- **Old lines:**
  - `chapter7.js` L134–135:
    ```js
    'holding-stop': { hold: 'Space is the hand on your back. Hold it under the arrows until you have stood up.', press: 'Space is the hand on your back. Press it once, and it stays under the arrows.' },
    'holding-round': { hold: 'Keep space down, and change arrows on every number.', press: 'Press space once, and then each arrow once on its number.' },
    ```
  - `chapter7-top.js` L26 (now 38):
    ```js
    R.finish = () => { if (R.over || this.inner5 !== R) return; R.over = 'done'; const N = REEDS7.pulses, back = by ? [] : [{ key: LAST_KEY, a: 1 - N, b: 1, word: '', main: 1 }], H = this.inner5 = new Phrase7(w, this.id, { ...PHRASES7['holding-again'], pace: SUNG7, six: 0, cue: null, place: P, from: LAST_KEY, shows: back, heart: by ? 1 : 0 }, o); ...
    ```
- **New lines:**
  - `chapter7.js` L134–135:
    ```js
    'holding-stop': { hold: 'Space is the hand on your back. Hold it down under ↓ to the end.', press: 'Space is the hand on your back. Press it once, and it stays under ↓.' },
    'holding-round': { hold: 'Keep space down under the arrows, then let go of it on ↓.', press: 'Press space once under the arrows, then press ↓ alone on five.' },
    ```
  - `chapter7-top.js` L38:
    ```js
    R.finish = () => { if (R.over || this.inner5 !== R) return; R.over = 'done'; const N = REEDS7.pulses, back = by ? [] : [{ key: LAST_KEY, a: 1 - N, b: 1, word: '', main: 1 }], H = this.inner5 = new Phrase7(w, this.id, { ...PHRASES7['holding-again'], pace: SUNG7, six: 0, cue: null, place: P, from: LAST_KEY, shows: back, heart: by ? 1 : 0, kind: this.data.kind }, o); ...
    ```
- **Stills showing it mended:**
  - `out/c7-66-holding-stop-lead-0.1.jpg` and `out/c7-129-holding-round-lead-5.0.jpg`: show both corrected page sentences cleanly. (`holding-top-heart` was not replayed.)

---

### 8. Stale `"Now:"` lines stayed stuck after actions and rounds finished
- **Fault:** Nine places in `story/chapter7.ink` left an old `"Now:"` instruction (such as `"Turn the wheel hand over hand..."`, `"Read it out."`, `"Ask Emeric what he saw."`, or finished round aims) pinned at the top of the page across 6 to 34 lines of talk.
- **File and lines:** `story/chapter7.ink` lines 53, 132, 141, 265, 321, 341, 363, 440, 501.
- **Old lines -> New lines** (each appended `# aim: none`, keeping every existing tag and word untouched):
  - L53: `- He puts a pin through the wheel, and it stays where it is. # act: wheel-pin` -> `# act: wheel-pin # aim: none`
  - L132: `- Berit: That's not holding. That's running away.` -> `# aim: none`
  - L141: `- Berit: I'm still going down.` -> `# aim: none`
  - L265 (old 261): `- "Dear Odile, I would like to stop when we get to the end of the run. I'm not unhappy. I can do it when nobody's looking, and I don't think that's what you need." # object: stop-letter` -> `# object: stop-letter # aim: none`
  - L321 (old 317): `- Berit: That's very quick, at the end.` -> `# aim: none`
  - L341 (old 337): `- The gates are open, and you didn't hear them stop.` -> `# aim: none`
  - L363 (old 359): `- Berit: I've got it. You can get up.` -> `# aim: none`
  - L440 (old 436): `- Nobody gets up. They're waiting for you to say it. # beat` -> `# beat # aim: none`
  - L501 (old 497): `- Emeric: We were all down. The band was going round on the five, and it was your turn. And your hand started.` -> `# aim: none`
- **Stills showing it mended:**
  - `out/c7-21-line.jpg`, `out/c7-115-line.jpg`, `out/c7-153-line.jpg`, `out/c7-295-line.jpg`: the top `"Now:"` bar is clear after the wheel is pinned, after reading the letter, after `holding-stay`, and after asking Emeric what he saw.

---

### 9. In the cabin, Berit said `"I've been looking at your shelf."` even when she never inspected the wooden shoes
- **Fault:** In `lock_cabin.back_again`, Berit unconditionally claimed to have been looking at the shelf of wooden shoes even when the player inspected the notice and the screen instead.
- **File and lines:** `story/chapter7.ink` lines 231–235.
- **Old line:**
  ```ink
  Berit: I've been looking at your shelf. Why are all those wooden shoes for the left foot?
  ```
- **New lines:**
  ```ink
  { pattens:
      Berit: I've been looking at your shelf. Why are all those wooden shoes for the left foot?
  - else:
      Berit: What are all those wooden shoes on your shelf?
  }
  ```
- **Verification:** Checked with `later.cjs 7` (0 compile messages, 0 lines never reached, 0 problems). Only the `pattens` visited branch was played in the `TOP=1` run; the `else` branch was not visually replayed.

---

### 10. Passing ship drew through the cabin and arrived late behind its line
- **Fault:** In `drawShip()`, the clip rectangle extended to column 2930 (past the cabin wall at `LOCK.wall = 2330`) and started the hull off screen at `x = 3080`, so the ship was not visible when `"A ship goes through, so close that you could write on it."` printed.
- **File and line:** `play/src/chapter7-sets.js` line 127.
- **Old line:**
  ```js
  if (k <= 0 || k >= 1) return; const at = hole(w, V), T = pen(g, at, V.S / w.set.k), L = 5200, x = lerp(3080, -L - 80, k); g.save(); quad(g, [at(70, 60), at(2930, 60), at(2930, 746), at(70, 746)]); g.clip();
  ```
- **New line:**
  ```js
  if (k <= 0 || k >= 1) return; const at = hole(w, V), T = pen(g, at, V.S / w.set.k), L = 5200, x = lerp(LOCK.wall - 80, -L - 80, k); g.save(); quad(g, [at(70, 60), at(LOCK.wall, 60), at(LOCK.wall, 746), at(70, 746)]); g.clip();
  ```
- **Still showing it mended:** `out/c7-153-line.jpg`: the ship's dark hull is already sliding across the lock directly behind Berit and Emeric on the exact line `"A ship goes through, so close that you could write on it."`, cleanly clipped at the cabin wall.

---

### 11. `sea-lock` framing, strip clipping feet, Emeric's leg crossing Berit, wrong side on leaving cabin, clipped exit, and bag placement
- **Faults:** On `sea-lock`, the opening view cut half the wheel off on the left; `holding-short` stared at empty boards while Emeric walked over and left Berit off screen when `"Berit: There's a run in it."` printed over Emeric's head; `holding-go` and `holding-round` left Berit off screen while walking to the cross; leaving the cabin placed Berit on the far left instead of outside the cabin door; the strip clipped Berit's feet in `holding-stop`; Emeric's raised leg crossed into Berit's hip; `lock-path` cut Berit in half at the right edge; and Berit's bag sat far off by the life ring before jumping to her hand.
- **Files and lines:** `play/src/chapter7-sets.js` lines 18, 93–94, 96; `play/src/chapter7-phrase.js` lines 155, 158; `play/src/chapter7-watched.js` lines 57–60; `play/src/chapter7.js` lines 164, 196, 229.
- **Old lines -> New lines:**
  - `chapter7-sets.js` L18: added `under: 240 / k` to `make()` return object.
  - `chapter7-sets.js` L93: `beside: { x: .75, z: -.9 }` -> `beside: { x: 1.18, z: -.95 }`.
  - `chapter7-sets.js` L94: `ground: { x: X(300), z: Z(915) }, leave: { x: X(2770), z: Z(815), face: Math.PI }, bagdoor: { x: X(2800), z: Z(800) }` -> `ground: { x: X(370), z: Z(905) }, leave: { x: X(2620), z: Z(815), face: 0 }, bagdoor: { x: X(2750), z: Z(800) }`.
  - `chapter7-sets.js` L96: `'lock-path': spot(2880, [2990, 640], { face: 0 })` -> `'lock-path': spot(2790, [2960, 640], { face: 0 })`.
  - `chapter7-phrase.js` L155: added `if (this.state === 'place' && Math.abs(w.b.x - this.stand.x) > 1.5) return null;` and widened L158 `this.by` padding from `.3` to `w.set.beside.x + .2`.
  - `chapter7-watched.js` L57–60: added walk-in follow `if (S.id === 'holding-short' && !S.ready && E && E.b.x < x - .8) return w.hold_([[E.b, 1.1, 1.6]], .5);` and end framing `if (S.id === 'holding-short' && S.done && E) return w.hold_([[E.b, .9, .6], [w.b, .6, .9]], .52);`.
  - `chapter7.js` L164: `if (X.lock === 'slack' && X.wheel !== 'done') w.wheel7.pin = 1;` -> `if (X.lock === 'slack') { if (X.wheel !== 'done') w.wheel7.pin = 1; w.b.place(A.out.x, A.out.z, A.out.heading); w.cam = w.camAt(); }`.
  - `chapter7.js` L196: `b.x > A.ground.x + 1.1` -> `b.x > A.ground.x + .25`.
  - `chapter7.js` L229: added `...(X.wheel !== 'done' ? [[S.wheel, .7, .7]] : [])` to `seaLock` `near()`.
- **Stills showing them mended:**
  - `out/c7-01-line.jpg`: whole iron wheel is in frame on the opening shot.
  - `out/c7-10-holding-wheel-lead--2.9.jpg`: bag sits neatly beside Berit's feet at the wheel.
  - `out/c7-38-holding-short-0.0.jpg`: camera follows Emeric as he walks to the boards.
  - `out/c7-43-line.jpg`: both bowed Emeric and standing Berit are in frame, with `"Berit: There's a run in it."` over Berit.
  - `out/c7-58-holding-go.jpg` and `out/c7-128-holding-round.jpg`: camera follows Berit as she walks to the cross; leaving the cabin puts her outside the cabin door on the right walking left.
  - `out/c7-60-holding-go-lead-0.4.jpg` and `out/c7-66-holding-stop-lead-0.1.jpg`: Emeric's raised leg stays clear of Berit, and the strip floats below Berit's feet.
  - `out/c7-172-at-lock-path.jpg`: Berit stands fully inside the right edge at `lock-path`.

---

### 12. Cabin `back_again` left Emeric off screen while Berit faced the back wall, and `board-notice` clipped `"town."`
- **Fault:** When Emeric returned in `lock_cabin.back_again`, Berit stayed facing the back wall and the camera left Emeric off screen to the left; and on the Water Board notice close-up, `"town."` touched the paper's right edge.
- **Files and lines:** `play/src/chapter7.js` lines 99, 230; `play/src/chapter7-sets.js` line 163.
- **Old lines -> New lines:**
  - `chapter7.js` L99: added `w.b.face = w.b.x > A.dark.x ? Math.PI - .4 : .4;` on `emeric-back`.
  - `chapter7.js` L230: added `if (E && !E.gone && !Object.keys(this.hot || {}).length) return this.hold_([[b, .6, .6], [E.b, .6, .6]], !X.up7 ? .66 : .52);` in `cabin` `near()`.
  - `chapter7-sets.js` L163: widened paper from `66..276/282` to `54..288/294` and set body text to `12.5px` at `x = 74`.
- **Still showing it mended:** `out/c7-96-line.jpg`: both Emeric on the left and Berit on the right are cleanly in frame, with Berit facing him. (`board-notice` close-up was not replayed.)

---

### 13. Stage opening, `holding-six` formations, and `holding_decision` framing and collisions
- **Faults:** At stage arrival, Pell was cut in half at the right edge and Ambrose's laundry bag popped in later; in `holding-six`, front-row porters hid back-row heads, scattered porters folded under Emeric's feet and into the laundry bag, and the strip hid the front-left porter's hands; and at `holding_decision`, Emeric was cut in half at the right edge and `work-light` overlapped him.
- **Files and lines:** `play/src/chapter7.js` lines 81, 109, 141, 144–145, 167, 231–232; `play/src/chapter7-six.js` line 12; `play/src/chapter7-phrase.js` line 157.
- **Old lines -> New lines:**
  - `chapter7.js` L81 & 109: added `X.sack = 1;` so the laundry bag is on the floor from arrival.
  - `chapter7.js` L141: `dance: { x: 3.3, z: 1.75 }` -> `dance: { x: 3.1, z: 1.75 }` and added `under: 140 / 165`.
  - `chapter7.js` L144–145: `side: { x: 9.0, z: .8, face: 2.5 }, up: { x: 5.7, z: 1.95, face: Math.PI }` -> `side: { x: 9.42, z: 1.05, face: 2.5 }, up: { x: 5.6, z: 2.2, face: Math.PI }`; added `stage.spots['bare-stage'] = { ...stage.spots['bare-stage'], x: 4.0 };`.
  - `chapter7.js` L167: `px = [5.9, 6.7, 7.6, 5.1, 4.3, 7.0], pz = [.95, 1.05, .9, .55, .8, .45]` -> `px = [5.7, 6.3, 7.0, 7.6, 6.0, 7.3], pz = [.95, 1.05, .95, .9, .55, .5]`.
  - `chapter7.js` L231–232: added `if (deciding && S === stage && E && !E.gone) return this.hold_([[b, .8, .8], [E.b, .8, .8]], .52);`, included Pell in `X.em === 'edge'` `near()`, and updated `bodySpot('emeric')` to place Berit left of Emeric (`-.8`) when right side would collide with `work-light`.
  - `chapter7-six.js` L12: re-spaced `FORM.close` and `FORM.scattered` (`close: { Wen: [-1.3, -1.1], Oskar: [-.3, -1.15], Porter1: [1.15, -1.1], Mags: [-.75, 0], Porter2: [.85, .15], Porter3: [1.55, -.35] }`, `scattered: { Wen: [-1.45, -1.15], Oskar: [-.25, -1.2], Porter1: [1.35, -1.15], Mags: [-.95, .75], Porter2: [.85, .8], Porter3: [1.65, .15] }`).
  - `chapter7-phrase.js` L157: `if (this.six) return w.hold_([[w.b, 1.7, 2.4]], .56);` -> `if (this.six) return w.hold_([[w.b, 2.0, 2.3]], .54);`.
- **Stills showing them mended:**
  - `out/c7-173-line.jpg`: Pell stands fully visible behind her desk, and the laundry bag is already on the floor behind Berit.
  - `out/c7-199-holding-six-run-18.5.jpg`: all seven dancers in `close` fold staggered in two rows with clear separation, nobody clipped, and the strip floats below their hands. (`scattered` was not replayed.)
  - `out/c7-331-at-bare-stage.jpg`: both Berit and Emeric stand cleanly inside the frame at `holding_decision`.

---

## 2. What was left, and why

### A. Faults in shared or other-chapter files (left untouched, per rules)
- **Speech boxes covering speakers' or porters' heads** (`play/src/main.js` line 77, `placeStrip`, seen at `holding-wheel`, `holding-six`, `holding-top`): shared UI placement file, also tracked separately.
- **Lingering `[space]` prompt on `"Stand behind the second curtain."`** while walking into depth (`play/src/main.js` line 127): shared choice handling.
- **`holding-wheel` bark clipped briefly by `mark it, and skip this [M]`** (`play/src/book.js` and `play/src/style.css`): shared page panel layout.
- **Watched-dance narration printing before the gather walk ends** (`play/src/main.js` line 71, `show()`): shared story runner prints the line before `playDance()`'s gather walk finishes.
- **Reeds-to-Holding join in `holding-top`: left `next` card solid black footprint vs track dashed footprints, and 1-frame `hand30`** (`play/src/chapter6-phrase.js` lines 27, 46, 99, 198, and `drive7.cjs` line 25): lives in chapter six's file. (Note: `chapter6-phrase.js` line 209 had already merged `↑ up` and `↑ hold it` into one bar on main.)
- **Stray `"arm"` label under empty dots in `laying-out` during `holding-top`** (`play/src/top.js` line 44): shared `from-the-top` runner (chapter one's unpressed arm fold).
- **Chapter five's own `from-the-top` placeholder `hold(4)` / `hold(12)`** (`play/src/chapter5-top.js` lines 20–21): other chapter's file; chapter seven now uses chapter four's keys directly in `chapter7-top.js`.
- **Two-pixel closeness between `land` and `Hold →.` under the chapter-four strip in `holding-top`** (`play/src/top.js` line 55): shared strip height.
- **Second left curtain (`q = 353..464`) not cut out into `box-drape-left.webp`** (`play/src/rooms.js` line 42 and `play/art/gen/box-drape-left.webp`): shared room definition and art asset; mended in chapter seven by placing Berit behind the foreground curtain cut-out (`drape-left`) in `chapter7.js` and `chapter7-watched.js`.

### B. Taste and deliberate design choices (left untouched)
- **Same-row relay bars meeting end to end without an overlap tab** (`play/src/chapter7-phrase.js` line 204): a comment in the file explicitly records that a brown tab was tried and removed because the developer found it confusing.
- **Long stretches of Space-key talk** (18, 16, 13, 11–12 consecutive lines), **29-second single-key `laying-out` opening** in `holding-top`, and **10-second floor stay pacing**: story and dance pacing.
- **Watched-dance gather walks** (`holding-place`, `holding-restored`, `holding-remade`): `HANDOFF.md` requires that nobody vanishes or teleports.
- **Berit's bag picked up automatically as she passes it on her way out** (`chapter7.js` line 196, `carries()`): deliberate convenience design; only the distant life-ring jump was tightened.
- **Emeric's subtle head turn scale in Remake** (`chapter7-watched.js` line 32) and **Pell's desk being off screen right during `curtain` (`"At the desk, Pell has stopped looking for the pencil."`)**: desk is 8.1 m from the left curtain, wider than the 6.1 m stage viewport at zoom 1.
- **`holding-stay` page sentence brevity** (`"Change from one key to the other on one. Touch nothing else."`) and **Emeric walking through the narrow cabin doorway** (`r1-restore-073`, `086`, `126`): clear in context and constrained by the doorway width.
- **Opening walk to the far side of the wheel** (`gate-wheel` spot): Emeric stands on the right of the wheel so Berit must stand on the left to hold the opposite spokes.

### C. Already mended on main before G33
- **Ebb-to-Reeds blind join in `holding-top`:** `chapter7-top.js` line 35 (`E.data.then = { key: 'left', word: 'the wind,' }`) and `chapter5-phrase.js` line 219 already preview Reeds on the breath strip (confirmed in `out/c7-260-holding-top-inner-41.8.jpg`).
- **Reeds `↑ up` and `↑ hold it` split pills:** already merged in `chapter6-phrase.js` line 209.

---

## 3. Copied outputs

### Ink check: `node run.mjs tool story/check/later.cjs 7`
```text
chapter 7 by itself: compile messages: 0 [] | walks 1000, reached the end 1000 | words said, shortest 2423, middle 2519 | most choices 138 | endings { leave: 367, remake: 330, restore: 303 }
  lines never reached: 0 [] | said in passing: 67 | problems: 0 [] | long dashes: 0
  rounds: holding-wheel holding-go holding-stop holding-round holding-stay holding holding-six holding-top holding-again holding-heart holding-top-heart 
  dances: holding-short holding-place holding-left holding-remade holding-restored 
  acts: bag-down radio-calls wheel-pin emeric-up emeric-in bag-table emeric-gauge emeric-back letter-pocket emeric-out bag-out gates-open ship-through log-written stage-edge right-pattens report-look places-learn porters-tea places-holding pell-looks curtain-swings
```

### Build: `node run.mjs build`
```text
built dist/index.html
```

### Main full play: `node run.mjs tool TOP=1 SHOTS=2 PAGES=350 TALK=1 play/tools/drive7.cjs '?figure=plain&chapter=7' ../../../out/c7- 'Stand close,Restore' 2900`
```text
   {"id":"holding-wheel","hangs":"","value":0.8,"s":20.8}
   {"id":"holding-go","hangs":"","lo":3248,"hi":3309,"big":0.4,"bigAt":3260,"value":0.8,"s":10.7}
   {"id":"holding-stop","hangs":"","lo":3285,"hi":3369,"big":0.3,"bigAt":3336,"value":0.8,"s":8.9}
   {"id":"holding-round","hangs":"","lo":3345,"hi":3429,"big":0.7,"bigAt":3420,"value":0.8,"s":11.3}
   {"id":"holding-stay","hangs":"","lo":3405,"hi":3611,"big":0.4,"bigAt":3477,"value":0.8,"s":13.7}
   {"id":"holding","hangs":"","lo":3248,"hi":3611,"big":0.5,"bigAt":3471,"value":0.7,"s":17.6}
   {"id":"holding-six","hangs":"","lo":3248,"hi":3611,"big":1,"bigAt":3520,"value":0.9,"s":20.5}
   {"id":"holding-top","hangs":"hand30","lo":160,"hi":3611,"big":2.8,"bigAt":3246,"value":null,"s":130.5}
474s ended at the card | holding restore sure 0.9
down together left+right in holding-wheel@6, holding-wheel@11, holding-wheel@16, holding-wheel@21, holding-wheel@23, holding-wheel@25 | right+up in holding-go@5, holding-stop@5, holding@5, holding-six@5, holding-top:herring@-12, holding-top:mooring-piet@36 | space+up in holding-stop@6, holding-round@14, holding-stay@14, holding@6, holding@14, holding-six@6 | down+space in holding-stop@7, holding-round@9, holding-round@15, holding-stay@15, holding-stay@16, holding-stay@21 | left+space in holding-round@11, holding@11, holding-six@11, holding-top:mooring-noor@7, holding-top:inner mooring-piet@15, holding-top:inner mooring-piet@33 | right+space in holding-round@13, holding@13, holding-six@13, holding-top:inner mooring-piet@6, holding-top:inner mooring-piet@24, holding-top:inner mooring-piet@5 | down+up in holding-top:rise@-15, holding-top:rise@-14, holding-top:rise@-13, holding-top:mooring-noor@18, holding-top:mooring-noor@24, holding-top:mooring-piet@29 | down+right in holding-top:mooring-noor@15, holding-top:mooring-noor@17, holding-top:mooring-noor@20, holding-top:mooring-noor@22, holding-top:mooring-piet@37 | left+up in holding-top:inner mooring-piet@12 | down+right+space in holding-top:inner mooring-piet@24 | left+space+up in holding-top:inner mooring-piet@36
walked by itself []
errors []
```

### Targeted play after curtain occlusion and Pell timing polish: `node run.mjs tool SHOTS=2 PAGES=400 TALK=1 play/tools/drive7.cjs '?figure=plain&from=curtain' ../../../out/c7-curt- 'Restore' 400`
```text
106s ended at the card | holding restore sure 0.9
down together 
walked by itself []
errors []
```

### Targeted `ROUGH=1` play after stay-warning and early-`↓` hand-over polish: `node run.mjs tool ROUGH=1 ONLY=holding-stay SHOTS=0.5 TALK=1 play/tools/drive7.cjs '?figure=plain&from=slack' ../../../out/c7-rough- '' 120`
```text
   {"id":"holding-round","hangs":"","lo":3345,"hi":3429,"big":0.7,"bigAt":3374,"value":0.8,"s":11.4}
   {"id":"holding-stay","hangs":"gap15 gap16","lo":3405,"hi":3611,"big":0.7,"bigAt":3500,"value":0.5,"s":15.5}
33s ended at holding-stay | holding  sure 0
down together down+space in holding-round@9, holding-round@15, holding-stay@15, holding-stay@21, holding-stay@26 | left+space in holding-round@11, holding-stay@18 | right+space in holding-round@13 | space+up in holding-round@14, holding-stay@14 | down+left in holding-stay@23
walked by itself []
errors []
```

---

## 4. What was not played

- `LATE=1`, `TWO=1`, `PRESS=1`, `MARK=1`, `RELOAD=1`, `HEART=1`, `AGAIN=1`, and `CARD=1`.
- The `Remake` and `Leave` endings (only `Restore` was played) and the `Spread out` (`scattered`) formation of `holding-six` (only `Stand close` was played).
- The Water Board notice close-up (`board-notice`), the unvisited `pattens` branch in `lock_cabin.back_again`, `holding-go` gap at pulse 4+ under `ROUGH=1`, `holding-top-heart`'s final Holding stretch, and the exact 0.6-count `mooring-piet` to `Ebb` join prompt or `"They are going to the wall."` wait prompt on screen.
- Audio/sound cues (running browser muted) and frame times (other jobs share the graphics chip).
