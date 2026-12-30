# Chapter Three ("Mooring, her half") — Build Notes & Verification

## 1. Step One: Hand-withdrawal check (frames 1744–1787)

Full findings are in `out/hand.md`, backed by two four-angle contact sheets (`turns=200,290,90,340`, `who=bare`, `src=/gemini/r28-chapter3/repo/src/figure.js`, every 3rd frame):

- `out/hand-1740-1761.jpg` (`out/hand-1740-1761.json`)
- `out/hand-1764-1788.jpg` (`out/hand-1764-1788.json`)

**Verdict: Yes.** Between frames 1753 and 1769 the dancer actively bends her extended right elbow from straight (178°) to tightly folded (63°), pulling her right hand inward to her own chest (hand-to-chest distance drops from 696 mm to 367 mm) as she rises onto her right leg and rotates ~180°, before unfolding upward the other way from frame 1770 onward. Nothing pulls it outward and it does not drop limp. The chapter's turn holds, so Chapter Three was built.

---

## 2. Files Added and Hooks in Existing Files

### New files in `repo/`

| File | Lines | Purpose |
|---|---:|---|
| `repo/play/build3.mjs` | 17 | Compiles `repo/story/chapter3-alone.ink` into `window.MARKING_STORY_3` and embeds `repo/play/art/chapter3/*.webp` into `window.MARKING_ART` (same pattern as `build2.mjs`). |
| `repo/play/src/chapter3.js` | 507 | Chapter 3 entry (`?chapter=3`, `?from=quay|cab|floor|mooring-decision`), own save key (`marking-play-3-1`), carryover helper (`onward3` adds "Go on to the third chapter" on chapter 2's closing card without editing `chapter2.js`), closing card (`closing3`), `DECIDE_MAP` (`belt`/`bollard`/`long-rope` -> `restore`/`leave`/`remake`), `tell3` act handlers (`flat-hand`, `ship-horn`, `box-swings`, `knuckles`, `fingers-fall`, `palms`, `helmet-off`, `letter-over`, `lights-out`, `hum`), outfit toggling (coat off + shoes on for visit-1 belt rounds; barefoot from Noor's `"Boots off, then."` onward), painted Noor rendering, and lightweight WebAudio stand-ins (`synthHorn`, `synthHum`). |
| `repo/play/src/chapter3-clip.js` | 118 | Frame/count mapping across frames 1590–2182 (`COUNTS3 = 24`, `COUNT3 = 24.7083` frames/count, `SUNG3 = 0.8 s`, `LEARN3 = 1.0667 s`, `WRIST_GO = 1760`), `pose3`, `reach3`, `postSpot`, `wear3` (smooth clip blending + rubber-belt foot/hand contact sounds), and `reachPost` (post arm IK to meet/hold/recoil from Noor's right wrist). |
| `repo/play/src/chapter3-phrase.js` | 659 | Rung-3 phrase engine (`kind: 'phrase3'`, `as: 'phrase'`) built cleanly in its own file without modifying `phrase.js`. Supports two keys at once (`do: 'on', key: 'down', tap: 'space'|'right'` — hold ↓ while tapping space/→ on counts 16–17 and 21–22), plain single-key opening (`mooring-out`), lean & balance hands-off (`mooring-lean`), wind-in backwards 1917→1866 (`mooring-down`), pupil-following 0.8 counts behind (`mooring-again`), full-speed 24-count run with threes strip (`mooring-noor`: current three solid + next three pale beside it), and wait-never-restart on late/early/wrong keys. Dedicated `#steps3` strip renders simultaneous keys on a second track (`+ space`, `+ →`) directly beneath the `hold ↓` bar. |
| `repo/play/src/chapter3-rope.js` | 239 | `kind: 'rope'` (`mooring-rope`): moving left/right with Noor to keep a 4.6 m → 2.5 m pale rope off the ground (with Shift to run, Noor's raised-finger turn warning, slack/pull barks), finishing in the taut frame-1747 lean pose when holding space. Berit moves only while a key is held. |
| `repo/play/src/chapter3-post.js` | 201 | `kind: 'post'` (`mooring-post`): Berit stands still as the post while Noor dances counts 1–12 at full speed. Holding space on count 7 closes Berit's hand on Noor's wrist; at frame 1760 (0.1 s before count 8), Noor withdraws her wrist whatever is pressed, leaving Berit's hand closed and springing up slightly on empty air. Releasing space early on 7 pauses (`"Not yet. Hold space again."`) and resumes cleanly when held again. |
| `repo/play/src/chapter3-watched.js` | 225 | Watched dances (`mooring-short`, `mooring-noor-restored`, `mooring-noor-left`, `mooring-noor-remade`, `mooring-wrist-again`): includes Noor's 8-count preview, Berit standing post for Noor's full 24-count restored run, Berit holding an empty arm out for 24 counts with ticking floor counts (`Leave`), Noor dancing tied to the bollard rope and dropping it on 8 (`Remake`), and the brief repeat wrist-pull (`mooring-wrist-again`). |
| `repo/play/src/chapter3-sets.js` | 311 | Set layouts (`crane-quay`, `crane-cab`) and object cards (`egg-cup`, `noor-envelope`, `binoculars`) sized from `repo/design/chapter3/pictures.md`, plus dynamic canvas overlays: quay sky/ship/container/cab-cone/far-river-window/lights-out (`drawQuaySky`), swinging red box under cab glass floor (`drawCabBox`), catenary/taut pale rope (`drawRope`), and the two-finger windowsill paper vignette (`drawFingersFall`). |
| `repo/play/src/chapter3-people.js` | 58 | Painted Noor definitions (`Noor` with boots, `NoorBare` barefoot) cloned cleanly from `PEOPLE` (orange long-sleeved work jacket as `shirt` with `coat: 0` so raised knees/falls have zero cloth clipping, dark work trousers, dark hair bun), plus `drawHelmet` until `# act: helmet-off`. |
| `repo/play/tools/standins3.py` | 265 | Generates plain stand-in `.webp` art sized to `pictures.md` into `repo/play/art/chapter3/`. |
| `repo/play/tools/drive3.cjs` | 461 | Keyboard driver for Chapter 3 supporting all 3 endings (`Restore`, `Leave`, `Remake`), `LATE=1`, `WRONG=1`, `MARK=1`, `PRESS=1`, frame-span verification per round, stray-walk detection (`walked by itself`), and error logging. |
| `repo/play/art/chapter3/*.webp` | 7 files | `crane-quay.webp` (3000×1125), `crane-cab.webp` (2000×1125), `egg-cup-a.webp`, `egg-cup-b.webp`, `noor-envelope-a.webp`, `noor-envelope-b.webp`, `binoculars-a.webp` (all 680×380). |

### Hooks in existing files (verified via `diff -rq -x dist base repo`)

Only **two** existing files were edited. Zero edits to `chapter2*.js`, `phrase.js`, `flock.js`, `lead.js`, `src/figure.js`, `story/chapter3.ink`, `story/chapter3-alone.ink`, `motion/motion.json`, `play/src/tuning.js`, or `base/`.

1. **`repo/play/build.mjs`**
   - Line 2: added `import { third } from './build3.mjs';`
   - Lines 11–13: extracted the existing inline ink compiler callback into `const compile = ...;` and called `second(compile, ...)` followed by `third(compile, at, path.join(out, 'data.js'), js);`
2. **`repo/play/src/main.js`**
   - Line 3: `import { FROM3, tell3, before3, strip3, closing3, onward3 } from './chapter3.js';`
   - Line 38: `{ const G3 = before3(l, w, took); if (G3) { gate = G3; return true; } }` (handles the chapter-3 arrival walk gate under the crane)
   - Line 50: `tell3(l, { tale, book, card: cardLine });` (dispatches chapter-3 line tags & acts)
   - Line 93: `if (closing3(tale, sheet, again)) return; if (closing2(tale, sheet, again)) { onward3(tale); return; }` (shows chapter 3's closing card, or appends chapter 3's onward button to chapter 2's closing card)
   - Line 165: `strip3(w.bout, counting);` (updates chapter 3's two-track strip in `step()`)
   - Line 171: `...FROM3` merged into `FROM`

### Note on `phrase.js` and `chapter3.ink`

- `phrase.js` supports only single-key holds/taps per count; per instructions not to edit `phrase.js`, two-keys-at-once (`do: 'on', key: 'down', tap: 'space'|'right'`) and the threes + second-track strip were implemented in `repo/play/src/chapter3-phrase.js` (`kind: 'phrase3', as: 'phrase'`), which integrates cleanly with `bout.js`'s `data.as === 'phrase'` check.
- `repo/story/chapter3.ink` and `repo/story/chapter3-alone.ink` required **zero changes**. All tags, names, and the sixteen mended lines from `words-mends.md` are untouched.

---

## 3. Verbatim Outputs of All Checks

### Build (`node run.mjs build`)
```text
built dist/index.html
```

### Mid-line `//` comment scan across all new JS/MJS/CJS files
```text
mid-line // count: 0
```

### Chapter 3 ink rules (`node run.mjs rules chapter3-alone.ink`)
```text
compile messages: 0 []
scripted | paths 6 | ended 0 | words min/median/max 1592 1604 1604 | choices 20-20
random | paths 1000 | ended 0 | words min/median/max 1578 1602 1622 | choices 20-20
random, all 5 optional objects | paths 0 | ended 0 | words min/median/max undefined undefined undefined | choices Infinity--Infinity
random, 3 objects | paths 0 | ended 0 | words min/median/max undefined undefined undefined | choices Infinity--Infinity
median words in runs of more than four lines 1213 and of four or fewer 297
random, bouts report 0.6 | paths 200 | ended 0 | words min/median/max 1578 1604 1622 | choices 20-20
random, bouts report 0.8 | paths 200 | ended 0 | words min/median/max 1578 1602 1622 | choices 20-20
laying_out { restore: 1000 }
told { '': 1000 }
asked { '': 1000 }
c01_way_in { null: 1000 }
facing { '': 1000 }
source lines never reached: 0 []
...
problems: 87 [
  [ "unknown speaker: Noor: Stop there. That's where things land.", 1 ],
  ...
  [ 'bad tag: learn: mooring-rope kind=rope with=noor', ... ]
]
dashes: 0
barks called: 0 | bark problems: []
```
*(Note: `problems: 87` are only `rules.cjs`'s chapter-1 speaker/tag allowlist flagging `Noor` and chapter-3 bout kinds, matching chapter 2's expected output; `compile messages: 0 []`, `source lines never reached: 0 []`, `dashes: 0`.)*

### Chapter 1 story checks (`node run.mjs rules` and `node run.mjs walks`)
```text
compile messages: 0 []
scripted | paths 6 | ended 6 | words min/median/max 2476 2622 2673 | choices 32-34
random | paths 1000 | ended 1000 | words min/median/max 2413 2573 2733 | choices 30-34
...
problems: 0 []
dashes: 0
```
```text
whole-chapter walks 1500, reached the end 1500 warnings 0 []
```

### Chapter 3 painted playthrough — Restore ending (final build)
Command: `node run.mjs tool play/tools/drive3.cjs '?chapter=3' '../../../out/c3-restore-' 'think about,egg cup,envelope,Hold her wrist,Give it,Restore' 650`
```text
1s walk to gate 13.6
7s round mooring-rope (rope)
25s > I'll think about it. 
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
151s round mooring-post (post)
163s > Hold her wrist again, and don't let go at all. @noor
166s dance mooring-wrist-again
169s > Give it to me, and I'll take it to him. 
172s > Restore it. Noor dances it as it was, and Piet holds her wrist. @belt
179s dance mooring-noor-restored
201s > You had your back to me, that night. Who was looking my way? 
203s > Walk home. @quay-end
216s end {"set":"crane-quay","x":16.51,"z":2.64,"near":null,"line":null,"ch":[],"bout":null,"fin":null,"over":true}
rounds [["mooring-rope","1747-1747","",0,null],["mooring-out","1590-1736","",0,0.8],["mooring-lean","1738-1884","",0,0.8],["mooring-down","1887-2032","",0,0.8],["mooring-again","2035-2182","",0,0.8],["mooring-noor","1590-2182","",0,0.7],["mooring-post","1590-1883","",0,0.9]]
state {"sure_mooring_noor":0.9,"mooring_noor":"restore","envelope":"taken","saw_eggcup":true,"over":true}
walked by itself []
errors []
```

### Chapter 3 painted playthrough — Leave ending
Command: `node run.mjs tool play/tools/drive3.cjs '?chapter=3' '../../../out/c3-leave-' 'think about,binoculars,envelope,I didn,shorter,Leave it' 650`
```text
1s walk to gate 13.6
7s round mooring-rope (rope)
25s > I'll think about it. 
27s > Watch Noor's half. @belt
31s dance mooring-short
41s round mooring-out (phrase3)
54s round mooring-lean (phrase3)
63s > Climb up after her. @crane-ladder
72s > Look through the binoculars. @binoculars
76s > Look at the envelope behind the lamp. @noor-envelope
81s > Was I frightened that night? 
86s > Let two fingers dance it on the window sill. @cab-sill
91s > Climb down with her. @cab-hatch
99s round mooring-down (phrase3)
117s round mooring-again (phrase3)
126s round mooring-noor (phrase3)
148s round mooring-post (post)
160s > I didn't. You'd already gone. 
162s > Write him a shorter one. 
165s > Leave it empty. Somebody stands with an arm out for twenty-four counts, and nobody takes it. @bollard
175s dance mooring-noor-left
196s > You had your back to me, that night. Who was looking my way? 
198s > Walk home. @quay-end
210s end {"set":"crane-quay","x":16.52,"z":2.7,"near":null,"line":null,"ch":[],"bout":null,"fin":null,"over":true}
rounds [["mooring-rope","1747-1747","",0,null],["mooring-out","1590-1736","",0,0.8],["mooring-lean","1738-1884","",0,0.8],["mooring-down","1887-2032","",0,0.8],["mooring-again","2035-2182","",0,0.8],["mooring-noor","1590-2182","",0,0.7],["mooring-post","1590-1883","",0,0.9]]
state {"sure_mooring_noor":0.9,"mooring_noor":"leave","envelope":"left","saw_eggcup":false,"over":true}
walked by itself []
errors []
```

### Chapter 3 painted playthrough — Remake ending
Command: `node run.mjs tool play/tools/drive3.cjs '?chapter=3' '../../../out/c3-remake-' 'think about,egg cup,binoculars,I didn,shorter,Remake' 650`
```text
1s walk to gate 13.6
7s round mooring-rope (rope)
25s > I'll think about it. 
26s > Watch Noor's half. @belt
30s dance mooring-short
41s round mooring-out (phrase3)
53s round mooring-lean (phrase3)
63s > Climb up after her. @crane-ladder
72s > Look at the egg cup. @egg-cup
78s > Look through the binoculars. @binoculars
84s > Was I frightened that night? 
90s > Let two fingers dance it on the window sill. @cab-sill
96s > Climb down with her. @cab-hatch
103s round mooring-down (phrase3)
121s round mooring-again (phrase3)
130s round mooring-noor (phrase3)
151s round mooring-post (post)
164s > I didn't. You'd already gone. 
166s > Write him a shorter one. 
169s > Remake it. Noor dances it on a rope, with the other end tied to an iron post. @long-rope
178s dance mooring-noor-remade
203s > You had your back to me, that night. Who was looking my way? 
205s > Walk home. @quay-end
219s end {"set":"crane-quay","x":16.5,"z":2.73,"near":null,"line":null,"ch":[],"bout":null,"fin":null,"over":true}
rounds [["mooring-rope","1747-1747","",0,null],["mooring-out","1590-1736","",0,0.8],["mooring-lean","1738-1884","",0,0.8],["mooring-down","1887-2032","",0,0.8],["mooring-again","2035-2182","",0,0.8],["mooring-noor","1590-2182","",0,0.7],["mooring-post","1590-1883","",0,0.9]]
state {"sure_mooring_noor":0.9,"mooring_noor":"remake","envelope":"left","saw_eggcup":true,"over":true}
walked by itself []
errors []
```

### Late-key fault test (`LATE=1`, final build)
Command: `node run.mjs tool LATE=1 play/tools/drive3.cjs '?from=floor' '../../../out/c3-late-' 'Hold her wrist,Give it,Restore' 450`
```text
4s round mooring-down (phrase3)
17s hang probe mooring-down c=15 late verdict: Hold ↓.
26s round mooring-again (phrase3)
30s hang probe mooring-again c=20 late verdict: Hold ↓.
40s round mooring-noor (phrase3)
43s hang probe mooring-noor c=2 late verdict: Press space.
72s round mooring-post (post)
79s post early release verdict: Not yet. Hold space again.
85s > Hold her wrist again, and don't let go at all. @noor
88s dance mooring-wrist-again
91s > Give it to me, and I'll take it to him. 
94s > Restore it. Noor dances it as it was, and Piet holds her wrist. @belt
101s dance mooring-noor-restored
123s > You had your back to me, that night. Who was looking my way? 
125s > Walk home. @quay-end
138s end {"set":"crane-quay","x":16.51,"z":2.64,"near":null,"line":null,"ch":[],"bout":null,"fin":null,"over":true}
rounds [["mooring-down","1887-2032","15.16.17.18",0,0.2666666666666667],["mooring-again","2035-2182","20.21.22.24",0,0.2666666666666667],["mooring-noor","1590-2182","2.3.4.7.8.13.15.16.17.18.19.20.21.22.24",0,0.26249999999999996],["mooring-post","1590-1883","",0,0.9]]
state {"sure_mooring_noor":0.9,"mooring_noor":"restore","envelope":"taken","saw_eggcup":true,"over":true}
walked by itself []
errors []
```
*(This test caught and helped fix a real bug in `chapter3-post.js` where releasing space early on count 7 left `hang = true` stuck when space was pressed again.)*

### Wrong-key fault test (`WRONG=1`, final build)
Command: `node run.mjs tool WRONG=1 play/tools/drive3.cjs '?from=floor' '../../../out/c3-wrong-' 'I didn,shorter,Leave it' 450`
```text
4s round mooring-down (phrase3)
17s wrong-key probe mooring-down c=16 verdict: Wrong key. Hold ↓, and press space.
22s round mooring-again (phrase3)
26s wrong-key probe mooring-again c=21 verdict: Wrong key. Hold ↓, and press space.
31s round mooring-noor (phrase3)
45s wrong-key probe mooring-noor c=16 verdict: Wrong key. Hold ↓, and press space.
53s round mooring-post (post)
65s > I didn't. You'd already gone. 
68s > Write him a shorter one. 
70s > Leave it empty. Somebody stands with an arm out for twenty-four counts, and nobody takes it. @bollard
80s dance mooring-noor-left
101s > You had your back to me, that night. Who was looking my way? 
103s > Walk home. @quay-end
115s end {"set":"crane-quay","x":16.51,"z":2.7,"near":null,"line":null,"ch":[],"bout":null,"fin":null,"over":true}
rounds [["mooring-down","1887-2032","",1,0.8],["mooring-again","2035-2182","",1,0.8],["mooring-noor","1590-2182","",1,0.7],["mooring-post","1590-1883","",0,0.9]]
state {"sure_mooring_noor":0.9,"mooring_noor":"leave","envelope":"left","saw_eggcup":true,"over":true}
walked by itself []
errors []
```

### Chapter 2 regression (`node run.mjs drive2 '?figure=plain&chapter=2' - 'Open it,Restore' 600`)
```text
5s > Ask him to show you. @casimir
8s dance herring-warped
...
271s dance herring-last
278s end {"set":"weighhouse-stage","x":3.43,"z":2.4,"near":null,"line":null,"ch":[],"bout":null,"fin":null,"over":true}
rounds [["herring-across","",0.8],["herring-far-side","",0.8],["herring-over",null,null],["herring-back",null,null],["herring","",0.7],["herring-places",null,null],["herring-middle","",null],["herring-elbow","",0.9]]
sure_herring 0.9 herring restore letter read
walked by itself []
errors []
```

### Chapter 1 shop regression (`node run.mjs walktest '?test=shop' out/shop.json 200 10704`)
Summary from `python3 sum.py out/shop.json`:
```text
== shop.json: stopped in 216 s, errors 0 
   fps by place: {'patten-row': 60, 'tull-shop': 60, 'tide-steps': 57}
   moves with no direction held: {'moved': 23, 'placed': 1} | noChange: []
   final: {'set': 'tide-steps', 'x': 12.82, 'line': {'text': 'You remember all seven of them now, each with a pair for som', 'held': False}, 'waiting': True, 'seated': False}
```
*(Top quality confirmed: `figure: {'quality': 3, 'canvas': [1059, 854]}`. Other jobs on this machine share the GPU, so frame times can reflect shared load; here `patten-row` and `tull-shop` ran at 60 fps and `tide-steps` at 57 fps.)*

---

## 4. Stills Kept and Visually Inspected

Every round and scene was photographed with the painted figures and inspected directly:

### Quay, Rope, Visit-1 Rounds & Cab (`out/c3-restore-*` and `out/c3-remake-*`)
- `out/c3-restore-05-mooring-rope-2.jpg` — Pale rope sagging onto the rubber belt between Noor (left, orange work jacket, white helmet, boots) and Berit (right, plum coat, shoes) when too close, with the slack prompt.
- `out/c3-restore-06-mooring-rope-lean.jpg` (and `out/c3-remake-06-mooring-rope-lean.jpg`) — Final taut lean in `mooring-rope`: Berit leaning back in frame 1747 holding the taut pale rope straight from Noor's hand to her extended right hand.
- `out/c3-restore-10-mooring-out-c1.jpg` — `mooring-out` count 1: plain single-key strip (`1..6`, `↑`, `space`, `→`, `hold ←`), Berit coat-off with shoes on, Noor dancing beside her without overlapping.
- `out/c3-remake-14-mooring-lean-c7.jpg` — `mooring-lean` count 7: exact hand-to-wrist contact with Noor standing as Piet, crisp `hold space` pill centered cleanly beside `let go`.
- `out/c3-restore-18-crane-cab.jpg` — Arriving in `crane-cab` at the floor hatch, yellow lamp + envelope, glowing window across the river, hanging binoculars.
- `out/c3-restore-20-noor-envelope.jpg` — Noor seated at the crane levers on the left with helmet on, Berit inspecting the envelope (`Piet Sorley` stand-in card in the right margin).
- `out/c3-leave-19-binoculars.jpg` — Looking through the binoculars (`binoculars-a.webp` showing the lit window with small upside-down chairs on tables).
- `out/c3-restore-23-fingers-fall.jpg` — Two-finger dance vignette drawn cleanly on a pale paper slip over the windowsill, with Berit standing at the glass and Noor at the levers.

### Visit-2 Belt Rounds, Two Keys at Once & The Turn (`out/c3-restore-*`, `out/c3-remake-*`, `out/c3-late-*`, `out/c3-wrong-*`)
- `out/c3-restore-26-mooring-down-wind.jpg` — Wind-in backwards (`hold ←`) before `mooring-down`, taut rope running from Noor's hand to Berit's waist; both barefoot (`"Boots off, then."`).
- `out/c3-restore-30-mooring-down-two-keys-c16.jpg` — `mooring-down` count 16: strip clearly shows the dark `hold ↓` bar spanning 15–17 with crimson `+ space` directly beneath count 16 and `+ →` beneath count 17, plus `"Keep holding ↓, press space."`.
- `out/c3-restore-35-mooring-again-two-keys-c21.jpg` — `mooring-again` count 21: Berit deep in the squat barefoot and coatless, Noor (helmet off, barefoot) dancing beside her 0.8 counts behind with clear separation; strip shows `hold ↓` across 20–23 with `+ space` on 21 and `+ →` on 22.
- `out/c3-restore-46-mooring-noor-two-keys-c16.jpg` — `mooring-noor` count 16 at full speed: Berit's hands planted right on the rubber belt floor, leg extended high cleanly with zero cloth clipping, Noor watching beside her as Piet; strip shows `[16] 17 18` solid beside `19 20 21` pale.
- `out/c3-restore-51-mooring-post-hold.jpg` — `mooring-post` count 7: Berit standing post on the right, Noor leaning out in orange on the left, exact hand-to-wrist grip, `hold space` pill crisp beside `let go`.
- `out/c3-restore-52-mooring-post-slipped.jpg` — `mooring-post` after frame 1760: Noor lifting and pulling her own hand inward while Berit's arm remains extended with closed fist on empty air (`"Your hand is still shut. Nothing is in it."`).
- `out/c3-late-06-mooring-down-hang-c15-late.jpg`, `out/c3-late-11-mooring-again-hang-c20-late.jpg`, `out/c3-late-16-mooring-noor-hang-c2-late.jpg` — Late-key hangs: Berit paused in place with the missed count and bar lit red, ink bark in the margin, no restart.
- `out/c3-wrong-07-mooring-down-wrong-c16.jpg`, `out/c3-wrong-13-mooring-again-wrong-c21.jpg`, `out/c3-wrong-25-mooring-noor-wrong-c16.jpg` — Wrong-key warnings during two-key chords (`"Wrong key. Hold ↓, and press space."`) with Berit's hands flat on the rubber belt and leg high in the air, recovering cleanly without restart.

### Decision, Three Watched Endings, Lights Out & Closing Cards
- `out/c3-restore-55-decision.jpg` — Decision scene with Noor facing Berit holding the envelope and the three choices on belt / bollard / long-rope.
- `out/c3-restore-59-mooring-noor-restored-15.jpg` — Restored dance: Berit standing post while Noor drops cleanly into the floor work.
- `out/c3-leave-55-mooring-noor-left-6.jpg` and `out/c3-leave-56-mooring-noor-left-11.jpg` — Left empty: Berit alone on the belt holding her arm out to nobody, Noor watching from the audience edge, pale counts ticking along the belt (`8`, `14`).
- `out/c3-remake-54-mooring-noor-remade-2.jpg`, `out/c3-remake-55-mooring-noor-remade-6.jpg`, `out/c3-remake-57-mooring-noor-remade-16.jpg` — Remade on a rope: Noor holding the rope tied to the bollard before count 8 (`54`), dropping it onto the belt after count 8 (`55`), and doing the floor work beside the lying rope (`57`).
- `out/c3-restore-61-lights-out.jpg` — Both the overhead cab light cone and the yellow window across the river switched off at eleven.
- `out/c3-restore-62-end.jpg`, `out/c3-leave-60-end.jpg`, `out/c3-remake-61-end.jpg` — Closing cards for Restore, Leave, and Remake, each showing 3 of 8 pairs lit, matching ending + envelope lines, and clean background with no lingering speech strip.

### Answers to the four visual questions
1. **Is she where the words say?** Yes — she stops at the crane shadow gate on arrival, stands on the rubber coal belt under the cab light cone for all belt rounds, climbs to the cab hatch and faces the egg cup / envelope / binoculars / sill in `crane-cab`, takes the post mark for `mooring-post` and `mooring-noor-left`, and walks out past the quay leg at the end.
2. **Is Noor beside her and not through her?** Yes — in `mooring-out` (`dx: 1.55, dz: -0.48`), `mooring-again` (`dx: 1.65, dz: -0.55`), `mooring-lean`/`mooring-noor`/`mooring-post` (`postSpot` `dx: -0.88, dz: 1.12` stepping back to `backZ: -0.25` for floor falls), and all watched dances, the two figures stay cleanly separated except at the intended wrist-grip contact on counts 7–8.
3. **Does the strip show two keys at once in a way a person can read?** Yes — the sustained key (`hold ↓`) draws as a continuous rounded bar across counts 15–17 or 20–23 while the simultaneous taps (`+ space`, `+ →`) appear on a dedicated second track directly below their count columns, with matching red highlight and plain instruction (`"Keep holding ↓, press space."`).
4. **Do the falls reach the floor?** Yes — both falls (`mooring-down` c16, `mooring-again` c21, `mooring-noor` c16/c21, and the watched dances) put Berit's and Noor's hands and feet right onto the rubber belt with coat off and barefoot, with zero cloth clipping.

---

## 5. Departures from `plan.md` & What Is Not Built / Not Checked

### Small departures from `plan.md`
- **Frames 1590–2182 coverage**: all 24 counts cover frames 1590 to 2182 in order without skipping any frames (`mooring-out`: 1590–1736, `mooring-lean`: 1738–1884, `mooring-down`: 1887–2032, `mooring-again`: 2035–2182, `mooring-noor`: 1590–2182, `mooring-post`: 1590–1883).
- **Learning-round tempo**: `Phrase3` steps counts at `1.0667 s` (`3/4` speed) during the four learning rounds (`mooring-out`, `mooring-lean`, `mooring-down`, `mooring-again`) and `0.8 s` at full speed in `mooring-noor` and `mooring-post`. Because `repo/score/score.js` does not yet take a `rate: 0.75` option on `learn-mooring-noor`, the bass-clarinet cue plays at its default tempo during the learning rounds rather than slowed to 75%.
- **Noor's orange work jacket**: built as a waist-length long-sleeved `shirt` with `coat: 0` in `chapter3-people.js` so Noor's kicks and falls draw as cleanly as Berit's without coat-hem clipping.

### Not built yet
- **Final painted art**: `crane-quay.webp`, `crane-cab.webp`, `egg-cup-{a,b}.webp`, `noor-envelope-{a,b}.webp`, and `binoculars-a.webp` are plain generated stand-ins sized from `pictures.md`. Noor's dialogue portrait (`art/portraits/noor.*`) does not exist yet.
- **Custom foley & score additions**: dedicated recordings/synths for rope-on-wet-stone drag, heavy container set-down thump, sleeve/wrist rustle, cab rain/wind bed, and `rate=0.75` playback in `score.js`. Existing cues (`learn-mooring-noor`, `mooring-noor-certain`, `mooring-noor-remade`, `table-tap`, `foot('lino')`, `make('knuckle')`, `make('fingertip')`) are wired; `ship-horn` and closing `hum` use minimal WebAudio synths in `chapter3.js`.

### Not checked
- **Audio by ear**: this environment runs headless Chrome with no audio output device, so sound cues were verified to execute without WebAudio errors but were not listened to by ear.
- **Alternate driver modes**: `PRESS=1` (press-once accessibility mode), `MARK=1` (skip mode), and clicking the chapter-2 closing-card button (`onward3`) into chapter 3 were implemented and code-checked, not run as separate dedicated driver passes.
- **Final-build `Leave` full pass**: the full painted `Leave` playthrough (`out/c3-leave-*`) ran immediately before the 1-line `chapter3-post.js` early-release un-hang fix and 3 small visual tweaks (`leanPlace`, `72px` strip column, `letter-over` facing); the `Leave` ending and closing card were subsequently re-verified on the final build during the `WRONG=1` run, and `Restore` + `LATE=1` ran on the exact final build (`Remake` ran with all visual tweaks right before the 1-line `|| this.hang` guard).
