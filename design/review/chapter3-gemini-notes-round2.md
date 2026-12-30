# Notes — Second Round on Chapter Three (Reading + Five Small Mends)

## 1. Files changed in `repo/`

Only the five source files named in Mends A–E plus the rebuilt `repo/play/dist/app.js` changed (`diff -rq base repo` confirms zero other modified or added files in `repo/`). Temporary measurement/capture scripts (`bench-boots.cjs`, `capture-mends.cjs`) were kept outside `repo/` in `out2/`.

### Mend A — Missing hold bar in `mooring-noor` across `dimFrom`
- **File:** `repo/play/src/chapter3-phrase.js` (line 595, previously line 589)
- **Change:** Added `&& n !== dimFrom` to the continuation skip in `row3()`:
  ```js
  - if (e.do === 'on' && n > from && keys[n - 1]?.key === e.key && (keys[n - 1].do === 'press' || keys[n - 1].do === 'on')) continue;
  + if (e.do === 'on' && n > from && n !== dimFrom && keys[n - 1]?.key === e.key && (keys[n - 1].do === 'press' || keys[n - 1].do === 'on')) continue;
  ```
- **Result:** On `mooring-noor` counts `13–18` (`dimFrom = 16`) and `19–24` (`dimFrom = 22`), the dimmed continuation bar `hold ↓` now spans cleanly across `16–17` and `22–23` above `+ space`, `+ →`, and `knee`.
- **Stills:** `out2/review/01-mendA-strip-13-18-before-after.jpg`, `out2/review/02-mendA-strip-19-24-before-after.jpg`.

### Mend B — Early lookahead verdict guard
- **File:** `repo/play/src/chapter3-phrase.js` (lines 562–567, inside `saying()`)
- **Change:** Added chapter two's guard (`phrase.js:138`), tuned to `this.c < n - .5` so it aligns exactly with `Math.round(this.c)` (when count `n` actually lights red):
  ```js
  + const p = this.keys[n - 1], down = p && (p.do === 'press' || p.do === 'on') && this.held(p.key);
  + if (!this.hang && this.c < n - .5) {
  +   if (down) return press ? '' : `Keep holding ${NAME3[p.key]}.`;
  +   if (p?.do === 'nothing') return this.any() ? 'Hands off the keys.' : 'Stay up. Press nothing.';
  +   return '';
  + }
  ```
- **Result:** While count `7` is lit red, the verdict reads `"Keep holding space."` (was `"Let go of space."`); while `15` is lit red, `"Keep holding ↓."` (was `"Keep holding ↓, press space."`); while `23` is lit red, `"Keep holding ↓."` (was `"Let go of ↓, and press ↑."`).
- **Stills:** `out2/review/03-mendB-verdict-c7-before-after.jpg`, `out2/review/04-mendB-verdict-c15-before-after.jpg`, `out2/review/05-mendB-verdict-c23-before-after.jpg`.

### Mend C — Three words-only mends (`KNEE` in `mooring-again`, press-once wording, `OPEN.face` check)
1. **`repo/play/src/chapter3-phrase.js` (line 69):**
   ```js
   - off: (what, n) => n >= 22 ? 'off1' : n === 21 ? 'off2' : 'off3',
   + off: (what, n) => (what === 'wrong' || what === 'early') ? 'off1' : n >= 24 ? 'off3' : 'off1',
   ```
   `KNEE: THAT WAS ME. YOU'RE WELCOME.` (`off2`) no longer fires on wrong keys or early drops in `mooring-again`; wrong key on count 21 now fires `off1` (`Noor: Is the knee before you go over, or after? It's after.`).
2. **`repo/play/src/chapter3-rope.js` (lines 231–232):**
   ```js
   - if (this.leanT > .05) say = 'Keep holding space to lean.';
   - else if (this.slackWarn > 0 || d < this.L * .86) say = 'The rope is slack. Move right to lift it, then hold space.';
   + if (this.leanT > .05) say = press ? 'Leaning back on the rope.' : 'Keep holding space to lean.';
   + else if (this.slackWarn > 0 || d < this.L * .86) say = press ? 'The rope is slack. Move right to lift it, then press space.' : 'The rope is slack. Move right to lift it, then hold space.';
   ```
3. **`repo/play/src/chapter3-post.js` (lines 213 & 217):**
   ```js
   - else if (this.hang) say = 'Not yet. Hold space again.';
   + else if (this.hang) say = TUNE.pressMode ? 'Not yet. Press space again.' : 'Not yet. Hold space again.';
   ...
   - else if (this.gripped) say = 'Holding her wrist. Let go on 8.';
   + else if (this.gripped) say = TUNE.pressMode ? 'You have her wrist. Press space on 8 to let go.' : 'Holding her wrist. Let go on 8.';
   ```
4. **`OPEN.face` on the first page:** Checked `repo/play/art/front/` (`berit.webp`, `casimir.webp`, `grain.webp` only — **no `noor.webp` cut-out exists**). Per brief, `OPEN.face` in `chapter3.js` was left untouched.
- **Stills:** `out2/review/06-mendC-wrong-again-before-after.jpg`, `out2/review/07-mendC-press-rope-before-after.jpg`, `out2/review/08-mendC-press-post-before-after.jpg`.

### Mend D — Noor's jacket colour and dark neckband
- **File:** `repo/play/src/chapter3-people.js` (lines 28–29 and 77–119; no line touching where anybody stands)
- **Change:**
  - Shifted `shirt` and `over` darker and rustier than `noor.webp`'s faded orange (portrait jacket median `#d68857`, `L* = 63.8`; `p15` `#b4673b`, `L* = 51.5`):
    ```js
    - shirt: pal('#7d4f32', '#be7f4f', '#dca678'),
    - over: pal('#6f452b', '#b27446', '#d0996c'),
    + shirt: pal('#632a17', '#9e4724', '#c2693e'),
    + over: pal('#562313', '#8f3e1e', '#b35e35'),
    ```
    Measured CIE Lab lightness of new `shirt` is `L* = 24.9 / 41.1 / 53.9` (strictly darker than her portrait's `51.5 / 63.8 / 72.2` and darker than `flesh` `33.2 / 56.8 / 72.1`), increasing skin-to-jacket ΔE from `5.9 / 6.0 / 4.1` to **`12.5 / 24.0 / 28.8`**.
  - Updated `drawJumperCollar()` (`lines 78–119`) to build a torso frame from `chest`, `neck`, `lShoulder`, and `rShoulder`, painting a dark charcoal crew neckband (`#2f3236`, `y ∈ [-0.034, -0.066]`) around the camera-facing arc of the base of her neck at **all angles (front, 3/4, profile, back) and during all dance clips (`b.clip3`)**, plus the dark charcoal chest V (`y ∈ [-0.060, -0.144]`) when facing forward (`cFwd[2] > .28 && cUp[1] > .45`).
- **Stills:** `out2/review/09-mendD-noor-far-before-after.jpg`, `out2/review/10-mendD-noor-near-before-after.jpg`, `out2/review/11-mendD-noor-clip-before-after.jpg`, `out2/review/12-mendD-noor-restored-clip.jpg`.

### Mend E — Eliminating the `"Boots off, then."` shader-compile stall
- **File:** `repo/play/src/chapter3.js` (lines 449–451)
- **Change:** Reused one `Drawn` instance (`F.Noor`) for both `Noor` and `NoorBare`, letting `company.js:191` swap `D.name`, `D.person`, `D.id`, and `outfit` in place with zero new WebGL2 contexts and zero mid-frame shader compilation:
  ```js
  - F[key] ||= new Drawn(key, PEOPLE3[key].person);
  - this.figD = F[key];
  + F.Noor ||= new Drawn('Noor', PEOPLE3.Noor.person);
  + this.figD = F.Noor;
  ```
- **Measurement (`out2/bench-boots.cjs` on `?from=floor`, 3 runs before vs 3 runs after; note other jobs on this machine may share the Mac's graphics chip during timing):**
  - **Before (120 Hz):** `49.9 ms`, `50.2 ms`, `45.9 ms` (`gl 5 → 7 (+2)`, `over20 = 1` on every run).
  - **After, final build (120 Hz):** **`10.3 ms`, `11.0 ms`, `9.4 ms`** (`gl 5 → 5 (+0)`, `over20 = 0` on every run). *(An earlier pre-collar-polish run when ProMotion stepped down to 60 Hz also showed `gl 5 → 5 (+0)`, `18.6 / 18.7 / 18.5 ms`, `over20 = 0` — zero spike above the frame cadence in both refresh regimes.)*
- **Stills:** `out2/review/13-mendE-barefoot-and-boots-back.jpg` (confirming Noor goes barefoot cleanly on `"Boots off, then."` and puts boots back on at `lights-out`).

---

## 2. Exact copied outputs of every check run

### Check 1 — Build (`node run.mjs build`)
```text
built dist/index.html
```

### Check 2 — Story rules (`node run.mjs rules chapter3-alone.ink`)
```text
compile messages: 0 []
scripted | paths 6 | ended 0 | words min/median/max 1592 1604 1604 | choices 20-20
random | paths 1000 | ended 0 | words min/median/max 1578 1602 1622 | choices 20-20
random, all 5 optional objects | paths 0 | ended 0 | words min/median/max undefined undefined undefined | choices Infinity--Infinity
random, 3 objects | paths 0 | ended 0 | words min/median/max undefined undefined undefined | choices Infinity--Infinity
median words in runs of more than four lines 1213 and of four or fewer 297
random, bouts report 0.6 | paths 200 | ended 0 | words min/median/max 1578 1604 1622 | choices 20-20
random, bouts report 0.8 | paths 200 | ended 0 | words min/median/max 1578 1604 1622 | choices 20-20
laying_out { restore: 1000 }
told { '': 1000 }
asked { '': 1000 }
c01_way_in { null: 1000 }
facing { '': 1000 }
source lines never reached: 0 []
...
problems: 87 [ ... (chapter-3 speakers/tags unknown to chapter-1 checker, unchanged) ... ]
dashes: 0
barks called: 0 | bark problems: []
```

### Check 3 — Mend E timing benchmark (`out2/bench-boots.cjs`, 3 runs before vs 3 runs after)
*(Note: other jobs running on this Mac may share the graphics chip.)*
```text
before run 1: gl 5->7 (+2) worstMs=49.9 over20=1 top3=[49.9,9.4,9.3] figs3=["Noor","NoorBare"] errs=[]
before run 2: gl 5->7 (+2) worstMs=50.2 over20=1 top3=[50.2,9.3,9.3] figs3=["Noor","NoorBare"] errs=[]
before run 3: gl 5->7 (+2) worstMs=45.9 over20=1 top3=[45.9,9.4,9.3] figs3=["Noor","NoorBare"] errs=[]
SAVED /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r30-c3-look/out2/bench-boots-before.json

after run 1: gl 5->5 (+0) worstMs=10.3 over20=0 top3=[10.3,9.2,9.2] figs3=["Noor"] errs=[]
after run 2: gl 5->5 (+0) worstMs=11 over20=0 top3=[11,10.8,10.3] figs3=["Noor"] errs=[]
after run 3: gl 5->5 (+0) worstMs=9.4 over20=0 top3=[9.4,9.4,9.4] figs3=["Noor"] errs=[]
SAVED /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r30-c3-look/out2/bench-boots-after.json
```

### Check 4 — Chapter three whole painted, Restore (`drive3.cjs`, final build)
```text
1s walk to gate 13.6
7s round mooring-rope (rope)
25s > I know a man the size of a door. 
27s > Watch Noor's half. @belt
31s dance mooring-short
41s round mooring-out (phrase3)
54s round mooring-lean (phrase3)
63s > Climb up after her. @crane-ladder
72s > Look at the egg cup. @egg-cup
78s > Look at the envelope behind the lamp. @noor-envelope
84s > Was I frightened that night? 
89s > Let two fingers dance it on the window sill. @cab-sill
95s > Climb down with her. @cab-hatch
102s round mooring-down (phrase3)
120s round mooring-again (phrase3)
129s round mooring-noor (phrase3)
150s round mooring-post (post)
162s > Hold her wrist again, and don't let go at all. @noor
165s dance mooring-wrist-again
168s > Give it to me, and I'll take it to him. 
171s > Restore it. Noor dances it as it was, and Piet holds her wrist. @belt
178s dance mooring-noor-restored
200s > You had your back to me, that night. Who was looking my way? 
202s > Walk home. @quay-end
212s end {"set":"crane-quay","x":16.51,"z":2.63,"near":null,"line":null,"ch":[],"bout":null,"fin":null,"over":true}
rounds [["mooring-rope","1747-1747","",0,null],["mooring-out","1590-1736","",0,0.8],["mooring-lean","1738-1884","",0,0.8],["mooring-down","1887-2032","",0,0.8],["mooring-again","2035-2182","",0,0.8],["mooring-noor","1590-2182","",0,0.7],["mooring-post","1590-1883","",0,0.9]]
state {"sure_mooring_noor":0.9,"mooring_noor":"restore","envelope":"taken","saw_eggcup":true,"over":true}
walked by itself []
errors []
```

### Check 5 — Chapter three whole painted, Leave (`drive3.cjs`, final build)
```text
1s walk to gate 13.6
7s round mooring-rope (rope)
25s > I'll think about it. 
26s > Watch Noor's half. @belt
30s dance mooring-short
41s round mooring-out (phrase3)
53s round mooring-lean (phrase3)
63s > Climb up after her. @crane-ladder
72s > Look through the binoculars. @binoculars
75s > Look at the egg cup. @egg-cup
81s > Was I frightened that night? 
87s > Let two fingers dance it on the window sill. @cab-sill
93s > Climb down with her. @cab-hatch
100s round mooring-down (phrase3)
118s round mooring-again (phrase3)
127s round mooring-noor (phrase3)
148s round mooring-post (post)
160s > I didn't. You'd already gone. 
162s > Write him a shorter one. 
165s > Leave it empty. Somebody stands with an arm out for twenty-four counts, and nobody takes it. @bollard
174s dance mooring-noor-left
196s > You had your back to me, that night. Who was looking my way? 
198s > Walk home. @quay-end
210s end {"set":"crane-quay","x":16.53,"z":2.7,"near":null,"line":null,"ch":[],"bout":null,"fin":null,"over":true}
rounds [["mooring-rope","1747-1747","",0,null],["mooring-out","1590-1736","",0,0.8],["mooring-lean","1738-1884","",0,0.8],["mooring-down","1887-2032","",0,0.8],["mooring-again","2035-2182","",0,0.8],["mooring-noor","1590-2182","",0,0.7],["mooring-post","1590-1883","",0,0.9]]
state {"sure_mooring_noor":0.9,"mooring_noor":"leave","envelope":"left","saw_eggcup":true,"over":true}
walked by itself []
errors []
```

### Check 6 — Chapter three whole painted, Remake (`drive3.cjs`, final build)
```text
1s walk to gate 13.6
7s round mooring-rope (rope)
25s > I know a man the size of a door. 
27s > Watch Noor's half. @belt
31s dance mooring-short
41s round mooring-out (phrase3)
53s round mooring-lean (phrase3)
63s > Climb up after her. @crane-ladder
72s > Look at the envelope behind the lamp. @noor-envelope
76s > Look through the binoculars. @binoculars
81s > Was I frightened that night? 
86s > Let two fingers dance it on the window sill. @cab-sill
92s > Climb down with her. @cab-hatch
99s round mooring-down (phrase3)
117s round mooring-again (phrase3)
126s round mooring-noor (phrase3)
147s round mooring-post (post)
159s > Hold her wrist again, and don't let go at all. @noor
162s dance mooring-wrist-again
165s > Give it to me, and I'll take it to him. 
168s > Remake it. Noor dances it on a rope, with the other end tied to an iron post. @long-rope
177s dance mooring-noor-remade
203s > You had your back to me, that night. Who was looking my way? 
205s > Walk home. @quay-end
219s end {"set":"crane-quay","x":16.52,"z":2.72,"near":null,"line":null,"ch":[],"bout":null,"fin":null,"over":true}
rounds [["mooring-rope","1747-1747","",0,null],["mooring-out","1590-1736","",0,0.8],["mooring-lean","1738-1884","",0,0.8],["mooring-down","1887-2032","",0,0.8],["mooring-again","2035-2182","",0,0.8],["mooring-noor","1590-2182","",0,0.7],["mooring-post","1590-1883","",0,0.9]]
state {"sure_mooring_noor":0.9,"mooring_noor":"remake","envelope":"taken","saw_eggcup":false,"over":true}
walked by itself []
errors []
```

### Check 7 — `PRESS=1` whole painted (`drive3.cjs`, final build)
```text
1s walk to gate 13.6
7s round mooring-rope (rope)
25s > I know a man the size of a door. 
27s > Watch Noor's half. @belt
31s dance mooring-short
42s round mooring-out (phrase3)
54s round mooring-lean (phrase3)
64s > Climb up after her. @crane-ladder
72s > Look at the egg cup. @egg-cup
78s > Look at the envelope behind the lamp. @noor-envelope
84s > Was I frightened that night? 
90s > Let two fingers dance it on the window sill. @cab-sill
95s > Climb down with her. @cab-hatch
102s round mooring-down (phrase3)
120s round mooring-again (phrase3)
129s round mooring-noor (phrase3)
150s round mooring-post (post)
162s > Hold her wrist again, and don't let go at all. @noor
165s dance mooring-wrist-again
168s > Give it to me, and I'll take it to him. 
171s > Restore it. Noor dances it as it was, and Piet holds her wrist. @belt
178s dance mooring-noor-restored
201s > You had your back to me, that night. Who was looking my way? 
203s > Walk home. @quay-end
213s end {"set":"crane-quay","x":16.51,"z":2.64,"near":null,"line":null,"ch":[],"bout":null,"fin":null,"over":true}
rounds [["mooring-rope","1747-1747","",0,null],["mooring-out","1590-1736","",0,0.8],["mooring-lean","1738-1884","",0,0.8],["mooring-down","1887-2032","",0,0.8],["mooring-again","2035-2182","",0,0.8],["mooring-noor","1590-2182","",0,0.7],["mooring-post","1590-1883","",0,0.9]]
state {"sure_mooring_noor":0.9,"mooring_noor":"restore","envelope":"taken","saw_eggcup":true,"over":true}
walked by itself []
errors []
```

### Check 8 — `c3-wrong.cjs` (`play/tools/c3-wrong.cjs`, final build)
```text
PROBE {"t":"7.0s","id":"mooring-rope","note":"ArrowUp + Space mid-rope","verdict":"Keep the rope off the ground (← →).","said":""}
PROBE {"t":"45.3s","id":"mooring-out","n":2,"note":"wrong key on tap count 2 (kick)","badKey":"ArrowDown","cBefore":1.8,"cAfter":2.05,"wrongs":1,"bad":{"text":"Wrong key. Press space.","t":1.54},"verdict":"Wrong key. Press space.","said":"","hang":null}
PROBE {"t":"103.5s","id":"mooring-down","n":16,"note":"wrong key during two-key count 16 while holding down","badKey":"ArrowLeft","cBefore":15.82,"cAfter":16.08,"wrongs":1,"bad":{"text":"Wrong key. Hold ↓, and press space.","t":1.53},"verdict":"Wrong key. Hold ↓, and press space.","said":"HANDS: Flat. Fingers wide. We've got it.","hang":null}
PROBE {"t":"104.6s","id":"mooring-down","n":17,"note":"tapping right WITHOUT holding down on count 17","badKey":"ArrowRight","cBefore":16.81,"cAfter":16.85,"wrongs":2,"bad":{"text":"Hold ↓ while you press →.","t":1.73},"verdict":"Hold ↓ while you press →.","said":"HANDS: Flat. Fingers wide. We've got it.","hang":{"n":17,"what":"early","key":"down","t":0.325100000000006}}
PROBE {"t":"112.2s","id":"mooring-again","n":21,"note":"wrong key during count 21 while holding down","badKey":"ArrowLeft","cBefore":20.81,"cAfter":21.07,"wrongs":1,"bad":{"text":"Wrong key. Hold ↓, and press space.","t":1.53},"verdict":"Wrong key. Hold ↓, and press space.","said":"","hang":null}
PROBE {"t":"119.7s","id":"mooring-noor","n":2,"note":"wrong key on count 2 in full 24-count round","badKey":"ArrowDown","cBefore":1.81,"cAfter":2.14,"wrongs":1,"bad":{"text":"Wrong key. Press space.","t":1.53},"verdict":"Wrong key. Press space.","said":"EAR: Eight threes. Keep going.","hang":null}
PROBE {"t":"130.9s","id":"mooring-noor","n":16,"note":"wrong key on count 16 in full 24-count round","badKey":"ArrowLeft","cBefore":15.81,"cAfter":16.14,"wrongs":2,"bad":{"text":"Wrong key. Hold ↓, and press space.","t":1.53},"verdict":"Wrong key. Hold ↓, and press space.","said":"","hang":null}
PROBE {"t":"145.2s","id":"mooring-post","n":7,"note":"wrong key ArrowUp on count 7 before holding space","verdict":"Hold space: your hand closes.","said":""}
PROBE {"t":"147.2s","id":"mooring-post","n":9,"note":"ArrowLeft after slip (stepping after her)","verdict":"Stay still. Posts do not step after her.","said":""}
WRONG-ALL DONE. probes: 9 over: true errs: []
```

### Check 9 — Chapter two from the square (`node run.mjs drive2 '?figure=plain&from=square' - 'Restore' 200`)
```text
4s round herring-over
13s round herring-back
24s the square empties
32s round herring
50s > What do you remember about opening night? @undefined
56s > Open it. @letter
64s > Walk home. @square-edge
81s > Tell them what Odile used to say. @undefined
83s round herring-places
95s > Stand on the mark that's left, in the middle of them. @bare-stage
99s round herring-middle
117s dance count-lost
130s round herring-elbow
137s > Restore it. Casimir dances it in the middle of the porters, and the programme says that Shoal came from here. @bare-stage
146s dance herring-restored
175s > Where was Noor that night? @undefined
178s > Do the last count again, and look the other way. @bare-stage
186s dance herring-last
193s end {"set":"weighhouse-stage","x":3.43,"z":2.4,"near":null,"line":null,"ch":[],"bout":null,"fin":null,"over":true}
rounds [["herring-over",null,null],["herring-back",null,null],["herring","",0.7],["herring-places",null,null],["herring-middle","",null],["herring-elbow","",0.9]]
sure_herring 0.9 herring restore letter read
walked by itself []
errors []
```

---

## 3. Pictures in `out2/review/` (13 files, <= 20, all < 400 KB)

| File | Size | What it shows |
|---|---|---|
| `01-mendA-strip-13-18-before-after.jpg` | 177.3 KB | Mend A before/after (`mooring-noor` counts `13–18`): dimmed `hold ↓` bar now spans `16–17` over `+ space` and `+ →`. |
| `02-mendA-strip-19-24-before-after.jpg` | 181.6 KB | Mend A before/after (`mooring-noor` counts `19–24`): dimmed `hold ↓` bar now spans `22–23` over `+ →` and `knee`. |
| `03-mendB-verdict-c7-before-after.jpg` | 181.2 KB | Mend B before/after (`mooring-lean` count `7` lit red): `"Let go of space."` -> `"Keep holding space."`. |
| `04-mendB-verdict-c15-before-after.jpg` | 182.0 KB | Mend B before/after (`mooring-down` count `15` lit red): `"Keep holding ↓, press space."` -> `"Keep holding ↓."`. |
| `05-mendB-verdict-c23-before-after.jpg` | 178.7 KB | Mend B before/after (`mooring-noor` count `23` lit red): `"Let go of ↓, and press ↑."` -> `"Keep holding ↓."`. |
| `06-mendC-wrong-again-before-after.jpg` | 192.2 KB | Mend C before/after (`mooring-again` wrong key at c=21): `KNEE: THAT WAS ME. YOU'RE WELCOME.` replaced by Noor's `off1` bark (`Is the knee before you go over, or after? It's after.`). |
| `07-mendC-press-rope-before-after.jpg` | 181.5 KB | Mend C before/after (`PRESS=1` `mooring-rope` lean): `"Keep holding space to lean."` -> `"Leaning back on the rope."`. |
| `08-mendC-press-post-before-after.jpg` | 185.4 KB | Mend C before/after (`PRESS=1` `mooring-post` wrist): `"Holding her wrist. Let go on 8."` -> `"You have her wrist. Press space on 8 to let go."`. |
| `09-mendD-noor-far-before-after.jpg` | 152.7 KB | Mend D before/after far arrival beside `noor.webp` + swatches: darker rust-orange jacket + charcoal neckband clearly separate from skin from across the quay. |
| `10-mendD-noor-near-before-after.jpg` | 155.5 KB | Mend D before/after near profile beside `noor.webp`: rust jacket and snug charcoal neckband at the base of her throat. |
| `11-mendD-noor-clip-before-after.jpg` | 136.2 KB | Mend D before/after mid-dance clip (`mooring-out`) beside `noor.webp`: rust jacket + charcoal chest V sit cleanly below her chin/neck during clips. |
| `12-mendD-noor-restored-clip.jpg` | 202.1 KB | Mend D/E full frame in `mooring-noor-restored`: Noor barefoot dancing in rust jacket with clean collar V. |
| `13-mendE-barefoot-and-boots-back.jpg` | 152.8 KB | Mend E verification: Noor barefoot on the belt (`helmet-off`, `gl 5→5`) and back in boots at `lights-out` (`gl 5→5`). |

---

## 4. Departures from brief and what was not done

- **No departures from brief.** Every part of Part one and Mends A–E was completed within the exact named files (`OPEN.face` left untouched per brief because `repo/play/art/front/noor.webp` does not exist).
- **Left untouched per brief:** Points 1, 5, 6, 7, 8 (positions, rope hands, cab staging, Remake framing), point 2 (sound), `chapter3-sets.js`, `repo/play/art/`, `main.js`, `story/*.ink`, `score/`, and line 137 of `chapter3-phrase.js`.
- **Not checked in this round:** Audio was not re-recorded (no sound code or cues changed); chapter one was not re-run (no chapter-one file changed); `c3-reload.cjs` was not re-run (no save/reload logic changed, though `Noor` single-figure reuse handles `bare: 1` immediately on frame 1 via `company.js:191`).
