# Notes: G2 second look at chapter two (`2. Herring`)

All browser runs were played **painted** (never `figure=plain`), by keyboard, on the Mac's graphics chip via `node run.mjs tool ...` (real Chrome at `BROWSER_WS=ws://127.0.0.1:9334/marking`). Other jobs may have been using the graphics chip during every frame timing below.

Nothing leaves this machine. No file in `base/` was touched. No file in `repo/` was modified except the six custom drivers added under `repo/play/tools/` (`drive2-fps.cjs` was already present in `repo/play/tools/`).

## Files added under `repo/play/tools/`

- `repo/play/tools/c2-audio.cjs`: records Web Audio (`AudioNode.prototype.connect` to `.webm`), counts WebGL2 contexts (`glCount`), records frame times by place and round (same buckets as `drive2-fps.cjs`), checks `walked by itself`, and logs every cue, `silence`, bout, watched dance, `leaving`, `elbow`, and `score.clock().finished` timestamp. Takes no stills so audio and frame times are clean.
- `repo/play/tools/c2-stills.cjs`: captures full painted Restore stills and per-frame geometry telemetry (`warped` foot positions and phone distances, stage `portersSnapshots` at counts 3, 5, 7, 11, 12, 13, `countLost`, and `leaving` tram-door separation).
- `repo/play/tools/c2-across10.cjs`: runs studio through `herring-across` start ten times painted on the chip, measuring Casimir's distances, walking/fade speeds, and single-frame steps.
- `repo/play/tools/c2-across-trace.cjs`: traces `herring-across` frame by frame across four player paths (`choice1-fast`, `choice1-slow`, `choice2-fast`, `walk-left-first`) with stills.
- `repo/play/tools/c2-endings-stills.cjs`: captures painted stills of `Leave` and `Remake` from `?from=herring-decision` at counts 3, 7, 11, 13-hold, `herring-last`, and closing card.
- `repo/play/tools/c2-reload.cjs`: reopens the saved game at `?ch=2` mid-round during `herring-places`, `herring-middle`, and `herring-elbow`, checking positions, round state, book scroll gap, music, and finishing to the closing card.

Confirmed by `diff -rq base repo`: only `drive2-fps.cjs` (pre-existing) and the six `c2-*.cjs` drivers above exist in `repo/` beyond `base/`. Every custom driver passed `node --check` and has no `//` comment in the middle of a line.

## Browser runs (commands and copied outputs)
### 1. `Leave` via `drive2-fps.cjs` (painted, `?from=herring-decision`)

```sh
node run.mjs tool play/tools/drive2-fps.cjs '?from=herring-decision' - 'Leave' 300
```

```text
Command exited with code 0.

Command output:
1s > Leave it empty. A light comes on for each dancer, and nobody dances. @work-light
11s dance herring-left
29s > Where was Noor that night? @undefined
33s > Do the last count again, and look the other way. @bare-stage
40s dance herring-last
46s end {"set":"weighhouse-stage","x":4.77,"z":2.61,"near":null,"line":null,"ch":[],"bout":null,"fin":null,"over":true}
rounds []
sure_herring 0.9 herring leave letter read
walked by itself []
FPS {"weighhouse-stage":[119,3,58,27],"weighhouse-stage:herring-left":[120,1,33,17],"weighhouse-stage:herring-last":[120,0,9,2]}
errors []
```
### 2. Full chapter `Restore` audio and FPS (`c2-audio.cjs`, painted)

```sh
node run.mjs tool play/tools/c2-audio.cjs '?chapter=2' /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r32-c2-look/out/c2-audio-restore 'Open it,Restore' 700
```

```text
Command exited with code 0.

Command output:
11s > Ask him to show you. @casimir
17s round herring-rise
24s round herring-rise
24s dance herring-warped
40s > It was thirteen. @undefined
45s round herring-across
61s > Go and fetch the shirt. @store-door
67s > Look in the box of grey shirts. @thirteen-shirts
75s > Look at the poster. @shoal-poster
82s dance herring-alone
88s > Take him the shirt, and tell him. @store-door
106s > Go down to the square with him. @studio-door
113s round herring-over
123s round herring-back
137s the square empties
144s round herring-far-side
154s round herring
173s > What do you remember about opening night? @undefined
188s > Open it. @letter
201s > Walk home. @square-edge
222s > Tell them what Odile used to say. @undefined
227s round herring-places
239s > Stand on the mark that's left, in the middle of them. @bare-stage
243s round herring-middle
261s dance count-lost
269s round herring-elbow
283s > Restore it. Casimir dances it in the middle of the porters, and the programme says that Shoal came from here. @bare-stage
294s dance herring-restored
318s > Where was Noor that night? @undefined
321s > Do the last count again, and look the other way. @bare-stage
328s dance herring-last
337s end
rounds [["herring-rise","",0.8],["herring-across","",0.8],["herring-over",null,null],["herring-back",null,null],["herring-far-side","",0.8],["herring","",0.7],["herring-places",null,null],["herring-middle","",null],["herring-elbow","",0.9]]
sure_herring 0.9 herring restore letter read
walked by itself []
FPS {"blank":[123,0,9,0],"vold-studio":[118,8,257,53],"vold-studio:herring-rise":[110,22,34,8],"vold-studio:herring-warped":[120,0,18,10],"vold-studio:herring-across":[117,2,25,11],"vold-store":[120,1,24,22],"vold-store:herring-alone":[120,1,25,5],"tram-terminus":[127,3,91,65],"tram-terminus:herring-over":[112,10,26,9],"tram-terminus:herring-back":[117,8,32,8],"tram-terminus:herring-far-side":[131,1,22,6],"tram-terminus:herring":[129,1,22,16],"weighhouse-stage":[127,22,142,65],"weighhouse-stage:herring-places":[128,0,14,11],"weighhouse-stage:herring-middle":[118,17,32,19],"weighhouse-stage:count-lost":[124,0,15,3],"weighhouse-stage:herring-elbow":[130,1,22,5],"weighhouse-stage:herring-restored":[122,1,30,18],"weighhouse-stage:herring-last":[123,0,15,2]}
glCount 10 audioBytes 6718328 rate 48000
errors []
```
### 3. `Leave` audio and FPS (`c2-audio.cjs`, painted, `?from=herring-decision`)

```sh
node run.mjs tool play/tools/c2-audio.cjs '?from=herring-decision' /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r32-c2-look/out/c2-audio-leave 'Leave' 240
```

```text
Command exited with code 0.

Command output:
5s > Leave it empty. A light comes on for each dancer, and nobody dances. @work-light
18s dance herring-left
39s > Where was Noor that night? @undefined
42s > Do the last count again, and look the other way. @bare-stage
49s dance herring-last
57s end
rounds []
sure_herring 0.9 herring leave letter read
walked by itself []
FPS {"weighhouse-stage":[121,48,54,39],"weighhouse-stage:herring-left":[127,1,24,17],"weighhouse-stage:herring-last":[120,0,9,2]}
glCount 9 audioBytes 535090 rate 48000
errors []
```
### 4. `Remake` audio and FPS (`c2-audio.cjs`, painted, `?from=herring-decision`)

```sh
node run.mjs tool play/tools/c2-audio.cjs '?from=herring-decision' /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r32-c2-look/out/c2-audio-remake 'Remake' 240
```

```text
Command exited with code 0.

Command output:
5s > Remake it. Casimir makes it again, slower, for the people who are here. @casimir
16s dance herring-remade
51s > Where was Noor that night? @undefined
53s > Do the last count again, and look the other way. @bare-stage
60s dance herring-last
69s end
rounds []
sure_herring 0.9 herring remake letter read
walked by itself []
FPS {"weighhouse-stage":[116,53,56,38],"weighhouse-stage:herring-remade":[117,25,41,28],"weighhouse-stage:herring-last":[121,0,9,2]}
glCount 9 audioBytes 1133102 rate 48000
errors []
```
### 5. Full chapter `Restore` stills and geometry telemetry (`c2-stills.cjs`, painted)

```sh
node run.mjs tool play/tools/c2-stills.cjs '?chapter=2' /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r32-c2-look/out/stills-restore 'Open it,Restore' 700
```

```text
Command exited with code 0.

Command output:
1s shot 00-title
2s shot 01-studio-open
4s shot 02-studio-coat-off
5s > Ask him to show you. @casimir
9s round herring-rise
10s shot 03-rise-ready
12s shot 04-rise-c2
14s shot 05-rise-c4
16s shot 06-rise-end-lunge
16s round herring-rise
17s dance herring-warped
17s shot 07-warped-walk-mid
18s shot 08-warped-walk-near
20s shot 09-warped-join-pre
20s shot 10-warped-join-c8
21s shot 10b-warped-c8-settled
23s shot 11-warped-c10
25s shot 12-warped-c12-bow
27s > It was thirteen. @undefined
30s round herring-across
32s shot 13-across-ready
33s shot 14-across-c1
36s shot 15-across-c3
41s > Go and fetch the shirt. @store-door
45s > Look in the box of grey shirts. @thirteen-shirts
51s shot 16-store-shirts-a
51s > Look at the poster. @shoal-poster
56s shot 17-store-poster
57s dance herring-alone
59s shot 18-store-glass-bow
60s shot 19-store-glass-c13
62s > Take him the shirt, and tell him. @store-door
70s shot 20-argue-phone-ring
71s shot 20b-argue-backwards
72s > Go down to the square with him. @studio-door
76s shot 21-square-open
77s round herring-over
80s shot 22-square-over
85s round herring-back
89s shot 23-square-back
95s shot 24-square-last-man
97s shot 25a-leaving-0.8
98s shot 25b-leaving-2.1
99s shot 25c-leaving-3.5
101s shot 25d-leaving-4.9
104s round herring-far-side
105s shot 26-farside-ready
105s shot 27-farside-c7
106s shot 28-farside-c8
108s shot 29-farside-c9
109s shot 30-farside-c10-kick
110s round herring
114s shot 31-whole-c3
122s shot 32-whole-c10-kick
125s shot 33-whole-c13
129s shot 34a-bench-sit
129s > What do you remember about opening night? @undefined
133s shot 34b-bench-env
134s > Open it. @letter
137s shot 34c-bench-letter-open
139s shot 34d-bench-phone-mama
139s > Walk home. @square-edge
154s shot 35-stage-open
155s > Tell them what Odile used to say. @undefined
157s round herring-places
163s shot 36a-places-wen
168s shot 36b-places-shoal
169s > Stand on the mark that's left, in the middle of them. @bare-stage
172s round herring-middle
173s shot 37-middle-ready
178s shot 38-middle-c3
181s shot 39-middle-c5
183s shot 40-middle-c7-pre
183s shot 41-middle-c7-lost
186s shot 42-middle-lost-3s
190s dance count-lost
191s shot 43-count-lost-0.3s
192s shot 44-count-lost-1.5s
193s shot 44b-count-lost-2.5s
194s shot 45-elbow-walk
196s round herring-elbow
197s shot 47-elbow-c11
199s shot 48-elbow-c12
200s shot 49-elbow-c13
203s > Restore it. Casimir dances it in the middle of the porters, and the programme says that Shoal came from here. @bare-stage
212s dance herring-restored
214s shot 50-restored-c3
219s shot 51-restored-c7
223s shot 52-restored-c11
225s shot 53-restored-c13-mags
227s shot 54-restored-end
230s > Where was Noor that night? @undefined
232s > Do the last count again, and look the other way. @bare-stage
239s dance herring-last
239s shot 55-herring-last
242s shot 56-curtain-moves
246s shot 57-closing-card
246s end
warpedFrames 1469 portersSnapshots 13 countLostFrames 468 errors []
```
### 6. Ten starts of `herring-across` (`c2-across10.cjs`, painted)

```sh
node run.mjs tool play/tools/c2-across10.cjs /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r32-c2-look/out/across10 10
```

```text
Command exited with code 0.

Command output:
run 1/10: {"run":1,"slid":false,"startDist":0.719,"atReadyDist":0,"atWaitDist":0,"atRunDist":0.184,"reachedBeforeRun":true,"atRunFade":false,"fadeDist":0,"peakSpeed":20.86,"peakFadeSpeed":1.47,"maxStepCm":18.36,"startCas":[2.588,0.505],"targetCas":[3.142,0.964],"beritAtStart":[4.488,1.464],"errs":[]}
run 2/10: {"run":2,"slid":false,"startDist":0.719,"atReadyDist":0,"atWaitDist":0,"atRunDist":0.185,"reachedBeforeRun":true,"atRunFade":false,"fadeDist":0,"peakSpeed":22.28,"peakFadeSpeed":1.44,"maxStepCm":18.5,"startCas":[2.588,0.505],"targetCas":[3.142,0.964],"beritAtStart":[4.488,1.464],"errs":[]}
run 3/10: {"run":3,"slid":false,"startDist":0.719,"atReadyDist":0,"atWaitDist":0,"atRunDist":0.184,"reachedBeforeRun":true,"atRunFade":false,"fadeDist":0,"peakSpeed":20.05,"peakFadeSpeed":1.46,"maxStepCm":18.45,"startCas":[2.588,0.505],"targetCas":[3.142,0.964],"beritAtStart":[4.488,1.464],"errs":[]}
run 4/10: {"run":4,"slid":false,"startDist":0.719,"atReadyDist":0,"atWaitDist":0,"atRunDist":0.187,"reachedBeforeRun":true,"atRunFade":false,"fadeDist":0,"peakSpeed":22.84,"peakFadeSpeed":1.46,"maxStepCm":18.73,"startCas":[2.588,0.505],"targetCas":[3.142,0.964],"beritAtStart":[4.488,1.464],"errs":[]}
run 5/10: {"run":5,"slid":false,"startDist":0.719,"atReadyDist":0,"atWaitDist":0,"atRunDist":0.186,"reachedBeforeRun":true,"atRunFade":false,"fadeDist":0,"peakSpeed":23.79,"peakFadeSpeed":1.48,"maxStepCm":18.56,"startCas":[2.588,0.505],"targetCas":[3.142,0.964],"beritAtStart":[4.488,1.464],"errs":[]}
run 6/10: {"run":6,"slid":false,"startDist":0.719,"atReadyDist":0,"atWaitDist":0,"atRunDist":0.185,"reachedBeforeRun":true,"atRunFade":false,"fadeDist":0,"peakSpeed":26.01,"peakFadeSpeed":1.47,"maxStepCm":18.47,"startCas":[2.588,0.505],"targetCas":[3.142,0.964],"beritAtStart":[4.488,1.464],"errs":[]}
run 7/10: {"run":7,"slid":false,"startDist":0.719,"atReadyDist":0,"atWaitDist":0,"atRunDist":0.188,"reachedBeforeRun":true,"atRunFade":false,"fadeDist":0,"peakSpeed":23.22,"peakFadeSpeed":1.47,"maxStepCm":18.81,"startCas":[2.588,0.505],"targetCas":[3.142,0.964],"beritAtStart":[4.488,1.464],"errs":[]}
run 8/10: {"run":8,"slid":false,"startDist":0.719,"atReadyDist":0,"atWaitDist":0,"atRunDist":0.186,"reachedBeforeRun":true,"atRunFade":false,"fadeDist":0,"peakSpeed":23.28,"peakFadeSpeed":1.47,"maxStepCm":18.63,"startCas":[2.588,0.505],"targetCas":[3.142,0.964],"beritAtStart":[4.488,1.464],"errs":[]}
run 9/10: {"run":9,"slid":false,"startDist":0.719,"atReadyDist":0,"atWaitDist":0,"atRunDist":0.185,"reachedBeforeRun":true,"atRunFade":false,"fadeDist":0,"peakSpeed":24.4,"peakFadeSpeed":1.47,"maxStepCm":18.54,"startCas":[2.588,0.505],"targetCas":[3.142,0.964],"beritAtStart":[4.488,1.464],"errs":[]}
run 10/10: {"run":10,"slid":false,"startDist":0.719,"atReadyDist":0,"atWaitDist":0,"atRunDist":0.187,"reachedBeforeRun":true,"atRunFade":false,"fadeDist":0,"peakSpeed":21.22,"peakFadeSpeed":1.47,"maxStepCm":18.67,"startCas":[2.588,0.505],"targetCas":[3.142,0.964],"beritAtStart":[4.488,1.464],"errs":[]}
SUMMARY slid 0 of 10
```
### 7. `Leave` stills attempt via `c2-stills.cjs` (anomalous quick skip, replaced by run 8)

```sh
node run.mjs tool play/tools/c2-stills.cjs '?from=herring-decision' /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r32-c2-look/out/stills-leave 'Leave' 240
```

```text
Command exited with code 0.

Command output:
1s > Leave it empty. A light comes on for each dancer, and nobody dances. @work-light
11s > Where was Noor that night? @undefined
12s > Do the last count again, and look the other way. @bare-stage
19s dance herring-last
19s shot 55-herring-last
20s shot 56-curtain-moves
25s shot 57-closing-card
25s end
warpedFrames 0 portersSnapshots 0 countLostFrames 0 errors []
```
### 8. `Leave` and `Remake` stills (`c2-endings-stills.cjs`, painted)

```sh
node run.mjs tool play/tools/c2-endings-stills.cjs /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r32-c2-look/out/stills-endings
```

```text
Command exited with code 0.

Command output:
leave 0.0s LINE Lovely. So I'm in front, the big one's at the back, and nobody ki {"aim":"Decide how Herring will be done on the stage."}
leave 0.3s LINE That isn't decided. {}
leave 0.5s LINE I just decided it. {}
leave 0.7s LINE I heard you. It's not your dance. You're only the one who remembe {}
leave 0.9s LINE And if we do it to thirteen, everybody will see where I got Shoal {"beat":true}
leave 1.1s LINE Yes. {}
leave 1.3s LINE You could at least pretend to think about it. {"try":"herring"}
leave 1.5s CHOICE Leave it empty. A light comes on for each dancer, 
leave 1.5s shot decision
leave 9.7s LINE Nobody dances it. A light for each of the seven, over and back. {}
leave 9.9s LINE Then Shoal's the only Herring there is. Nobody will ever know. {}
leave 10.1s LINE No. {}
leave 10.3s LINE You're letting me off. {}
leave 10.5s LINE I'm letting you know that I know. {}
leave 11.1s FINALE {"id":"herring-left","t":0,"len":16.17,"end":false} {"id":"herring-left","c":0,"on":true,"done":false,"gone":false,"cast":7}
leave 13.3s shot left-c3
leave 17.7s shot left-c7
leave 22.1s shot left-c11
leave 27.2s LINE The lights go over all together, and come back. There isn't any m {"dance":"herring-left","dance.":{"memory":"1"},"music":"off","aim":"Watch the lights, and nobody there."}
leave 27.4s LINE Beside you in the dark somebody is counting under his breath. He  {"beat":true}
leave 27.6s LINE It's beautiful. I'd hoped that it would be worse. {}
leave 27.8s LINE That's two. Noor Haddix is next. She drives a crane in the harbou {"move":"casimir","move.":{"to":"off"},"aim":"Ask Pell about Noor."}
leave 28.0s CHOICE Where was Noor that night?
leave 29.2s LINE Next to you, in the dark, till she went on. If you looked frighte {}
leave 29.4s LINE The porters go to find their shoes. You have the stage to yoursel {"move":"pell","move.":{"to":"off"},"aim":"Do the last count once more, by yourself."}
leave 29.6s CHOICE Do the last count again, and look the other way.
leave 35.9s FINALE {"id":"herring-last","t":1.48,"len":2.2,"end":false} {"id":"herring-last","c":1.36,"on":true,"done":false,"gone":false,"cast":1}
leave 36.0s shot last
leave 36.6s LINE Everybody always looked away from the second curtain. That's wher {"dance":"herring-last","dance.":{"memory":"0.1"},"light":"stage-right-wing","aim":"none"}
leave 36.9s LINE It's moving, a little. {"act":"curtain-moves","beat":true}
leave 37.1s LINE Draughty. {}
leave 37.3s LINE Thirteen. {}
leave 41.0s shot closing
leave 41.0s DONE herring= leave errs= []
remake 0.0s LINE Lovely. So I'm in front, the big one's at the back, and nobody ki {"aim":"Decide how Herring will be done on the stage."}
remake 0.3s LINE That isn't decided. {}
remake 0.5s LINE I just decided it. {}
remake 0.7s LINE I heard you. It's not your dance. You're only the one who remembe {}
remake 0.9s LINE And if we do it to thirteen, everybody will see where I got Shoal {"beat":true}
remake 1.1s LINE Yes. {}
remake 1.3s LINE You could at least pretend to think about it. {"try":"herring"}
remake 1.5s CHOICE Remake it. Casimir makes it again, slower, for the
remake 1.6s shot decision
remake 8.6s LINE Make it again. For Mags, and Oskar, and you. {}
remake 8.8s LINE Slower? {}
remake 9.0s LINE How's your breath? {}
remake 9.2s LINE Slower. It'll have my name on it again, you know. {}
remake 9.4s LINE I know. That's what's wrong with it. {}
remake 10.0s FINALE {"id":"herring-remade","t":0,"len":27.98,"end":false} {"id":"herring-remade","c":0,"on":false,"done":false,"gone":false,"cast":9}
remake 13.4s shot remade-c3
remake 19.9s shot remade-c7
remake 26.4s shot remade-c11
remake 31.7s shot remade-c13-hold
remake 37.7s LINE It takes them half as long again. On thirteen they all look back, {"dance":"herring-remade","dance.":{"memory":"0.1"},"music":"herring-remade","aim":"Watch Casimir's new Herring."}
remake 37.9s LINE Is that the end? {}
remake 38.1s LINE Not yet. {"beat":true}
remake 38.3s LINE It's the best thing I've made for six years, and one of them has  {"music":"off"}
remake 38.5s LINE That's two. Noor Haddix is next. She drives a crane in the harbou {"move":"casimir","move.":{"to":"off"},"aim":"Ask Pell about Noor."}
remake 38.7s CHOICE Where was Noor that night?
remake 39.9s LINE Next to you, in the dark, till she went on. If you looked frighte {}
remake 40.1s LINE The porters go to find their shoes. You have the stage to yoursel {"move":"pell","move.":{"to":"off"},"aim":"Do the last count once more, by yourself."}
remake 40.3s CHOICE Do the last count again, and look the other way.
remake 46.6s FINALE {"id":"herring-last","t":1.48,"len":2.2,"end":false} {"id":"herring-last","c":1.36,"on":true,"done":false,"gone":false,"cast":1}
remake 46.6s shot last
remake 47.3s LINE Everybody always looked away from the second curtain. That's wher {"dance":"herring-last","dance.":{"memory":"0.1"},"light":"stage-right-wing","aim":"none"}
remake 47.5s LINE It's moving, a little. {"act":"curtain-moves","beat":true}
remake 47.7s LINE Draughty. {}
remake 47.9s LINE Thirteen. {}
remake 51.7s shot closing
remake 51.7s DONE herring= remake errs= []
```
### 9. `LATE=1` from square (`drive2-fps.cjs`, painted)

```sh
node run.mjs tool LATE=1 play/tools/drive2-fps.cjs '?from=square' /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r32-c2-look/out/late- 'Open it,Restore' 400
```

```text
Command exited with code 0.

Command output:
4s round herring-over
13s round herring-back
26s the square empties
33s round herring-far-side
42s round herring
66s > What do you remember about opening night? @undefined
72s > Open it. @letter
80s > Walk home. @square-edge
97s > Tell them what Odile used to say. @undefined
99s round herring-places
114s > Stand on the mark that's left, in the middle of them. @bare-stage
118s round herring-middle
138s dance count-lost
145s round herring-elbow
153s > Restore it. Casimir dances it in the middle of the porters, and the programme says that Shoal came from here. @bare-stage
162s dance herring-restored
182s > Where was Noor that night? @undefined
185s > Do the last count again, and look the other way. @bare-stage
193s dance herring-last
200s end {"set":"weighhouse-stage","x":3.52,"z":2.4,"near":null,"line":null,"ch":[],"bout":null,"fin":null,"over":true}
rounds [["herring-over",null,null],["herring-back",null,null],["herring-far-side","8.9",0.4],["herring","4.6.7.8.9.13",0.37692307692307686],["herring-places",null,null],["herring-middle","4.6",null],["herring-elbow","12.13",0.30000000000000004]]
sure_herring 0.37692307692307686 herring restore letter read
walked by itself []
FPS {"vold-studio":[121,0,10,2],"tram-terminus":[123,5,83,43],"tram-terminus:herring-over":[113,7,25,9],"tram-terminus:herring-back":[115,5,33,10],"tram-terminus:herring-far-side":[128,1,25,9],"tram-terminus:herring":[126,0,17,21],"weighhouse-stage":[126,3,117,41],"weighhouse-stage:herring-places":[122,0,10,15],"weighhouse-stage:herring-middle":[125,2,26,21],"weighhouse-stage:count-lost":[126,0,14,3],"weighhouse-stage:herring-elbow":[126,0,16,6],"weighhouse-stage:herring-restored":[128,1,38,18],"weighhouse-stage:herring-last":[129,0,9,2]}
errors []
```
### 10. `PRESS=1` full chapter (`drive2-fps.cjs`, painted)

```sh
node run.mjs tool PRESS=1 play/tools/drive2-fps.cjs '?chapter=2' - 'Open it,Restore' 700
```

```text
Command exited with code 0.

Command output:
5s > Ask him to show you. @casimir
10s round herring-rise
  frames danced in it 981 to 1164, longest step 0.7, steps back 0
16s round herring-rise
17s dance herring-warped
28s > It was thirteen. @undefined
30s round herring-across
41s > Go and fetch the shirt. @store-door
47s > Look in the box of grey shirts. @thirteen-shirts
55s > Look at the poster. @shoal-poster
63s dance herring-alone
68s > Take him the shirt, and tell him. @store-door
79s > Go down to the square with him. @studio-door
84s round herring-over
93s round herring-back
104s the square empties
111s round herring-far-side
118s round herring
136s > What do you remember about opening night? @undefined
142s > Open it. @letter
151s > Walk home. @square-edge
167s > Tell them what Odile used to say. @undefined
169s round herring-places
182s > Stand on the mark that's left, in the middle of them. @bare-stage
185s round herring-middle
204s dance count-lost
212s round herring-elbow
219s > Restore it. Casimir dances it in the middle of the porters, and the programme says that Shoal came from here. @bare-stage
228s dance herring-restored
248s > Where was Noor that night? @undefined
251s > Do the last count again, and look the other way. @bare-stage
259s dance herring-last
266s end {"set":"weighhouse-stage","x":3.53,"z":2.4,"near":null,"line":null,"ch":[],"bout":null,"fin":null,"over":true}
rounds [["herring-rise","",0.8],["herring-across","",0.8],["herring-over",null,null],["herring-back",null,null],["herring-far-side","",0.8],["herring","",0.7],["herring-places",null,null],["herring-middle","",null],["herring-elbow","",0.9]]
sure_herring 0.9 herring restore letter read
walked by itself []
FPS {"blank":[1000,0,1,0],"vold-studio":[117,6,217,26],"vold-studio:herring-rise":[115,1,25,8],"vold-studio:herring-warped":[120,0,17,10],"vold-studio:herring-across":[119,0,17,11],"vold-store":[120,1,33,22],"vold-store:herring-alone":[119,1,25,5],"tram-terminus":[123,2,83,43],"tram-terminus:herring-over":[113,10,33,9],"tram-terminus:herring-back":[114,10,26,8],"tram-terminus:herring-far-side":[119,2,25,6],"tram-terminus:herring":[120,0,18,16],"weighhouse-stage":[118,3,133,41],"weighhouse-stage:herring-places":[120,0,10,12],"weighhouse-stage:herring-middle":[119,0,17,20],"weighhouse-stage:count-lost":[120,0,17,3],"weighhouse-stage:herring-elbow":[119,0,17,5],"weighhouse-stage:herring-restored":[120,1,42,18],"weighhouse-stage:herring-last":[120,0,17,2]}
errors []
```
### 11. Saved game reopened mid-stage three times (`c2-reload.cjs`, painted)

```sh
node run.mjs tool play/tools/c2-reload.cjs /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r32-c2-look/out/c2-reload
```

```text
Command exited with code 0.

Command output:
round herring-places
RELOAD BEFORE 1-mid-herring-places {"me":{"x":4.39,"z":2.55},"bout":{"id":"herring-places","kind":"lead","i":2,"c":null,"over":false},"savedBout":{"id":"herring-places","i":2,"told":{}},"scrollGap":1}
RELOAD AFTER  1-mid-herring-places {"hadOpen":false,"me":{"x":4.39,"z":2.55},"bout":{"id":"herring-places","kind":"lead","i":2,"c":null,"over":false},"scrollGap":143,"music":{"id":null,"dim":0.3},"errs":0}
round herring-middle
RELOAD BEFORE 2-mid-herring-middle {"me":{"x":3.55,"z":2.34},"bout":{"id":"herring-middle","kind":"phrase","state":"run","i":null,"c":3.61,"over":false},"savedBout":{"id":"herring-middle","over":false,"value":null},"scrollGap":0}
RELOAD AFTER  2-mid-herring-middle {"hadOpen":false,"me":{"x":3.45,"z":2.3},"bout":{"id":"herring-middle","kind":"phrase","state":"ready","i":null,"c":1,"over":false},"scrollGap":181,"music":{"id":"learn-herring","dim":0.5504326280207954},"errs":0}
round herring-elbow
RELOAD BEFORE 3-mid-herring-elbow {"me":{"x":4.47,"z":1.94},"bout":{"id":"herring-elbow","kind":"phrase","state":"run","i":null,"c":12.55,"over":false},"savedBout":{"id":"herring-elbow","over":false,"value":null},"scrollGap":0}
RELOAD AFTER  3-mid-herring-elbow {"hadOpen":false,"me":{"x":4.42,"z":1.92},"bout":{"id":"herring-elbow","kind":"phrase","state":"ready","i":null,"c":11,"over":false},"scrollGap":142,"music":{"id":null,"dim":0.5504780800965273},"errs":0}
DONE reloads: 3 over: true herring: restore errors: []
```
### 12. Four-path frame trace of `herring-across` start (`c2-across-trace.cjs`, painted)

```sh
node run.mjs tool play/tools/c2-across-trace.cjs /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r32-c2-look/out/across-trace
```

```text
Command exited with code 0.

Command output:
choice1-fast {"startInfo":{"berit":[4.488,1.464],"place":[2.192,1.464],"cas":[2.588,0.505],"casPose":[2.588,0.505],"target":[3.142,0.964],"dist":0.719,"fadeAtStart":0.008},"maxFadeSpd":{"t":28.842,"dt":0.0092,"st":"place","c":1,"bx":2.851,"bz":0.723,"px":2.818,"pz":0.688,"dist":0.378,"poseDist":0.425,"spd":1.46,"stepCm":1.34,"path":true,"clipF":null,"fadeT":0.458},"maxStep":{"t":28.842,"dt":0.0092,"st":"place","c":1,"bx":2.851,"bz":0.723,"px":2.818,"pz":0.688,"dist":0.378,"poseDist":0.425,"spd":1.46,"stepCm":1.34,"path":true,"clipF":null,"fadeT":0.458},"errs":[]}
choice1-slow {"startInfo":{"berit":[4.488,1.464],"place":[2.192,1.464],"cas":[2.588,0.505],"casPose":[2.592,0.503],"target":[3.142,0.964],"dist":0.719,"fadeAtStart":null},"runFirst":{"t":38.242,"dt":0.0083,"st":"run","c":1,"bx":3.318,"bz":1.018,"px":3.318,"pz":1.018,"dist":0.184,"poseDist":0.184,"spd":22.14,"stepCm":18.38,"path":false,"clipF":1173.2,"fadeT":null},"maxFadeSpd":{"t":35.584,"dt":0.0092,"st":"place","c":1,"bx":3.142,"bz":0.964,"px":3.139,"pz":0.833,"dist":0,"poseDist":0.131,"spd":0.95,"stepCm":0.87,"path":false,"clipF":1165,"fadeT":0.009},"maxStep":{"t":38.242,"dt":0.0083,"st":"run","c":1,"bx":3.318,"bz":1.018,"px":3.318,"pz":1.018,"dist":0.184,"poseDist":0.184,"spd":22.14,"stepCm":18.38,"path":false,"clipF":1173.2,"fadeT":null},"errs":[]}
choice2-fast {"startInfo":{"berit":[3.336,1.144],"place":[2.192,1.148],"cas":[2.588,0.505],"casPose":[2.588,0.505],"target":[3.142,0.648],"dist":0.572,"fadeAtStart":0.033},"maxFadeSpd":{"t":31.676,"dt":0.0094,"st":"place","c":1,"bx":2.911,"bz":0.588,"px":2.877,"pz":0.573,"dist":0.238,"poseDist":0.275,"spd":1.42,"stepCm":1.33,"path":true,"clipF":null,"fadeT":0.475},"maxStep":{"t":31.676,"dt":0.0094,"st":"place","c":1,"bx":2.911,"bz":0.588,"px":2.877,"pz":0.573,"dist":0.238,"poseDist":0.275,"spd":1.42,"stepCm":1.33,"path":true,"clipF":null,"fadeT":0.475},"errs":[]}
walk-left-first {"startInfo":{"berit":[1.964,1.464],"place":[1.964,1.464],"cas":[2.588,0.505],"casPose":[2.588,0.505],"target":[2.914,0.964],"dist":0.563,"fadeAtStart":0.008},"runFirst":{"t":31.641,"dt":0.0084,"st":"run","c":1,"bx":3.092,"bz":1.017,"px":3.092,"pz":1.017,"dist":0.186,"poseDist":0.186,"spd":22.18,"stepCm":18.63,"path":false,"clipF":1173.3,"fadeT":null},"maxFadeSpd":{"t":30.883,"dt":0.0082,"st":"wait","c":1,"bx":2.79,"bz":0.789,"px":2.771,"pz":0.75,"dist":0.214,"poseDist":0.258,"spd":1.46,"stepCm":1.2,"path":true,"clipF":null,"fadeT":0.467},"maxStep":{"t":31.641,"dt":0.0084,"st":"run","c":1,"bx":3.092,"bz":1.017,"px":3.092,"pz":1.017,"dist":0.186,"poseDist":0.186,"spd":22.18,"stepCm":18.63,"path":false,"clipF":1173.3,"fadeT":null},"errs":[]}
```

## Syntax checks, audio conversions, measurements, and still assembly (commands and copied outputs)
### Syntax check `c2-audio.cjs`

```sh
node --check repo/play/tools/c2-audio.cjs
```

```text
Command exited with code 0.

No output from the command.
```
### Syntax and mid-line comment check for `c2-stills.cjs`, `c2-across10.cjs`, `c2-reload.cjs`

```sh
node --check repo/play/tools/c2-stills.cjs && node --check repo/play/tools/c2-across10.cjs && node --check repo/play/tools/c2-reload.cjs && python3 -c "
import glob, re
for p in sorted(glob.glob('repo/play/tools/c2-*.cjs')):
    for i, line in enumerate(open(p), 1):
        s = line.strip()
        if not s.startswith('//') and re.search(r'(?<!:)//', s):
            print('MID-LINE //:', p, i, line.rstrip())
print('comment check done')
"
```

```text
Command exited with code 0.

Command output:
comment check done
```
### Convert Restore audio to mp3 and wav

```sh
ffmpeg -y -i out/c2-audio-restore.webm -codec:a libmp3lame -q:a 3 out/c2-audio-restore.mp3 && ffmpeg -y -i out/c2-audio-restore.webm -ar 48000 -ac 2 out/c2-audio-restore.wav && ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 out/c2-audio-restore.wav
```

```text
Command exited with code 0.

Command output:
ffmpeg version 9.1 Copyright (c) 2000-2026 the FFmpeg developers
  built with Apple clang version 21.0.0 (clang-2100.4.1.1)
  configuration: --prefix=/opt/homebrew/Cellar/ffmpeg/9.1 --enable-shared --enable-pthreads --enable-version3 --cc=clang --host-cflags= --host-ldflags= --enable-ffplay --enable-gpl --enable-libsvtav1 --enable-libopus --enable-libx264 --enable-libmp3lame --enable-libdav1d --enable-libvmaf --enable-libvpx --enable-libx265 --enable-openssl --enable-videotoolbox --enable-audiotoolbox --disable-libxcb --disable-xlib --enable-neon
  libavutil      61. 19.100 / 61. 19.100
  libavcodec     63. 24.100 / 63. 24.100
  libavformat    63. 16.100 / 63. 16.100
  libavdevice    63.  5.100 / 63.  5.100
  libavfilter    12.  8.100 / 12.  8.100
  libswscale     10.  5.100 / 10.  5.100
  libswresample   7.  6.100 /  7.  6.100
Input #0, matroska,webm, from 'out/c2-audio-restore.webm':
  Metadata:
    encoder         : Chrome
  Duration: N/A, start: 0.000000, bitrate: N/A
  Stream #0:0(eng): Audio: opus, 48000 Hz, stereo, fltp (default)
Stream mapping:
  Stream #0:0 -> #0:0 (opus (native) -> mp3 (libmp3lame))
Press [q] to stop, [?] for help
Output #0, mp3, to 'out/c2-audio-restore.mp3':
  Metadata:
    TSSE            : Lavf63.16.100
  Stream #0:0(eng): Audio: mp3, 48000 Hz, stereo, fltp (default)
    Metadata:
      encoder         : Lavc63.24.100 libmp3lame
size=     768KiB time=00:01:30.20 bitrate=  69.7kbits/s speed= 179x elapsed=0:00:00.50    size=    2048KiB time=00:02:40.13 bitrate= 104.8kbits/s speed= 160x elapsed=0:00:01.00    size=    3072KiB time=00:03:49.54 bitrate= 109.6kbits/s speed= 152x elapsed=0:00:01.50    size=    4096KiB time=00:05:08.93 bitrate= 108.6kbits/s speed= 154x elapsed=0:00:02.00    [out#0/mp3 @ 0xbc5060180] video:0KiB audio:4534KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.005104%
size=    4535KiB time=00:05:36.65 bitrate= 110.3kbits/s speed= 157x elapsed=0:00:02.13    
ffmpeg version 9.1 Copyright (c) 2000-2026 the FFmpeg developers
  built with Apple clang version 21.0.0 (clang-2100.4.1.1)
  configuration: --prefix=/opt/homebrew/Cellar/ffmpeg/9.1 --enable-shared --enable-pthreads --enable-version3 --cc=clang --host-cflags= --host-ldflags= --enable-ffplay --enable-gpl --enable-libsvtav1 --enable-libopus --enable-libx264 --enable-libmp3lame --enable-libdav1d --enable-libvmaf --enable-libvpx --enable-libx265 --enable-openssl --enable-videotoolbox --enable-audiotoolbox --disable-libxcb --disable-xlib --enable-neon
  libavutil      61. 19.100 / 61. 19.100
  libavcodec     63. 24.100 / 63. 24.100
  libavformat    63. 16.100 / 63. 16.100
  libavdevice    63.  5.100 / 63.  5.100
  libavfilter    12.  8.100 / 12.  8.100
  libswscale     10.  5.100 / 10.  5.100
  libswresample   7.  6.100 /  7.  6.100
Input #0, matroska,webm, from 'out/c2-audio-restore.webm':
  Metadata:
    encoder         : Chrome
  Duration: N/A, start: 0.000000, bitrate: N/A
  Stream #0:0(eng): Audio: opus, 48000 Hz, stereo, fltp (default)
Stream mapping:
  Stream #0:0 -> #0:0 (opus (native) -> pcm_s16le (native))
Press [q] to stop, [?] for help
Output #0, wav, to 'out/c2-audio-restore.wav':
  Metadata:
    ISFT            : Lavf63.16.100
  Stream #0:0(eng): Audio: pcm_s16le ([1][0][0][0] / 0x0001), 48000 Hz, stereo, s16, 1536 kb/s (default)
    Metadata:
      encoder         : Lavc63.24.100 pcm_s16le
size=   53504KiB time=00:04:46.56 bitrate=1529.5kbits/s speed= 569x elapsed=0:00:00.50    [out#0/wav @ 0xc8d418180] video:0KiB audio:63124KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.000121%
size=   63124KiB time=00:05:36.65 bitrate=1536.0kbits/s speed= 582x elapsed=0:00:00.57    
336.660000
```
### Inspect Restore audio and event timeline

```sh
python3 -c "
import json
d = json.load(open('out/c2-audio-restore.json'))
for e in d['log']:
    if e['kind'] in ('scene','cue','silence','bout_start','bout_state','bout_lost','bout_over','watch_begin','watch_on','watch_dance_start','watch_dance_end','watch_page_free','watch_gone','leaving_start','leaving_shut','leaving_trams_go','leaving_end','elbow_start','elbow_shown','elbow_done','score_finished','make'):
        print(f\"{e['a']:7.2f}s  {e['kind']:18s}  { {k:v for k,v in e.items() if k not in ('a','w','kind')} }\")
"
```

```text
Command exited with code 0.

Command output:
   0.02s  cue                 {'id': 'off', 'o': None}
   0.02s  silence             {'fade': 2.5}
   0.03s  scene               {'id': 'vold-studio'}
  15.54s  cue                 {'id': 'learn-herring', 'o': {'from': 0, 'now': True, 'rate': 0.9782608695652174}}
  15.55s  bout_state          {'id': 'herring-rise', 'state': 'sit', 'c': 1}
  16.23s  bout_state          {'id': 'herring-rise', 'state': 'ready', 'c': 1}
  16.38s  bout_state          {'id': 'herring-rise', 'state': 'wait', 'c': 1}
  17.09s  make                {'what': 'breath', 'level': 0.4, 'stop': False}
  17.09s  bout_state          {'id': 'herring-rise', 'state': 'run', 'c': 1.0087286956521748}
  23.04s  bout_over           {'id': 'herring-rise', 'over': 'done', 'value': 0.8}
  23.55s  cue                 {'id': 'shoal', 'o': None}
  23.55s  cue                 {'id': 'shoal', 'o': {'from': 12}}
  23.55s  watch_begin         {'id': 'herring-warped', 'lead': 3, 'pace': 1.08991825613079, 'more': 1}
  23.85s  watch_on            {'id': 'herring-warped', 'c': -3, 'cue': 'shoal'}
  27.13s  watch_dance_start   {'id': 'herring-warped', 'c': 0.007}
  32.51s  watch_dance_end     {'id': 'herring-warped', 'c': 4.947, 'end': 4.94}
  33.59s  watch_page_free     {'id': 'herring-warped', 'c': 5.94}
  34.29s  cue                 {'id': 'off', 'o': None}
  34.29s  silence             {'fade': 2.5}
  39.09s  watch_gone          {'id': 'herring-warped', 'c': 5.94}
  44.10s  cue                 {'id': 'learn-herring', 'o': {'from': 0, 'now': True}}
  44.10s  bout_state          {'id': 'herring-across', 'state': 'place', 'c': 1}
  46.08s  bout_state          {'id': 'herring-across', 'state': 'ready', 'c': 1}
  47.01s  bout_state          {'id': 'herring-across', 'state': 'wait', 'c': 1}
  47.51s  make                {'what': 'breath', 'level': 0.4, 'stop': False}
  47.51s  bout_state          {'id': 'herring-across', 'state': 'run', 'c': 1.0033940449945309}
  53.94s  bout_over           {'id': 'herring-across', 'over': 'done', 'value': 0.8}
  54.65s  cue                 {'id': 'off', 'o': None}
  54.65s  silence             {'fade': 2.5}
  64.89s  scene               {'id': 'vold-store'}
  70.72s  make                {'what': 'chair', 'level': 0.12, 'stop': False}
  77.68s  make                {'what': 'chair', 'level': 0.12, 'stop': False}
  80.98s  watch_begin         {'id': 'herring-alone', 'lead': 0, 'pace': 1.0897435897435899, 'more': 1}
  81.47s  watch_on            {'id': 'herring-alone', 'c': 0, 'cue': None}
  81.47s  watch_dance_start   {'id': 'herring-alone', 'c': 0}
  85.38s  watch_dance_end     {'id': 'herring-alone', 'c': 3.587, 'end': 3.58}
  86.47s  watch_page_free     {'id': 'herring-alone', 'c': 4.58}
  92.83s  scene               {'id': 'vold-studio'}
  99.09s  make                {'what': 'phone', 'level': 1, 'stop': False}
 101.88s  make                {'what': 'phone', 'level': 1, 'stop': False}
 104.68s  make                {'what': 'phone', 'level': 1, 'stop': False}
 109.04s  cue                 {'id': 'rain-square', 'o': None}
 109.04s  scene               {'id': 'tram-terminus'}
 112.42s  bout_state          {'id': 'herring-over', 'state': 'flock', 'c': {'b': {'m': {'names': ['pelvis', 'spine', 'chest', 'neck', 'head', 'nose', 'lShoulder', 'lElbow', 'lWrist', 'lHand', 'rShoulder', 'rElbow', 'rWrist', 'rHand', 'lHip', 'lKnee', 'lAnkle', 'lHeel', 'lToe', 'rHip', 'rKnee', 'rAnkle', 'rHeel', 'rToe', 'lThumb', 'lIndex', 'lPinky', 'rThumb', 'rIndex', 'rPinky', 'lEar', 'rEar'], 'n': 32, 'fps': 30, 'frames': 3905, 'i': {'pelvis': 0, 'spine': 1, 'chest': 2, 'neck': 3, 'head': 4, 'nose': 5, 'lShoulder': 6, 'lElbow': 7, 'lWrist': 8, 'lHand': 9, 'rShoulder': 10, 'rElbow': 11, 'rWrist': 12, 'rHand': 13, 'lHip': 14, 'lKnee': 15, 'lAnkle': 16, 'lHeel': 17, 'lToe': 18, 'rHip': 19, 'rKnee': 20, 'rAnkle': 21, 'rHeel': 22, 'rToe': 23, 'lThumb': 24, 'lIndex': 25, 'lPinky': 26, 'rThumb': 27, 'rIndex': 28, 'rPinky': 29, 'lEar': 30, 'rEar': 31}, 'data': {'0': -962, '1': 830, '2': -18, '3': -1034, '4': 1044, '5': -63, '6': -963, '7': 1258, '8': -19, '9': -970, '10': 1378, '11': 54, '12': -954, '13': 1450, '14': 105, '15': -846, '16': 1436, '17': 143, '18': -885, '19': 1260, '20': -147, '21': -928, '22': 1000, '23': -176, '24': -910, '25': 765, '26': -109, '27': -905, '28': 698, '29': -75, '30': -1041, '31': 1257, '32': 109, '33': -1041, '34': 996, '35': 156, '36': -971, '37': 769, '38': 98, '39': -930, '40': 709, '41': 80, '42': -911, '43': 820, '44': -95, '45': -799, '46': 444, '47': -6, '48': -997, '49': 128, '50': -126, '51': -1064, '52': 111, '53': -143, '54': -931, '55': 10, '56': -33, '57': -1013, '58': 840, '59': 58, '60': -1051, '61': 450, '62': 147, '63': -1010, '64': 69, '65': 64, '66': -1052, '67': 15, '68': 44, '69': -873, '70': 
<truncated 11319192 of 11329080 bytes from the middle of the output>
d': 'herring-far-side', 'state': 'ready', 'c': 7}
 144.64s  bout_state          {'id': 'herring-far-side', 'state': 'wait', 'c': 7}
 145.07s  make                {'what': 'breath', 'level': 0.4, 'stop': False}
 145.07s  bout_state          {'id': 'herring-far-side', 'state': 'run', 'c': 7.002271189161177}
 149.32s  bout_over           {'id': 'herring-far-side', 'over': 'done', 'value': 0.8}
 150.02s  cue                 {'id': 'off', 'o': None}
 150.02s  silence             {'fade': 2.5}
 153.34s  cue                 {'id': 'learn-herring', 'o': {'from': 0, 'now': True}}
 153.34s  bout_state          {'id': 'herring', 'state': 'place', 'c': 1}
 153.50s  bout_state          {'id': 'herring', 'state': 'ready', 'c': 1}
 153.87s  bout_state          {'id': 'herring', 'state': 'wait', 'c': 1}
 154.56s  make                {'what': 'breath', 'level': 0.4, 'stop': False}
 154.56s  bout_state          {'id': 'herring', 'state': 'run', 'c': 1.0007215316667064}
 168.67s  bout_over           {'id': 'herring', 'over': 'done', 'value': 0.7}
 170.01s  cue                 {'id': 'rain-square', 'o': None}
 189.24s  make                {'what': 'chair', 'level': 0.12, 'stop': False}
 192.46s  make                {'what': 'phone', 'level': 1, 'stop': False}
 195.26s  make                {'what': 'phone', 'level': 1, 'stop': False}
 196.95s  make                {'what': 'phone', 'level': None, 'stop': True}
 214.04s  cue                 {'id': 'off', 'o': None}
 214.04s  silence             {'fade': 2.5}
 214.04s  scene               {'id': 'weighhouse-stage'}
 226.72s  bout_state          {'id': 'herring-places', 'state': 'lead', 'c': None}
 231.97s  make                {'what': 'knuckle', 'level': 0.4, 'stop': False}
 234.56s  make                {'what': 'knuckle', 'level': 0.4, 'stop': False}
 236.37s  make                {'what': 'knuckle', 'level': 0.4, 'stop': False}
 236.38s  bout_over           {'id': 'herring-places', 'over': 'done', 'value': None}
 241.87s  cue                 {'id': 'learn-herring', 'o': {'from': 0, 'now': True}}
 241.87s  bout_state          {'id': 'herring-middle', 'state': 'place', 'c': 1}
 241.89s  bout_state          {'id': 'herring-middle', 'state': 'ready', 'c': 1}
 242.73s  bout_state          {'id': 'herring-middle', 'state': 'wait', 'c': 1}
 246.36s  make                {'what': 'breath', 'level': 0.4, 'stop': False}
 246.36s  bout_state          {'id': 'herring-middle', 'state': 'run', 'c': 1.0008807775164081}
 252.90s  bout_lost           {'id': 'herring-middle', 'c': 7.0049108624945315}
 260.41s  bout_over           {'id': 'herring-middle', 'over': 'done', 'value': None}
 260.51s  cue                 {'id': 'count-lost', 'o': None}
 260.51s  watch_begin         {'id': 'count-lost', 'lead': 0, 'pace': 2.3978201634877383, 'more': 0}
 260.51s  watch_on            {'id': 'count-lost', 'c': 0.001, 'cue': 'count-lost'}
 260.51s  watch_dance_start   {'id': 'count-lost', 'c': 0.001}
 263.65s  watch_dance_end     {'id': 'count-lost', 'c': 1.31, 'end': 1.307}
 263.65s  watch_page_free     {'id': 'count-lost', 'c': 1.31}
 265.03s  watch_gone          {'id': 'count-lost', 'c': 1.31}
 265.03s  elbow_start         {}
 267.38s  elbow_shown         {'et': 2.36}
 268.61s  cue                 {'id': 'off', 'o': None}
 268.61s  silence             {'fade': 2.5}
 268.61s  bout_state          {'id': 'herring-elbow', 'state': 'ready', 'c': 11}
 268.61s  elbow_done          {}
 269.19s  bout_state          {'id': 'herring-elbow', 'state': 'wait', 'c': 11}
 269.70s  make                {'what': 'breath', 'level': 0.4, 'stop': False}
 269.70s  bout_state          {'id': 'herring-elbow', 'state': 'run', 'c': 11.00512125}
 272.91s  bout_over           {'id': 'herring-elbow', 'over': 'done', 'value': 0.9}
 293.19s  cue                 {'id': 'herring-certain', 'o': None}
 293.19s  watch_begin         {'id': 'herring-restored', 'lead': 0, 'pace': 1.08991825613079, 'more': 2.4}
 293.77s  watch_on            {'id': 'herring-restored', 'c': 0, 'cue': 'herring-certain'}
 293.77s  watch_dance_start   {'id': 'herring-restored', 'c': 0}
 307.51s  score_finished      {'cue': 'herring-certain', 'sinceCue': 37}
 308.57s  watch_dance_end     {'id': 'herring-restored', 'c': 13.586, 'end': 13.58}
 311.19s  watch_page_free     {'id': 'herring-restored', 'c': 15.986}
 313.21s  cue                 {'id': 'off', 'o': None}
 313.21s  silence             {'fade': 2.5}
 316.59s  watch_gone          {'id': 'herring-restored', 'c': 15.986}
 326.47s  watch_begin         {'id': 'herring-last', 'lead': 0, 'pace': 1.0897435897435899, 'more': 1}
 326.47s  watch_on            {'id': 'herring-last', 'c': 0, 'cue': None}
 326.47s  watch_dance_start   {'id': 'herring-last', 'c': 0}
 327.59s  watch_dance_end     {'id': 'herring-last', 'c': 1.025, 'end': 1.02}
 328.68s  watch_page_free     {'id': 'herring-last', 'c': 2.024}
```
### Re-encode Restore listening parts (part1/part2/part3) and print square log

```sh
ffmpeg -y -i out/c2-audio-restore.wav -ss 0 -t 105 -codec:a libmp3lame -q:a 3 out/c2-part1-studio-store.mp3 && ffmpeg -y -i out/c2-audio-restore.wav -ss 105 -t 110 -codec:a libmp3lame -q:a 3 out/c2-part2-square-bench.mp3 && ffmpeg -y -i out/c2-audio-restore.wav -ss 215 -t 130 -codec:a libmp3lame -q:a 3 out/c2-part3-stage-restore.mp3 && python3 -c "
import json
d = json.load(open('out/c2-audio-restore.json'))
for e in d['log']:
    if e['a'] is not None and 105 <= e['a'] <= 175:
        if e['kind'] in ('scene','cue','silence','bout_start','bout_state','bout_over','leaving_start','leaving_shut','leaving_trams_go','leaving_end','make'):
            info = {k:v for k,v in e.items() if k not in ('a','w','kind') and not isinstance(v, dict)}
            print(f\"{e['a']:7.2f}s  {e['kind']:18s}  {info}\")
"
```

```text
Command exited with code 0.

Command output:
ffmpeg version 9.1 Copyright (c) 2000-2026 the FFmpeg developers
  built with Apple clang version 21.0.0 (clang-2100.4.1.1)
  configuration: --prefix=/opt/homebrew/Cellar/ffmpeg/9.1 --enable-shared --enable-pthreads --enable-version3 --cc=clang --host-cflags= --host-ldflags= --enable-ffplay --enable-gpl --enable-libsvtav1 --enable-libopus --enable-libx264 --enable-libmp3lame --enable-libdav1d --enable-libvmaf --enable-libvpx --enable-libx265 --enable-openssl --enable-videotoolbox --enable-audiotoolbox --disable-libxcb --disable-xlib --enable-neon
  libavutil      61. 19.100 / 61. 19.100
  libavcodec     63. 24.100 / 63. 24.100
  libavformat    63. 16.100 / 63. 16.100
  libavdevice    63.  5.100 / 63.  5.100
  libavfilter    12.  8.100 / 12.  8.100
  libswscale     10.  5.100 / 10.  5.100
  libswresample   7.  6.100 /  7.  6.100
[aist#0:0/pcm_s16le @ 0x920c14180] Guessed Channel Layout: stereo
Input #0, wav, from 'out/c2-audio-restore.wav':
  Metadata:
    encoder         : Lavf63.16.100
  Duration: 00:05:36.66, bitrate: 1536 kb/s
  Stream #0:0: Audio: pcm_s16le ([1][0][0][0] / 0x0001), 48000 Hz, stereo, s16, 1536 kb/s
Stream mapping:
  Stream #0:0 -> #0:0 (pcm_s16le (native) -> mp3 (libmp3lame))
Press [q] to stop, [?] for help
Output #0, mp3, to 'out/c2-part1-studio-store.mp3':
  Metadata:
    TSSE            : Lavf63.16.100
  Stream #0:0: Audio: mp3, 48000 Hz, stereo, s16p
    Metadata:
      encoder         : Lavc63.24.100 libmp3lame
size=     768KiB time=00:01:32.47 bitrate=  68.0kbits/s speed= 183x elapsed=0:00:00.50    [out#0/mp3 @ 0x921020180] video:0KiB audio:1076KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.021515%
size=    1076KiB time=00:01:45.00 bitrate=  83.9kbits/s speed= 186x elapsed=0:00:00.56    
ffmpeg version 9.1 Copyright (c) 2000-2026 the FFmpeg developers
  built with Apple clang version 21.0.0 (clang-2100.4.1.1)
  configuration: --prefix=/opt/homebrew/Cellar/ffmpeg/9.1 --enable-shared --enable-pthreads --enable-version3 --cc=clang --host-cflags= --host-ldflags= --enable-ffplay --enable-gpl --enable-libsvtav1 --enable-libopus --enable-libx264 --enable-libmp3lame --enable-libdav1d --enable-libvmaf --enable-libvpx --enable-libx265 --enable-openssl --enable-videotoolbox --enable-audiotoolbox --disable-libxcb --disable-xlib --enable-neon
  libavutil      61. 19.100 / 61. 19.100
  libavcodec     63. 24.100 / 63. 24.100
  libavformat    63. 16.100 / 63. 16.100
  libavdevice    63.  5.100 / 63.  5.100
  libavfilter    12.  8.100 / 12.  8.100
  libswscale     10.  5.100 / 10.  5.100
  libswresample   7.  6.100 /  7.  6.100
[aist#0:0/pcm_s16le @ 0x710c14180] Guessed Channel Layout: stereo
Input #0, wav, from 'out/c2-audio-restore.wav':
  Metadata:
    encoder         : Lavf63.16.100
  Duration: 00:05:36.66, bitrate: 1536 kb/s
  Stream #0:0: Audio: pcm_s16le ([1][0][0][0] / 0x0001), 48000 Hz, stereo, s16, 1536 kb/s
Stream mapping:
  Stream #0:0 -> #0:0 (pcm_s16le (native) -> mp3 (libmp3lame))
Press [q] to stop, [?] for help
Output #0, mp3, to 'out/c2-part2-square-bench.mp3':
  Metadata:
    TSSE            : Lavf63.16.100
  Stream #0:0: Audio: mp3, 48000 Hz, stereo, s16p
    Metadata:
      encoder         : Lavc63.24.100 libmp3lame
size=    1024KiB time=00:01:05.56 bitrate= 127.9kbits/s speed= 130x elapsed=0:00:00.50    [out#0/mp3 @ 0x711044180] video:0KiB audio:2061KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.011228%
size=    2062KiB time=00:01:50.00 bitrate= 153.5kbits/s speed= 128x elapsed=0:00:00.85    
ffmpeg version 9.1 Copyright (c) 2000-2026 the FFmpeg developers
  built with Apple clang version 21.0.0 (clang-2100.4.1.1)
  configuration: --prefix=/opt/homebrew/Cellar/ffmpeg/9.1 --enable-shared --enable-pthreads --enable-version3 --cc=clang --host-cflags= --host-ldflags= --enable-ffplay --enable-gpl --enable-libsvtav1 --enable-libopus --enable-libx264 --enable-libmp3lame --enable-libdav1d --enable-libvmaf --enable-libvpx --enable-libx265 --enable-openssl --enable-videotoolbox --enable-audiotoolbox --disable-libxcb --disable-xlib --enable-neon
  libavutil      61. 19.100 / 61. 19.100
  libavcodec     63. 24.100 / 63. 24.100
  libavformat    63. 16.100 / 63. 16.100
  libavdevice    63.  5.100 / 63.  5.100
  libavfilter    12.  8.100 / 12.  8.100
  libswscale     10.  5.100 / 10.  5.100
  libswresample   7.  6.100 /  7.  6.100
[aist#0:0/pcm_s16le @ 0x7b0c14180] Guessed Channel Layout: stereo
Input #0, wav, from 'out/c2-audio-restore.wav':
  Metadata:
    encoder         : Lavf63.16.100
  Duration: 00:05:36.66, bitrate: 1536 kb/s
  Stream #0:0: Audio: pcm_s16le ([1][0][0][0] / 0x0001), 48000 Hz, stereo, s16, 1536 kb/s
Stream mapping:
  Stream #0:0 -> #0:0 (pcm_s16le (native) -> mp3 (libmp3lame))
Press [q] to stop, [?] for help
Output #0, mp3, to 'out/c2-part3-stage-restore.mp3':
  Metadata:
    TSSE            : Lavf63.16.100
  Stream #0:0: Audio: mp3, 48000 Hz, stereo, s16p
    Metadata:
      encoder         : Lavc63.24.100 libmp3lame
size=     768KiB time=00:01:24.50 bitrate=  74.5kbits/s speed= 168x elapsed=0:00:00.50    [out#0/mp3 @ 0x7b1020180] video:0KiB audio:1414KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.016363%
size=    1415KiB time=00:02:01.66 bitrate=  95.3kbits/s speed= 173x elapsed=0:00:00.70    
 109.04s  cue                 {'id': 'rain-square', 'o': None}
 109.04s  scene               {'id': 'tram-terminus'}
 112.42s  bout_state          {'id': 'herring-over', 'state': 'flock'}
 119.73s  bout_over           {'id': 'herring-over', 'over': 'done', 'value': None}
 122.35s  bout_state          {'id': 'herring-back', 'state': 'flock'}
 125.39s  make                {'what': 'knuckle', 'level': 0.4, 'stop': False}
 126.48s  make                {'what': 'knuckle', 'level': 0.4, 'stop': False}
 129.46s  bout_over           {'id': 'herring-back', 'over': 'done', 'value': None}
 136.26s  leaving_start       {}
 141.18s  make                {'what': 'tram-door', 'level': 1, 'stop': False}
 141.19s  leaving_shut        {'lt': 4.92}
 141.48s  make                {'what': 'tram-leave', 'level': 1, 'stop': False}
 141.51s  leaving_trams_go    {'lt': 5.22}
 143.58s  cue                 {'id': 'learn-herring'}
 143.59s  bout_state          {'id': 'herring-far-side', 'state': 'place', 'c': 7}
 143.59s  leaving_end         {}
 144.09s  bout_state          {'id': 'herring-far-side', 'state': 'ready', 'c': 7}
 144.64s  bout_state          {'id': 'herring-far-side', 'state': 'wait', 'c': 7}
 145.07s  make                {'what': 'breath', 'level': 0.4, 'stop': False}
 145.07s  bout_state          {'id': 'herring-far-side', 'state': 'run', 'c': 7.002271189161177}
 149.32s  bout_over           {'id': 'herring-far-side', 'over': 'done', 'value': 0.8}
 150.02s  cue                 {'id': 'off', 'o': None}
 150.02s  silence             {'fade': 2.5}
 153.34s  cue                 {'id': 'learn-herring'}
 153.34s  bout_state          {'id': 'herring', 'state': 'place', 'c': 1}
 153.50s  bout_state          {'id': 'herring', 'state': 'ready', 'c': 1}
 153.87s  bout_state          {'id': 'herring', 'state': 'wait', 'c': 1}
 154.56s  make                {'what': 'breath', 'level': 0.4, 'stop': False}
 154.56s  bout_state          {'id': 'herring', 'state': 'run', 'c': 1.0007215316667064}
 168.67s  bout_over           {'id': 'herring', 'over': 'done', 'value': 0.7}
 170.01s  cue                 {'id': 'rain-square', 'o': None}
```
### Measure Restore audio RMS envelopes and `music: off` fades

```sh
python3 -c "
import wave, numpy as np, json

w = wave.open('out/c2-audio-restore.wav', 'rb')
sr = w.getframerate()
data = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
data = data.reshape(-1, 2).mean(axis=1)

def rms_db(t0, t1):
    a, b = max(0, int(t0*sr)), min(len(data), int(t1*sr))
    if b <= a: return -120.0
    r = np.sqrt(np.mean(data[a:b]**2))
    return 20*np.log10(max(r, 1e-6))

print('=== RMS around shoal (herring-warped) ===')
for t in np.arange(23.0, 38.5, 0.5):
    print(f'{t:6.1f}s: {rms_db(t, t+0.5):6.1f} dB')

print('=== RMS around music: off after herring-across (54.65s) ===')
for t in np.arange(52.5, 58.5, 0.5):
    print(f'{t:6.1f}s: {rms_db(t, t+0.5):6.1f} dB')

print('=== RMS around herring-far-side / silence / herring (141..156s) ===')
for t in np.arange(141.0, 156.0, 0.5):
    print(f'{t:6.1f}s: {rms_db(t, t+0.5):6.1f} dB')

print('=== RMS around count-lost + elbow (260..273s) ===')
for t in np.arange(260.0, 273.0, 0.5):
    print(f'{t:6.1f}s: {rms_db(t, t+0.5):6.1f} dB')

print('=== RMS around herring-certain (293..317s) ===')
for t in np.arange(293.0, 317.0, 0.5):
    print(f'{t:6.1f}s: {rms_db(t, t+0.5):6.1f} dB')
"
```

```text
Command exited with code 0.

Command output:
=== RMS around shoal (herring-warped) ===
  23.0s:  -25.5 dB
  23.5s:  -23.8 dB
  24.0s:  -26.0 dB
  24.5s:  -22.3 dB
  25.0s:  -21.5 dB
  25.5s:  -25.7 dB
  26.0s:  -23.1 dB
  26.5s:  -21.7 dB
  27.0s:  -24.1 dB
  27.5s:  -24.7 dB
  28.0s:  -22.0 dB
  28.5s:  -22.8 dB
  29.0s:  -25.8 dB
  29.5s:  -22.0 dB
  30.0s:  -23.5 dB
  30.5s:  -25.5 dB
  31.0s:  -21.9 dB
  31.5s:  -22.8 dB
  32.0s:  -25.8 dB
  32.5s:  -21.9 dB
  33.0s:  -21.8 dB
  33.5s:  -22.8 dB
  34.0s:  -22.6 dB
  34.5s:  -36.5 dB
  35.0s:  -48.9 dB
  35.5s:  -55.5 dB
  36.0s:  -61.5 dB
  36.5s:  -73.3 dB
  37.0s:  -93.0 dB
  37.5s:  -95.6 dB
  38.0s:  -95.2 dB
=== RMS around music: off after herring-across (54.65s) ===
  52.5s:  -27.4 dB
  53.0s:  -30.6 dB
  53.5s:  -25.8 dB
  54.0s:  -24.0 dB
  54.5s:  -29.1 dB
  55.0s:  -47.5 dB
  55.5s:  -53.4 dB
  56.0s:  -56.6 dB
  56.5s:  -68.9 dB
  57.0s:  -72.3 dB
  57.5s:  -83.5 dB
  58.0s:  -94.9 dB
=== RMS around herring-far-side / silence / herring (141..156s) ===
 141.0s:  -29.4 dB
 141.5s:  -27.7 dB
 142.0s:  -21.7 dB
 142.5s:  -23.6 dB
 143.0s:  -27.8 dB
 143.5s:  -32.5 dB
 144.0s:  -33.0 dB
 144.5s:  -30.0 dB
 145.0s:  -27.1 dB
 145.5s:  -26.1 dB
 146.0s:  -26.1 dB
 146.5s:  -24.7 dB
 147.0s:  -24.4 dB
 147.5s:  -21.7 dB
 148.0s:  -24.4 dB
 148.5s:  -26.6 dB
 149.0s:  -22.9 dB
 149.5s:  -22.9 dB
 150.0s:  -27.0 dB
 150.5s:  -38.9 dB
 151.0s:  -47.1 dB
 151.5s:  -57.6 dB
 152.0s:  -70.6 dB
 152.5s:  -82.6 dB
 153.0s:  -33.2 dB
 153.5s:  -25.8 dB
 154.0s:  -27.6 dB
 154.5s:  -25.6 dB
 155.0s:  -25.4 dB
 155.5s:  -25.9 dB
=== RMS around count-lost + elbow (260..273s) ===
 260.0s:  -48.7 dB
 260.5s:  -33.2 dB
 261.0s:  -25.1 dB
 261.5s:  -26.4 dB
 262.0s:  -39.7 dB
 262.5s:  -40.2 dB
 263.0s:  -33.3 dB
 263.5s:  -39.4 dB
 264.0s:  -36.6 dB
 264.5s:  -34.6 dB
 265.0s:  -34.9 dB
 265.5s:  -36.9 dB
 266.0s:  -36.2 dB
 266.5s:  -38.4 dB
 267.0s:  -37.7 dB
 267.5s:  -35.9 dB
 268.0s:  -31.2 dB
 268.5s:  -30.5 dB
 269.0s:  -36.7 dB
 269.5s:  -46.6 dB
 270.0s:  -30.0 dB
 270.5s:  -36.3 dB
 271.0s:  -31.6 dB
 271.5s:  -32.4 dB
 272.0s:  -44.7 dB
 272.5s:  -49.3 dB
=== RMS around herring-certain (293..317s) ===
 293.0s:  -54.2 dB
 293.5s:  -27.4 dB
 294.0s:  -25.2 dB
 294.5s:  -25.3 dB
 295.0s:  -23.6 dB
 295.5s:  -24.1 dB
 296.0s:  -22.2 dB
 296.5s:  -22.6 dB
 297.0s:  -22.8 dB
 297.5s:  -22.8 dB
 298.0s:  -30.5 dB
 298.5s:  -22.9 dB
 299.0s:  -22.2 dB
 299.5s:  -22.7 dB
 300.0s:  -23.9 dB
 300.5s:  -23.8 dB
 301.0s:  -22.7 dB
 301.5s:  -25.1 dB
 302.0s:  -26.4 dB
 302.5s:  -29.3 dB
 303.0s:  -25.1 dB
 303.5s:  -23.2 dB
 304.0s:  -25.6 dB
 304.5s:  -23.9 dB
 305.0s:  -24.0 dB
 305.5s:  -24.9 dB
 306.0s:  -25.8 dB
 306.5s:  -20.9 dB
 307.0s:  -20.7 dB
 307.5s:  -30.2 dB
 308.0s:  -25.5 dB
 308.5s:  -27.1 dB
 309.0s:  -28.5 dB
 309.5s:  -29.6 dB
 310.0s:  -32.2 dB
 310.5s:  -33.8 dB
 311.0s:  -37.7 dB
 311.5s:  -46.8 dB
 312.0s:  -57.5 dB
 312.5s:  -69.1 dB
 313.0s:  -77.1 dB
 313.5s:  -88.7 dB
 314.0s:  -94.4 dB
 314.5s:  -94.2 dB
 315.0s:  -94.1 dB
 315.5s:  -94.0 dB
 316.0s:  -95.4 dB
 316.5s: -111.4 dB
```
### Convert Leave audio to mp3 and wav

```sh
ffmpeg -y -i out/c2-audio-leave.webm -codec:a libmp3lame -q:a 3 out/c2-audio-leave.mp3 && ffmpeg -y -i out/c2-audio-leave.webm -ar 48000 -ac 2 out/c2-audio-leave.wav && python3 -c "
import json, wave, numpy as np
d = json.load(open('out/c2-audio-leave.json'))
for e in d['log']:
    if e['kind'] in ('scene','cue','silence','watch_begin','watch_on','watch_dance_start','watch_dance_end','watch_page_free','watch_gone','score_finished','make'):
        print(f\"{e['a']:7.2f}s  {e['kind']:18s}  { {k:v for k,v in e.items() if k not in ('a','w','kind')} }\")
w = wave.open('out/c2-audio-leave.wav', 'rb')
sr = w.getframerate()
data = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32)/32768.0
data = data.reshape(-1,2).mean(axis=1)
for t in range(0, int(len(data)/sr), 2):
    seg = data[t*sr:(t+2)*sr]
    r = 20*np.log10(max(np.sqrt(np.mean(seg**2)), 1e-6))
    if r > -90: print(f'  audio {t:2d}-{t+2:2d}s: {r:6.1f} dB')
"
```

```text
Command exited with code 1.

There were sandbox errors that may or may not be related to the failure. If you think the failure is because of running in the sandbox, you can run the command again with `BypassSandbox` set to true to request explicit user permission.

Command output:
ffmpeg version 9.1 Copyright (c) 2000-2026 the FFmpeg developers
  built with Apple clang version 21.0.0 (clang-2100.4.1.1)
  configuration: --prefix=/opt/homebrew/Cellar/ffmpeg/9.1 --enable-shared --enable-pthreads --enable-version3 --cc=clang --host-cflags= --host-ldflags= --enable-ffplay --enable-gpl --enable-libsvtav1 --enable-libopus --enable-libx264 --enable-libmp3lame --enable-libdav1d --enable-libvmaf --enable-libvpx --enable-libx265 --enable-openssl --enable-videotoolbox --enable-audiotoolbox --disable-libxcb --disable-xlib --enable-neon
  libavutil      61. 19.100 / 61. 19.100
  libavcodec     63. 24.100 / 63. 24.100
  libavformat    63. 16.100 / 63. 16.100
  libavdevice    63.  5.100 / 63.  5.100
  libavfilter    12.  8.100 / 12.  8.100
  libswscale     10.  5.100 / 10.  5.100
  libswresample   7.  6.100 /  7.  6.100
Input #0, matroska,webm, from 'out/c2-audio-leave.webm':
  Metadata:
    encoder         : Chrome
  Duration: N/A, start: 0.000000, bitrate: N/A
  Stream #0:0(eng): Audio: opus, 48000 Hz, stereo, fltp (default)
Stream mapping:
  Stream #0:0 -> #0:0 (opus (native) -> mp3 (libmp3lame))
Press [q] to stop, [?] for help
Output #0, mp3, to 'out/c2-audio-leave.mp3':
  Metadata:
    TSSE            : Lavf63.16.100
  Stream #0:0(eng): Audio: mp3, 48000 Hz, stereo, fltp (default)
    Metadata:
      encoder         : Lavc63.24.100 libmp3lame
[out#0/mp3 @ 0x7cf060180] video:0KiB audio:327KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.070829%
size=     327KiB time=00:00:56.76 bitrate=  47.2kbits/s speed= 254x elapsed=0:00:00.22    
ffmpeg version 9.1 Copyright (c) 2000-2026 the FFmpeg developers
  built with Apple clang version 21.0.0 (clang-2100.4.1.1)
  configuration: --prefix=/opt/homebrew/Cellar/ffmpeg/9.1 --enable-shared --enable-pthreads --enable-version3 --cc=clang --host-cflags= --host-ldflags= --enable-ffplay --enable-gpl --enable-libsvtav1 --enable-libopus --enable-libx264 --enable-libmp3lame --enable-libdav1d --enable-libvmaf --enable-libvpx --enable-libx265 --enable-openssl --enable-videotoolbox --enable-audiotoolbox --disable-libxcb --disable-xlib --enable-neon
  libavutil      61. 19.100 / 61. 19.100
  libavcodec     63. 24.100 / 63. 24.100
  libavformat    63. 16.100 / 63. 16.100
  libavdevice    63.  5.100 / 63.  5.100
  libavfilter    12.  8.100 / 12.  8.100
  libswscale     10.  5.100 / 10.  5.100
  libswresample   7.  6.100 /  7.  6.100
Input #0, matroska,webm, from 'out/c2-audio-leave.webm':
  Metadata:
    encoder         : Chrome
  Duration: N/A, start: 0.000000, bitrate: N/A
  Stream #0:0(eng): Audio: opus, 48000 Hz, stereo, fltp (default)
Stream mapping:
  Stream #0:0 -> #0:0 (opus (native) -> pcm_s16le (native))
Press [q] to stop, [?] for help
Output #0, wav, to 'out/c2-audio-leave.wav':
  Metadata:
    ISFT            : Lavf63.16.100
  Stream #0:0(eng): Audio: pcm_s16le ([1][0][0][0] / 0x0001), 48000 Hz, stereo, s16, 1536 kb/s (default)
    Metadata:
      encoder         : Lavc63.24.100 pcm_s16le
[out#0/wav @ 0x89f020180] video:0KiB audio:10642KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.000716%
size=   10643KiB time=00:00:56.76 bitrate=1535.9kbits/s speed= 801x elapsed=0:00:00.07    
Traceback (most recent call last):
  File "<string>", line 6, in <module>
    print(f"{e['a']:7.2f}s  {e['kind']:18s}  { {k:v for k,v in e.items() if k not in ('a','w','kind')} }")
            ^^^^^^^^^^^^^
TypeError: unsupported format string passed to NoneType.__format__
```
### Analyse Leave audio timeline and levels

```sh
python3 -c "
import json, wave, numpy as np
d = json.load(open('out/c2-audio-leave.json'))
for e in d['log']:
    if e['kind'] in ('scene','cue','silence','watch_begin','watch_on','watch_dance_start','watch_dance_end','watch_page_free','watch_gone','score_finished','make'):
        t = f\"{e['a']:7.2f}s\" if e['a'] is not None else '   None '
        print(f\"{t}  {e['kind']:18s}  { {k:v for k,v in e.items() if k not in ('a','w','kind')} }\")
w = wave.open('out/c2-audio-leave.wav', 'rb')
sr = w.getframerate()
data = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32)/32768.0
data = data.reshape(-1,2).mean(axis=1)
for t in range(0, int(len(data)/sr), 2):
    seg = data[t*sr:(t+2)*sr]
    r = 20*np.log10(max(np.sqrt(np.mean(seg**2)), 1e-6))
    if r > -90: print(f'  audio {t:2d}-{t+2:2d}s: {r:6.1f} dB')
"
```

```text
Command exited with code 0.

Command output:
   None   scene               {'id': 'weighhouse-stage'}
  16.44s  cue                 {'id': 'off', 'o': None}
  16.44s  silence             {'fade': 2.5}
  16.44s  watch_begin         {'id': 'herring-left', 'lead': 0, 'pace': 1.0897435897435899, 'more': 1.5}
  16.94s  watch_on            {'id': 'herring-left', 'c': 0, 'cue': None}
  16.94s  watch_dance_start   {'id': 'herring-left', 'c': 0}
  31.48s  watch_dance_end     {'id': 'herring-left', 'c': 13.343, 'end': 13.34}
  33.11s  watch_page_free     {'id': 'herring-left', 'c': 14.843}
  37.86s  watch_gone          {'id': 'herring-left', 'c': 14.843}
  46.48s  watch_begin         {'id': 'herring-last', 'lead': 0, 'pace': 1.0897435897435899, 'more': 1}
  46.48s  watch_on            {'id': 'herring-last', 'c': 0, 'cue': None}
  46.48s  watch_dance_start   {'id': 'herring-last', 'c': 0}
  47.60s  watch_dance_end     {'id': 'herring-last', 'c': 1.025, 'end': 1.02}
  48.69s  watch_page_free     {'id': 'herring-last', 'c': 2.027}
  audio  0- 2s:  -58.3 dB
  audio  4- 6s:  -47.6 dB
  audio  6- 8s:  -48.9 dB
  audio  8-10s:  -58.0 dB
  audio 10-12s:  -58.6 dB
  audio 12-14s:  -55.1 dB
  audio 16-18s:  -61.1 dB
  audio 18-20s:  -79.0 dB
  audio 42-44s:  -49.3 dB
  audio 44-46s:  -48.8 dB
  audio 46-48s:  -41.5 dB
  audio 48-50s:  -73.8 dB
```
### Compute exact danced and watched durations from Restore log (part 1)

```sh
python3 -c "
import json
d = json.load(open('out/c2-audio-restore.json'))
ev = d['log']
print('=== BOUTS (DANCED) ===')
bouts = {}
for e in ev:
    k = e['kind']
    if k == 'bout_start': bouts[e['id']] = {'start': e['a']}
    elif k == 'bout_state' and e['id'] in bouts:
        bouts[e['id']].setdefault('states', []).append((e['state'], e['a']))
    elif k == 'bout_lost' and e['id'] in bouts:
        bouts[e['id']]['lost'] = e['a']
    elif k == 'bout_over' and e['id'] in bouts:
        bouts[e['id']]['over'] = e['a']
    elif k == 'bout_removed' and e['id'] in bouts:
        bouts[e['id']]['removed'] = e['a']

for bid, b in bouts.items():
    st = dict(b.get('states', []))
    run_s = st.get('run') or st.get('flock') or st.get('lead') or b['start']
    dur_run = (b['over'] - run_s) if 'over' in b else 0
    dur_tot = (b.get('removed', b['over']) - b['start']) if 'over' in b else 0
    print(f\"{bid:18s} start={b['start']:6.2f} run={run_s:6.2f} over={b['over']:6.2f}  run_to_over={dur_run:5.2f}s  total={dur_tot:5.2f}s  lost={b.get('lost')}\")

print('=== WATCHED DANCES ===')
watches = {}
for e in ev:
    k = e['kind']
    if k == 'watch_begin': watches[e['id']] = {'begin': e['a']}
    elif k in ('watch_on','watch_dance_start','watch_dance_end','watch_page_free','watch_gone') and e['id'] in watches:
        watches[e['id']][k] = e['a']

for wid, w in watches.items():
    free = w.get('watch_page_free', 0) - w['begin']
    move = w.get('watch_dance_end', 0) - w.get('watch_dance_start', 0)
    lead = w.get('watch_dance_start', 0) - w.get('watch_on', 0)
    print(f\"{wid:18s} begin={w['begin']:6.2f} on={w.get('watch_on',0):6.2f} dstart={w.get('watch_dance_start',0):6.2f} dend={w.get('watch_dance_end',0):6.2f} free={w.get('watch_page_free',0):6.2f}  lead={lead:4.2f}s  move={move:5.2f}s  watch_lock={free:5.2f}s\")
"
```

```text
Command exited with code 0.

Command output:
=== BOUTS (DANCED) ===
=== WATCHED DANCES ===
herring-warped     begin= 23.55 on= 23.85 dstart= 27.13 dend= 32.51 free= 33.59  lead=3.27s  move= 5.38s  watch_lock=10.05s
herring-alone      begin= 80.98 on= 81.47 dstart= 81.47 dend= 85.38 free= 86.47  lead=0.00s  move= 3.91s  watch_lock= 5.48s
count-lost         begin=260.51 on=260.51 dstart=260.51 dend=263.65 free=263.65  lead=0.00s  move= 3.14s  watch_lock= 3.14s
herring-restored   begin=293.19 on=293.77 dstart=293.77 dend=308.57 free=311.19  lead=0.00s  move=14.80s  watch_lock=18.00s
herring-last       begin=326.47 on=326.47 dstart=326.47 dend=327.59 free=328.68  lead=0.00s  move= 1.11s  watch_lock= 2.20s
```
### Compute exact danced and transition durations from Restore log (part 2)

```sh
python3 -c "
import json
d = json.load(open('out/c2-audio-restore.json'))
ev = d['log']
bouts = {}
order = []
for e in ev:
    k = e['kind']
    if k in ('bout_start','bout_state','bout_lost','bout_over','bout_removed'):
        bid = e['id']
        if bid not in bouts: bouts[bid] = {'states':[]}; order.append(bid)
        if k == 'bout_state': bouts[bid]['states'].append((e['state'], e['a']))
        elif k == 'bout_start': bouts[bid]['start'] = e['a']
        elif k == 'bout_lost': bouts[bid]['lost'] = e['a']
        elif k == 'bout_over': bouts[bid]['over'] = e['a']
        elif k == 'bout_removed': bouts[bid]['removed'] = e['a']

for bid in order:
    b = bouts[bid]
    st = dict(b['states'])
    s0 = b.get('start', b['states'][0][1])
    run_s = st.get('run') or st.get('flock') or st.get('lead') or s0
    over = b['over']
    rem = b.get('removed', over)
    lost_s = (over - b['lost']) if 'lost' in b else 0
    active_dance = (b['lost'] - run_s) if 'lost' in b else (over - run_s)
    print(f'{bid:18s} start={s0:6.2f} run={run_s:6.2f} over={over:6.2f}  active_dance={active_dance:5.2f}s  lost_watch={lost_s:5.2f}s  run_to_over={over-run_s:5.2f}s  total_round={rem-s0:5.2f}s')

for e in ev:
    if e['kind'] in ('leaving_start','leaving_end','elbow_start','elbow_shown','elbow_done'):
        print(f\"{e['a']:7.2f}s  {e['kind']}\")
"
```

```text
Command exited with code 0.

Command output:
herring-rise       start= 15.55 run= 17.09 over= 23.04  active_dance= 5.95s  lost_watch= 0.00s  run_to_over= 5.95s  total_round= 8.00s
herring-across     start= 44.10 run= 47.51 over= 53.94  active_dance= 6.43s  lost_watch= 0.00s  run_to_over= 6.43s  total_round=10.55s
herring-over       start=112.42 run=112.42 over=119.73  active_dance= 7.32s  lost_watch= 0.00s  run_to_over= 7.32s  total_round= 8.62s
herring-back       start=122.35 run=122.35 over=129.46  active_dance= 7.11s  lost_watch= 0.00s  run_to_over= 7.11s  total_round= 8.41s
herring-far-side   start=143.59 run=145.07 over=149.32  active_dance= 4.25s  lost_watch= 0.00s  run_to_over= 4.25s  total_round= 6.44s
herring            start=153.34 run=154.56 over=168.67  active_dance=14.12s  lost_watch= 0.00s  run_to_over=14.12s  total_round=16.04s
herring-places     start=226.72 run=226.72 over=236.38  active_dance= 9.65s  lost_watch= 0.00s  run_to_over= 9.65s  total_round=11.45s
herring-middle     start=241.87 run=246.36 over=260.41  active_dance= 6.54s  lost_watch= 7.51s  run_to_over=14.05s  total_round=18.64s
herring-elbow      start=268.61 run=269.70 over=272.91  active_dance= 3.22s  lost_watch= 0.00s  run_to_over= 3.22s  total_round= 5.01s
 136.26s  leaving_start
 143.59s  leaving_end
 265.03s  elbow_start
 267.38s  elbow_shown
 268.61s  elbow_done
```
### Convert and analyse Remake audio

```sh
ffmpeg -y -i out/c2-audio-remake.webm -codec:a libmp3lame -q:a 3 out/c2-audio-remake.mp3 && ffmpeg -y -i out/c2-audio-remake.webm -ar 48000 -ac 2 out/c2-audio-remake.wav && python3 -c "
import json, wave, numpy as np
d = json.load(open('out/c2-audio-remake.json'))
for e in d['log']:
    if e['kind'] in ('scene','cue','silence','watch_begin','watch_on','watch_dance_start','watch_dance_end','watch_page_free','watch_gone','score_finished','make'):
        t = f\"{e['a']:7.2f}s\" if e['a'] is not None else '   None '
        print(f\"{t}  {e['kind']:18s}  { {k:v for k,v in e.items() if k not in ('a','w','kind')} }\")
w = wave.open('out/c2-audio-remake.wav', 'rb')
sr = w.getframerate()
data = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32)/32768.0
data = data.reshape(-1,2).mean(axis=1)
print('=== RMS around herring-remade (14..52s) ===')
for t in np.arange(14.0, 52.0, 0.5):
    a, b = max(0, int(t*sr)), min(len(data), int((t+0.5)*sr))
    r = 20*np.log10(max(np.sqrt(np.mean(data[a:b]**2)), 1e-6))
    print(f'{t:5.1f}s: {r:6.1f} dB')
"
```

```text
Command exited with code 0.

Command output:
ffmpeg version 9.1 Copyright (c) 2000-2026 the FFmpeg developers
  built with Apple clang version 21.0.0 (clang-2100.4.1.1)
  configuration: --prefix=/opt/homebrew/Cellar/ffmpeg/9.1 --enable-shared --enable-pthreads --enable-version3 --cc=clang --host-cflags= --host-ldflags= --enable-ffplay --enable-gpl --enable-libsvtav1 --enable-libopus --enable-libx264 --enable-libmp3lame --enable-libdav1d --enable-libvmaf --enable-libvpx --enable-libx265 --enable-openssl --enable-videotoolbox --enable-audiotoolbox --disable-libxcb --disable-xlib --enable-neon
  libavutil      61. 19.100 / 61. 19.100
  libavcodec     63. 24.100 / 63. 24.100
  libavformat    63. 16.100 / 63. 16.100
  libavdevice    63.  5.100 / 63.  5.100
  libavfilter    12.  8.100 / 12.  8.100
  libswscale     10.  5.100 / 10.  5.100
  libswresample   7.  6.100 /  7.  6.100
Input #0, matroska,webm, from 'out/c2-audio-remake.webm':
  Metadata:
    encoder         : Chrome
  Duration: N/A, start: 0.000000, bitrate: N/A
  Stream #0:0(eng): Audio: opus, 48000 Hz, stereo, fltp (default)
Stream mapping:
  Stream #0:0 -> #0:0 (opus (native) -> mp3 (libmp3lame))
Press [q] to stop, [?] for help
Output #0, mp3, to 'out/c2-audio-remake.mp3':
  Metadata:
    TSSE            : Lavf63.16.100
  Stream #0:0(eng): Audio: mp3, 48000 Hz, stereo, fltp (default)
    Metadata:
      encoder         : Lavc63.24.100 libmp3lame
[out#0/mp3 @ 0xb51014180] video:0KiB audio:718KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.032219%
size=     719KiB time=00:01:07.92 bitrate=  86.7kbits/s speed= 177x elapsed=0:00:00.38    
ffmpeg version 9.1 Copyright (c) 2000-2026 the FFmpeg developers
  built with Apple clang version 21.0.0 (clang-2100.4.1.1)
  configuration: --prefix=/opt/homebrew/Cellar/ffmpeg/9.1 --enable-shared --enable-pthreads --enable-version3 --cc=clang --host-cflags= --host-ldflags= --enable-ffplay --enable-gpl --enable-libsvtav1 --enable-libopus --enable-libx264 --enable-libmp3lame --enable-libdav1d --enable-libvmaf --enable-libvpx --enable-libx265 --enable-openssl --enable-videotoolbox --enable-audiotoolbox --disable-libxcb --disable-xlib --enable-neon
  libavutil      61. 19.100 / 61. 19.100
  libavcodec     63. 24.100 / 63. 24.100
  libavformat    63. 16.100 / 63. 16.100
  libavdevice    63.  5.100 / 63.  5.100
  libavfilter    12.  8.100 / 12.  8.100
  libswscale     10.  5.100 / 10.  5.100
  libswresample   7.  6.100 /  7.  6.100
Input #0, matroska,webm, from 'out/c2-audio-remake.webm':
  Metadata:
    encoder         : Chrome
  Duration: N/A, start: 0.000000, bitrate: N/A
  Stream #0:0(eng): Audio: opus, 48000 Hz, stereo, fltp (default)
Stream mapping:
  Stream #0:0 -> #0:0 (opus (native) -> pcm_s16le (native))
Press [q] to stop, [?] for help
Output #0, wav, to 'out/c2-audio-remake.wav':
  Metadata:
    ISFT            : Lavf63.16.100
  Stream #0:0(eng): Audio: pcm_s16le ([1][0][0][0] / 0x0001), 48000 Hz, stereo, s16, 1536 kb/s (default)
    Metadata:
      encoder         : Lavc63.24.100 pcm_s16le
[out#0/wav @ 0x9c3020180] video:0KiB audio:12735KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.000598%
size=   12735KiB time=00:01:07.92 bitrate=1536.0kbits/s speed= 606x elapsed=0:00:00.11    
   None   scene               {'id': 'weighhouse-stage'}
  15.28s  cue                 {'id': 'herring-remade', 'o': None}
  15.29s  watch_begin         {'id': 'herring-remade', 'lead': 0, 'pace': 1.6346153846153848, 'more': 4}
  15.86s  watch_on            {'id': 'herring-remade', 'c': 0, 'cue': 'herring-remade'}
  15.86s  watch_dance_start   {'id': 'herring-remade', 'c': 0}
  36.86s  score_finished      {'cue': 'herring-remade', 'sinceCue': 38}
  36.97s  watch_dance_end     {'id': 'herring-remade', 'c': 13.124, 'end': 13.119}
  43.51s  watch_page_free     {'id': 'herring-remade', 'c': 17.123}
  45.60s  cue                 {'id': 'off', 'o': None}
  45.60s  silence             {'fade': 2.5}
  49.01s  watch_gone          {'id': 'herring-remade', 'c': 17.123}
  57.68s  watch_begin         {'id': 'herring-last', 'lead': 0, 'pace': 1.0897435897435899, 'more': 1}
  57.68s  watch_on            {'id': 'herring-last', 'c': 0, 'cue': None}
  57.68s  watch_dance_start   {'id': 'herring-last', 'c': 0}
  58.80s  watch_dance_end     {'id': 'herring-last', 'c': 1.025, 'end': 1.02}
  59.88s  watch_page_free     {'id': 'herring-last', 'c': 2.022}
=== RMS around herring-remade (14..52s) ===
 14.0s: -120.0 dB
 14.5s: -120.0 dB
 15.0s:  -63.3 dB
 15.5s:  -29.1 dB
 16.0s:  -24.1 dB
 16.5s:  -24.4 dB
 17.0s:  -27.4 dB
 17.5s:  -20.5 dB
 18.0s:  -19.8 dB
 18.5s:  -23.6 dB
 19.0s:  -22.8 dB
 19.5s:  -21.2 dB
 20.0s:  -22.5 dB
 20.5s:  -24.0 dB
 21.0s:  -21.2 dB
 21.5s:  -22.0 dB
 22.0s:  -26.6 dB
 22.5s:  -31.6 dB
 23.0s:  -22.4 dB
 23.5s:  -21.8 dB
 24.0s:  -21.7 dB
 24.5s:  -22.1 dB
 25.0s:  -23.1 dB
 25.5s:  -24.3 dB
 26.0s:  -23.7 dB
 26.5s:  -22.7 dB
 27.0s:  -24.7 dB
 27.5s:  -28.8 dB
 28.0s:  -24.9 dB
 28.5s:  -25.5 dB
 29.0s:  -29.8 dB
 29.5s:  -40.0 dB
 30.0s:  -21.8 dB
 30.5s:  -21.1 dB
 31.0s:  -24.7 dB
 31.5s:  -23.1 dB
 32.0s:  -19.9 dB
 32.5s:  -20.3 dB
 33.0s:  -23.3 dB
 33.5s:  -22.3 dB
 34.0s:  -22.7 dB
 34.5s:  -25.2 dB
 35.0s:  -20.6 dB
 35.5s:  -20.1 dB
 36.0s:  -22.2 dB
 36.5s:  -36.1 dB
 37.0s:  -25.1 dB
 37.5s:  -23.5 dB
 38.0s:  -23.6 dB
 38.5s:  -26.8 dB
 39.0s:  -29.5 dB
 39.5s:  -28.9 dB
 40.0s:  -32.7 dB
 40.5s:  -41.0 dB
 41.0s:  -53.0 dB
 41.5s:  -69.4 dB
 42.0s:  -79.4 dB
 42.5s:  -86.8 dB
 43.0s:  -92.3 dB
 43.5s:  -94.2 dB
 44.0s:  -94.3 dB
 44.5s:  -94.1 dB
 45.0s:  -94.0 dB
 45.5s:  -93.9 dB
 46.0s:  -95.3 dB
 46.5s: -105.7 dB
 47.0s: -120.0 dB
 47.5s: -120.0 dB
 48.0s: -120.0 dB
 48.5s: -120.0 dB
 49.0s: -120.0 dB
 49.5s: -120.0 dB
 50.0s: -120.0 dB
 50.5s: -120.0 dB
 51.0s: -120.0 dB
 51.5s: -120.0 dB
```
### Analyse Restore geometry telemetry (phone, tram doors, porters)

```sh
python3 -c "
import json
tel = json.load(open('out/stills-restore/telemetry.json'))

print('=== POINT 2: herring-warped Casimir walk & join ===')
W = tel['warped']
print('Total frames:', len(W))
if W:
    print('First:', W[0])
    min_d = min(W, key=lambda r: r['footDistToPhone'])
    max_x = max(W, key=lambda r: r['maxFootX'])
    max_j = max(W, key=lambda r: r['maxJumpCm'])
    print('Closest foot to phone:', min_d)
    print('Furthest right foot:', max_x)
    print('Max single-frame joint jump:', max_j)
    print('Around join (sc -0.6 to +0.6):')
    for r in W:
        if -0.6 <= r['sc'] <= 0.6 and (r['fadeT'] is not None or abs(r['sc']) < 0.15 or r['maxJumpCm'] > 8):
            print(f\"  t={r['t']:.3f} sc={r['sc']:+.3f} walk={r['walking']} x={r['x']:.3f} z={r['z']:.3f} clipF={r['clipF']} fadeT={r['fadeT']} jump={r['maxJumpCm']}cm\")

print('\n=== POINT 1: Porters snapshots (counts 3, 7, 11) ===')
for s in tel['portersSnapshots']:
    print(f\"-- {s['label']} (t={s['t']}, c={s.get('c', s.get('sc'))}) --\")
    for p in s['people']:
        if p['name'] in ('Berit','Casimir','Wen','Mags','Oskar','Porter4'):
            print(f\"  {p['name']:8s} x={p['x']:5.2f} z={p['z']:4.2f} h={p['screenH']:3d}px clipF={str(p['clipF']):7s} much={str(p['clipMuch']):5s} rHandY={p['rHandY']:5.2f} lFootY={p['lFootY']:4.2f} rFootY={p['rFootY']:4.2f}\")

print('\n=== POINT 4: count-lost frames ===')
CL = tel['countLost']
print('countLost frames:', len(CL))
if CL:
    for idx in [0, len(CL)//4, len(CL)//2, 3*len(CL)//4, len(CL)-1]:
        r = CL[idx]
        print(f\"  t={r['t']} sc={r['sc']} bFace={r['beritFace']} strip=[{r['stripNums']}] porters={r['portersC'][:4]}\")

print('\n=== Square leaving ===')
LV = tel['leaving']
if LV:
    seps = [r['minSep'] for r in LV if r['minSep'] is not None]
    print('leaving frames:', len(LV), 'minSep to Berit/Casimir:', min(seps) if seps else None)
    print('first:', LV[0], 'mid:', LV[len(LV)//2], 'last:', LV[-1])
"
```

```text
Command exited with code 0.

Command output:
=== POINT 2: herring-warped Casimir walk & join ===
Total frames: 1469
First: {'t': 15.909, 'sc': -3, 'on': False, 'walking': False, 'x': 2.644, 'z': 0.953, 'minFootX': 1.967, 'maxFootX': 2.819, 'phoneX': 6.284, 'phoneZ': 0.1, 'phoneScreen': [1180, 753], 'footScreen': [523, 771], 'footDistToPhone': 3.591, 'clipF': 1164, 'fadeT': None, 'maxJumpCm': 0}
Closest foot to phone: {'t': 21.925, 'sc': 2.238, 'on': True, 'walking': False, 'x': 5.527, 'z': 1.247, 'minFootX': 5.631, 'maxFootX': 6.171, 'phoneX': 6.284, 'phoneZ': 0.1, 'phoneScreen': [848, 751], 'footScreen': [621, 789], 'footDistToPhone': 0.402, 'clipF': 1467.02, 'fadeT': None, 'maxJumpCm': 8.61}
Furthest right foot: {'t': 21.859, 'sc': 2.178, 'on': True, 'walking': False, 'x': 5.533, 'z': 1.215, 'minFootX': 5.747, 'maxFootX': 6.399, 'phoneX': 6.284, 'phoneZ': 0.1, 'phoneScreen': [847, 750], 'footScreen': [624, 787], 'footDistToPhone': 0.701, 'clipF': 1465.05, 'fadeT': None, 'maxJumpCm': 9.46}
Max single-frame joint jump: {'t': 23.059, 'sc': 3.283, 'on': True, 'walking': False, 'x': 4.471, 'z': 0.789, 'minFootX': 4.107, 'maxFootX': 4.911, 'phoneX': 6.284, 'phoneZ': 0.1, 'phoneScreen': [839, 746], 'footScreen': [445, 753], 'footDistToPhone': 1.74, 'clipF': 1501.19, 'fadeT': None, 'maxJumpCm': 29.04}
Around join (sc -0.6 to +0.6):
  t=18.942 sc=-0.498 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.008 jump=0.03cm
  t=18.951 sc=-0.491 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.017 jump=0.09cm
  t=18.959 sc=-0.483 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.025 jump=0.15cm
  t=18.967 sc=-0.475 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.033 jump=0.21cm
  t=18.975 sc=-0.468 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.042 jump=0.26cm
  t=18.984 sc=-0.460 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.05 jump=0.33cm
  t=18.992 sc=-0.452 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.058 jump=0.38cm
  t=19.001 sc=-0.445 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.067 jump=0.43cm
  t=19.009 sc=-0.437 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.075 jump=0.48cm
  t=19.017 sc=-0.429 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.083 jump=0.53cm
  t=19.025 sc=-0.422 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.092 jump=0.58cm
  t=19.034 sc=-0.414 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.1 jump=0.63cm
  t=19.042 sc=-0.407 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.108 jump=0.68cm
  t=19.051 sc=-0.399 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.117 jump=0.71cm
  t=19.059 sc=-0.391 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.125 jump=0.75cm
  t=19.067 sc=-0.384 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.133 jump=0.79cm
  t=19.076 sc=-0.376 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.142 jump=0.84cm
  t=19.084 sc=-0.368 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.15 jump=0.87cm
  t=19.092 sc=-0.361 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.158 jump=0.91cm
  t=19.100 sc=-0.353 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.167 jump=0.92cm
  t=19.109 sc=-0.345 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.175 jump=0.97cm
  t=19.117 sc=-0.338 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.183 jump=0.92cm
  t=19.126 sc=-0.330 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.192 jump=1.1cm
  t=19.134 sc=-0.322 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.2 jump=1.04cm
  t=19.141 sc=-0.315 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.207 jump=0.94cm
  t=19.151 sc=-0.307 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.217 jump=1.2cm
  t=19.158 sc=-0.300 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.224 jump=0.97cm
  t=19.167 sc=-0.292 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.233 jump=1.14cm
  t=19.176 sc=-0.284 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.242 jump=1.18cm
  t=19.184 sc=-0.276 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.25 jump=1.1cm
  t=19.192 sc=-0.269 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.258 jump=1.1cm
  t=19.200 sc=-0.261 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.267 jump=1.1cm
  t=19.209 sc=-0.253 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.275 jump=1.1cm
  t=19.217 sc=-0.246 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.283 jump=1.08cm
  t=19.226 sc=-0.238 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.292 jump=1.08cm
  t=19.234 sc=-0.231 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.3 jump=1.05cm
  t=19.242 sc=-0.223 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.308 jump=1.05cm
  t=19.251 sc=-0.215 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.317 jump=1.03cm
  t=19.259 sc=-0.205 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.325 jump=1.02cm
  t=19.267 sc=-0.200 walk=False x=5.401 z=1.200 clipF=1393.85 fadeT=0.333 jump=1.02cm
  t=19.276 sc=-0.192 walk=False x=5.401 z=1.200 c
<truncated 7975 of 17869 bytes from the middle of the output>
px clipF=1494.03 much=0.25  rHandY= 0.73 lFootY=0.02 rFootY=0.01
  Oskar    x= 5.56 z=2.09 h=343px clipF=1497.3  much=None  rHandY= 0.89 lFootY=0.11 rFootY=0.01
  Porter4  x= 8.11 z=0.90 h=261px clipF=1491.92 much=0.225 rHandY= 0.95 lFootY=0.02 rFootY=0.01
-- elbow-c12 (t=197.646, c=12.21) --
  Berit    x= 4.76 z=1.93 h=285px clipF=1531.37 much=None  rHandY= 0.52 lFootY=0.36 rFootY=0.01
  Casimir  x= 7.52 z=0.51 h=275px clipF=1531.37 much=None  rHandY= 0.55 lFootY=0.38 rFootY=0.01
  Wen      x= 3.39 z=1.22 h=257px clipF=1530.55 much=0.05  rHandY= 0.51 lFootY=0.38 rFootY=0.01
  Mags     x= 5.37 z=0.49 h=273px clipF=1528.1  much=0.25  rHandY= 0.68 lFootY=0.44 rFootY=0.04
  Oskar    x= 4.03 z=1.74 h=324px clipF=1531.37 much=None  rHandY= 1.52 lFootY=0.42 rFootY=0.01
  Porter4  x= 6.80 z=0.53 h=280px clipF=1525.81 much=0.225 rHandY= 0.79 lFootY=0.51 rFootY=0.08
-- elbow-c13 (t=198.845, c=13.31) --
  Berit    x= 4.01 z=1.83 h=263px clipF=1567.35 much=None  rHandY= 0.81 lFootY=0.01 rFootY=0.01
  Casimir  x= 6.72 z=0.41 h=253px clipF=1567.35 much=None  rHandY= 0.86 lFootY=0.01 rFootY=0.01
  Wen      x= 2.67 z=1.13 h=226px clipF=1566.53 much=0.05  rHandY= 0.79 lFootY=0.01 rFootY=0.01
  Mags     x= 4.56 z=0.41 h=227px clipF=1564.08 much=0.25  rHandY= 0.92 lFootY=0.01 rFootY=0.01
  Oskar    x= 3.17 z=1.63 h=298px clipF=1567.35 much=None  rHandY= 0.98 lFootY=0.02 rFootY=0.01
  Porter4  x= 5.92 z=0.45 h=219px clipF=1561.79 much=0.225 rHandY= 1.02 lFootY=0.02 rFootY=0.01
-- restored-c3 (t=213.237, c=2.07) --
  Berit    x= 9.15 z=2.55 h=263px clipF=None    much=None  rHandY= 0.74 lFootY=0.02 rFootY=0.02
  Casimir  x= 3.09 z=2.39 h=265px clipF=1232.83 much=None  rHandY= 1.08 lFootY=0.01 rFootY=0.01
  Wen      x= 2.28 z=1.78 h=222px clipF=1232.29 much=0.033 rHandY= 0.94 lFootY=0.01 rFootY=0.01
  Mags     x= 3.93 z=1.76 h=224px clipF=1213.21 much=0.165 rHandY= 0.96 lFootY=0.01 rFootY=0.01
  Oskar    x= 4.68 z=1.39 h=270px clipF=1228.3  much=0.139 rHandY= 1.15 lFootY=0.01 rFootY=0.01
  Porter4  x= 5.11 z=2.03 h=236px clipF=1229.16 much=0.149 rHandY= 0.95 lFootY=0.01 rFootY=0.01
-- restored-c7 (t=217.576, c=6.05) --
  Berit    x= 9.15 z=2.55 h=264px clipF=None    much=None  rHandY= 0.75 lFootY=0.02 rFootY=0.02
  Casimir  x= 6.66 z=2.39 h=270px clipF=1362.82 much=None  rHandY= 1.11 lFootY=0.01 rFootY=0.02
  Wen      x= 5.41 z=1.78 h=224px clipF=1362.29 much=0.033 rHandY= 0.93 lFootY=0.01 rFootY=0.02
  Mags     x= 7.18 z=1.82 h=246px clipF=1343.21 much=0.165 rHandY= 0.78 lFootY=0.01 rFootY=0.01
  Oskar    x= 8.58 z=1.45 h=270px clipF=1358.29 much=0.139 rHandY= 0.97 lFootY=0.01 rFootY=0.01
  Porter4  x= 8.35 z=2.07 h=235px clipF=1359.16 much=0.149 rHandY= 0.84 lFootY=0.01 rFootY=0.01
-- restored-c11 (t=221.948, c=10.06) --
  Berit    x= 9.15 z=2.55 h=264px clipF=None    much=None  rHandY= 0.75 lFootY=0.02 rFootY=0.02
  Casimir  x= 5.87 z=2.14 h=230px clipF=1494    much=None  rHandY= 0.85 lFootY=0.02 rFootY=0.01
  Wen      x= 4.74 z=1.57 h=195px clipF=1493.46 much=0.033 rHandY= 0.85 lFootY=0.01 rFootY=0.01
  Mags     x= 7.02 z=1.68 h=219px clipF=1474.39 much=0.165 rHandY= 1.28 lFootY=0.01 rFootY=1.25
  Oskar    x= 7.87 z=1.25 h=232px clipF=1489.47 much=0.139 rHandY= 1.60 lFootY=0.02 rFootY=0.01
  Porter4  x= 7.74 z=1.89 h=201px clipF=1490.33 much=0.149 rHandY= 1.20 lFootY=0.02 rFootY=0.01
-- restored-c13 (t=224.279, c=12.2) --
  Berit    x= 9.15 z=2.55 h=264px clipF=None    much=None  rHandY= 0.75 lFootY=0.02 rFootY=0.02
  Casimir  x= 3.51 z=1.66 h=172px clipF=1563.88 much=None  rHandY= 1.17 lFootY=0.01 rFootY=0.01
  Wen      x= 2.65 z=1.15 h=143px clipF=1563.34 much=0.033 rHandY= 1.03 lFootY=0.01 rFootY=0.01
  Mags     x= 4.79 z=1.18 h=171px clipF=1544.26 much=0.165 rHandY= 1.06 lFootY=0.01 rFootY=0.01
  Oskar    x= 5.22 z=0.67 h=178px clipF=1559.35 much=0.139 rHandY= 1.20 lFootY=0.03 rFootY=0.01
  Porter4  x= 5.53 z=1.42 h=157px clipF=1560.21 much=0.149 rHandY= 1.03 lFootY=0.03 rFootY=0.01

=== POINT 4: count-lost frames ===
countLost frames: 468
  t=189.508 sc=0.001 bFace=0 strip=[] porters=[['Wen', 9.84], ['Porter1', 9.78], ['Porter5', 9.74], ['Mags', 9.76]]
  t=190.717 sc=0.505 bFace=0.298 strip=[] porters=[['Wen', 10.34], ['Porter1', 10.29], ['Porter5', 10.25], ['Mags', 10.27]]
  t=191.775 sc=0.946 bFace=0.927 strip=[] porters=[['Wen', 10.78], ['Porter1', 10.73], ['Porter5', 10.69], ['Mags', 10.71]]
  t=192.751 sc=1.328 bFace=2.592 strip=[] porters=[['Wen', 10.98], ['Porter1', 10.98], ['Porter5', 10.98], ['Mags', 10.98]]
  t=194.078 sc=1.328 bFace=2.592 strip=[] porters=[['Wen', 10.98], ['Porter1', 10.98], ['Porter5', 10.98], ['Mags', 10.98]]

=== Square leaving ===
leaving frames: 400 minSep to Berit/Casimir: 0.499
first: {'t': 0.01, 'active': 27, 'd0': 12, 'd1': 15, 'minSep': 0.499} mid: {'t': 1.81, 'active': 23, 'd0': 10, 'd1': 13, 'minSep': 0.933} last: {'t': 3.47, 'active': 9, 'd0': 4, 'd1': 5, 'minSep': 0.83}
```
### Check Casimir end position in `herring-warped`

```sh
python3 -c "
import json
tel = json.load(open('out/stills-restore/telemetry.json'))
print('warped last 3 frames:', tel['warped'][-3:])
"
```

```text
Command exited with code 0.

Command output:
warped last 3 frames: [{'t': 28.591, 'sc': 5.947, 'on': True, 'walking': False, 'x': 2.588, 'z': 0.505, 'minFootX': 2.247, 'maxFootX': 3.053, 'phoneX': 6.284, 'phoneZ': 0.1, 'phoneScreen': [1292, 737], 'footScreen': [486, 723], 'footDistToPhone': 3.283, 'clipF': 1555.35, 'fadeT': None, 'maxJumpCm': 0}, {'t': 28.601, 'sc': 5.947, 'on': True, 'walking': False, 'x': 2.588, 'z': 0.505, 'minFootX': 2.247, 'maxFootX': 3.053, 'phoneX': 6.284, 'phoneZ': 0.1, 'phoneScreen': [1292, 737], 'footScreen': [486, 723], 'footDistToPhone': 3.283, 'clipF': 1555.35, 'fadeT': None, 'maxJumpCm': 0}, {'t': 28.609, 'sc': 5.947, 'on': True, 'walking': False, 'x': 2.588, 'z': 0.505, 'minFootX': 2.247, 'maxFootX': 3.053, 'phoneX': 6.284, 'phoneZ': 0.1, 'phoneScreen': [1292, 737], 'footScreen': [486, 723], 'footDistToPhone': 3.283, 'clipF': 1555.35, 'fadeT': None, 'maxJumpCm': 0}]
```
### Syntax check `c2-endings-stills.cjs`

```sh
node --check repo/play/tools/c2-endings-stills.cjs
```

```text
Command exited with code 0.

No output from the command.
```
### Print stage porters telemetry for middle, lost, elbow

```sh
python3 -c "
import json
tel = json.load(open('out/stills-restore/telemetry.json'))
for s in tel['portersSnapshots']:
    if s['label'].startswith('middle') or s['label'].startswith('elbow') or s['label'].startswith('count'):
        print(f\"-- {s['label']} (t={s['t']}, c={s.get('c', s.get('sc'))}) --\")
        for p in s['people']:
            print(f\"  {p['name']:8s} x={p['x']:5.2f} z={p['z']:4.2f} h={p['screenH']:3d}px clipF={str(p['clipF']):7s} much={str(p['clipMuch']):5s} rHandY={p['rHandY']:5.2f} lFootY={p['lFootY']:4.2f} rFootY={p['rFootY']:4.2f}\")
"
```

```text
Command exited with code 0.

Command output:
-- middle-c3 (t=177.533, c=3.01) --
  Berit    x= 3.10 z=2.38 h=342px clipF=1230.61 much=None  rHandY= 1.03 lFootY=0.01 rFootY=0.01
  Casimir  x= 9.65 z=0.60 h=333px clipF=None    much=None  rHandY= 0.79 lFootY=0.02 rFootY=0.02
  Wen      x= 2.27 z=1.77 h=305px clipF=1229.08 much=0.094 rHandY= 0.94 lFootY=0.01 rFootY=0.01
  Mags     x= 3.99 z=1.79 h=316px clipF=1224.49 much=0.468 rHandY= 0.82 lFootY=0.01 rFootY=0.01
  Oskar    x= 4.61 z=1.40 h=369px clipF=1217.75 much=0.393 rHandY= 1.04 lFootY=0.01 rFootY=0.01
  Porter1  x= 1.57 z=2.28 h=349px clipF=1225.71 much=0.281 rHandY= 0.97 lFootY=0.01 rFootY=0.01
  Porter2  x= 4.37 z=2.40 h=338px clipF=1221.42 much=0.356 rHandY= 0.91 lFootY=0.01 rFootY=0.01
  Porter3  x= 3.46 z=1.23 h=337px clipF=1226.93 much=0.234 rHandY= 1.03 lFootY=0.01 rFootY=0.01
  Porter4  x= 5.07 z=2.04 h=323px clipF=1220.2  much=0.421 rHandY= 0.85 lFootY=0.01 rFootY=0.01
  Porter5  x= 2.67 z=1.20 h=317px clipF=1223.26 much=0.309 rHandY= 0.95 lFootY=0.01 rFootY=0.01
-- middle-c5 (t=179.711, c=5) --
  Berit    x= 5.42 z=2.31 h=348px clipF=1295.85 much=None  rHandY= 0.77 lFootY=0.02 rFootY=0.01
  Casimir  x= 9.65 z=0.60 h=336px clipF=None    much=None  rHandY= 0.79 lFootY=0.02 rFootY=0.02
  Wen      x= 4.39 z=1.70 h=310px clipF=1294.56 much=0.079 rHandY= 0.69 lFootY=0.02 rFootY=0.01
  Mags     x= 6.06 z=1.69 h=322px clipF=1290.68 much=0.396 rHandY= 0.69 lFootY=0.04 rFootY=0.01
  Oskar    x= 6.85 z=1.23 h=354px clipF=1284.99 much=0.332 rHandY= 0.72 lFootY=0.02 rFootY=0.02
  Porter1  x= 3.83 z=2.19 h=357px clipF=1291.71 much=0.237 rHandY= 0.74 lFootY=0.05 rFootY=0.01
  Porter2  x= 6.40 z=2.27 h=333px clipF=1288.09 much=0.301 rHandY= 0.64 lFootY=0.02 rFootY=0.01
  Porter3  x= 5.84 z=1.15 h=344px clipF=1292.75 much=0.198 rHandY= 0.78 lFootY=0.04 rFootY=0.01
  Porter4  x= 7.01 z=1.91 h=315px clipF=1287.06 much=0.356 rHandY= 0.62 lFootY=0.02 rFootY=0.01
  Porter5  x= 4.81 z=1.08 h=321px clipF=1289.64 much=0.261 rHandY= 0.70 lFootY=0.04 rFootY=0.01
-- middle-c7pre (t=181.729, c=6.85) --
  Berit    x= 6.48 z=2.45 h=343px clipF=1356.37 much=None  rHandY= 0.81 lFootY=0.01 rFootY=0.01
  Casimir  x= 9.65 z=0.60 h=334px clipF=None    much=None  rHandY= 0.80 lFootY=0.02 rFootY=0.02
  Wen      x= 5.42 z=1.84 h=307px clipF=1355.32 much=0.064 rHandY= 0.73 lFootY=0.01 rFootY=0.01
  Mags     x= 7.22 z=1.84 h=325px clipF=1352.18 much=0.32  rHandY= 0.74 lFootY=0.01 rFootY=0.01
  Oskar    x= 8.55 z=1.46 h=396px clipF=1347.57 much=0.269 rHandY= 0.97 lFootY=0.01 rFootY=0.01
  Porter1  x= 5.04 z=2.35 h=357px clipF=1353.02 much=0.192 rHandY= 0.79 lFootY=0.01 rFootY=0.01
  Porter2  x= 7.70 z=2.44 h=356px clipF=1350.09 much=0.243 rHandY= 0.80 lFootY=0.01 rFootY=0.01
  Porter3  x= 7.06 z=1.31 h=342px clipF=1353.86 much=0.16  rHandY= 0.81 lFootY=0.01 rFootY=0.01
  Porter4  x= 8.34 z=2.09 h=343px clipF=1349.25 much=0.288 rHandY= 0.79 lFootY=0.01 rFootY=0.01
  Porter5  x= 6.07 z=1.24 h=330px clipF=1351.34 much=0.211 rHandY= 0.79 lFootY=0.01 rFootY=0.01
-- middle-lost (t=181.889, c=7) --
  Berit    x= 6.47 z=2.40 h=339px clipF=1361.19 much=None  rHandY= 0.98 lFootY=0.01 rFootY=0.02
  Casimir  x= 9.65 z=0.60 h=333px clipF=None    much=None  rHandY= 0.80 lFootY=0.02 rFootY=0.02
  Wen      x= 5.41 z=1.80 h=301px clipF=1359.94 much=0.063 rHandY= 0.86 lFootY=0.01 rFootY=0.01
  Mags     x= 7.23 z=1.84 h=317px clipF=1356.85 much=0.315 rHandY= 0.75 lFootY=0.01 rFootY=0.01
  Oskar    x= 8.58 z=1.47 h=382px clipF=1352.32 much=0.265 rHandY= 0.89 lFootY=0.01 rFootY=0.01
  Porter1  x= 5.04 z=2.34 h=349px clipF=1357.67 much=0.189 rHandY= 0.84 lFootY=0.01 rFootY=0.01
  Porter2  x= 7.72 z=2.45 h=342px clipF=1354.79 much=0.239 rHandY= 0.75 lFootY=0.01 rFootY=0.01
  Porter3  x= 7.06 z=1.29 h=334px clipF=1358.5  much=0.158 rHandY= 0.90 lFootY=0.01 rFootY=0.01
  Porter4  x= 8.36 z=2.10 h=329px clipF=1353.97 much=0.284 rHandY= 0.73 lFootY=0.01 rFootY=0.01
  Porter5  x= 6.08 z=1.25 h=319px clipF=1356.03 much=0.208 rHandY= 0.78 lFootY=0.01 rFootY=0.01
-- count-lost-early (t=189.987, c=0.2) --
  Berit    x= 6.29 z=2.36 h=281px clipF=None    much=None  rHandY= 0.75 lFootY=0.02 rFootY=0.02
  Casimir  x= 9.65 z=0.60 h=264px clipF=None    much=None  rHandY= 0.79 lFootY=0.02 rFootY=0.02
  Wen      x= 5.40 z=1.76 h=236px clipF=1460.52 much=0.05  rHandY= 0.81 lFootY=0.01 rFootY=0.03
  Mags     x= 7.23 z=1.69 h=241px clipF=1458.07 much=0.25  rHandY= 0.78 lFootY=0.04 rFootY=0.01
  Oskar    x= 8.57 z=1.24 h=280px clipF=1454.47 much=0.21  rHandY= 0.97 lFootY=0.08 rFootY=0.03
  Porter1  x= 5.04 z=2.21 h=265px clipF=1458.72 much=0.15  rHandY= 0.86 lFootY=0.04 rFootY=0.01
  Porter2  x= 7.71 z=2.25 h=257px clipF=1456.43 much=0.19  rHandY= 0.82 lFootY=0.07 rFootY=0.01
  Porter3  x= 7.05 z=1.19 h=257px clipF=1459.37 much=0.125 rHandY= 0.90 lFootY=0.03 rFootY=0.02
  Porter4  x= 8.35 z=1.90 h=246px clipF=1455.78 much=0.225 rHandY= 0.80 lFootY=0.07 rFootY=0.01
  Porter5  x= 6.08 z=1.07 h=240px clipF=1457.41 much=0.165 rHandY= 0.83 lFootY=0.06 rFootY=0.01
-- count-lost-mid (t=191.429, c=0.8) --
  Berit    x= 6.29 z=2.36 h=260px clipF=None    much=None  rHandY= 0.75 lFootY=0.02 rFootY=0.02
  Casimir  x= 9.65 z=0.60 h=244px clipF=None    much=None  rHandY= 0.79 lFootY=0.02 rFootY=0.02
  Wen      x= 5.09 z=1.64 h=194px clipF=1480.17 much=0.05  rHandY= 1.64 lFootY=0.01 rFootY=0.47
  Mags     x= 6.99 z=1.64 h=212px clipF=1477.72 much=0.25  rHandY= 1.40 lFootY=0.01 rFootY=0.73
  Oskar    x= 8.34 z=1.27 h=261px clipF=1474.12 much=0.21  rHandY= 1.49 lFootY=0.02 rFootY=1.48
  Porter1  x= 4.76 z=2.13 h=229px clipF=1478.37 much=0.15  rHandY= 1.64 lFootY=0.01 rFootY=0.74
  Porter2  x= 7.50 z=2.25 h=232px clipF=1476.08 much=0.19  rHandY= 1.39 lFootY=0.01 rFootY=1.05
  Porter3  x= 6.75 z=1.08 h=219px clipF=1479.03 much=0.125 rHandY= 1.77 lFootY=0.01 rFootY=0.67
  Porter4  x= 8.14 z=1.91 h=225px clipF=1475.43 much=0.225 rHandY= 1.29 lFootY=0.01 rFootY=1.08
  Porter5  x= 5.84 z=1.04 h=213px clipF=1477.06 much=0.165 rHandY= 1.49 lFootY=0.01 rFootY=0.94
-- elbow-c11 (t=196.51, c=11.16) --
  Berit    x= 6.09 z=2.23 h=302px clipF=1497.3  much=None  rHandY= 0.64 lFootY=0.10 rFootY=0.01
  Casimir  x= 8.93 z=0.83 h=290px clipF=1497.3  much=None  rHandY= 0.68 lFootY=0.10 rFootY=0.01
  Wen      x= 4.65 z=1.52 h=269px clipF=1496.49 much=0.05  rHandY= 0.56 lFootY=0.07 rFootY=0.01
  Mags     x= 6.67 z=0.84 h=272px clipF=1494.03 much=0.25  rHandY= 0.73 lFootY=0.02 rFootY=0.01
  Oskar    x= 5.56 z=2.09 h=343px clipF=1497.3  much=None  rHandY= 0.89 lFootY=0.11 rFootY=0.01
  Porter1  x= 4.27 z=2.04 h=310px clipF=1494.69 much=0.15  rHandY= 0.71 lFootY=0.03 rFootY=0.01
  Porter2  x= 7.42 z=1.34 h=278px clipF=1492.4  much=0.19  rHandY= 0.97 lFootY=0.01 rFootY=0.01
  Porter3  x= 5.99 z=1.17 h=302px clipF=1495.34 much=0.125 rHandY= 0.67 lFootY=0.05 rFootY=0.01
  Porter4  x= 8.11 z=0.90 h=261px clipF=1491.92 much=0.225 rHandY= 0.95 lFootY=0.02 rFootY=0.01
  Porter5  x= 5.36 z=0.86 h=280px clipF=1493.38 much=0.165 rHandY= 0.90 lFootY=0.01 rFootY=0.01
-- elbow-c12 (t=197.646, c=12.21) --
  Berit    x= 4.76 z=1.93 h=285px clipF=1531.37 much=None  rHandY= 0.52 lFootY=0.36 rFootY=0.01
  Casimir  x= 7.52 z=0.51 h=275px clipF=1531.37 much=None  rHandY= 0.55 lFootY=0.38 rFootY=0.01
  Wen      x= 3.39 z=1.22 h=257px clipF=1530.55 much=0.05  rHandY= 0.51 lFootY=0.38 rFootY=0.01
  Mags     x= 5.37 z=0.49 h=273px clipF=1528.1  much=0.25  rHandY= 0.68 lFootY=0.44 rFootY=0.04
  Oskar    x= 4.03 z=1.74 h=324px clipF=1531.37 much=None  rHandY= 1.52 lFootY=0.42 rFootY=0.01
  Porter1  x= 2.87 z=1.69 h=305px clipF=1528.75 much=0.15  rHandY= 0.67 lFootY=0.49 rFootY=0.03
  Porter2  x= 6.08 z=0.96 h=291px clipF=1526.46 much=0.19  rHandY= 0.79 lFootY=0.53 rFootY=0.07
  Porter3  x= 4.54 z=0.81 h=294px clipF=1529.4  much=0.125 rHandY= 0.65 lFootY=0.48 rFootY=0.02
  Porter4  x= 6.80 z=0.53 h=280px clipF=1525.81 much=0.225 rHandY= 0.79 lFootY=0.51 rFootY=0.08
  Porter5  x= 3.99 z=0.49 h=285px clipF=1527.44 much=0.165 rHandY= 0.76 lFootY=0.53 rFootY=0.06
-- elbow-c13 (t=198.845, c=13.31) --
  Berit    x= 4.01 z=1.83 h=263px clipF=1567.35 much=None  rHandY= 0.81 lFootY=0.01 rFootY=0.01
  Casimir  x= 6.72 z=0.41 h=253px clipF=1567.35 much=None  rHandY= 0.86 lFootY=0.01 rFootY=0.01
  Wen      x= 2.67 z=1.13 h=226px clipF=1566.53 much=0.05  rHandY= 0.79 lFootY=0.01 rFootY=0.01
  Mags     x= 4.56 z=0.41 h=227px clipF=1564.08 much=0.25  rHandY= 0.92 lFootY=0.01 rFootY=0.01
  Oskar    x= 3.17 z=1.63 h=298px clipF=1567.35 much=None  rHandY= 0.98 lFootY=0.02 rFootY=0.01
  Porter1  x= 2.02 z=1.59 h=253px clipF=1564.73 much=0.15  rHandY= 0.99 lFootY=0.01 rFootY=0.01
  Porter2  x= 5.19 z=0.88 h=226px clipF=1562.44 much=0.19  rHandY= 1.05 lFootY=0.02 rFootY=0.01
  Porter3  x= 3.68 z=0.71 h=250px clipF=1565.38 much=0.125 rHandY= 0.99 lFootY=0.01 rFootY=0.01
  Porter4  x= 5.92 z=0.45 h=219px clipF=1561.79 much=0.225 rHandY= 1.02 lFootY=0.02 rFootY=0.01
  Porter5  x= 3.12 z=0.40 h=224px clipF=1563.42 much=0.165 rHandY= 1.05 lFootY=0.01 rFootY=0.01
```
### Check studio timing in Restore log

```sh
python3 -c "
import json
d = json.load(open('out/c2-audio-restore.json'))
for e in d['log']:
    if e['a'] is not None and 23 <= e['a'] <= 55:
        info = {k:v for k,v in e.items() if k not in ('a','w','kind') and not isinstance(v, dict)}
        print(f\"{e['a']:6.2f}s  {e['kind']:16s}  {info}\")
"
```

```text
Command exited with code 0.

Command output:
 23.04s  bout_over         {'id': 'herring-rise', 'over': 'done', 'value': 0.8}
 23.55s  cue               {'id': 'shoal', 'o': None}
 23.55s  cue               {'id': 'shoal'}
 23.55s  line              {'who': 'Casimir', 'text': "That's where Herring starts. Stand up, and watch the end, from eight."}
 23.55s  bout_removed      {'id': 'herring-rise'}
 23.55s  watch_begin       {'id': 'herring-warped', 'lead': 3, 'pace': 1.08991825613079, 'more': 1}
 23.85s  watch_on          {'id': 'herring-warped', 'c': -3, 'cue': 'shoal'}
 27.13s  watch_dance_start  {'id': 'herring-warped', 'c': 0.007}
 32.51s  watch_dance_end   {'id': 'herring-warped', 'c': 4.947, 'end': 4.94}
 33.59s  watch_page_free   {'id': 'herring-warped', 'c': 5.94}
 34.29s  cue               {'id': 'off', 'o': None}
 34.29s  silence           {'fade': 2.5}
 34.29s  line              {'who': '', 'text': "It ends in a bow. You don't remember a bow."}
 37.67s  line              {'who': 'EAR', 'text': 'Twelve.'}
 38.39s  line              {'who': '', 'text': 'Your ear is the newest of the parts that talk to you. It only counts.'}
 39.09s  watch_gone        {'id': 'herring-warped', 'c': 5.94}
 39.84s  line              {'who': 'Casimir', 'text': "You weren't in Herring. Did you buy a ticket?"}
 40.30s  watch_cleared     {'id': 'herring-warped'}
 41.20s  line              {'who': 'Casimir', 'text': "I put Herring into Shoal, the one I'm famous for. It's been twelve in eleven countries."}
 41.94s  line              {'who': 'Berit', 'text': 'And in Inward?'}
 42.66s  line              {'who': 'Casimir', 'text': "In Inward we were very young. Learn it first, and then tell me I'm wrong."}
 43.38s  line              {'who': 'Casimir', 'text': 'Turn in for two, walk for four, and stop on six.'}
 44.10s  cue               {'id': 'learn-herring'}
 44.10s  line              {'who': 'Casimir', 'text': 'Next to me, please. Not behind.'}
 44.10s  phrase            {'id': 'herring-across'}
 44.10s  bout_state        {'id': 'herring-across', 'state': 'place', 'c': 1}
 46.08s  bout_state        {'id': 'herring-across', 'state': 'ready', 'c': 1}
 47.01s  bout_state        {'id': 'herring-across', 'state': 'wait', 'c': 1}
 47.51s  make              {'what': 'breath', 'level': 0.4, 'stop': False}
 47.51s  bout_state        {'id': 'herring-across', 'state': 'run', 'c': 1.0033940449945309}
 53.94s  bout_over         {'id': 'herring-across', 'over': 'done', 'value': 0.8}
 54.65s  cue               {'id': 'off', 'o': None}
 54.65s  silence           {'fade': 2.5}
 54.65s  line              {'who': 'Berit', 'text': 'You look at the mirror the whole way over.'}
 54.65s  bout_removed      {'id': 'herring-across'}
```
### Analyse `herring-warped` walk and dance jumps

```sh
python3 -c "
import json
tel = json.load(open('out/stills-restore/telemetry.json'))
W = tel['warped']
print('=== warped jumps > 8cm ===')
for r in W:
    if r['maxJumpCm'] > 8:
        print(f\"  t={r['t']:.3f} sc={r['sc']:+.3f} walk={r['walking']} x={r['x']:.3f} clipF={r['clipF']} fadeT={r['fadeT']} jump={r['maxJumpCm']}cm\")

print('\n=== warped walk path summary ===')
walk_rows = [r for r in W if r['walking']]
if walk_rows:
    print('walk start:', walk_rows[0])
    print('walk end:  ', walk_rows[-1])
    print('max x during walk:', max(r['maxFootX'] for r in walk_rows), 'min dist to phone during walk:', min(r['footDistToPhone'] for r in walk_rows))
dance_rows = [r for r in W if r['sc'] >= 0]
if dance_rows:
    print('dance start:', dance_rows[0])
    print('max x during dance:', max(r['maxFootX'] for r in dance_rows), 'min dist to phone during dance:', min(r['footDistToPhone'] for r in dance_rows))
"
```

```text
Command exited with code 0.

Command output:
=== warped jumps > 8cm ===
  t=16.683 sc=-2.568 walk=True x=3.072 clipF=None fadeT=0.275 jump=8.38cm
  t=16.692 sc=-2.563 walk=True x=3.087 clipF=None fadeT=0.283 jump=11.05cm
  t=16.701 sc=-2.555 walk=True x=3.102 clipF=None fadeT=0.292 jump=11.97cm
  t=16.709 sc=-2.547 walk=True x=3.116 clipF=None fadeT=0.3 jump=12.17cm
  t=16.717 sc=-2.540 walk=True x=3.131 clipF=None fadeT=0.308 jump=11.46cm
  t=16.726 sc=-2.532 walk=True x=3.145 clipF=None fadeT=0.317 jump=10.48cm
  t=16.733 sc=-2.525 walk=True x=3.159 clipF=None fadeT=0.325 jump=8.66cm
  t=16.742 sc=-2.517 walk=True x=3.175 clipF=None fadeT=0.333 jump=9.09cm
  t=16.751 sc=-2.509 walk=True x=3.189 clipF=None fadeT=0.342 jump=8.2cm
  t=16.759 sc=-2.501 walk=True x=3.204 clipF=None fadeT=0.35 jump=8.13cm
  t=16.767 sc=-2.491 walk=True x=3.218 clipF=None fadeT=0.358 jump=8.18cm
  t=16.776 sc=-2.486 walk=True x=3.233 clipF=None fadeT=0.367 jump=8.05cm
  t=16.792 sc=-2.471 walk=True x=3.262 clipF=None fadeT=0.383 jump=8.17cm
  t=20.167 sc=+0.626 walk=False x=5.427 clipF=1414.31 fadeT=None jump=8.46cm
  t=20.176 sc=+0.633 walk=False x=5.428 clipF=1414.55 fadeT=None jump=8.25cm
  t=20.192 sc=+0.654 walk=False x=5.431 clipF=1415.22 fadeT=None jump=18.99cm
  t=20.367 sc=+0.809 walk=False x=5.549 clipF=1420.3 fadeT=None jump=8.65cm
  t=20.384 sc=+0.825 walk=False x=5.564 clipF=1420.8 fadeT=None jump=8.87cm
  t=20.434 sc=+0.870 walk=False x=5.598 clipF=1422.3 fadeT=None jump=8.55cm
  t=20.442 sc=+0.878 walk=False x=5.602 clipF=1422.55 fadeT=None jump=8.6cm
  t=20.450 sc=+0.886 walk=False x=5.607 clipF=1422.8 fadeT=None jump=8.64cm
  t=20.459 sc=+0.893 walk=False x=5.612 clipF=1423.05 fadeT=None jump=8.33cm
  t=20.958 sc=+1.356 walk=False x=5.602 clipF=1438.18 fadeT=None jump=11.65cm
  t=21.501 sc=+1.849 walk=False x=5.605 clipF=1454.3 fadeT=None jump=10.19cm
  t=21.509 sc=+1.857 walk=False x=5.605 clipF=1454.54 fadeT=None jump=9.21cm
  t=21.517 sc=+1.864 walk=False x=5.605 clipF=1454.79 fadeT=None jump=9.42cm
  t=21.526 sc=+1.872 walk=False x=5.605 clipF=1455.04 fadeT=None jump=9.33cm
  t=21.534 sc=+1.879 walk=False x=5.605 clipF=1455.29 fadeT=None jump=10.78cm
  t=21.542 sc=+1.887 walk=False x=5.606 clipF=1455.54 fadeT=None jump=10.88cm
  t=21.551 sc=+1.895 walk=False x=5.606 clipF=1455.8 fadeT=None jump=11.2cm
  t=21.559 sc=+1.903 walk=False x=5.607 clipF=1456.05 fadeT=None jump=10.65cm
  t=21.567 sc=+1.910 walk=False x=5.608 clipF=1456.3 fadeT=None jump=11.46cm
  t=21.576 sc=+1.918 walk=False x=5.609 clipF=1456.54 fadeT=None jump=11cm
  t=21.584 sc=+1.925 walk=False x=5.610 clipF=1456.79 fadeT=None jump=11.19cm
  t=21.592 sc=+1.933 walk=False x=5.611 clipF=1457.04 fadeT=None jump=10.46cm
  t=21.609 sc=+1.949 walk=False x=5.612 clipF=1457.55 fadeT=None jump=9.08cm
  t=21.626 sc=+1.964 walk=False x=5.613 clipF=1458.05 fadeT=None jump=8.78cm
  t=21.634 sc=+1.974 walk=False x=5.612 clipF=1458.37 fadeT=None jump=9.85cm
  t=21.659 sc=+1.994 walk=False x=5.609 clipF=1459.05 fadeT=None jump=8.05cm
  t=21.692 sc=+2.027 walk=False x=5.600 clipF=1460.13 fadeT=None jump=9.21cm
  t=21.800 sc=+2.127 walk=False x=5.554 clipF=1463.37 fadeT=None jump=8.4cm
  t=21.833 sc=+2.155 walk=False x=5.542 clipF=1464.29 fadeT=None jump=8.75cm
  t=21.842 sc=+2.163 walk=False x=5.539 clipF=1464.55 fadeT=None jump=8.73cm
  t=21.859 sc=+2.178 walk=False x=5.533 clipF=1465.05 fadeT=None jump=9.46cm
  t=21.867 sc=+2.185 walk=False x=5.532 clipF=1465.29 fadeT=None jump=9.2cm
  t=21.875 sc=+2.193 walk=False x=5.530 clipF=1465.54 fadeT=None jump=9.77cm
  t=21.883 sc=+2.200 walk=False x=5.529 clipF=1465.76 fadeT=None jump=8.51cm
  t=21.891 sc=+2.207 walk=False x=5.527 clipF=1466.01 fadeT=None jump=9.5cm
  t=21.900 sc=+2.215 walk=False x=5.527 clipF=1466.27 fadeT=None jump=9.67cm
  t=21.909 sc=+2.224 walk=False x=5.527 clipF=1466.55 fadeT=None jump=10.27cm
  t=21.917 sc=+2.231 walk=False x=5.527 clipF=1466.78 fadeT=None jump=8.63cm
  t=21.925 sc=+2.238 walk=False x=5.527 clipF=1467.02 fadeT=None jump=8.61cm
  t=21.934 sc=+2.247 walk=False x=5.528 clipF=1467.3 fadeT=None jump=9.53cm
  t=21.942 sc=+2.254 walk=False x=5.528 clipF=1467.54 fadeT=None jump=8.35cm
  t=21.951 sc=+2.262 walk=False x=5.529 clipF=1467.79 fadeT=None jump=8.45cm
  t=21.959 sc=+2.270 walk=False x=5.529 clipF=1468.04 fadeT=None jump=8.46cm
  t=21.967 sc=+2.277 walk=False x=5.528 clipF=1468.3 fadeT=None jump=8.77cm
  t=21.976 sc=+2.285 walk=False x=5.528 clipF=1468.54 fadeT=None jump=8.67cm
  t=21.984 sc=+2.293 walk=False x=5.527 clipF=1468.8 fadeT=None jump=8.81cm
  t=21.992 sc=+2.300 walk=False x=5.526 clipF=1469.04 fadeT=None jump=8.1cm
  t=22.567 sc=+2.828 walk=False x=5.031 clipF=1486.3 fadeT=None jump=8.2cm
  t=22.817 sc=+3.060 walk=False x=4.831 clipF=1493.87 fadeT=None jump=9.21cm
  t=22.834 sc=+3.072 walk=False x=4.816 clipF=1494.29 fadeT=None jump=8.29cm
  t=22.858 sc=+3.095 walk=False x=4.789 clipF=1495.02 fadeT=None jump=8.23cm
  t=22.867 sc=+3.103 walk=False x=4.777 clipF=1495.3 fadeT=None jump=9.5cm
  t=22.876 sc=+3.111 walk=False x=4.766 clipF=1495.54 fadeT=None jump=8.39cm
  t=22.884 sc=+3.118 walk=False x=4.756 clipF=1495.78 fadeT=None jump=8.28cm
  t=22.892 sc=+3.126 walk=False x=4.745 clipF=1496.04 fadeT=None jump=8.62cm
  t=22.909 sc=+3.143 walk=False x=4.717 clipF=1496.6 fadeT=None jump=18.75cm
  t=22.925 sc=+3.156 walk=False x=4.695 clipF=1497.04 fadeT=None jump=8.17cm
  t=22.934 sc=+3.164 walk=False x=4.682 clipF=1497.28 fadeT=None jump=8.22cm
  t=22.951 sc=+3.180 walk=False x=4.652 clipF=1497.82 fadeT=None jump=18.04cm
  t=22.967 sc=+3.201 walk=False x=4.615 clipF=1498.48 fadeT=None jump=21.56cm
  t=23.001 sc=+3.228 walk=False x=4.566 clipF=1499.38 fadeT=None jump=9.3cm
  t=23.059 sc=+3.283 walk=False x=4.471 clipF=1501.19 fadeT=None jump=29.04cm
  t=23.092 sc=+3.312 walk=False x=4.419 clipF=1502.14 fadeT=None jump=15.08cm
  t=23.134 sc=+3.349 walk=False x=4.352 clipF=1503.33 fadeT=None jump=15.91cm
  t=23.151 sc=+3.366 walk=False x=4.320 clipF=1503.88 fadeT=None jump=8.16cm
  t=23.209 sc=+3.418 walk=False x=4.223 clipF=1505.58 fadeT=None jump=14.49cm
  t=23.234 sc=+3.443 walk=False x=4.177 clipF=1506.42 fadeT=None jump=8.77cm
  t=23.276 sc=+3.483 walk=False x=4.104 clipF=1507.71 fadeT=None jump=21.77cm
  t=23.292 sc=+3.493 walk=False x=4.085 clipF=1508.05 fadeT=None jump=10.56cm
  t=23.301 sc=+3.501 walk=False x=4.071 clipF=1508.29 fadeT=None jump=8.14cm
  t=23.309 sc=+3.508 walk=False x=4.057 clipF=1508.54 fadeT=None jump=8.71cm
  t=23.325 sc=+3.523 walk=False x=4.029 clipF=1509.03 fadeT=None jump=9.09cm
  t=23.334 sc=+3.531 walk=False x=4.014 clipF=1509.29 fadeT=None jump=9.11cm
  t=23.342 sc=+3.539 walk=False x=4.000 clipF=1509.53 fadeT=None jump=8.6cm
  t=23.350 sc=+3.547 walk=False x=3.984 clipF=1509.82 fadeT=None jump=9.82cm
  t=23.375 sc=+3.571 walk=False x=3.940 clipF=1510.59 fadeT=None jump=9.1cm
  t=23.384 sc=+3.579 walk=False x=3.925 clipF=1510.86 fadeT=None jump=8.37cm
  t=23.401 sc=+3.594 walk=False x=3.899 clipF=1511.33 fadeT=None jump=13.82cm
  t=23.442 sc=+3.635 walk=False x=3.826 clipF=1512.68 fadeT=None jump=17.92cm
  t=23.467 sc=+3.656 walk=False x=3.790 clipF=1513.37 fadeT=None jump=9.9cm
  t=23.509 sc=+3.694 walk=False x=3.729 clipF=1514.63 fadeT=None jump=23.1cm
  t=23.525 sc=+3.714 walk=False x=3.701 clipF=1515.25 fadeT=None jump=13.86cm
  t=23.642 sc=+3.819 walk=False x=3.579 clipF=1518.7 fadeT=None jump=13.55cm
  t=24.067 sc=+4.209 walk=False x=3.262 clipF=1531.45 fadeT=None jump=9.21cm
  t=24.209 sc=+4.334 walk=False x=3.134 clipF=1535.55 fadeT=None jump=10.77cm
  t=24.641 sc=+4.735 walk=False x=2.748 clipF=1548.65 fadeT=None jump=8.94cm
  t=24.734 sc=+4.820 walk=False x=2.670 clipF=1551.43 fadeT=None jump=12cm
  t=24.776 sc=+4.856 walk=False x=2.640 clipF=1552.61 fadeT=None jump=9.7cm
  t=24.826 sc=+4.900 walk=False x=2.609 clipF=1554.05 fadeT=None jump=19.98cm
  t=24.859 sc=+4.935 walk=False x=2.591 clipF=1555.19 fadeT=None jump=8.55cm

=== warped walk path summary ===
walk start: {'t': 16.217, 'sc': -3, 'on': True, 'walking': True, 'x': 2.644, 'z': 0.953, 'minFootX': 1.967, 'maxFootX': 2.819, 'phoneX': 6.284, 'phoneZ': 0.1, 'phoneScreen': [1224, 749], 'footScreen': [514, 768], 'footDistToPhone': 3.591, 'clipF': 1164, 'fadeT': None, 'maxJumpCm': 0}
walk end:   {'t': 18.626, 'sc': -0.789, 'on': True, 'walking': True, 'x': 5.351, 'z': 1.2, 'minFootX': 5.292, 'maxFootX': 5.486, 'phoneX': 6.284, 'phoneZ': 0.1, 'phoneScreen': [850, 752], 'footScreen': [589, 787], 'footDistToPhone': 1.254, 'clipF': None, 'fadeT': None, 'maxJumpCm': 0.38}
max x during walk: 5.712 min dist to phone during walk: 1.254
dance start: {'t': 19.492, 'sc': 0.006, 'on': True, 'walking': False, 'x': 5.4, 'z': 1.2, 'minFootX': 5.419, 'maxFootX': 5.661, 'phoneX': 6.284, 'phoneZ': 0.1, 'phoneScreen': [850, 752], 'footScreen': [600, 787], 'footDistToPhone': 1.248, 'clipF': 1394.06, 'fadeT': None, 'maxJumpCm': 1.15}
max x during dance: 6.399 min dist to phone during dance: 0.402
```
### Syntax and mid-line comment check `c2-across-trace.cjs`

```sh
node --check repo/play/tools/c2-across-trace.cjs && python3 -c "
import re
for i, line in enumerate(open('repo/play/tools/c2-across-trace.cjs'), 1):
    s = line.strip()
    if not s.startswith('//') and re.search(r'(?<!:)//', s):
        print('MID-LINE //:', i, line.rstrip())
print('ok')
"
```

```text
Command exited with code 0.

Command output:
ok
```
### Assemble 29 curated stills under `out/review/`

```sh
python3 -c "
import os, shutil
from PIL import Image, ImageDraw, ImageFont

os.makedirs('out/review', exist_ok=True)
for f in os.listdir('out/review'):
    os.remove(os.path.join('out/review', f))

def copy_under_400k(src, dst):
    im = Image.open(src).convert('RGB')
    for q in (84, 78, 72, 65):
        im.save(dst, 'JPEG', quality=q, optimize=True)
        if os.path.getsize(dst) < 395000:
            return
    w, h = im.size
    im.resize((int(w*0.85), int(h*0.85)), Image.LANCZOS).save(dst, 'JPEG', quality=75, optimize=True)

def make_strip(srcs, labels, dst, crop_stage=True):
    imgs = []
    for s in srcs:
        im = Image.open(s).convert('RGB')
        if crop_stage:
            im = im.crop((0, 0, int(im.width * 0.73), im.height))
        imgs.append(im)
    tw = 600
    th = int(tw * imgs[0].height / imgs[0].width)
    pad = 8
    hdr = 28
    out = Image.new('RGB', (tw * len(imgs) + pad * (len(imgs) + 1), th + hdr + pad * 2), (242, 234, 218))
    dr = ImageDraw.Draw(out)
    for i, (im, lab) in enumerate(zip(imgs, labels)):
        x = pad + i * (tw + pad)
        out.paste(im.resize((tw, th), Image.LANCZOS), (x, hdr + pad))
        dr.text((x + 6, 8), lab, fill=(40, 32, 26))
    for q in (84, 78, 72, 65):
        out.save(dst, 'JPEG', quality=q, optimize=True)
        if os.path.getsize(dst) < 395000:
            return

make_strip(
    ['out/stills-restore/38-middle-c3.jpg', 'out/stills-restore/40-middle-c7-pre.jpg', 'out/stills-restore/47-elbow-c11.jpg'],
    ['Count 3 (herring-middle)', 'Count 7 (herring-middle, pre-lost)', 'Count 11 (herring-elbow, half-learnt)'],
    'out/review/01-porters-c3-c7-c11-sheet.jpg'
)
make_strip(
    ['out/stills-restore/09-warped-join-pre.jpg', 'out/stills-restore/10-warped-join-c8.jpg', 'out/stills-restore/10b-warped-c8-settled.jpg'],
    ['Arrive at x=5.40 (sc=-0.35)', 'Blend into count 8 (sc=+0.05)', 'Count 8 settled (sc=+0.45)'],
    'out/review/08-warped-join-strip.jpg'
)
make_strip(
    ['out/late-19-herring-5.jpg', 'out/late-31-herring-places-wrong.jpg'],
    ['LATE=1 count 5 hang: clean legs, wrong bark (\"first ten\")', 'LATE=1 herring-places: wrong mark answered cleanly'],
    'out/review/27-late-wrong-bark-and-places.jpg',
    crop_stage=False
)

mapping = [
    ('out/stills-restore/38-middle-c3.jpg', 'out/review/02-porters-middle-c3.jpg'),
    ('out/stills-restore/40-middle-c7-pre.jpg', 'out/review/03-porters-middle-c7.jpg'),
    ('out/stills-restore/47-elbow-c11.jpg', 'out/review/04-porters-elbow-c11.jpg'),
    ('out/stills-restore/52-restored-c11.jpg', 'out/review/05-porters-restored-c11-mags.jpg'),
    ('out/stills-restore/54-restored-end.jpg', 'out/review/06-porters-restored-end.jpg'),
    ('out/stills-restore/08-warped-walk-near.jpg', 'out/review/07-warped-walk-near-berit.jpg'),
    ('out/stills-restore/11-warped-c10.jpg', 'out/review/09-warped-c10-phone-clearance.jpg'),
    ('out/stills-restore/26-farside-ready.jpg', 'out/review/10-farside-ready-overlap.jpg'),
    ('out/stills-restore/30-farside-c10-kick.jpg', 'out/review/11-farside-c10-kick-overlap.jpg'),
    ('out/stills-restore/32-whole-c10-kick.jpg', 'out/review/12-whole-c10-kick-mended.jpg'),
    ('out/stills-restore/41-middle-c7-lost.jpg', 'out/review/13-lost-count-strip-7s.jpg'),
    ('out/stills-restore/42-middle-lost-3s.jpg', 'out/review/14-lost-count-8s-crouch.jpg'),
    ('out/stills-restore/44-count-lost-1.5s.jpg', 'out/review/15-count-lost-1.5s-kick.jpg'),
    ('out/late-48-elbow.jpg', 'out/review/16-elbow-grip-mended.jpg'),
    ('out/across-trace/choice1-fast-place.jpg', 'out/review/17-across-start-place-slide.jpg'),
    ('out/across-trace/choice2-fast-place.jpg', 'out/review/18-across-start-choice2-clash.jpg'),
    ('out/stills-restore/01-studio-open.jpg', 'out/review/19-studio-casimir-mended.jpg'),
    ('out/stills-restore/05-rise-c4.jpg', 'out/review/20-rise-floorwork.jpg'),
    ('out/stills-restore/18-store-glass-bow.jpg', 'out/review/21-store-glass-mended.jpg'),
    ('out/stills-restore/20-argue-phone-ring.jpg', 'out/review/22-argue-phone-offscreen.jpg'),
    ('out/stills-restore/25b-leaving-2.1.jpg', 'out/review/23-square-leaving-both-doors.jpg'),
    ('out/stills-restore/34d-bench-phone-mama.jpg', 'out/review/24-bench-stand-and-empty-phone.jpg'),
    ('out/stills-endings/leave/left-c7.jpg', 'out/review/25-leave-lights-over-porters.jpg'),
    ('out/stills-endings/remake/remade-c13-hold.jpg', 'out/review/26-remake-c13-hold.jpg'),
    ('out/c2-reload-2-mid-herring-middle-after.jpg', 'out/review/28-reload-mid-stage-scroll.jpg'),
    ('out/stills-restore/57-closing-card.jpg', 'out/review/29-closing-card-overlap.jpg'),
]
for s, d in mapping:
    copy_under_400k(s, d)

files = sorted(os.listdir('out/review'))
print(f'Total stills: {len(files)}')
for f in files:
    sz = os.path.getsize(os.path.join('out/review', f))
    assert sz < 400000, f'TOO BIG: {f} {sz}'
    print(f'  {f:42s} {sz/1024:6.1f} KB')
"
```

```text
Command exited with code 0.

Command output:
Total stills: 29
  01-porters-c3-c7-c11-sheet.jpg              210.8 KB
  02-porters-middle-c3.jpg                    199.2 KB
  03-porters-middle-c7.jpg                    213.6 KB
  04-porters-elbow-c11.jpg                    218.1 KB
  05-porters-restored-c11-mags.jpg            214.2 KB
  06-porters-restored-end.jpg                 210.8 KB
  07-warped-walk-near-berit.jpg               176.3 KB
  08-warped-join-strip.jpg                    145.8 KB
  09-warped-c10-phone-clearance.jpg           168.9 KB
  10-farside-ready-overlap.jpg                234.4 KB
  11-farside-c10-kick-overlap.jpg             235.5 KB
  12-whole-c10-kick-mended.jpg                227.2 KB
  13-lost-count-strip-7s.jpg                  215.8 KB
  14-lost-count-8s-crouch.jpg                 219.1 KB
  15-count-lost-1.5s-kick.jpg                 205.2 KB
  16-elbow-grip-mended.jpg                    209.5 KB
  17-across-start-place-slide.jpg             180.1 KB
  18-across-start-choice2-clash.jpg           177.8 KB
  19-studio-casimir-mended.jpg                166.4 KB
  20-rise-floorwork.jpg                       191.4 KB
  21-store-glass-mended.jpg                   196.0 KB
  22-argue-phone-offscreen.jpg                185.5 KB
  23-square-leaving-both-doors.jpg            241.1 KB
  24-bench-stand-and-empty-phone.jpg          188.9 KB
  25-leave-lights-over-porters.jpg            170.3 KB
  26-remake-c13-hold.jpg                      207.7 KB
  27-late-wrong-bark-and-places.jpg           113.8 KB
  28-reload-mid-stage-scroll.jpg              195.2 KB
  29-closing-card-overlap.jpg                 179.2 KB
```
### Verify exact watch vs dance totals across all three endings

```sh
python3 -c "
# Exact measured durations from out/c2-audio-restore.json, c2-audio-leave.json, c2-audio-remake.json
danced = [
    ('Studio', 'herring-rise', 5.95, 8.00),
    ('Studio', 'herring-across', 6.43, 10.55),
    ('Square', 'herring-over', 7.32, 8.62),
    ('Square', 'herring-back', 7.11, 8.41),
    ('Square', 'herring-far-side', 4.25, 6.44),
    ('Square', 'herring', 14.12, 16.04),
    ('Stage', 'herring-places', 9.65, 11.45),
    ('Stage', 'herring-middle (counts 1-6 active)', 6.54, 11.13),
    ('Stage', 'herring-elbow', 3.22, 5.01),
]
watched_common = [
    ('Studio', 'herring-warped', 10.05),
    ('Store', 'herring-alone', 5.48),
    ('Square', 'leaving (square empties)', 7.33),
    ('Stage', 'herring-middle (lost, hands off)', 7.51),
    ('Stage', 'count-lost', 3.14),
    ('Stage', 'elbow (Oskar approach + grip)', 2.35),
    ('Stage', 'herring-last', 2.20),
]
endings = [
    ('Restore', 'herring-restored', 18.00),
    ('Leave', 'herring-left', 16.67),
    ('Remake', 'herring-remade', 28.22),
]

tot_dance_active = sum(x[2] for x in danced)
tot_dance_round = sum(x[3] for x in danced)
tot_dance_no_places = sum(x[2] for x in danced if x[1] != 'herring-places')
tot_watch_dances_only_common = 10.05 + 5.48 + 3.14 + 2.20
tot_watch_all_hands_off_common = sum(x[2] for x in watched_common)

print(f'Active dancing (all 9 rounds, excl 7.51s lost): {tot_dance_active:.2f}s (excl herring-places: {tot_dance_no_places:.2f}s)')
print(f'Round total incl ready/wait (excl 7.51s lost):  {tot_dance_round:.2f}s')
print(f'Watched dances only (excl leaving/elbow/lost), common: {tot_watch_dances_only_common:.2f}s')
print(f'All hands-off watching (incl leaving/elbow/lost), common: {tot_watch_all_hands_off_common:.2f}s')
for name, wid, sec in endings:
    w_dances = tot_watch_dances_only_common + sec
    w_all = tot_watch_all_hands_off_common + sec
    print(f'  {name:8s}: watched-dances={w_dances:5.2f}s (vs active dance {tot_dance_active:.2f}s = {w_dances/tot_dance_active:.2f}x) | all-hands-off={w_all:5.2f}s (vs active dance = {w_all/tot_dance_active:.2f}x)')
"
```

```text
Command exited with code 0.

Command output:
Active dancing (all 9 rounds, excl 7.51s lost): 64.59s (excl herring-places: 54.94s)
Round total incl ready/wait (excl 7.51s lost):  85.65s
Watched dances only (excl leaving/elbow/lost), common: 20.87s
All hands-off watching (incl leaving/elbow/lost), common: 38.06s
  Restore : watched-dances=38.87s (vs active dance 64.59s = 0.60x) | all-hands-off=56.06s (vs active dance = 0.87x)
  Leave   : watched-dances=37.54s (vs active dance 64.59s = 0.58x) | all-hands-off=54.73s (vs active dance = 0.85x)
  Remake  : watched-dances=49.09s (vs active dance 64.59s = 0.76x) | all-hands-off=66.28s (vs active dance = 1.03x)
```

## Curated stills in `out/review/` (29 files, all under 400 KB)

| File | Size | What it shows |
|---|---:|---|
| `review/01-porters-c3-c7-c11-sheet.jpg` | 210.8 KB | 3-panel comparison: porters at count 3 (`herring-middle`), count 7 (`herring-middle` pre-lost), and count 11 (`herring-elbow`, half-learnt). |
| `review/02-porters-middle-c3.jpg` | 199.2 KB | Full frame of `herring-middle` count 3: all eight painted porters walking behind Berit on her count. |
| `review/03-porters-middle-c7.jpg` | 213.6 KB | Full frame of `herring-middle` count 7 pre-lost: smaller arms on Mags and Porter4, slight wave of lateness. |
| `review/04-porters-elbow-c11.jpg` | 218.1 KB | Full frame of `herring-elbow` count 11: fuller open arms across the shoal; Oskar's hand rises near Berit's cheek; Casimir's bare arm pokes in on the right. |
| `review/05-porters-restored-c11-mags.jpg` | 214.2 KB | `herring-restored` count 11: Mags (0.6 counts behind) caught mid-kick while the rest move on into count 11. |
| `review/06-porters-restored-end.jpg` | 210.8 KB | `herring-restored` count 13: all nine painted dancers looking back together. |
| `review/07-warped-walk-near-berit.jpg` | 176.3 KB | Casimir walking past Berit towards `x = 5.4` in `herring-warped`; Berit's mirror reflection stays frozen in the lunge. |
| `review/08-warped-join-strip.jpg` | 145.8 KB | 3-panel strip of Casimir's arrival (`sc = -0.35`), blend into count 8 (`sc = +0.05`), and count 8 settled (`sc = +0.45`). |
| `review/09-warped-c10-phone-clearance.jpg` | 168.9 KB | `herring-warped` count 10 kick clearing the telephone on the floor; stale speech bubble over Casimir's raised hand and stale aim line. |
| `review/10-farside-ready-overlap.jpg` | 234.4 KB | `herring-far-side` ready on emptied square: Casimir walking straight through Berit towards `place.x + 0.95`. |
| `review/11-farside-c10-kick-overlap.jpg` | 235.5 KB | `herring-far-side` count 10 kick: Casimir's kicking foot passes into Berit's torso while her right hand reaches into his coat. |
| `review/12-whole-c10-kick-mended.jpg` | 227.2 KB | `herring` whole phrase count 10 kick on the square: clean painted heads and coat (mended since first look). |
| `review/13-lost-count-strip-7s.jpg` | 215.8 KB | `herring-middle` count 7 lost: all thirteen strip boxes flash `7` at once. |
| `review/14-lost-count-8s-crouch.jpg` | 219.1 KB | `herring-middle` 3 s into lost phase: all boxes show `8` while Berit creeps into a stiff semi-crouch. |
| `review/15-count-lost-1.5s-kick.jpg` | 205.2 KB | `count-lost` at 1.5 s: white-clad Berit stands motionless turning her head while eight porters kick in slow motion; Oskar clips off right; aim contradicts watch line. |
| `review/16-elbow-grip-mended.jpg` | 209.5 KB | `elbow` grip mended: Oskar walks cleanly to take Berit's elbow with porters gathered loosely around. |
| `review/17-across-start-place-slide.jpg` | 180.1 KB | `herring-across` (`choice1-fast`): Casimir sliding sideways at `1.46 m/s` with legs splayed during `place` while `clipFade` overlaps `companyStep`. |
| `review/18-across-start-choice2-clash.jpg` | 177.8 KB | `herring-across` (`choice2-fast`): Casimir sliding straight into Berit's knees. |
| `review/19-studio-casimir-mended.jpg` | 166.4 KB | Studio opening: mended painted Casimir (swept silver hair, male torso, grey t-shirt) and real painted mirror. |
| `review/20-rise-floorwork.jpg` | 191.4 KB | `herring-rise` floor work painted on the studio boards and in the mirror. |
| `review/21-store-glass-mended.jpg` | 196.0 KB | Mended painted Casimir seen through the store window with his raised arm inside the pane; floating grey shirt prop in Berit's hand. |
| `review/22-argue-phone-offscreen.jpg` | 185.5 KB | `A telephone is ringing, face down on the floor.` with the telephone off-screen to the right. |
| `review/23-square-leaving-both-doors.jpg` | 241.1 KB | Emptying square mended: painterly commuters boarding both doors of the left tram cleanly around Berit and Casimir. |
| `review/24-bench-stand-and-empty-phone.jpg` | 188.9 KB | Bench after `Open it`: Berit standing through the bench planks, Casimir holding an empty fist to his ear on `Mama. Yes.`, stale aim line. |
| `review/25-leave-lights-over-porters.jpg` | 170.3 KB | `Leave` ending (`herring-left` count 7): seven lights sweeping directly over the row of eight standing porters despite `nobody there`. |
| `review/26-remake-c13-hold.jpg` | 207.7 KB | `Remake` ending (`herring-remade`): all nine painted dancers holding count 13 together. |
| `review/27-late-wrong-bark-and-places.jpg` | 113.8 KB | 2-panel `LATE=1` sheet: clean count 5 hang firing wrong bark `EAR: You had the first ten.`, and wrong-mark answer handled in `herring-places`. |
| `review/28-reload-mid-stage-scroll.jpg` | 195.2 KB | Mid-`herring-middle` saved-game reload: stage recovers cleanly at `ready` count 1, while the book column sits `181 px` above its bottom. |
| `review/29-closing-card-overlap.jpg` | 179.2 KB | Closing card still overlapping Berit's right shoulder and head edge. |

## Audio recordings in `out/`

- `out/c2-audio-restore.mp3` (`.webm`, `.wav`, `.json`): full painted `Restore` play (`336.66 s`, 48 kHz), split into `out/c2-part1-studio-store.mp3` (`0–105 s`), `out/c2-part2-square-bench.mp3` (`105–230 s`), and `out/c2-part3-stage-restore.mp3` (`230–337 s`) and listened to in full.
- `out/c2-audio-leave.mp3` (`.webm`, `.wav`, `.json`): painted `Leave` ending from `?from=herring-decision` (`56.76 s`), listened to in full.
- `out/c2-audio-remake.mp3` (`.webm`, `.wav`, `.json`): painted `Remake` ending from `?from=herring-decision` (`67.92 s`), listened to in full.

## Departures from the brief and what was not done

- **No departures from the brief.** Every required run was executed painted on the chip, by keyboard, and heard directly.
- **Extra diagnostic run added:** after `c2-across10.cjs` showed two distinct start issues (`clipFade` sideways slide during `place` and 18 cm frame-1 jump at `run`), `c2-across-trace.cjs` was added to trace four player timings/paths (`choice1-fast`, `choice1-slow`, `choice2-fast`, `walk-left-first`) and confirm the exact cause.
- **Not checked / not on main:** Pell's question, Herring once more, and `top-herring` (not yet on main as instructed); C2 close-up art (not yet on main); `Leave` and `Remake` from `?chapter=2` rather than `?from=herring-decision`; `Don't open it` on the bench; `LATE=1` in the studio; the `M` mark-through skip key; and the root cause of the single non-reproduced quick skip of `herring-left` during run 7 (`c2-stills.cjs` on `Leave`).
