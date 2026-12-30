# Notes — G1: Look at Chapter Three (`3. Mooring, her half`)

## 1. Files added or changed in `repo/`

Nothing in `repo/` was edited or rebuilt (`diff -rq base repo` shows zero modified files outside `repo/play/tools/`). Five read-only test/recording drivers were added under `repo/play/tools/`:

1. `repo/play/tools/c3-audio.cjs` — Hooks `AudioNode.prototype.connect` via `addInitScript` before page load, records the Web Audio destination to an Opus `.webm` file without taking screenshots (to avoid frame-capture stutter in audio), and saves a timestamped JSON log of cues, acts, bouts, dances, and sound `make()` events.
2. `repo/play/tools/c3-wrong.cjs` — Plays the whole chapter painted and fires wrong-key probes in every round (including `mooring-rope`, single-tap `mooring-out` count 2, two-key `mooring-down` counts 16 & 17 with and without holding `↓`, `mooring-again` count 21, `mooring-noor` counts 2 & 16, and `mooring-post` counts 7 & 9), saving stills and `out/c3-wrong-all.json`.
3. `repo/play/tools/c3-reload.cjs` — Plays painted from `?chapter=3` into `floor`, reloads the page at the plain `?ch=3` URL (without `chapter=3` or `from=`) at three points (between rounds in `floor`, inside `mooring-again`, and inside `mooring-noor`), logs before/after state and stills, and completes the chapter to the closing card (`out/c3-reload.json`).
4. `repo/play/tools/c3-audit.cjs` — Supports `hitch` mode (zero screenshots; hooks `HTMLCanvasElement.prototype.getContext` to log every WebGL2 context allocation with stack traces, every frame > 20 ms, every unmasked single-frame teleport > 0.20 m, every `w.cut`, and every Berit–Noor overlap < 0.48 m -> `out/c3-hitch.json`) and `deep` mode (adds `#how`, `#steps3`, `#verdict`, and `#said` DOM bounding-box and overflow checks at `1440×860` -> `out/c3-deep.json`).
5. `repo/play/tools/c3-strip1100.cjs` — Captures `#how` / `#steps3` DOM geometry and stills at `1100×660` (`?from=floor` across `mooring-down`, `mooring-noor`, `mooring-post`), plus `1440×860` stills of the post-rope `@belt` overlap and the `mooring-out` invisible-Noor teleport frame (`out/c3-extra.json`).

---

## 2. Exact copied output of every check run

All browser runs used real Chrome on the Mac's graphics chip via `node run.mjs tool ...` with painted figures (never `figure=plain`). Another job shared the graphics chip during timing runs.

### Run 1 — Full chapter painted, Restore ending (`drive3.cjs`, 64 stills)
Command: `node run.mjs tool play/tools/drive3.cjs '?chapter=3' /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r30-c3-look/out/c3-restore- 'door,egg cup,envelope,Hold her wrist,Give it,Restore' 500`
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
94s > Climb down with her. @cab-hatch
102s round mooring-down (phrase3)
120s round mooring-again (phrase3)
129s round mooring-noor (phrase3)
149s round mooring-post (post)
162s > Hold her wrist again, and don't let go at all. @noor
164s dance mooring-wrist-again
167s > Give it to me, and I'll take it to him. 
171s > Restore it. Noor dances it as it was, and Piet holds her wrist. @belt
177s dance mooring-noor-restored
200s > You had your back to me, that night. Who was looking my way? 
202s > Walk home. @quay-end
212s end {"set":"crane-quay","x":16.5,"z":2.63,"near":null,"line":null,"ch":[],"bout":null,"fin":null,"over":true}
rounds [["mooring-rope","1747-1747","",0,null],["mooring-out","1590-1736","",0,0.8],["mooring-lean","1738-1884","",0,0.8],["mooring-down","1887-2032","",0,0.8],["mooring-again","2035-2182","",0,0.8],["mooring-noor","1590-2182","",0,0.7],["mooring-post","1590-1883","",0,0.9]]
state {"sure_mooring_noor":0.9,"mooring_noor":"restore","envelope":"taken","saw_eggcup":true,"over":true}
walked by itself []
errors []
```

### Run 2 — Full chapter painted, Leave ending (`drive3.cjs`, 61 stills)
Command: `node run.mjs tool play/tools/drive3.cjs '?chapter=3' /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r30-c3-look/out/c3-leave- 'think,binoculars,egg cup,didn,shorter,Leave' 500`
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
82s > Was I frightened that night? 
87s > Let two fingers dance it on the window sill. @cab-sill
93s > Climb down with her. @cab-hatch
101s round mooring-down (phrase3)
119s round mooring-again (phrase3)
127s round mooring-noor (phrase3)
148s round mooring-post (post)
161s > I didn't. You'd already gone. 
163s > Write him a shorter one. 
166s > Leave it empty. Somebody stands with an arm out for twenty-four counts, and nobody takes it. @bollard
175s dance mooring-noor-left
197s > You had your back to me, that night. Who was looking my way? 
198s > Walk home. @quay-end
211s end {"set":"crane-quay","x":16.53,"z":2.7,"near":null,"line":null,"ch":[],"bout":null,"fin":null,"over":true}
rounds [["mooring-rope","1747-1747","",0,null],["mooring-out","1590-1736","",0,0.8],["mooring-lean","1738-1884","",0,0.8],["mooring-down","1887-2032","",0,0.8],["mooring-again","2035-2182","",0,0.8],["mooring-noor","1590-2182","",0,0.7],["mooring-post","1590-1883","",0,0.9]]
state {"sure_mooring_noor":0.9,"mooring_noor":"leave","envelope":"left","saw_eggcup":true,"over":true}
walked by itself []
errors []
```

### Run 3 — Full chapter painted, Remake ending (`drive3.cjs`, 64 stills)
Command: `node run.mjs tool play/tools/drive3.cjs '?chapter=3' /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r30-c3-look/out/c3-remake- 'door,envelope,binoculars,Hold her wrist,Give it,Remake' 500`
```text
1s walk to gate 13.6
7s round mooring-rope (rope)
25s > I know a man the size of a door. 
27s > Watch Noor's half. @belt
31s dance mooring-short
41s round mooring-out (phrase3)
54s round mooring-lean (phrase3)
63s > Climb up after her. @crane-ladder
72s > Look at the envelope behind the lamp. @noor-envelope
76s > Look through the binoculars. @binoculars
81s > Was I frightened that night? 
86s > Let two fingers dance it on the window sill. @cab-sill
92s > Climb down with her. @cab-hatch
100s round mooring-down (phrase3)
118s round mooring-again (phrase3)
126s round mooring-noor (phrase3)
148s round mooring-post (post)
160s > Hold her wrist again, and don't let go at all. @noor
163s dance mooring-wrist-again
166s > Give it to me, and I'll take it to him. 
169s > Remake it. Noor dances it on a rope, with the other end tied to an iron post. @long-rope
178s dance mooring-noor-remade
204s > You had your back to me, that night. Who was looking my way? 
206s > Walk home. @quay-end
220s end {"set":"crane-quay","x":16.52,"z":2.72,"near":null,"line":null,"ch":[],"bout":null,"fin":null,"over":true}
rounds [["mooring-rope","1747-1747","",0,null],["mooring-out","1590-1736","",0,0.8],["mooring-lean","1738-1884","",0,0.8],["mooring-down","1887-2032","",0,0.8],["mooring-again","2035-2182","",0,0.8],["mooring-noor","1590-2182","",0,0.7],["mooring-post","1590-1883","",0,0.9]]
state {"sure_mooring_noor":0.9,"mooring_noor":"remake","envelope":"taken","saw_eggcup":false,"over":true}
walked by itself []
errors []
```

### Run 4 — Audio recording, full Restore (`c3-audio.cjs`, converted to `out/c3-audio-restore.mp3` and listened to in full)
```text
1s gate crane-quay
7s round mooring-rope
25s > I know a man the size of a door.
27s > Watch Noor's half.
31s dance mooring-short
41s round mooring-out
54s round mooring-lean
66s > Climb up after her.
74s > Look at the egg cup.
79s > Look at the envelope behind the lamp.
84s > Was I frightened that night?
94s > Let two fingers dance it on the window sill.
101s > Climb down with her.
108s round mooring-down
126s round mooring-again
135s round mooring-noor
156s round mooring-post
168s > Hold her wrist again, and don't let go at all.
171s dance mooring-wrist-again
174s > Give it to me, and I'll take it to him.
178s > Restore it. Noor dances it as it was, and Piet holds her wrist.
184s dance mooring-noor-restored
207s > You had your back to me, that night. Who was looking my way?
209s > Walk home.
AUDIO DONE /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r30-c3-look/out/c3-audio-restore.webm 5035831 sec: 222.8 errs: []
```

### Run 5 — Audio recording, Remake ending (`c3-audio.cjs` from `?from=mooring-decision`, converted to `out/c3-audio-remake.mp3` and listened to in full)
```text
2s > Remake it. Noor dances it on a rope, with the other end tied to an iron post.
10s dance mooring-noor-remade
37s > You had your back to me, that night. Who was looking my way?
38s > Walk home.
AUDIO DONE /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r30-c3-look/out/c3-audio-remake.webm 1166115 sec: 56.9 errs: []
```

### Run 6 — Stock `WRONG=1` (`drive3.cjs`)
Command: `node run.mjs tool WRONG=1 play/tools/drive3.cjs '?chapter=3' /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r30-c3-look/out/c3-wrong- 'door,Hold her wrist,Give it,Restore' 500`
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
115s wrong-key probe mooring-down c=16 verdict: Wrong key. Hold ↓, and press space.
120s round mooring-again (phrase3)
123s wrong-key probe mooring-again c=21 verdict: Wrong key. Hold ↓, and press space.
129s round mooring-noor (phrase3)
143s wrong-key probe mooring-noor c=16 verdict: Wrong key. Hold ↓, and press space.
150s round mooring-post (post)
163s > Hold her wrist again, and don't let go at all. @noor
165s dance mooring-wrist-again
168s > Give it to me, and I'll take it to him. 
172s > Restore it. Noor dances it as it was, and Piet holds her wrist. @belt
178s dance mooring-noor-restored
201s > You had your back to me, that night. Who was looking my way? 
203s > Walk home. @quay-end
213s end {"set":"crane-quay","x":16.5,"z":2.63,"near":null,"line":null,"ch":[],"bout":null,"fin":null,"over":true}
rounds [["mooring-rope","1747-1747","",0,null],["mooring-out","1590-1736","",0,0.8],["mooring-lean","1738-1884","",0,0.8],["mooring-down","1887-2032","",1,0.8],["mooring-again","2035-2182","",1,0.8],["mooring-noor","1590-2182","",1,0.7],["mooring-post","1590-1883","",0,0.9]]
state {"sure_mooring_noor":0.9,"mooring_noor":"restore","envelope":"taken","saw_eggcup":true,"over":true}
walked by itself []
errors []
```

### Run 7 — Full 7-round wrong-key test (`c3-wrong.cjs`)
```text
PROBE {"t":"6.9s","id":"mooring-rope","note":"ArrowUp + Space mid-rope","verdict":"Keep the rope off the ground (← →).","said":""}
PROBE {"t":"45.4s","id":"mooring-out","n":2,"note":"wrong key on tap count 2 (kick)","badKey":"ArrowDown","cBefore":1.81,"cAfter":2.06,"wrongs":1,"bad":{"text":"Wrong key. Press space.","t":1.53},"verdict":"Wrong key. Press space.","said":"","hang":null}
PROBE {"t":"103.5s","id":"mooring-down","n":16,"note":"wrong key during two-key count 16 while holding down","badKey":"ArrowLeft","cBefore":15.81,"cAfter":16.06,"wrongs":1,"bad":{"text":"Wrong key. Hold ↓, and press space.","t":1.53},"verdict":"Wrong key. Hold ↓, and press space.","said":"HANDS: Flat. Fingers wide. We've got it.","hang":null}
PROBE {"t":"104.6s","id":"mooring-down","n":17,"note":"tapping right WITHOUT holding down on count 17","badKey":"ArrowRight","cBefore":16.83,"cAfter":16.87,"wrongs":2,"bad":{"text":"Hold ↓ while you press →.","t":1.73},"verdict":"Hold ↓ while you press →.","said":"HANDS: Flat. Fingers wide. We've got it.","hang":{"n":17,"what":"early","key":"down","t":0.3157999999999885}}
PROBE {"t":"112.1s","id":"mooring-again","n":21,"note":"wrong key during count 21 while holding down","badKey":"ArrowLeft","cBefore":20.8,"cAfter":21.07,"wrongs":1,"bad":{"text":"Wrong key. Hold ↓, and press space.","t":1.53},"verdict":"Wrong key. Hold ↓, and press space.","said":"KNEE: THAT WAS ME. YOU'RE WELCOME.","hang":null}
PROBE {"t":"119.7s","id":"mooring-noor","n":2,"note":"wrong key on count 2 in full 24-count round","badKey":"ArrowDown","cBefore":1.83,"cAfter":2.16,"wrongs":1,"bad":{"text":"Wrong key. Press space.","t":1.53},"verdict":"Wrong key. Press space.","said":"EAR: Eight threes. Keep going.","hang":null}
PROBE {"t":"130.9s","id":"mooring-noor","n":16,"note":"wrong key on count 16 in full 24-count round","badKey":"ArrowLeft","cBefore":15.84,"cAfter":16.17,"wrongs":2,"bad":{"text":"Wrong key. Hold ↓, and press space.","t":1.53},"verdict":"Wrong key. Hold ↓, and press space.","said":"","hang":null}
PROBE {"t":"145.1s","id":"mooring-post","n":7,"note":"wrong key ArrowUp on count 7 before holding space","verdict":"Hold space: your hand closes.","said":""}
PROBE {"t":"147.2s","id":"mooring-post","n":9,"note":"ArrowLeft after slip (stepping after her)","verdict":"Stay still. Posts do not step after her.","said":""}
WRONG-ALL DONE. probes: 9 over: true errs: []
```

### Run 8 — Press-once setting (`PRESS=1`, `drive3.cjs`)
Command: `node run.mjs tool PRESS=1 play/tools/drive3.cjs '?chapter=3' /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r30-c3-look/out/c3-press- 'door,Hold her wrist,Give it,Restore' 500`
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
167s > Give it to me, and I'll take it to him. 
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

### Run 9 — Saved game reopened in the middle at plain `?ch=3` (`c3-reload.cjs`)
```text
RELOAD BEFORE 1-floor-between-rounds {"set":"crane-quay","x":9.458,"nx":11.58,"wearing":{"coat":0,"shoes":0},"shown":{"knocking":0,"shipNear":0,"shipAt":59.61450000000167,"handsOff":1,"egg-cup":1,"noor-envelope":1,"visit2":1,"bare":1},"bout":null,"line":"And what does Piet do, while I'm down there?"}
RELOAD AFTER  1-floor-between-rounds {"hadOpen":false,"set":"crane-quay","x":9.458,"nx":11.58,"wearing":{"coat":0,"shoes":0},"shown":{"knocking":0,"shipNear":0,"shipAt":59.61450000000167,"handsOff":1,"egg-cup":1,"noor-envelope":1,"visit2":1,"bare":1},"bout":null,"line":"And what does Piet do, while I'm down there?","errs":0}
RELOAD BEFORE 2-in-mooring-again {"set":"crane-quay","x":9.234,"nx":10.547,"wearing":{"coat":0,"shoes":0},"shown":{"knocking":0,"shipNear":0,"shipAt":59.61450000000167,"handsOff":1,"egg-cup":1,"noor-envelope":1,"visit2":1,"bare":1,"helmetOff":1},"bout":{"id":"mooring-again","k":"phrase3","state":"run","c":20.76,"over":false},"line":"Lower. You go right down, and you come up by one k"}
RELOAD AFTER  2-in-mooring-again {"hadOpen":false,"set":"crane-quay","x":8.926,"nx":10.616,"wearing":{"coat":0,"shoes":0},"shown":{"knocking":0,"shipNear":0,"shipAt":59.61450000000167,"handsOff":1,"egg-cup":1,"noor-envelope":1,"visit2":1,"bare":1,"helmetOff":1},"bout":{"id":"mooring-again","k":"phrase3","state":"ready","c":19,"over":false},"line":"Lower. You go right down, and you come up by one k","errs":0}
RELOAD BEFORE 3-in-mooring-noor {"set":"crane-quay","x":8.233,"nx":11.017,"wearing":{"coat":0,"shoes":0},"shown":{"knocking":0,"shipNear":0,"shipAt":59.61450000000167,"handsOff":1,"egg-cup":1,"noor-envelope":1,"visit2":1,"bare":1,"helmetOff":1},"bout":{"id":"mooring-noor","k":"phrase3","state":"run","c":10.63,"over":false},"line":"I'll be Piet. You do the lot."}
RELOAD AFTER  3-in-mooring-noor {"hadOpen":false,"set":"crane-quay","x":8.223,"nx":9.3,"wearing":{"coat":0,"shoes":0},"shown":{"knocking":0,"shipNear":0,"shipAt":59.61450000000167,"handsOff":1,"egg-cup":1,"noor-envelope":1,"visit2":1,"bare":1,"helmetOff":1},"bout":{"id":"mooring-noor","k":"phrase3","state":"place","c":1,"over":false},"line":"I'll be Piet. You do the lot.","errs":0}
RELOAD TEST DONE. reloads: 3 over: true errs: []
```

### Run 10 — Stock `FPS=1` whole chapter painted (`drive3.cjs`, no screenshots, chip shared with another job)
Command: `node run.mjs tool FPS=1 play/tools/drive3.cjs '?chapter=3' - 'door,Hold her wrist,Give it,Restore' 500`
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
94s > Climb down with her. @cab-hatch
101s round mooring-down (phrase3)
119s round mooring-again (phrase3)
128s round mooring-noor (phrase3)
149s round mooring-post (post)
161s > Hold her wrist again, and don't let go at all. @noor
164s dance mooring-wrist-again
167s > Give it to me, and I'll take it to him. 
170s > Restore it. Noor dances it as it was, and Piet holds her wrist. @belt
177s dance mooring-noor-restored
200s > You had your back to me, that night. Who was looking my way? 
201s > Walk home. @quay-end
212s end {"set":"crane-quay","x":16.5,"z":2.63,"near":null,"line":null,"ch":[],"bout":null,"fin":null,"over":true}
rounds [["mooring-rope","1747-1747","",0,null],["mooring-out","1590-1736","",0,0.8],["mooring-lean","1738-1884","",0,0.8],["mooring-down","1887-2032","",0,0.8],["mooring-again","2035-2182","",0,0.8],["mooring-noor","1590-2182","",0,0.7],["mooring-post","1590-1883","",0,0.9]]
state {"sure_mooring_noor":0.9,"mooring_noor":"restore","envelope":"taken","saw_eggcup":true,"over":true}
walked by itself []
FPS {"blank":[121,0,9,0],"crane-quay":[120,52,183,87],"crane-quay:mooring-rope":[123,25,33,18],"crane-quay:mooring-out":[126,5,29,12],"crane-quay:mooring-lean":[123,3,24,8],"crane-cab":[120,2,49,28],"crane-quay:mooring-down":[124,2,24,17],"crane-quay:mooring-again":[128,0,15,8],"crane-quay:mooring-noor":[128,0,17,21],"crane-quay:mooring-post":[128,0,17,12]}
errors []
```

### Run 11 — WebGL2 / hitch / jump / overlap audit (`c3-audit.cjs hitch` and `deep`)
```text
AUDIT hitch DONE. FPS: {"crane-quay":[120,3,67,77],"crane-quay:mooring-rope":[120,1,25,18],"crane-quay:mooring-out":[120,0,17,12],"crane-quay:mooring-lean":[120,0,17,8],"crane-cab":[120,1,50,22],"crane-quay:mooring-down":[120,0,9,17],"crane-quay:mooring-again":[120,0,9,8],"crane-quay:mooring-noor":[120,0,9,21],"crane-quay:mooring-post":[120,0,9,12]}
glCount: 7 spikes>20ms: 5 worstSpikes: [{"ms":66.8,"wt":90.04,"set":"crane-quay","bout":null,"watch":null,"hold":false,"bare":true,"bareChanged":false,"glDelta":0,"glTotal":7,"figsChanged":null,"cutDelta":0,"line":"Boots off, then. If it's a spin, wind yourself up in the rop"},{"ms":50,"wt":67.33,"set":"crane-cab","bout":null,"watch":null,"hold":false,"bare":false,"bareChanged":false,"glDelta":0,"glTotal":5,"figsChanged":null,"cutDelta":0,"line":"The cab has a glass floor. Noor sits with the whole harbour "},{"ms":41.7,"wt":89.39,"set":"crane-quay","bout":null,"watch":null,"hold":false,"bare":false,"bareChanged":false,"glDelta":0,"glTotal":5,"figsChanged":null,"cutDelta":0,"line":"Forty boxes, and I went through the dance in my head with ev"},{"ms":33.3,"wt":3.02,"set":"crane-quay","bout":null,"watch":null,"hold":false,"bare":false,"bareChanged":false,"glDelta":0,"glTotal":5,"figsChanged":null,"cutDelta":null,"line":"Stop there. That's where things land."},{"ms":24.9,"wt":4.61,"set":"crane-quay","bout":"mooring-rope:undefined:","watch":null,"hold":false,"bare":false,"bareChanged":false,"glDelta":0,"glTotal":5,"figsChanged":null,"cutDelta":0,"line":"This is about the dance. I move, you move, and the rope stay"}]
jumps: 7 cuts: 5 overlaps: 10 errs: []
```
```text
AUDIT deep DONE. FPS: {"crane-quay":[123,6,50,77],"crane-quay:mooring-rope":[120,1,32,18],"crane-quay:mooring-out":[125,0,17,12],"crane-quay:mooring-lean":[123,0,17,8],"crane-cab":[128,1,42,22],"crane-quay:mooring-down":[123,0,9,17],"crane-quay:mooring-again":[122,0,17,8],"crane-quay:mooring-noor":[123,1,24,21],"crane-quay:mooring-post":[123,0,14,12]}
glCount: 7 spikes>20ms: 9 worstSpikes: [{"ms":50.1,"wt":90.16,"set":"crane-quay","bout":null,"watch":null,"hold":false,"bare":true,"bareChanged":false,"glDelta":0,"glTotal":7,"figsChanged":null,"cutDelta":0,"line":"Boots off, then. If it's a spin, wind yourself up in the rop"}, ...]
```

### Run 12 — `1100×660` strip check & extra jump/overlap stills (`c3-strip1100.cjs`)
```text
EXTRA DONE {"small":{"down-1100":{"vp":[1100,660],"stage":{"x":0,"y":0,"w":803,"h":660,"r":803,"b":660},"how":{"x":31,"y":13,"w":740,"h":208,"r":772,"b":221},"steps3":{"x":49,"y":71,"w":706,"h":118,"r":754,"b":189},"said":null,"clipX":false,"howWiderThanStage":false,"overflowCells":[]},"noor-1100":{"vp":[1100,660],"stage":{"x":0,"y":0,"w":803,"h":660,"r":803,"b":660},"how":{"x":56,"y":14,"w":690,"h":158,"r":747,"b":172},"steps3":{"x":74,"y":48,"w":656,"h":93,"r":729,"b":140},"said":{"x":171,"y":243,"w":235,"h":58,"r":406,"b":301},"clipX":false,"howWiderThanStage":false,"overflowCells":[]},"post-1100":{"vp":[1100,660],"stage":{"x":0,"y":0,"w":803,"h":660,"r":803,"b":660},"how":{"x":94,"y":14,"w":614,"h":158,"r":709,"b":172},"steps3":{"x":112,"y":48,"w":580,"h":92,"r":691,"b":140},"said":{"x":181,"y":213,"w":273,"h":58,"r":454,"b":270},"clipX":false,"howWiderThanStage":false,"overflowCells":[]}},"extra":{"beltOverlap":{"bx":8.8,"bz":2.73,"nx":8.92,"nz":3.23,"dist":0.521},"mooringOutJump":{"b":[5.4,2.75],"n":[11.65,1.67],"fade":0.21680000000000302}}}
```

---

## 3. Pictures in `out/review/` (31 files, all < 400 KB)

| File | Size | What it shows |
| --- | --- | --- |
| `01-title-berit-portrait.jpg` | 115.9 KB | Chapter 3 title screen reusing Berit's portrait instead of Noor's (`OPEN.face` unset). |
| `02-noor-jacket-vs-skin.jpg` | 153.0 KB | 3-panel + swatch comparison: `noor.webp` portrait, Noor far on arrival, Noor mid-dance in `mooring-out`, and `flesh` vs `shirt` swatches (ΔE 4.1–6.0) beside proposed rust-orange `#c95e28`. |
| `03-rope-hands-and-sag.jpg` | 180.9 KB | 2-panel `mooring-rope`: hands wiped down to hips by `stride()`, rope dragging flat on belt while verdict says keep it off the ground; lean panel where Berit leans in `1747` while Noor stands bolt upright. |
| `04-belt-overlap-after-rope.jpg` | 219.0 KB | Walking to `@belt` after `mooring-rope` walks Berit directly inside Noor where she stopped (`x=8.91`). |
| `05-mooring-short-bubbles-and-aim.jpg` | 179.3 KB | 2-panel `mooring-short`: stale `NOW:` rope aim bar + clam-shell side helmet (left); `#said` card overlapping Noor (right). |
| `06-mooring-out-noor-vanish.jpg` | 221.6 KB | Unmasked 3.44 m Noor teleport entering `mooring-out`: Noor clipped outside `Drawn`'s 2.9 m box and invisible under floating speech card. |
| `07-mooring-out-strip-plain.jpg` | 174.7 KB | Opening counted round (`mooring-out`, counts `1–6`): clean painted figures and single-key strip. |
| `08-mooring-lean-early-verdict.jpg` | 187.8 KB | `mooring-lean` count `7`: clean wrist-to-wrist alignment, but verdict prematurely prints `"Let go of space."` while `7` is still lit red. |
| `09-ship-horn-stale-aim-and-walk.jpg` | 189.1 KB | `ship-horn`: text says `"Noor is already on the ladder."` while Noor walks across the belt; coat/boots popped back on in 1 frame; stale `NOW: Lean on Noor's wrist...`. |
| `10-cab-egg-cup-on-glass.jpg` | 195.4 KB | `crane-cab` at `egg-cup`: Berit standing directly on the glass floor despite `KNEE: I'm not standing on that.` |
| `11-cab-box-swings-offscreen.jpg` | 162.9 KB | 2-panel `box-swings`: Noor and the swinging box completely off-screen left when `egg-cup` wasn't inspected last (left); visible when `egg-cup` is last, yet `handsOff` barely moves off levers (right). |
| `12-cab-fingers-fall-inset.jpg` | 202.5 KB | `fingers-fall`: flat beige matchstick rectangle pasted directly across Berit's head and shoulders. |
| `13-return-from-cab-wrong-spot.jpg` | 168.9 KB | 2-panel return from cab (`floor`): Berit spawns in rain at far right (`x=16.38 m`) instead of ladder (`x=3.32 m`), hiding Noor and `act: palms` off-screen left. |
| `14-mooring-down-wind-and-verdict.jpg` | 183.7 KB | 2-panel `mooring-down`: wind-in rope running from Noor's hanging thigh + three flat waist strokes (left); count `15` lit red while verdict prematurely says `"Keep holding ↓, press space."` (right). |
| `15-mooring-down-two-keys-clean.jpg` | 196.5 KB | Two-key rung at its best (`mooring-down` count `16`): crisp `hold ↓` + `+ space` strip and clean painted floor fall with zero tearing. |
| `16-mooring-again-behind-and-claw.jpg` | 188.9 KB | 2-panel `mooring-again`: Noor mirroring `0.8 c` behind with `#said` overlapping dancers (left); clean deep knee rise with slight hair-claw float (right). |
| `17-mooring-noor-missing-bar-c13.jpg` | 193.7 KB | Rolling-strip bug in `mooring-noor` (`13–18`): `hold ↓` stops at `15`, leaving `+ space` and `+ →` floating under blank row-2 space. |
| `18-mooring-noor-missing-bar-c20.jpg` | 191.6 KB | Same rolling-strip bug on `19–24`: `hold ↓` stops at `21`, leaving `22` (`+ →`) and `23` (`knee`) with no bar at all. |
| `19-mooring-noor-early-release-c23.jpg` | 189.2 KB | `mooring-noor` count `23` lit red while verdict prematurely says `"Let go of ↓, and press ↑."` |
| `20-strip-at-1100x660.jpg` | 182.2 KB | 2-panel `1100×660` viewport: `mooring-down` (`#how` 740×208 px = 31.5% height, 0 horizontal clip) and `mooring-noor` (fits cleanly). |
| `21-mooring-post-grip-and-slip.jpg` | 181.9 KB | 2-panel climax: clean wrist grip in `mooring-post` c=7 (left) and Berit's closed fist hanging in empty air in `mooring-wrist-again` (right). |
| `22-decision-envelope-still-held.jpg` | 198.8 KB | `mooring-decision`: Noor still holding envelope out during decision choices, standing 44 cm from Berit at `@belt`. |
| `23-ending-restore-clean.jpg` | 160.7 KB | 2-panel `Restore`: clean barefoot floor fall under lamp (left) and closing card overlapping Berit (right). |
| `24-ending-leave-in-rope-and-counts.jpg` | 160.1 KB | 2-panel `Leave`: Noor standing inside coiled rope + low-contrast dim count neighbors (left) and closing card (right). |
| `25-ending-remake-crop-and-rope.jpg` | 177.3 KB | 2-panel `Remake`: Berit and bollard both cropped off-screen while rope drags off right edge (left); dropped rope lies as a ramrod-straight stick across belt (right). |
| `26-ending-remake-lights-out-and-helmet.jpg` | 149.8 KB | `Remake` `lights-out`: Berit alone at `x=5.4` while Noor is off-screen right; discarded white helmet buried below floor height (`Y(795) = -0.094 m`) at the foot of the crate. |
| `27-wrong-key-probes.jpg` | 326.8 KB | 4-panel wrong-key test: `mooring-out` c=2 wrong key, `mooring-down` c=17 without `↓` (`Hold ↓ while you press →.`), `mooring-again` c=21 triggering `KNEE: THAT WAS ME. YOU'RE WELCOME.`, and `mooring-post` c=9 stepping after her (`Stay still. Posts do not step after her.`). |
| `28-press-once-mode.jpg` | 322.7 KB | 4-panel `PRESS=1`: clean press-once `←` bar and two-key `With ↓, press space.`, plus both leftover hold strings (`Keep holding space to lean.` in rope and `Holding her wrist. Let go on 8.` in post). |
| `29-reload-between-rounds.jpg` | 176.1 KB | Reload 1 before/after (`?chapter=3` -> plain `?ch=3`, between rounds in `floor`): exact spots, barefoot/coat-off preserved, 0 errors; journal scroll sits slightly above bottom line. |
| `30-reload-mid-round.jpg` | 190.9 KB | Reload 2 before/after (mid `mooring-again` c=20.76 -> plain `?ch=3`): cleanly resumes at `ready` on c=19, barefoot, helmet off on crate, 0 errors. |
| `31-reload-mid-noor.jpg` | 185.1 KB | Reload 3 before/after (mid `mooring-noor` c=10.63 -> plain `?ch=3`): cleanly resumes at `place` on c=1, barefoot, 0 errors. |

---

## 4. Departures from brief and extra checks

- **No departures from brief.** Every requested item was run, looked at, listened to, and reported.
- **Extra checks added to close blind spots found during testing:**
  1. Added `c3-wrong.cjs` alongside stock `drive3.cjs WRONG=1` because stock `drive3.cjs:212` only triggered on 3 of 7 rounds.
  2. Tested a **third** reload point (`mooring-noor` mid-round) in addition to the two requested (`floor` between rounds and mid `mooring-again`).
  3. Recorded and listened to the **Remake** ending audio (`out/c3-audio-remake.mp3`, 56.9 s) in addition to the full **Restore** audio (`out/c3-audio-restore.mp3`, 222.8 s) to compare `mooring-noor-certain` against `mooring-noor-remade`.
  4. Measured the strip DOM at both `1440×860` and `1100×660` (`c3-audit.cjs` + `c3-strip1100.cjs`).
  5. Added WebGL2 `getContext` stack instrumentation in `c3-audit.cjs` to catch the exact cause of the once-observed 333 ms quay hitch (`NoorBare` creating contexts #6 and #7 on `"Boots off, then."`).

---

## 5. What is not done / not checked

- **No edits to game code, ink, art, or sound** (G1 is look-only; G4 handles chapter three's music/sound).
- **`LATE=1`** was not run as its own standalone pass (not requested in the brief; early-release hangs were observed and recovered cleanly in `c3-wrong.cjs` and `c3-reload.cjs`).
- **`Leave` ending audio** was not recorded separately (it plays `# music: off` by design; verified silent in ink and `chapter3-watched.js:83-117`).
- **`figure=plain`** was not run (brief asked for painted).
- **Stand-in art quality** (`crane-quay`, `crane-cab`, and the three close-up cards) was treated as stand-in and excluded from criticism; only staging, framing, and code-drawn overlay bugs on those scenes are reported.
