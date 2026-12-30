# Notes: Second round on chapter two (`2. Herring`), from the top, heard

All browser runs were played **painted** (never `figure=plain`), by keyboard, on the Mac's graphics chip via `node run.mjs tool ...` (connected to real Chrome at `BROWSER_WS=ws://127.0.0.1:9334/marking`, one browser run at a time). Other jobs may have been using the graphics chip during every frame timing below.

Nothing leaves this machine. No file in `base/` was touched. No file in `repo/` changed except the three new drivers added under `repo/play/tools/` below.

## Files added under `repo/play/tools/`

- `repo/play/tools/c2r2-top-audio.cjs`: records Web Audio (`AudioNode.prototype.connect` to `.webm`), times every frame by `place:round`, checks `walked by itself`, and logs every cue, `silence`, `knuckle`/`breath` sound, `score.wait()`, `score.go()`, `score.onCount('top-herring')`, part transition, hang, `score.clock().finished`, `met`, `waits`, and `odd` strip/line check, with zero screenshots.
- `repo/play/tools/c2r2-top-stills.cjs`: captures painted stills across stage rehearsal (`herring-middle` lost-count strip, Pell's question, `herring-again` count-in, `from-the-top` knocks, wall clearance, 3-frame balance, joins, porters walking, count 10/13, porters returning, plus `LATE=1` wait stills) and audits every frame for single-frame jumps (`> 15 cm`), appearances/disappearances, Laying Out wall clearance, and porter walk windows.
- `repo/play/tools/c2r2-check5.cjs`: checks the remaining round-one points on today's main: studio centred getting up, `herring-warped`, `herring-across` end foot position, C2 close-up cards, ringing telephone visibility, square `herring-far-side` `ready` / count 10 kick stills + square rain/silence Web Audio recording, and `Leave` ending porters under lights.

All three passed `node --check` with zero mid-line `//` comments. Confirmed by `diff -rq base repo`.

## Browser runs (commands and copied outputs)
### 1. Normal run 1 (`?from=pell-asks`, `TOP=1`, painted, audio + FPS)

```sh
node run.mjs tool TOP=1 play/tools/c2r2-top-audio.cjs '?from=pell-asks' /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r32-c2-look/out2/top-ok-1 'Restore' 360
```

```text
Command exited with code 0.

Command output:
1s Pell asks > Herring once more.
2s round herring-again
28s Pell asks > From the top.
29s round from-the-top
  odd: {}
  from the top: frames 160 to 1589, longest step 1.16, steps back 0, waits 0, silent false
  met: 161 on 1: 0, 281 on 1: 0, 397 on 1: 0, 517 on 1: 0, 613 on 1: 0, 733 on 1: 0, 765 on 1: -0.0001, 885 on 1: 0, 981 on 1: 0, 1165 on 1: 0
82s Pell asks > That will do. Go on.
84s > Restore it. Casimir dances it in the middle of the porters, and the programme says that Shoal came from here. @bare-stage
94s dance herring-restored
114s > Where was Noor that night? @undefined
117s > Do the last count again, and look the other way. @bare-stage
124s dance herring-last
131s end
rounds [["herring-again","",0.8],["from-the-top","",null]]
sure_herring 0.9 herring restore letter read
walked by itself []
FPS {"weighhouse-stage":[117,12,33,31],"weighhouse-stage:herring-again":[112,32,42,26],"weighhouse-stage:from-the-top":[119,9,27,54],"weighhouse-stage:herring-restored":[120,1,42,18],"weighhouse-stage:herring-last":[120,0,15,2]}
glCount 9 audioBytes 2896775 rate 48000
errors []
```
### 2. Normal run 2 (`?from=pell-asks`, `TOP=1`, painted, audio + FPS)

```sh
node run.mjs tool TOP=1 play/tools/c2r2-top-audio.cjs '?from=pell-asks' /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r32-c2-look/out2/top-ok-2 'Restore' 360
```

```text
Command exited with code 0.

Command output:
1s Pell asks > Herring once more.
2s round herring-again
28s Pell asks > From the top.
29s round from-the-top
  odd: {}
  from the top: frames 160 to 1589, longest step 1.25, steps back 0, waits 0, silent false
  met: 161 on 1: 0, 281 on 1.01: -0.0001, 397 on 1: 0, 517 on 1: 0, 613 on 1.01: 0, 733 on 1.01: -0.0001, 765 on 1.01: 0, 885 on 1: 0, 981 on 1: 0, 1165 on 1.01: -0.0001
82s Pell asks > That will do. Go on.
84s > Restore it. Casimir dances it in the middle of the porters, and the programme says that Shoal came from here. @bare-stage
94s dance herring-restored
114s > Where was Noor that night? @undefined
117s > Do the last count again, and look the other way. @bare-stage
124s dance herring-last
131s end
rounds [["herring-again","",0.8],["from-the-top","",null]]
sure_herring 0.9 herring restore letter read
walked by itself []
FPS {"weighhouse-stage":[116,36,33,31],"weighhouse-stage:herring-again":[121,6,33,26],"weighhouse-stage:from-the-top":[120,3,25,54],"weighhouse-stage:herring-restored":[119,7,25,18],"weighhouse-stage:herring-last":[120,0,17,2]}
glCount 9 audioBytes 2895302 rate 48000
errors []
```
### 3. Normal run 3 (`?from=pell-asks`, `TOP=1`, painted, audio + FPS)

```sh
node run.mjs tool TOP=1 play/tools/c2r2-top-audio.cjs '?from=pell-asks' /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r32-c2-look/out2/top-ok-3 'Restore' 360
```

```text
Command exited with code 0.

Command output:
1s Pell asks > Herring once more.
2s round herring-again
28s Pell asks > From the top.
29s round from-the-top
  odd: {}
  from the top: frames 160 to 1589, longest step 1.25, steps back 0, waits 0, silent false
  met: 161 on 1: 0, 281 on 1.01: 0, 397 on 1.01: 0, 517 on 1.01: 0, 613 on 1.01: 0, 733 on 1: -0.0001, 765 on 1: 0, 885 on 1.01: 0, 981 on 1: 0, 1165 on 1.01: 0
82s Pell asks > That will do. Go on.
85s > Restore it. Casimir dances it in the middle of the porters, and the programme says that Shoal came from here. @bare-stage
94s dance herring-restored
114s > Where was Noor that night? @undefined
117s > Do the last count again, and look the other way. @bare-stage
124s dance herring-last
131s end
rounds [["herring-again","",0.8],["from-the-top","",null]]
sure_herring 0.9 herring restore letter read
walked by itself []
FPS {"weighhouse-stage":[115,51,34,31],"weighhouse-stage:herring-again":[114,32,41,26],"weighhouse-stage:from-the-top":[114,42,35,54],"weighhouse-stage:herring-restored":[120,11,25,18],"weighhouse-stage:herring-last":[121,0,16,2]}
glCount 9 audioBytes 2896706 rate 48000
errors []
```
### 4. Late run 1 (`?from=pell-asks`, `LATE=1 TOP=1`, painted, audio + FPS)

```sh
node run.mjs tool LATE=1 TOP=1 play/tools/c2r2-top-audio.cjs '?from=pell-asks' /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r32-c2-look/out2/top-late-1 'Restore' 360
```

```text
Command exited with code 0.

Command output:
1s Pell asks > Herring once more.
2s round herring-again
33s Pell asks > From the top.
34s round from-the-top
  odd: {}
  from the top: frames 160 to 1589, longest step 1.76, steps back 0, waits 7, silent false
  met: 161 on 1: 0, 161 on 3.01: 0.0012, 281 on 1: 0, 397 on 1: 0, 397 on 2.01: 0.0008, 517 on 1: 0, 613 on 1.01: -0.0001, 733 on 1.02: -0.0001, 765 on 1: 0, 885 on 1.01: -0.0036, 981 on 1: 0, 981 on 2: 0.0002, 1165 on 1.01: 0, 1165 on 2: 0.0001, 1165 on 3: 0.0019, 1165 on 8: 0.0011
95s Pell asks > That will do. Go on.
97s > Restore it. Casimir dances it in the middle of the porters, and the programme says that Shoal came from here. @bare-stage
107s dance herring-restored
127s > Where was Noor that night? @undefined
130s > Do the last count again, and look the other way. @bare-stage
137s dance herring-last
144s end
rounds [["herring-again","4.6.7.8.9.13",0.4307692307692308],["from-the-top","",null]]
sure_herring 0.9 herring restore letter read
walked by itself []
FPS {"weighhouse-stage":[115,52,34,31],"weighhouse-stage:herring-again":[120,3,42,31],"weighhouse-stage:from-the-top":[114,28,33,61],"weighhouse-stage:herring-restored":[119,8,33,18],"weighhouse-stage:herring-last":[123,1,26,2]}
glCount 9 audioBytes 3212619 rate 48000
errors []
```
### 5. Late run 2 (`?from=pell-asks`, `LATE=1 TOP=1`, painted, audio + FPS)

```sh
node run.mjs tool LATE=1 TOP=1 play/tools/c2r2-top-audio.cjs '?from=pell-asks' /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r32-c2-look/out2/top-late-2 'Restore' 360
```

```text
Command exited with code 0.

Command output:
1s Pell asks > Herring once more.
2s round herring-again
33s Pell asks > From the top.
34s round from-the-top
  odd: {}
  from the top: frames 160 to 1589, longest step 1.23, steps back 0, waits 7, silent false
  met: 161 on 1: 0, 161 on 3.01: 0, 281 on 1: -0.0001, 397 on 1: 0, 397 on 2.01: 0.0043, 517 on 1.01: 0, 613 on 1.01: 0, 733 on 1: -0.0001, 765 on 1.01: 0, 885 on 1: 0, 981 on 1: 0, 981 on 2: 0.001, 1165 on 1.01: 0, 1165 on 2.01: 0, 1165 on 3.01: 0, 1165 on 8: 0.0024
95s Pell asks > That will do. Go on.
97s > Restore it. Casimir dances it in the middle of the porters, and the programme says that Shoal came from here. @bare-stage
107s dance herring-restored
127s > Where was Noor that night? @undefined
130s > Do the last count again, and look the other way. @bare-stage
137s dance herring-last
144s end
rounds [["herring-again","4.6.7.8.9.13",0.4307692307692308],["from-the-top","",null]]
sure_herring 0.9 herring restore letter read
walked by itself []
FPS {"weighhouse-stage":[119,11,33,31],"weighhouse-stage:herring-again":[121,7,39,31],"weighhouse-stage:from-the-top":[121,2,30,61],"weighhouse-stage:herring-restored":[122,1,33,18],"weighhouse-stage:herring-last":[121,0,10,2]}
glCount 9 audioBytes 3209769 rate 48000
errors []
```
### 6. Full stage run from `?from=porters` (`TOP=1`, painted, audio + FPS)

```sh
node run.mjs tool TOP=1 play/tools/c2r2-top-audio.cjs '?from=porters' /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r32-c2-look/out2/porters-top-audio 'Restore' 400
```

```text
Command exited with code 0.

Command output:
4s > Tell them what Odile used to say. @undefined
7s round herring-places
19s > Stand on the mark that's left, in the middle of them. @bare-stage
23s round herring-middle
42s dance count-lost
49s round herring-elbow
56s Pell asks > Herring once more.
57s round herring-again
79s Pell asks > From the top.
80s round from-the-top
  odd: {}
  from the top: frames 160 to 1589, longest step 1.3, steps back 0, waits 0, silent false
  met: 161 on 1: 0, 281 on 1: 0, 397 on 1: 0, 517 on 1: 0, 613 on 1: 0, 733 on 1.01: 0, 765 on 1.01: 0, 885 on 1: 0, 981 on 1: 0, 1165 on 1.01: 0
134s Pell asks > That will do. Go on.
136s > Restore it. Casimir dances it in the middle of the porters, and the programme says that Shoal came from here. @bare-stage
144s dance herring-restored
164s > Where was Noor that night? @undefined
167s > Do the last count again, and look the other way. @bare-stage
175s dance herring-last
182s end
rounds [["herring-places",null,null],["herring-middle","",null],["herring-elbow","",0.9],["herring-again","",0.8],["from-the-top","",null]]
sure_herring 0.9 herring restore letter read
walked by itself []
FPS {"tram-terminus":[121,0,10,2],"weighhouse-stage":[118,23,233,44],"weighhouse-stage:herring-places":[122,0,17,12],"weighhouse-stage:herring-middle":[120,8,33,20],"weighhouse-stage:count-lost":[123,0,17,3],"weighhouse-stage:herring-elbow":[117,1,25,5],"weighhouse-stage:herring-again":[119,5,25,23],"weighhouse-stage:from-the-top":[118,31,31,54],"weighhouse-stage:herring-restored":[122,2,41,18],"weighhouse-stage:herring-last":[122,0,17,2]}
glCount 9 audioBytes 4002881 rate 48000
errors []
```
### 7. Painted stage & `from-the-top` stills + porters / nobody-vanishes trace (`?from=porters`, `TOP=1`)

```sh
node run.mjs tool TOP=1 play/tools/c2r2-top-stills.cjs '?from=porters' /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r32-c2-look/out2/stills-top
```

```text
Command exited with code 0.

Command output:
4s > Tell them what Odile used to say. @undefined
6s round herring-places
18s > Stand on the mark that's left, in the middle of them. @bare-stage
22s round herring-middle
34s shot 01-lost-strip-early
37s shot 02-lost-strip-3s
48s round herring-elbow
55s shot 03-pell-asks
55s Pell asks > Herring once more.
56s round herring-again
59s shot 04-again-countin
69s shot 05-again-c7
78s Pell asks > From the top.
79s round from-the-top
81s shot 07-top-ready
82s shot 08-top-knocks-8
84s shot 09-top-lay-first5
89s shot 10-top-lay-arm
102s shot 11-top-balance-start
102s shot 12-top-balance-mid
102s shot 13-top-balance-end
110s shot 14-top-join-rise
113s shot 15-top-rise-porters-walk
116s shot 16-top-join-herring
123s shot 17-top-herring-c7
126s shot 18-top-herring-c10-kick
130s shot 19-top-herring-c13-end
132s shot 20-top-porters-return
SUMMARY {"jumps":0,"vanishes":0,"layClearance":{"maxBeritJointX":3.84,"minPorterJointX":3.995,"minGapM":0.155,"worstAt":{"g":27.127,"f":768,"beritMaxX":3.84,"porter":"Porter1","porterMinX":3.995,"wall":4.14}},"balanceFrameCount":118,"porterWalk":{"Wen":{"startG":36,"endG":37.387,"startX":4.45,"endX":2.65,"clipStartG":40.554},"Mags":{"startG":36,"endG":37.151,"startX":5.53,"endX":4.39,"clipStartG":40.705},"Oskar":{"startG":36,"endG":37.062,"startX":6.25,"endX":5.15,"clipStartG":40.936},"Porter1":{"startG":36,"endG":37.727,"startX":4.09,"endX":1.99,"clipStartG":40.665},"Porter2":{"startG":36,"endG":37.548,"startX":5.89,"endX":4.79,"clipStartG":40.802},"Porter3":{"startG":36,"endG":37.151,"startX":5.17,"endX":3.9,"clipStartG":40.625},"Porter4":{"startG":36,"endG":37.151,"startX":6.61,"endX":5.49,"clipStartG":40.843},"Porter5":{"startG":36,"endG":37.346,"startX":4.81,"endX":3.1,"clipStartG":40.744}},"errs":[]}
```
### 8. Ten starts of `herring-across` on current main (`c2-across10.cjs`, painted)

```sh
node run.mjs tool play/tools/c2-across10.cjs /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r32-c2-look/out2/across10 10
```

```text
Command exited with code 0.

Command output:
run 1/10: {"run":1,"slid":false,"startDist":0.719,"atReadyDist":0,"atWaitDist":0,"atRunDist":0.184,"reachedBeforeRun":true,"atRunFade":false,"fadeDist":0,"peakSpeed":21.6,"peakFadeSpeed":1.61,"maxStepCm":18.36,"startCas":[2.588,0.505],"targetCas":[3.142,0.964],"beritAtStart":[2.938,1.464],"errs":[]}
run 2/10: {"run":2,"slid":false,"startDist":0.719,"atReadyDist":0,"atWaitDist":0,"atRunDist":0.183,"reachedBeforeRun":true,"atRunFade":false,"fadeDist":0,"peakSpeed":21.84,"peakFadeSpeed":1.6,"maxStepCm":18.34,"startCas":[2.588,0.505],"targetCas":[3.142,0.964],"beritAtStart":[2.938,1.464],"errs":[]}
run 3/10: {"run":3,"slid":false,"startDist":0.719,"atReadyDist":0,"atWaitDist":0,"atRunDist":0.185,"reachedBeforeRun":true,"atRunFade":false,"fadeDist":0,"peakSpeed":22.59,"peakFadeSpeed":1.61,"maxStepCm":18.53,"startCas":[2.588,0.505],"targetCas":[3.142,0.964],"beritAtStart":[2.938,1.464],"errs":[]}
run 4/10: {"run":4,"slid":false,"startDist":0.719,"atReadyDist":0,"atWaitDist":0,"atRunDist":0.185,"reachedBeforeRun":true,"atRunFade":false,"fadeDist":0,"peakSpeed":21.97,"peakFadeSpeed":1.59,"maxStepCm":18.45,"startCas":[2.588,0.505],"targetCas":[3.142,0.964],"beritAtStart":[2.938,1.464],"errs":[]}
run 5/10: {"run":5,"slid":false,"startDist":0.719,"atReadyDist":0,"atWaitDist":0,"atRunDist":0.188,"reachedBeforeRun":true,"atRunFade":false,"fadeDist":0,"peakSpeed":24.41,"peakFadeSpeed":1.63,"maxStepCm":18.8,"startCas":[2.588,0.505],"targetCas":[3.142,0.964],"beritAtStart":[2.938,1.464],"errs":[]}
run 6/10: {"run":6,"slid":false,"startDist":0.719,"atReadyDist":0,"atWaitDist":0,"atRunDist":0.187,"reachedBeforeRun":true,"atRunFade":false,"fadeDist":0,"peakSpeed":20.37,"peakFadeSpeed":1.59,"maxStepCm":18.74,"startCas":[2.588,0.505],"targetCas":[3.142,0.964],"beritAtStart":[2.938,1.464],"errs":[]}
run 7/10: {"run":7,"slid":false,"startDist":0.719,"atReadyDist":0,"atWaitDist":0,"atRunDist":0.187,"reachedBeforeRun":true,"atRunFade":false,"fadeDist":0,"peakSpeed":11.2,"peakFadeSpeed":1.64,"maxStepCm":18.7,"startCas":[2.588,0.505],"targetCas":[3.142,0.964],"beritAtStart":[2.938,1.464],"errs":[]}
run 8/10: {"run":8,"slid":false,"startDist":0.719,"atReadyDist":0,"atWaitDist":0,"atRunDist":0.186,"reachedBeforeRun":true,"atRunFade":false,"fadeDist":0,"peakSpeed":26.5,"peakFadeSpeed":1.59,"maxStepCm":18.55,"startCas":[2.588,0.505],"targetCas":[3.142,0.964],"beritAtStart":[2.938,1.464],"errs":[]}
run 9/10: {"run":9,"slid":false,"startDist":0.719,"atReadyDist":0,"atWaitDist":0,"atRunDist":0.184,"reachedBeforeRun":true,"atRunFade":false,"fadeDist":0,"peakSpeed":21.86,"peakFadeSpeed":1.58,"maxStepCm":18.36,"startCas":[2.588,0.505],"targetCas":[3.142,0.964],"beritAtStart":[2.938,1.464],"errs":[]}
run 10/10: {"run":10,"slid":false,"startDist":0.719,"atReadyDist":0,"atWaitDist":0,"atRunDist":0.186,"reachedBeforeRun":true,"atRunFade":false,"fadeDist":0,"peakSpeed":22.15,"peakFadeSpeed":1.6,"maxStepCm":18.6,"startCas":[2.588,0.505],"targetCas":[3.142,0.964],"beritAtStart":[2.938,1.464],"errs":[]}
SUMMARY slid 0 of 10
```
### 9. Point 5 visual & square-rain audio checks (`c2r2-check5.cjs`, painted)

```sh
node run.mjs tool play/tools/c2r2-check5.cjs /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r32-c2-look/out2/check5
```

```text
Command exited with code 0.

Command output:
=== PART A: Studio & Phone ===
shot 01-studio-rise-ready
shot 02-studio-rise-c3
shot 03-warped-start
shot 04-warped-c10
shot 05-warped-c12
shot 06-across-ready
shot 07-across-c5
shot 08-across-end
shot 09-store-shirts-card
shot 10-store-poster-card
shot 11-argue-phone-ring
=== PART B: Square Far-Side & Rain Audio ===
shot 12-farside-ready
shot 13-farside-c7
shot 14-farside-c10-kick
=== PART C: Leave Ending ===
shot 15-leave-c7-lights
CHECK5 SUMMARY {"acrossEndCas":{"casX":6.348,"maxJointX":6.837,"phoneX":6.284,"beritX":5.207},"phoneCheck":{"phoneX":6.284,"phoneScreenX":1361,"canvasW":1051.203125,"visible":false},"farsideReady":{"berit":[5.597,4.392],"cas":[5.804,4.297],"target":[6.547,3.893]},"squareAudioBytes":1414801,"leavePorters":8,"errs":[[],[],[]]}
```
### 10. Painted `LATE=1 TOP=1` wait stills (`?from=pell-asks`, `c2r2-top-stills.cjs`)

```sh
node run.mjs tool LATE=1 TOP=1 play/tools/c2r2-top-stills.cjs '?from=pell-asks' /private/tmp/claude-501/s/240573961291/scratchpad/gemini/r32-c2-look/out2/stills-top-late
```

```text
Command exited with code 0.

Command output:
1s shot 03-pell-asks
1s Pell asks > Herring once more.
2s round herring-again
9s shot 04-again-countin
19s shot 05-again-c7
28s Pell asks > From the top.
29s round from-the-top
30s shot 07-top-ready
34s shot late-slip-held
42s shot late-slow-rest
43s shot late-slow-held
63s shot late-slow-turns
71s shot late-slow-steps
73s shot late-slip-steps
80s shot late-tap-herring
SUMMARY {"jumps":0,"vanishes":0,"layClearance":{"maxBeritJointX":3.84,"minPorterJointX":3.996,"minGapM":0.156,"worstAt":{"g":27.163,"f":768.9,"beritMaxX":3.84,"porter":"Porter1","porterMinX":3.996,"wall":4.14}},"balanceFrameCount":115,"porterWalk":{"Wen":{"startG":36,"endG":36.543,"startX":4.45,"endX":2.65,"clipStartG":40.551},"Mags":{"startG":36,"endG":36.358,"startX":5.53,"endX":4.39,"clipStartG":40.701},"Oskar":{"startG":36,"endG":36.308,"startX":6.25,"endX":5.15,"clipStartG":40.926},"Porter1":{"startG":36,"endG":36.796,"startX":4.09,"endX":1.99,"clipStartG":40.66},"Porter2":{"startG":36,"endG":36.665,"startX":5.89,"endX":4.79,"clipStartG":40.803},"Porter3":{"startG":36,"endG":36.358,"startX":5.17,"endX":3.9,"clipStartG":40.626},"Porter4":{"startG":36,"endG":36.358,"startX":6.61,"endX":5.49,"clipStartG":40.842},"Porter5":{"startG":36,"endG":36.513,"startX":4.81,"endX":3.1,"clipStartG":40.741}},"errs":[]}
```

## Syntax checks, audio conversions, measurements, and still assembly (commands and copied outputs)
### Syntax and comment check `c2r2-top-audio.cjs`

```sh
node --check repo/play/tools/c2r2-top-audio.cjs && python3 -c "
import re
for i, l in enumerate(open('repo/play/tools/c2r2-top-audio.cjs'), 1):
    s = l.strip()
    if s.startswith('//'): continue
    c = re.sub(r\"(['\\\"\`])(?:\\\\.|(?!\\1).)*\\1\", '', l)
    if '//' in c: print('MIDLINE:', i, s)
print('clean')
"
```

```text
Command exited with code 0.

Command output:
clean
```
### Syntax and comment check `c2r2-top-stills.cjs`

```sh
node --check repo/play/tools/c2r2-top-stills.cjs && python3 -c "
import re
for i, l in enumerate(open('repo/play/tools/c2r2-top-stills.cjs'), 1):
    s = l.strip()
    if s.startswith('//'): continue
    c = re.sub(r\"(['\\\"\`])(?:\\\\.|(?!\\1).)*\\1\", '', l)
    if '//' in c: print('MIDLINE:', i, s)
print('clean')
"
```

```text
Command exited with code 0.

Command output:
clean
```
### Syntax and comment check `c2r2-check5.cjs`

```sh
node --check repo/play/tools/c2r2-check5.cjs && python3 -c "
import re
for i, l in enumerate(open('repo/play/tools/c2r2-check5.cjs'), 1):
    s = l.strip()
    if s.startswith('//'): continue
    c = re.sub(r\"(['\\\"\`])(?:\\\\.|(?!\\1).)*\\1\", '', l)
    if '//' in c: print('MIDLINE:', i, s)
print('clean')
"
```

```text
Command exited with code 0.

Command output:
clean
```
### Convert run 1 audio and inspect timeline

```sh
ffmpeg -y -i out2/top-ok-1.webm -codec:a libmp3lame -q:a 3 out2/top-ok-1.mp3 && ffmpeg -y -i out2/top-ok-1.webm -ac 1 -ar 48000 out2/top-ok-1.wav && python3 - <<'EOF'
import json
d = json.load(open('out2/top-ok-1.json'))
for e in d['log']:
    if e['kind'] in ('cue','silence','make','top_state','top_cued','top_part','top_over','score_finished','bout_start','bout_end','watch_start','watch_page_free','score_wait','score_go','top_hang_start','top_hang_end','line'):
        if e['kind'] == 'line' and not any(k in e.get('text','') for k in ['From the top','Places','porters stand','Again?','tea','That will do','Lovely']):
            continue
        print(f"a={str(e['a']):>7s}s | {e['kind']:16s} | { {k:v for k,v in e.items() if k not in ('a','w','kind')} }")
EOF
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
Input #0, matroska,webm, from 'out2/top-ok-1.webm':
  Metadata:
    encoder         : Chrome
  Duration: N/A, start: 0.000000, bitrate: N/A
  Stream #0:0(eng): Audio: opus, 48000 Hz, stereo, fltp (default)
Stream mapping:
  Stream #0:0 -> #0:0 (opus (native) -> mp3 (libmp3lame))
Press [q] to stop, [?] for help
Output #0, mp3, to 'out2/top-ok-1.mp3':
  Metadata:
    TSSE            : Lavf63.16.100
  Stream #0:0(eng): Audio: mp3, 48000 Hz, stereo, fltp (default)
    Metadata:
      encoder         : Lavc63.24.100 libmp3lame
size=    1024KiB time=00:01:09.34 bitrate= 121.0kbits/s speed= 136x elapsed=0:00:00.50    [out#0/mp3 @ 0x7e1438180] video:0KiB audio:1966KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.011775%
size=    1966KiB time=00:02:10.68 bitrate= 123.2kbits/s speed= 149x elapsed=0:00:00.87    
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
Input #0, matroska,webm, from 'out2/top-ok-1.webm':
  Metadata:
    encoder         : Chrome
  Duration: N/A, start: 0.000000, bitrate: N/A
  Stream #0:0(eng): Audio: opus, 48000 Hz, stereo, fltp (default)
Stream mapping:
  Stream #0:0 -> #0:0 (opus (native) -> pcm_s16le (native))
Press [q] to stop, [?] for help
Output #0, wav, to 'out2/top-ok-1.wav':
  Metadata:
    ISFT            : Lavf63.16.100
  Stream #0:0(eng): Audio: pcm_s16le ([1][0][0][0] / 0x0001), 48000 Hz, mono, s16, 768 kb/s (default)
    Metadata:
      encoder         : Lavc63.24.100 pcm_s16le
[out#0/wav @ 0x7cec08600] video:0KiB audio:12251KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.000622%
size=   12251KiB time=00:02:10.68 bitrate= 768.0kbits/s speed= 546x elapsed=0:00:00.23    
a=   Nones | line             | {'text': 'From the top, Lome? Or Herring once more?', 'who': 'Pell'}
a=  0.817s | cue              | {'id': 'learn-herring', 'o': {'from': 0, 'now': True}}
a=   0.83s | line             | {'text': "Places. I've written them down.", 'who': 'Wen'}
a= 11.873s | make             | {'what': 'breath', 'level': 0.4, 'stop': False, 'bout': 'herring-again', 'g': None, 'clock': 10.016}
a= 26.678s | cue              | {'id': 'off', 'o': None}
a= 26.678s | silence          | {'fade': 2.5}
a=  26.68s | line             | {'text': 'Again? From the top, or Herring?', 'who': 'Pell'}
a=  26.68s | bout_end         | {'id': 'herring-again', 'over': 'done', 'value': 0.8}
a= 27.669s | cue              | {'id': 'off', 'o': None}
a= 27.669s | silence          | {'fade': 2.5}
a=  27.67s | line             | {'text': 'The porters stand back to the wall and look at you.', 'who': None}
a=  27.67s | top_state        | {'state': 'place', 'g': 0, 'clear': False}
a= 29.577s | top_state        | {'state': 'ready', 'g': 0, 'clear': True}
a=  30.32s | make             | {'what': 'breath', 'level': 0.4, 'stop': False, 'bout': 'from-the-top', 'g': 0, 'clock': -0.08}
a= 30.327s | top_state        | {'state': 'run', 'g': 0, 'clear': True}
a= 30.327s | top_part         | {'idx': 0, 'way': 'rest', 'frames': [160, 160], 'stretch': None, 'counts': 2, 'g': 0, 'f': 160, 'clock': -0.07, 'scStretch': None, 'scCount': None, 'scPhase': None}
a= 30.385s | make             | {'what': 'knuckle', 'level': 0.25, 'stop': False, 'bout': 'from-the-top', 'g': 0, 'clock': 0.003}
a= 31.185s | make             | {'what': 'knuckle', 'level': 0.25, 'stop': False, 'bout': 'from-the-top', 'g': 0.993, 'clock': 1.003}
a= 31.943s | cue              | {'id': 'top-herring', 'o': {'from': 0, 'now': True, 'memory': 'follow'}}
a= 31.945s | top_cued         | {'g': 1.95, 'clock': 1.95, 'silent': False}
a= 31.952s | top_part         | {'idx': 1, 'way': 'held', 'frames': [161, 280], 'stretch': 'laying-out', 'counts': 5, 'g': 2, 'f': 161, 'clock': 2, 'scStretch': 'laying-out', 'scCount': 1, 'scPhase': 0}
a= 36.085s | top_part         | {'idx': 2, 'way': 'rest', 'frames': [281, 396], 'stretch': 'laying-out', 'counts': 5, 'g': 7.005, 'f': 281.1, 'clock': 7.005, 'scStretch': 'laying-out', 'scCount': 6, 'scPhase': 0.005}
a= 40.085s | top_part         | {'idx': 3, 'way': 'held', 'frames': [397, 516], 'stretch': 'laying-out', 'counts': 5, 'g': 12.005, 'f': 397.1, 'clock': 12.005, 'scStretch': 'laying-out', 'scCount': 11, 'scPhase': 0.005}
a= 44.085s | top_part         | {'idx': 4, 'way': 'held', 'frames': [517, 612], 'stretch': 'laying-out', 'counts': 4, 'g': 17.005, 'f': 517.1, 'clock': 17.005, 'scStretch': 'laying-out', 'scCount': 16, 'scPhase': 0.005}
a= 47.285s | top_part         | {'idx': 5, 'way': 'held', 'frames': [613, 732], 'stretch': 'laying-out', 'counts': 5, 'g': 21.005, 'f': 613.1, 'clock': 21.005, 'scStretch': 'laying-out', 'scCount': 20, 'scPhase': 0.005}
a= 51.285s | top_part         | {'idx': 6, 'way': 'rest', 'frames': [733, 764], 'stretch': 'laying-out', 'counts': 1, 'g': 26.005, 'f': 733.2, 'clock': 26.005, 'scStretch': 'laying-out', 'scCount': 25, 'scPhase': 0.005}
a= 52.085s | top_part         | {'idx': 7, 'way': 'held', 'frames': [765, 884], 'stretch': 'laying-out', 'counts': 5, 'g': 27.004, 'f': 765.1, 'clock': 27.004, 'scStretch': 'laying-out', 'scCount': 26, 'scPhase': 0.004}
a= 56.085s | top_part         | {'idx': 8, 'way': 'held', 'frames': [885, 980], 'stretch': 'laying-out', 'counts': 4, 'g': 32.005, 'f': 885.1, 'clock': 32.005, 'scStretch': 'laying-out', 'scCount': 31, 'scPhase': 0.005}
a= 59.286s | top_part         | {'idx': 9, 'way': 'turns', 'frames': [981, 1164], 'stretch': 'rise', 'counts': 5, 'g': 36, 'f': 981, 'clock': 36, 'scStretch': 'laying-out', 'scCount': 34, 'scPhase': 0.862}
a= 65.552s | top_part         | {'idx': 10, 'way': 'steps', 'frames': [1165, 1589], 'stretch': 'herring', 'counts': 13, 'g': 41.004, 'f': 1165.1, 'clock': 41.004, 'scStretch': 'herring', 'scCount': 1, 'scPhase': 0.004}
a= 79.669s | top_over         | {'over': 'done', 'g': 54, 'f': 1589, 'waits': 0, 'scFinished': False, 'scStretch': 'herring', 'scCount': 13}
a= 79.801s | score_finished   | {'cue': 'top-herring', 'stretch': 'herring', 'count': 13, 'g': 54, 'f': 1589}
a= 81.269s | cue              | {'id': 'off', 'o': None}
a= 81.269s | silence          | {'fade': 2.5}
a=  81.27s | line             | {'text': "The tea's cold. From the top, or Herring?", 'who': 'Pell'}
a=  81.27s | bout_end         | {'id': 'from-the-top', 'over': 'done', 'value': None}
a= 82.296s | line             | {'text': "Lovely. So I'm in front, the big one's at the back, and nobody kicks but me.", 'who': 'Casimir'}
a= 93.455s | cue              | {'id': 'herring-certain', 'o': None}
a= 93.461s | watch_start      | {'id': 'herring-restored'}
a=107.769s | score_finished   | {'cue': 'herring-certain', 'stretch': None, 'count': None, 'g': None, 'f': None}
a=111.444s | watch_page_free  | {'id': 'herring-restored', 'c': 15.98}
a=111.942s | cue              | {'id': 'off', 'o': None}
a=111.942s | silence          | {'fade': 2.5}
a=122.152s | watch_start      | {'id': 'herring-last'}
a= 124.36s | watch_page_free  | {'id': 'herring-last', 'c': 2.03}
```
### Slice run 1 audio and measure knock and ending levels

```sh
ffmpeg -y -i out2/top-ok-1.wav -ss 0 -t 28 -codec:a libmp3lame -q:a 3 out2/ok1-again.mp3 && ffmpeg -y -i out2/top-ok-1.wav -ss 27 -t 58 -codec:a libmp3lame -q:a 3 out2/ok1-top.mp3 && python3 - <<'EOF'
import json, wave, numpy as np

d = json.load(open('out2/top-ok-1.json'))
print("=== onCount events around start, balance, joins, end ===")
oc = [e for e in d['log'] if e['kind'] == 'onCount']
for e in oc:
    if e['count'] in (1, 2, 24, 25, 26, 33, 34) or e['stretch'] == 'rise' or (e['stretch'] == 'herring' and e['count'] in (1, 2, 12, 13)):
        print(f"log_a={e['a']:7.3f}s heardA={str(e['heardA']):>7s}s | {e['stretch']:10s} {e['count']:2d}/{e['of']:2d} ({e['countSeconds']:.4f}s) | g={e['g']} f={e['f']} way={e['way']}")

# Measure actual WAV audio peak times around knocks (30.0-33.0s) and end chord (79.0-84.5s)
w = wave.open('out2/top-ok-1.wav', 'rb')
sr = w.getframerate()
sig = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64) / 32768.0
print("\n=== WAV 20ms RMS around knocks & cue start (30.0 - 33.0s) ===")
for t_ms in range(30000, 33000, 20):
    s0 = int(t_ms * sr / 1000)
    s1 = int((t_ms + 20) * sr / 1000)
    rms = np.sqrt(np.mean(sig[s0:s1]**2)) + 1e-12
    db = 20 * np.log10(rms)
    if db > -48:
        print(f"  {t_ms/1000:6.3f}s: {db:6.1f} dB")

print("\n=== WAV 250ms RMS around end of from-the-top (78.5 - 85.0s) ===")
for t_ms in range(78500, 85000, 250):
    s0 = int(t_ms * sr / 1000)
    s1 = int((t_ms + 250) * sr / 1000)
    rms = np.sqrt(np.mean(sig[s0:s1]**2)) + 1e-12
    db = 20 * np.log10(rms)
    print(f"  {t_ms/1000:6.2f}s: {db:6.1f} dB")
EOF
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
[aist#0:0/pcm_s16le @ 0xa6f00c180] Guessed Channel Layout: mono
Input #0, wav, from 'out2/top-ok-1.wav':
  Metadata:
    encoder         : Lavf63.16.100
  Duration: 00:02:10.68, bitrate: 768 kb/s
  Stream #0:0: Audio: pcm_s16le ([1][0][0][0] / 0x0001), 48000 Hz, mono, s16, 768 kb/s
Stream mapping:
  Stream #0:0 -> #0:0 (pcm_s16le (native) -> mp3 (libmp3lame))
Press [q] to stop, [?] for help
Output #0, mp3, to 'out2/ok1-again.mp3':
  Metadata:
    TSSE            : Lavf63.16.100
  Stream #0:0: Audio: mp3, 48000 Hz, mono, s16p
    Metadata:
      encoder         : Lavc63.24.100 libmp3lame
[out#0/mp3 @ 0xa6ec08600] video:0KiB audio:309KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.074896%
size=     309KiB time=00:00:28.00 bitrate=  90.5kbits/s speed= 239x elapsed=0:00:00.11    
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
[aist#0:0/pcm_s16le @ 0x912c14180] Guessed Channel Layout: mono
Input #0, wav, from 'out2/top-ok-1.wav':
  Metadata:
    encoder         : Lavf63.16.100
  Duration: 00:02:10.68, bitrate: 768 kb/s
  Stream #0:0: Audio: pcm_s16le ([1][0][0][0] / 0x0001), 48000 Hz, mono, s16, 768 kb/s
Stream mapping:
  Stream #0:0 -> #0:0 (pcm_s16le (native) -> mp3 (libmp3lame))
Press [q] to stop, [?] for help
Output #0, mp3, to 'out2/ok1-top.mp3':
  Metadata:
    TSSE            : Lavf63.16.100
  Stream #0:0: Audio: mp3, 48000 Hz, mono, s16p
    Metadata:
      encoder         : Lavc63.24.100 libmp3lame
[out#0/mp3 @ 0x913044180] video:0KiB audio:554KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.041753%
size=     555KiB time=00:00:58.00 bitrate=  78.3kbits/s speed= 298x elapsed=0:00:00.19    
=== onCount events around start, balance, joins, end ===
log_a= 31.945s heardA= 32.081s | laying-out  1/34 (0.8000s) | g=1.941 f=160 way=rest
log_a= 32.713s heardA= 32.881s | laying-out  2/34 (0.8000s) | g=2.786 f=179.9 way=held
log_a= 50.322s heardA= 50.481s | laying-out 24/34 (0.8000s) | g=24.796 f=704.1 way=held
log_a= 51.119s heardA= 51.281s | laying-out 25/34 (0.8000s) | g=25.784 f=727.8 way=held
log_a= 51.918s heardA= 52.081s | laying-out 26/34 (0.8000s) | g=26.786 f=758.2 way=rest
log_a= 57.518s heardA= 57.681s | laying-out 33/34 (0.8000s) | g=33.786 f=927.9 way=held
log_a= 58.319s heardA= 58.481s | laying-out 34/34 (0.8000s) | g=34.786 f=951.9 way=held
log_a= 59.233s heardA= 59.415s | rise        1/ 5 (1.2267s) | g=35.932 f=979.4 way=held
log_a= 60.480s heardA= 60.641s | rise        2/ 5 (1.2267s) | g=36.866 f=1012.9 way=turns
log_a= 61.681s heardA= 61.868s | rise        3/ 5 (1.2267s) | g=37.844 f=1048.9 way=turns
log_a= 62.916s heardA= 63.095s | rise        4/ 5 (1.2267s) | g=38.85 f=1085.9 way=turns
log_a= 64.155s heardA= 64.321s | rise        5/ 5 (1.2267s) | g=39.862 f=1123.1 way=turns
log_a= 65.355s heardA= 65.548s | herring     1/13 (1.0899s) | g=40.84 f=1159.1 way=turns
log_a= 66.480s heardA= 66.638s | herring     2/13 (1.0899s) | g=41.852 f=1192.9 way=steps
log_a= 77.359s heardA= 77.537s | herring    12/13 (1.0899s) | g=51.83 f=1519.1 way=steps
log_a= 78.481s heardA= 78.627s | herring    13/13 (1.0899s) | g=52.862 f=1552.8 way=steps

=== WAV 20ms RMS around knocks & cue start (30.0 - 33.0s) ===
  30.000s:  -45.6 dB
  30.300s:  -45.1 dB
  30.320s:  -45.2 dB
  30.340s:  -47.4 dB
  30.420s:  -38.0 dB
  30.440s:  -38.6 dB
  30.460s:  -46.5 dB
  30.560s:  -46.3 dB
  31.220s:  -35.7 dB
  31.240s:  -41.0 dB
  31.360s:  -47.8 dB
  32.040s:  -41.3 dB
  32.060s:  -31.3 dB
  32.080s:  -27.5 dB
  32.100s:  -26.7 dB
  32.120s:  -27.7 dB
  32.140s:  -27.7 dB
  32.160s:  -28.1 dB
  32.180s:  -28.6 dB
  32.200s:  -27.8 dB
  32.220s:  -28.4 dB
  32.240s:  -28.1 dB
  32.260s:  -27.9 dB
  32.280s:  -28.2 dB
  32.300s:  -28.2 dB
  32.320s:  -28.5 dB
  32.340s:  -28.7 dB
  32.360s:  -28.0 dB
  32.380s:  -28.2 dB
  32.400s:  -28.0 dB
  32.420s:  -28.4 dB
  32.440s:  -28.1 dB
  32.460s:  -28.2 dB
  32.480s:  -28.4 dB
  32.500s:  -28.0 dB
  32.520s:  -28.9 dB
  32.540s:  -28.6 dB
  32.560s:  -28.6 dB
  32.580s:  -28.8 dB
  32.600s:  -28.0 dB
  32.620s:  -28.9 dB
  32.640s:  -28.7 dB
  32.660s:  -28.1 dB
  32.680s:  -29.0 dB
  32.700s:  -28.0 dB
  32.720s:  -29.0 dB
  32.740s:  -29.0 dB
  32.760s:  -28.3 dB
  32.780s:  -28.8 dB
  32.800s:  -28.1 dB
  32.820s:  -28.7 dB
  32.840s:  -29.1 dB
  32.860s:  -27.4 dB
  32.880s:  -26.2 dB
  32.900s:  -25.2 dB
  32.920s:  -24.6 dB
  32.940s:  -24.6 dB
  32.960s:  -24.3 dB
  32.980s:  -24.7 dB

=== WAV 250ms RMS around end of from-the-top (78.5 - 85.0s) ===
   78.50s:  -23.2 dB
   78.75s:  -23.8 dB
   79.00s:  -23.9 dB
   79.25s:  -31.7 dB
   79.50s:  -34.9 dB
   79.75s:  -26.4 dB
   80.00s:  -25.7 dB
   80.25s:  -25.4 dB
   80.50s:  -25.7 dB
   80.75s:  -26.4 dB
   81.00s:  -27.1 dB
   81.25s:  -28.7 dB
   81.50s:  -33.3 dB
   81.75s:  -38.6 dB
   82.00s:  -43.6 dB
   82.25s:  -51.7 dB
   82.50s:  -57.3 dB
   82.75s:  -63.8 dB
   83.00s:  -70.8 dB
   83.25s:  -79.1 dB
   83.50s:  -89.1 dB
   83.75s:  -94.6 dB
   84.00s: -109.9 dB
   84.25s: -240.0 dB
   84.50s: -240.0 dB
   84.75s: -240.0 dB
```
### Convert run 2 audio and check timing metrics

```sh
ffmpeg -y -i out2/top-ok-2.webm -codec:a libmp3lame -q:a 3 out2/top-ok-2.mp3 && ffmpeg -y -i out2/top-ok-2.webm -ac 1 -ar 48000 out2/top-ok-2.wav && ffmpeg -y -i out2/top-ok-2.wav -ss 27 -t 58 -codec:a libmp3lame -q:a 3 out2/ok2-top.mp3 && python3 - <<'EOF'
import json, wave, numpy as np
d = json.load(open('out2/top-ok-2.json'))
knocks = [e for e in d['log'] if e['kind'] == 'make' and e['what'] == 'knuckle']
oc = [e for e in d['log'] if e['kind'] == 'onCount']
c1 = oc[0] if oc else None
r1 = [e for e in oc if e['stretch'] == 'rise' and e['count'] == 1][0]
h1 = [e for e in oc if e['stretch'] == 'herring' and e['count'] == 1][0]
h13 = [e for e in oc if e['stretch'] == 'herring' and e['count'] == 13][0]
over = [e for e in d['log'] if e['kind'] == 'top_over'][0]
fin = [e for e in d['log'] if e['kind'] == 'score_finished'][0]
print("knocks:", [k['a'] for k in knocks], "gap:", round(knocks[1]['a'] - knocks[0]['a'], 3))
print("c1 heardA:", c1['heardA'], "gap from k2:", round(c1['heardA'] - knocks[1]['a'], 3))
print("rise1 heardA:", r1['heardA'], "from c1:", round(r1['heardA'] - c1['heardA'], 3))
print("herring1 heardA:", h1['heardA'], "from c1:", round(h1['heardA'] - c1['heardA'], 3))
print("herring13 heardA:", h13['heardA'], "top_over:", over['a'], "score_fin:", fin['a'], "chord_est:", round(h13['heardA'] + h13['countSeconds'], 3))
EOF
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
Input #0, matroska,webm, from 'out2/top-ok-2.webm':
  Metadata:
    encoder         : Chrome
  Duration: N/A, start: 0.000000, bitrate: N/A
  Stream #0:0(eng): Audio: opus, 48000 Hz, stereo, fltp (default)
Stream mapping:
  Stream #0:0 -> #0:0 (opus (native) -> mp3 (libmp3lame))
Press [q] to stop, [?] for help
Output #0, mp3, to 'out2/top-ok-2.mp3':
  Metadata:
    TSSE            : Lavf63.16.100
  Stream #0:0(eng): Audio: mp3, 48000 Hz, stereo, fltp (default)
    Metadata:
      encoder         : Lavc63.24.100 libmp3lame
size=    1024KiB time=00:01:07.63 bitrate= 124.0kbits/s speed= 135x elapsed=0:00:00.50    [out#0/mp3 @ 0x921434180] video:0KiB audio:1963KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.011789%
size=    1963KiB time=00:02:10.55 bitrate= 123.2kbits/s speed= 147x elapsed=0:00:00.88    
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
Input #0, matroska,webm, from 'out2/top-ok-2.webm':
  Metadata:
    encoder         : Chrome
  Duration: N/A, start: 0.000000, bitrate: N/A
  Stream #0:0(eng): Audio: opus, 48000 Hz, stereo, fltp (default)
Stream mapping:
  Stream #0:0 -> #0:0 (opus (native) -> pcm_s16le (native))
Press [q] to stop, [?] for help
Output #0, wav, to 'out2/top-ok-2.wav':
  Metadata:
    ISFT            : Lavf63.16.100
  Stream #0:0(eng): Audio: pcm_s16le ([1][0][0][0] / 0x0001), 48000 Hz, mono, s16, 768 kb/s (default)
    Metadata:
      encoder         : Lavc63.24.100 pcm_s16le
[out#0/wav @ 0xa67418180] video:0KiB audio:12240KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.000622%
size=   12240KiB time=00:02:10.55 bitrate= 768.0kbits/s speed= 560x elapsed=0:00:00.23    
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
[aist#0:0/pcm_s16le @ 0x7a4808180] Guessed Channel Layout: mono
Input #0, wav, from 'out2/top-ok-2.wav':
  Metadata:
    encoder         : Lavf63.16.100
  Duration: 00:02:10.56, bitrate: 768 kb/s
  Stream #0:0: Audio: pcm_s16le ([1][0][0][0] / 0x0001), 48000 Hz, mono, s16, 768 kb/s
Stream mapping:
  Stream #0:0 -> #0:0 (pcm_s16le (native) -> mp3 (libmp3lame))
Press [q] to stop, [?] for help
Output #0, mp3, to 'out2/ok2-top.mp3':
  Metadata:
    TSSE            : Lavf63.16.100
  Stream #0:0: Audio: mp3, 48000 Hz, mono, s16p
    Metadata:
      encoder         : Lavc63.24.100 libmp3lame
[out#0/mp3 @ 0x7a5430180] video:0KiB audio:554KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.041753%
size=     555KiB time=00:00:58.00 bitrate=  78.3kbits/s speed= 288x elapsed=0:00:00.20    
knocks: [30.317, 31.116] gap: 0.799
c1 heardA: 32.019 gap from k2: 0.903
rise1 heardA: 59.353 from c1: 27.334
herring1 heardA: 65.486 from c1: 33.467
herring13 heardA: 78.565 top_over: 79.601 score_fin: 79.768 chord_est: 79.655
```
### Convert run 3 audio and compare knocks, joins, and endings across all three normal runs

```sh
ffmpeg -y -i out2/top-ok-3.webm -codec:a libmp3lame -q:a 3 out2/top-ok-3.mp3 && ffmpeg -y -i out2/top-ok-3.webm -ac 1 -ar 48000 out2/top-ok-3.wav && ffmpeg -y -i out2/top-ok-3.wav -ss 27 -t 58 -codec:a libmp3lame -q:a 3 out2/ok3-top.mp3 && python3 - <<'EOF'
import json, wave, numpy as np

for name in ('top-ok-1', 'top-ok-2', 'top-ok-3'):
    d = json.load(open(f'out2/{name}.json'))
    knocks = [e for e in d['log'] if e['kind'] == 'make' and e['what'] == 'knuckle']
    oc = [e for e in d['log'] if e['kind'] == 'onCount']
    c1 = oc[0]
    r1 = [e for e in oc if e['stretch'] == 'rise' and e['count'] == 1][0]
    h1 = [e for e in oc if e['stretch'] == 'herring' and e['count'] == 1][0]
    h13 = [e for e in oc if e['stretch'] == 'herring' and e['count'] == 13][0]
    over = [e for e in d['log'] if e['kind'] == 'top_over'][0]
    fin = [e for e in d['log'] if e['kind'] == 'score_finished'][0]
    w = wave.open(f'out2/{name}.wav', 'rb')
    sr = w.getframerate()
    sig = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64) / 32768.0
    def peak_near(t_s, lo=0.0, hi=0.12):
        s0 = int((t_s + lo) * sr)
        s1 = int((t_s + hi) * sr)
        idx = np.argmax(np.abs(sig[s0:s1]))
        return (s0 + idx) / sr
    k1p = peak_near(knocks[0]['a'], 0.0, 0.12)
    k2p = peak_near(knocks[1]['a'], 0.0, 0.12)
    # Find onset of music > -36 dB near c1['heardA'] - 0.1 .. +0.1
    m_on = None
    for ms in range(int((c1['heardA'] - 0.12)*1000), int((c1['heardA'] + 0.10)*1000), 5):
        s0 = int(ms * sr / 1000)
        s1 = int((ms + 10) * sr / 1000)
        db = 20 * np.log10(np.sqrt(np.mean(sig[s0:s1]**2)) + 1e-12)
        if db > -36:
            m_on = ms / 1000
            break
    print(f"{name}: k1_wav={k1p:.3f} k2_wav={k2p:.3f} (dk={k2p-k1p:.3f}s) | mus_on={m_on:.3f} c1_heard={c1['heardA']:.3f} (m-k2={m_on-k2p:.3f}s, c1-k2={c1['heardA']-k2p:.3f}s) | rise={r1['heardA']-c1['heardA']:.3f}s | her={h1['heardA']-c1['heardA']:.3f}s | over={over['a']:.3f}s chord={h13['heardA']+h13['countSeconds']:.3f}s fin={fin['a']:.3f}s")
EOF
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
Input #0, matroska,webm, from 'out2/top-ok-3.webm':
  Metadata:
    encoder         : Chrome
  Duration: N/A, start: 0.000000, bitrate: N/A
  Stream #0:0(eng): Audio: opus, 48000 Hz, stereo, fltp (default)
Stream mapping:
  Stream #0:0 -> #0:0 (opus (native) -> mp3 (libmp3lame))
Press [q] to stop, [?] for help
Output #0, mp3, to 'out2/top-ok-3.mp3':
  Metadata:
    TSSE            : Lavf63.16.100
  Stream #0:0(eng): Audio: mp3, 48000 Hz, stereo, fltp (default)
    Metadata:
      encoder         : Lavc63.24.100 libmp3lame
size=    1024KiB time=00:01:07.50 bitrate= 124.3kbits/s speed= 135x elapsed=0:00:00.50    [out#0/mp3 @ 0xb02c08600] video:0KiB audio:1964KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.011782%
size=    1965KiB time=00:02:10.45 bitrate= 123.4kbits/s speed= 147x elapsed=0:00:00.88    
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
Input #0, matroska,webm, from 'out2/top-ok-3.webm':
  Metadata:
    encoder         : Chrome
  Duration: N/A, start: 0.000000, bitrate: N/A
  Stream #0:0(eng): Audio: opus, 48000 Hz, stereo, fltp (default)
Stream mapping:
  Stream #0:0 -> #0:0 (opus (native) -> pcm_s16le (native))
Press [q] to stop, [?] for help
Output #0, wav, to 'out2/top-ok-3.wav':
  Metadata:
    ISFT            : Lavf63.16.100
  Stream #0:0(eng): Audio: pcm_s16le ([1][0][0][0] / 0x0001), 48000 Hz, mono, s16, 768 kb/s (default)
    Metadata:
      encoder         : Lavc63.24.100 pcm_s16le
[out#0/wav @ 0x957060180] video:0KiB audio:12229KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.000623%
size=   12229KiB time=00:02:10.45 bitrate= 767.9kbits/s speed= 559x elapsed=0:00:00.23    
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
[aist#0:0/pcm_s16le @ 0xb6f00c180] Guessed Channel Layout: mono
Input #0, wav, from 'out2/top-ok-3.wav':
  Metadata:
    encoder         : Lavf63.16.100
  Duration: 00:02:10.44, bitrate: 768 kb/s
  Stream #0:0: Audio: pcm_s16le ([1][0][0][0] / 0x0001), 48000 Hz, mono, s16, 768 kb/s
Stream mapping:
  Stream #0:0 -> #0:0 (pcm_s16le (native) -> mp3 (libmp3lame))
Press [q] to stop, [?] for help
Output #0, mp3, to 'out2/ok3-top.mp3':
  Metadata:
    TSSE            : Lavf63.16.100
  Stream #0:0: Audio: mp3, 48000 Hz, mono, s16p
    Metadata:
      encoder         : Lavc63.24.100 libmp3lame
[out#0/mp3 @ 0xb6ec08600] video:0KiB audio:553KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.041840%
size=     553KiB time=00:00:58.00 bitrate=  78.2kbits/s speed= 289x elapsed=0:00:00.20    
top-ok-1: k1_wav=30.433 k2_wav=31.225 (dk=0.792s) | mus_on=32.056 c1_heard=32.081 (m-k2=0.831s, c1-k2=0.856s) | rise=27.334s | her=33.467s | over=79.669s chord=79.717s fin=79.801s
top-ok-2: k1_wav=30.350 k2_wav=31.161 (dk=0.810s) | mus_on=31.993 c1_heard=32.019 (m-k2=0.832s, c1-k2=0.858s) | rise=27.334s | her=33.467s | over=79.601s chord=79.655s fin=79.768s
top-ok-3: k1_wav=30.436 k2_wav=31.225 (dk=0.790s) | mus_on=32.077 c1_heard=32.112 (m-k2=0.852s, c1-k2=0.887s) | rise=27.334s | her=33.467s | over=79.696s chord=79.748s fin=79.852s
```
### Convert late run 1 audio and inspect wait events

```sh
ffmpeg -y -i out2/top-late-1.webm -codec:a libmp3lame -q:a 3 out2/top-late-1.mp3 && ffmpeg -y -i out2/top-late-1.webm -ac 1 -ar 48000 out2/top-late-1.wav && ffmpeg -y -i out2/top-late-1.wav -ss 32 -t 66 -codec:a libmp3lame -q:a 3 out2/late1-top.mp3 && python3 - <<'EOF'
import json, wave, numpy as np

d = json.load(open('out2/top-late-1.json'))
print("=== ALL WAIT / GO / HANG / PART EVENTS IN top-late-1 ===")
for e in d['log']:
    if e['kind'] in ('cue','score_wait','score_go','top_hang_start','top_hang_end','top_waiting_start','top_waiting_end','top_part','top_over','score_finished','silence'):
        if e['a'] is not None and e['a'] >= 31.0 and e['a'] <= 99.0:
            rel = e['a'] - 32.0
            print(f"a={e['a']:6.3f}s (clip {rel:5.2f}s) | {e['kind']:17s} | { {k:v for k,v in e.items() if k not in ('a','w','kind')} }")
EOF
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
Input #0, matroska,webm, from 'out2/top-late-1.webm':
  Metadata:
    encoder         : Chrome
  Duration: N/A, start: 0.000000, bitrate: N/A
  Stream #0:0(eng): Audio: opus, 48000 Hz, stereo, fltp (default)
Stream mapping:
  Stream #0:0 -> #0:0 (opus (native) -> mp3 (libmp3lame))
Press [q] to stop, [?] for help
Output #0, mp3, to 'out2/top-late-1.mp3':
  Metadata:
    TSSE            : Lavf63.16.100
  Stream #0:0(eng): Audio: mp3, 48000 Hz, stereo, fltp (default)
    Metadata:
      encoder         : Lavc63.24.100 libmp3lame
size=    1024KiB time=00:01:04.94 bitrate= 129.2kbits/s speed= 128x elapsed=0:00:00.50    size=    2048KiB time=00:02:18.57 bitrate= 121.1kbits/s speed= 137x elapsed=0:00:01.01    [out#0/mp3 @ 0xc7d418180] video:0KiB audio:2188KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.010579%
size=    2188KiB time=00:02:23.46 bitrate= 124.9kbits/s speed= 140x elapsed=0:00:01.02    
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
Input #0, matroska,webm, from 'out2/top-late-1.webm':
  Metadata:
    encoder         : Chrome
  Duration: N/A, start: 0.000000, bitrate: N/A
  Stream #0:0(eng): Audio: opus, 48000 Hz, stereo, fltp (default)
Stream mapping:
  Stream #0:0 -> #0:0 (opus (native) -> pcm_s16le (native))
Press [q] to stop, [?] for help
Output #0, wav, to 'out2/top-late-1.wav':
  Metadata:
    ISFT            : Lavf63.16.100
  Stream #0:0(eng): Audio: pcm_s16le ([1][0][0][0] / 0x0001), 48000 Hz, mono, s16, 768 kb/s (default)
    Metadata:
      encoder         : Lavc63.24.100 pcm_s16le
[out#0/wav @ 0xa0b040180] video:0KiB audio:13449KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.000566%
size=   13449KiB time=00:02:23.46 bitrate= 768.0kbits/s speed= 549x elapsed=0:00:00.26    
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
[aist#0:0/pcm_s16le @ 0x868c14180] Guessed Channel Layout: mono
Input #0, wav, from 'out2/top-late-1.wav':
  Metadata:
    encoder         : Lavf63.16.100
  Duration: 00:02:23.46, bitrate: 768 kb/s
  Stream #0:0: Audio: pcm_s16le ([1][0][0][0] / 0x0001), 48000 Hz, mono, s16, 768 kb/s
Stream mapping:
  Stream #0:0 -> #0:0 (pcm_s16le (native) -> mp3 (libmp3lame))
Press [q] to stop, [?] for help
Output #0, mp3, to 'out2/late1-top.mp3':
  Metadata:
    TSSE            : Lavf63.16.100
  Stream #0:0: A
<truncated 5356 of 15250 bytes from the middle of the output>
': 'laying-out', 'scCount': 26, 'scPhase': 0.002}
a=64.674s (clip 32.67s) | top_part          | {'idx': 8, 'way': 'held', 'frames': [885, 980], 'stretch': 'laying-out', 'counts': 4, 'g': 32.009, 'f': 885.2, 'clock': 32.009, 'scStretch': 'laying-out', 'scCount': 31, 'scPhase': 0.013}
a=67.867s (clip 35.87s) | top_part          | {'idx': 9, 'way': 'turns', 'frames': [981, 1164], 'stretch': 'rise', 'counts': 5, 'g': 36, 'f': 981, 'clock': 36, 'scStretch': 'laying-out', 'scCount': 34, 'scPhase': 0.861}
a=67.892s (clip 35.89s) | top_hang_start    | {'g': 36, 'f': 981, 'clock': 36, 'what': 'early', 'key': 'down', 'at': 36, 'way': 'turns'}
a=68.073s (clip 36.07s) | score_wait        | {'retA': 69.224, 'g': 36.055, 'f': 982.9, 'way': 'turns', 'stretch': 'rise', 'count': 1, 'phase': 0.062, 'waiting': False, 'hang': {'what': 'early', 'key': 'down', 'at': 36}}
a=68.074s (clip 36.07s) | top_waiting_start | {'g': 36.055, 'f': 983, 'clock': 36.062, 'B_target': 37, 'scWaiting': False}
a=68.897s (clip 36.90s) | top_hang_end      | {'g': 36.104, 'f': 984.8, 'clock': 36.733, 'what': None, 'key': None, 'at': None, 'way': 'turns'}
a=69.244s (clip 37.24s) | score_go          | {'opts': None, 'retA': 70.45, 'g': 36.291, 'f': 991.7, 'way': 'turns', 'stretch': 'rise', 'count': 1, 'phase': 1, 'waiting': True}
a=70.452s (clip 38.45s) | top_waiting_end   | {'g': 37.002, 'f': 1017.9, 'clock': 37.002, 'B_target': None, 'scWaiting': False}
a=75.368s (clip 43.37s) | top_part          | {'idx': 10, 'way': 'steps', 'frames': [1165, 1589], 'stretch': 'herring', 'counts': 13, 'g': 41.01, 'f': 1165.3, 'clock': 41.01, 'scStretch': 'herring', 'scCount': 1, 'scPhase': 0.01}
a=75.398s (clip 43.40s) | top_hang_start    | {'g': 41.03, 'f': 1166, 'clock': 41.037, 'what': 'early', 'key': 'right', 'at': 41, 'way': 'steps'}
a=75.400s (clip 43.40s) | score_wait        | {'retA': 76.447, 'g': 41.034, 'f': 1166, 'way': 'steps', 'stretch': 'herring', 'count': 1, 'phase': 0.04, 'waiting': False, 'hang': {'what': 'early', 'key': 'right', 'at': 41}}
a=75.400s (clip 43.40s) | top_waiting_start | {'g': 41.034, 'f': 1166.1, 'clock': 41.04, 'B_target': 42, 'scWaiting': False}
a=76.405s (clip 44.41s) | top_hang_end      | {'g': 41.143, 'f': 1169.7, 'clock': 41.961, 'what': None, 'key': None, 'at': None, 'way': 'steps'}
a=76.473s (clip 44.47s) | score_go          | {'opts': None, 'retA': 77.537, 'g': 41.184, 'f': 1171, 'way': 'steps', 'stretch': 'herring', 'count': 1, 'phase': 1, 'waiting': True}
a=77.542s (clip 45.54s) | top_waiting_end   | {'g': 42.005, 'f': 1197.9, 'clock': 42.005, 'B_target': None, 'scWaiting': False}
a=77.762s (clip 45.76s) | top_hang_start    | {'g': 42.2, 'f': 1204.2, 'clock': 42.207, 'what': 'early', 'key': 'right', 'at': 42, 'way': 'steps'}
a=77.772s (clip 45.77s) | score_wait        | {'retA': 78.627, 'g': 42.205, 'f': 1204.2, 'way': 'steps', 'stretch': 'herring', 'count': 2, 'phase': 0.215, 'waiting': False, 'hang': {'what': 'early', 'key': 'right', 'at': 42}}
a=77.772s (clip 45.77s) | top_waiting_start | {'g': 42.205, 'f': 1204.4, 'clock': 42.215, 'B_target': 43, 'scWaiting': False}
a=78.689s (clip 46.69s) | score_go          | {'opts': None, 'retA': 79.717, 'g': 42.306, 'f': 1207.7, 'way': 'steps', 'stretch': 'herring', 'count': 2, 'phase': 1, 'waiting': True}
a=78.689s (clip 46.69s) | top_hang_end      | {'g': 42.312, 'f': 1207.9, 'clock': 43, 'what': None, 'key': None, 'at': None, 'way': 'steps'}
a=79.717s (clip 47.72s) | top_waiting_end   | {'g': 43.003, 'f': 1230.5, 'clock': 43.003, 'B_target': None, 'scWaiting': False}
a=84.622s (clip 52.62s) | top_hang_start    | {'g': 47.5, 'f': 1377.5, 'clock': 47.501, 'what': 'late', 'key': 'up', 'at': 47, 'way': 'steps'}
a=84.630s (clip 52.63s) | score_wait        | {'retA': 85.166, 'g': 47.504, 'f': 1377.5, 'way': 'steps', 'stretch': 'herring', 'count': 7, 'phase': 0.508, 'waiting': False, 'hang': {'what': 'late', 'key': 'up', 'at': 47}}
a=84.630s (clip 52.63s) | top_waiting_start | {'g': 47.504, 'f': 1377.6, 'clock': 47.508, 'B_target': 48, 'scWaiting': False}
a=85.135s (clip 53.14s) | top_hang_end      | {'g': 47.602, 'f': 1380.8, 'clock': 47.968, 'what': None, 'key': None, 'at': None, 'way': 'steps'}
a=85.192s (clip 53.19s) | score_go          | {'opts': None, 'retA': 86.256, 'g': 47.622, 'f': 1381.5, 'way': 'steps', 'stretch': 'herring', 'count': 7, 'phase': 1, 'waiting': True}
a=86.260s (clip 54.26s) | top_waiting_end   | {'g': 48.005, 'f': 1394, 'clock': 48.005, 'B_target': None, 'scWaiting': False}
a=92.758s (clip 60.76s) | top_over          | {'over': 'done', 'g': 54, 'f': 1589, 'waits': 7, 'scFinished': False, 'scStretch': 'herring', 'scCount': 13}
a=92.901s (clip 60.90s) | score_finished    | {'cue': 'top-herring', 'stretch': 'herring', 'count': 13, 'g': 54, 'f': 1589}
a=94.360s (clip 62.36s) | cue               | {'id': 'off', 'o': None}
a=94.360s (clip 62.36s) | silence           | {'fade': 2.5}
```
### List all seven waits in late run 1

```sh
python3 - <<'EOF'
import json
d = json.load(open('out2/top-late-1.json'))
for e in d['log']:
    if e['kind'] in ('score_wait','score_go','top_hang_start','top_hang_end','top_waiting_end','top_over','score_finished'):
        if e['a'] is not None and e['a'] >= 31.0:
            rel = e['a'] - 32.0
            print(f"a={e['a']:6.3f}s (clip {rel:5.2f}s) | {e['kind']:16s} | { {k:v for k,v in e.items() if k not in ('a','w','kind')} }")
EOF
```

```text
Command exited with code 0.

Command output:
a=38.450s (clip  6.45s) | top_hang_start   | {'g': 3.221, 'f': 190.3, 'clock': 3.234, 'what': 'early', 'key': 'space', 'at': 3, 'way': 'held'}
a=38.458s (clip  6.46s) | score_wait       | {'retA': 39.064, 'g': 3.221, 'f': 190.3, 'way': 'held', 'stretch': 'laying-out', 'count': 2, 'phase': 0.242, 'waiting': False, 'hang': {'what': 'early', 'key': 'space', 'at': 3}}
a=39.355s (clip  7.35s) | score_go         | {'opts': None, 'retA': 39.863, 'g': 3.221, 'f': 190.3, 'way': 'held', 'stretch': 'laying-out', 'count': 2, 'phase': 1, 'waiting': True}
a=39.355s (clip  7.35s) | top_hang_end     | {'g': 3.234, 'f': 190.6, 'clock': 4, 'what': None, 'key': None, 'at': None, 'way': 'held'}
a=39.867s (clip  7.87s) | top_waiting_end  | {'g': 4.005, 'f': 209.1, 'clock': 4.005, 'B_target': None, 'scWaiting': False}
a=46.367s (clip 14.37s) | top_hang_start   | {'g': 12.12, 'f': 399.9, 'clock': 12.129, 'what': 'late', 'key': 'space', 'at': 12, 'way': 'held'}
a=46.684s (clip 14.68s) | score_wait       | {'retA': 47.064, 'g': 12.12, 'f': 399.9, 'way': 'held', 'stretch': 'laying-out', 'count': 11, 'phase': 0.525, 'waiting': False, 'hang': {'what': 'late', 'key': 'space', 'at': 12}}
a=47.234s (clip 15.23s) | score_go         | {'opts': None, 'retA': 47.863, 'g': 12.12, 'f': 399.9, 'way': 'held', 'stretch': 'laying-out', 'count': 11, 'phase': 1, 'waiting': True}
a=47.234s (clip 15.23s) | top_hang_end     | {'g': 12.131, 'f': 400.1, 'clock': 13, 'what': None, 'key': None, 'at': None, 'way': 'held'}
a=47.250s (clip 15.25s) | top_hang_start   | {'g': 12.14, 'f': 400.4, 'clock': 13, 'what': 'early', 'key': 'space', 'at': 12, 'way': 'held'}
a=47.250s (clip 15.25s) | top_waiting_end  | {'g': 12.14, 'f': 400.4, 'clock': 13, 'B_target': None, 'scWaiting': True}
a=47.259s (clip 15.26s) | score_wait       | {'retA': 47.864, 'g': 12.14, 'f': 400.4, 'way': 'held', 'stretch': 'laying-out', 'count': 11, 'phase': 1, 'waiting': True, 'hang': {'what': 'early', 'key': 'space', 'at': 12}}
a=48.251s (clip 16.25s) | top_hang_end     | {'g': 12.146, 'f': 400.5, 'clock': 13, 'what': None, 'key': None, 'at': None, 'way': 'held'}
a=48.692s (clip 16.69s) | score_go         | {'opts': None, 'retA': 49.464, 'g': 12.45, 'f': 407.8, 'way': 'held', 'stretch': 'laying-out', 'count': 11, 'phase': 1, 'waiting': True}
a=49.467s (clip 17.47s) | top_waiting_end  | {'g': 13.005, 'f': 421.1, 'clock': 13.005, 'B_target': None, 'scWaiting': False}
a=67.892s (clip 35.89s) | top_hang_start   | {'g': 36, 'f': 981, 'clock': 36, 'what': 'early', 'key': 'down', 'at': 36, 'way': 'turns'}
a=68.073s (clip 36.07s) | score_wait       | {'retA': 69.224, 'g': 36.055, 'f': 982.9, 'way': 'turns', 'stretch': 'rise', 'count': 1, 'phase': 0.062, 'waiting': False, 'hang': {'what': 'early', 'key': 'down', 'at': 36}}
a=68.897s (clip 36.90s) | top_hang_end     | {'g': 36.104, 'f': 984.8, 'clock': 36.733, 'what': None, 'key': None, 'at': None, 'way': 'turns'}
a=69.244s (clip 37.24s) | score_go         | {'opts': None, 'retA': 70.45, 'g': 36.291, 'f': 991.7, 'way': 'turns', 'stretch': 'rise', 'count': 1, 'phase': 1, 'waiting': True}
a=70.452s (clip 38.45s) | top_waiting_end  | {'g': 37.002, 'f': 1017.9, 'clock': 37.002, 'B_target': None, 'scWaiting': False}
a=75.398s (clip 43.40s) | top_hang_start   | {'g': 41.03, 'f': 1166, 'clock': 41.037, 'what': 'early', 'key': 'right', 'at': 41, 'way': 'steps'}
a=75.400s (clip 43.40s) | score_wait       | {'retA': 76.447, 'g': 41.034, 'f': 1166, 'way': 'steps', 'stretch': 'herring', 'count': 1, 'phase': 0.04, 'waiting': False, 'hang': {'what': 'early', 'key': 'right', 'at': 41}}
a=76.405s (clip 44.41s) | top_hang_end     | {'g': 41.143, 'f': 1169.7, 'clock': 41.961, 'what': None, 'key': None, 'at': None, 'way': 'steps'}
a=76.473s (clip 44.47s) | score_go         | {'opts': None, 'retA': 77.537, 'g': 41.184, 'f': 1171, 'way': 'steps', 'stretch': 'herring', 'count': 1, 'phase': 1, 'waiting': True}
a=77.542s (clip 45.54s) | top_waiting_end  | {'g': 42.005, 'f': 1197.9, 'clock': 42.005, 'B_target': None, 'scWaiting': False}
a=77.762s (clip 45.76s) | top_hang_start   | {'g': 42.2, 'f': 1204.2, 'clock': 42.207, 'what': 'early', 'key': 'right', 'at': 42, 'way': 'steps'}
a=77.772s (clip 45.77s) | score_wait       | {'retA': 78.627, 'g': 42.205, 'f': 1204.2, 'way': 'steps', 'stretch': 'herring', 'count': 2, 'phase': 0.215, 'waiting': False, 'hang': {'what': 'early', 'key': 'right', 'at': 42}}
a=78.689s (clip 46.69s) | score_go         | {'opts': None, 'retA': 79.717, 'g': 42.306, 'f': 1207.7, 'way': 'steps', 'stretch': 'herring', 'count': 2, 'phase': 1, 'waiting': True}
a=78.689s (clip 46.69s) | top_hang_end     | {'g': 42.312, 'f': 1207.9, 'clock': 43, 'what': None, 'key': None, 'at': None, 'way': 'steps'}
a=79.717s (clip 47.72s) | top_waiting_end  | {'g': 43.003, 'f': 1230.5, 'clock': 43.003, 'B_target': None, 'scWaiting': False}
a=84.622s (clip 52.62s) | top_hang_start   | {'g': 47.5, 'f': 1377.5, 'clock': 47.501, 'what': 'late', 'key': 'up', 'at': 47, 'way': 'steps'}
a=84.630s (clip 52.63s) | score_wait       | {'retA': 85.166, 'g': 47.504, 'f': 1377.5, 'way': 'steps', 'stretch': 'herring', 'count': 7, 'phase': 0.508, 'waiting': False, 'hang': {'what': 'late', 'key': 'up', 'at': 47}}
a=85.135s (clip 53.14s) | top_hang_end     | {'g': 47.602, 'f': 1380.8, 'clock': 47.968, 'what': None, 'key': None, 'at': None, 'way': 'steps'}
a=85.192s (clip 53.19s) | score_go         | {'opts': None, 'retA': 86.256, 'g': 47.622, 'f': 1381.5, 'way': 'steps', 'stretch': 'herring', 'count': 7, 'phase': 1, 'waiting': True}
a=86.260s (clip 54.26s) | top_waiting_end  | {'g': 48.005, 'f': 1394, 'clock': 48.005, 'B_target': None, 'scWaiting': False}
a=92.758s (clip 60.76s) | top_over         | {'over': 'done', 'g': 54, 'f': 1589, 'waits': 7, 'scFinished': False, 'scStretch': 'herring', 'scCount': 13}
a=92.901s (clip 60.90s) | score_finished   | {'cue': 'top-herring', 'stretch': 'herring', 'count': 13, 'g': 54, 'f': 1589}
a=120.729s (clip 88.73s) | score_finished   | {'cue': 'herring-certain', 'stretch': None, 'count': None, 'g': None, 'f': None}
```
### Measure WAV dB levels before, during, and after each wait in late run 1

```sh
python3 - <<'EOF'
import wave, numpy as np

w = wave.open('out2/top-late-1.wav', 'rb')
sr = w.getframerate()
sig = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64) / 32768.0

def db_win(a, b):
    s0, s1 = int(a*sr), int(b*sr)
    return 20 * np.log10(np.sqrt(np.mean(sig[s0:s1]**2)) + 1e-12)

waits = [
    ("W1 LayingOut c2 (1c)", 39.064, 39.863),
    ("W2+3 LayingOut c11 (3c)", 47.064, 49.464),
    ("W4 Rise c1 (1c)", 69.224, 70.450),
    ("W5 Herring c1 (1c)", 76.447, 77.537),
    ("W6 Herring c2 (1c)", 78.627, 79.717),
    ("W7 Herring c7 (1c)", 85.166, 86.256),
]
for label, t0, t1 in waits:
    pre = db_win(t0 - 0.8, t0 - 0.05)
    hold = db_win(t0 + 0.08, t1 - 0.05)
    post = db_win(t1 + 0.05, t1 + 0.85)
    print(f"{label:24s}: pre={pre:5.1f} dB | HOLD={hold:5.1f} dB (drop {pre-hold:4.1f} dB) | post={post:5.1f} dB | dur={t1-t0:.3f}s")
EOF
```

```text
Command exited with code 0.

Command output:
W1 LayingOut c2 (1c)    : pre=-24.5 dB | HOLD=-35.5 dB (drop 11.0 dB) | post=-39.8 dB | dur=0.799s
W2+3 LayingOut c11 (3c) : pre=-30.5 dB | HOLD=-35.4 dB (drop  4.8 dB) | post=-28.4 dB | dur=2.400s
W4 Rise c1 (1c)         : pre=-26.8 dB | HOLD=-37.0 dB (drop 10.3 dB) | post=-24.4 dB | dur=1.226s
W5 Herring c1 (1c)      : pre=-24.2 dB | HOLD=-33.9 dB (drop  9.7 dB) | post=-24.2 dB | dur=1.090s
W6 Herring c2 (1c)      : pre=-24.5 dB | HOLD=-35.5 dB (drop 11.0 dB) | post=-24.6 dB | dur=1.090s
W7 Herring c7 (1c)      : pre=-23.8 dB | HOLD=-35.0 dB (drop 11.3 dB) | post=-25.9 dB | dur=1.090s
```
### Convert late run 2 audio and list wait events

```sh
ffmpeg -y -i out2/top-late-2.webm -codec:a libmp3lame -q:a 3 out2/top-late-2.mp3 && ffmpeg -y -i out2/top-late-2.webm -ac 1 -ar 48000 out2/top-late-2.wav && ffmpeg -y -i out2/top-late-2.wav -ss 32 -t 66 -codec:a libmp3lame -q:a 3 out2/late2-top.mp3 && python3 - <<'EOF'
import json, wave, numpy as np
d = json.load(open('out2/top-late-2.json'))
ws = [e for e in d['log'] if e['kind'] == 'score_wait']
gs = [e for e in d['log'] if e['kind'] == 'score_go']
print(f"top-late-2: {len(ws)} score_wait, {len(gs)} score_go")
for e in d['log']:
    if e['kind'] in ('score_wait','score_go','top_over','score_finished') and e['a'] is not None and e['a'] >= 31:
        print(f"  a={e['a']:6.3f}s (clip {e['a']-32:5.2f}s) | {e['kind']:14s} | retA={e.get('retA')} stretch={e.get('stretch')} c={e.get('count')} g={e.get('g')} hang={e.get('hang')}")
EOF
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
Input #0, matroska,webm, from 'out2/top-late-2.webm':
  Metadata:
    encoder         : Chrome
  Duration: N/A, start: 0.000000, bitrate: N/A
  Stream #0:0(eng): Audio: opus, 48000 Hz, stereo, fltp (default)
Stream mapping:
  Stream #0:0 -> #0:0 (opus (native) -> mp3 (libmp3lame))
Press [q] to stop, [?] for help
Output #0, mp3, to 'out2/top-late-2.mp3':
  Metadata:
    TSSE            : Lavf63.16.100
  Stream #0:0(eng): Audio: mp3, 48000 Hz, stereo, fltp (default)
    Metadata:
      encoder         : Lavc63.24.100 libmp3lame
size=    1024KiB time=00:01:07.24 bitrate= 124.7kbits/s speed= 133x elapsed=0:00:00.50    [out#0/mp3 @ 0x7bb03c180] video:0KiB audio:2190KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.010571%
size=    2190KiB time=00:02:23.52 bitrate= 125.0kbits/s speed= 145x elapsed=0:00:00.99    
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
Input #0, matroska,webm, from 'out2/top-late-2.webm':
  Metadata:
    encoder         : Chrome
  Duration: N/A, start: 0.000000, bitrate: N/A
  Stream #0:0(eng): Audio: opus, 48000 Hz, stereo, fltp (default)
Stream mapping:
  Stream #0:0 -> #0:0 (opus (native) -> pcm_s16le (native))
Press [q] to stop, [?] for help
Output #0, wav, to 'out2/top-late-2.wav':
  Metadata:
    ISFT            : Lavf63.16.100
  Stream #0:0(eng): Audio: pcm_s16le ([1][0][0][0] / 0x0001), 48000 Hz, mono, s16, 768 kb/s (default)
    Metadata:
      encoder         : Lavc63.24.100 pcm_s16le
[out#0/wav @ 0x848c08600] video:0KiB audio:13455KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.000566%
size=   13455KiB time=00:02:23.52 bitrate= 768.0kbits/s speed= 559x elapsed=0:00:00.25    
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
[aist#0:0/pcm_s16le @ 0xafe810180] Guessed Channel Layout: mono
Input #0, wav, from 'out2/top-late-2.wav':
  Metadata:
    encoder         : Lavf63.16.100
  Duration: 00:02:23.52, bitrate: 768 kb/s
  Stream #0:0: Audio: pcm_s16le ([1][0][0][0] / 0x0001), 48000 Hz, mono, s16, 768 kb/s
Stream mapping:
  Stream #0:0 -> #0:0 (pcm_s16le (native) -> mp3 (libmp3lame))
Press [q] to stop, [?] for help
Output #0, mp3, to 'out2/late2-top.mp3':
  Metadata:
    TSSE            : Lavf63.16.100
  Stream #0:0: Audio: mp3, 48000 Hz, mono, s16p
    Metadata:
      encoder         : Lavc63.24.100 libmp3lame
[out#0/mp3 @ 0xaff020180] video:0KiB audio:641KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.036105%
size=     641KiB time=00:01:06.00 bitrate=  79.6kbits/s speed= 290x elapsed=0:00:00.22    
top-late-2: 7 score_wait, 7 score_go
  a=38.371s (clip  6.37s) | score_wait     | retA=38.978 stretch=laying-out c=2 g=3.218 hang={'what': 'early', 'key': 'space', 'at': 3}
  a=39.272s (clip  7.27s) | score_go       | retA=39.778 stretch=laying-out c=2 g=3.218 hang=None
  a=46.595s (clip 14.59s) | score_wait     | retA=46.978 stretch=laying-out c=11 g=12.12 hang={'what': 'late', 'key': 'space', 'at': 12}
  a=47.157s (clip 15.16s) | score_go       | retA=47.779 stretch=laying-out c=11 g=12.12 hang=None
  a=47.183s (clip 15.18s) | score_wait     | retA=47.778 stretch=laying-out c=11 g=12.142 hang={'what': 'early', 'key': 'space', 'at': 12}
  a=48.600s (clip 16.60s) | score_go       | retA=49.378 stretch=laying-out c=11 g=12.441 hang=None
  a=67.991s (clip 35.99s) | score_wait     | retA=69.139 stretch=rise c=1 g=36.058 hang={'what': 'early', 'key': 'down', 'at': 36}
  a=69.167s (clip 37.17s) | score_go       | retA=70.365 stretch=rise c=1 g=36.302 hang=None
  a=75.309s (clip 43.31s) | score_wait     | retA=76.362 stretch=herring c=1 g=41.02 hang={'what': 'early', 'key': 'right', 'at': 41}
  a=76.388s (clip 44.39s) | score_go       | retA=77.452 stretch=herring c=1 g=41.191 hang=None
  a=77.701s (clip 45.70s) | score_wait     | retA=78.542 stretch=herring c=2 g=42.219 hang={'what': 'early', 'key': 'right', 'at': 42}
  a=78.598s (clip 46.60s) | score_go       | retA=79.632 stretch=herring c=2 g=42.321 hang=None
  a=84.550s (clip 52.55s) | score_wait     | retA=85.081 stretch=herring c=7 g=47.504 hang={'what': 'late', 'key': 'up', 'at': 47}
  a=85.109s (clip 53.11s) | score_go       | retA=86.171 stretch=herring c=7 g=47.627 hang=None
  a=92.659s (clip 60.66s) | top_over       | retA=None stretch=None c=None g=54 hang=None
  a=92.801s (clip 60.80s) | score_finished | retA=None stretch=herring c=13 g=54 hang=None
  a=120.768s (clip 88.77s) | score_finished | retA=None stretch=None c=None g=None hang=None
```
### Slice and log elbow through Pell question to from-the-top audio

```sh
ffmpeg -y -i out2/porters-top-audio.webm -ac 1 -ar 48000 out2/porters-top-audio.wav && ffmpeg -y -i out2/porters-top-audio.wav -ss 44 -t 48 -codec:a libmp3lame -q:a 3 out2/elbow-to-top.mp3 && python3 - <<'EOF'
import json
d = json.load(open('out2/porters-top-audio.json'))
for e in d['log']:
    if e['a'] is not None and 42 <= e['a'] <= 92 and e['kind'] in ('cue','silence','make','bout_start','bout_end','top_state','top_cued','line'):
        print(f"a={e['a']:6.3f}s (clip {e['a']-44:5.2f}s) | {e['kind']:12s} | { {k:v for k,v in e.items() if k not in ('a','w','kind')} }")
EOF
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
Input #0, matroska,webm, from 'out2/porters-top-audio.webm':
  Metadata:
    encoder         : Chrome
  Duration: N/A, start: 0.000000, bitrate: N/A
  Stream #0:0(eng): Audio: opus, 48000 Hz, stereo, fltp (default)
Stream mapping:
  Stream #0:0 -> #0:0 (opus (native) -> pcm_s16le (native))
Press [q] to stop, [?] for help
Output #0, wav, to 'out2/porters-top-audio.wav':
  Metadata:
    ISFT            : Lavf63.16.100
  Stream #0:0(eng): Audio: pcm_s16le ([1][0][0][0] / 0x0001), 48000 Hz, mono, s16, 768 kb/s (default)
    Metadata:
      encoder         : Lavc63.24.100 pcm_s16le
[out#0/wav @ 0xbe1438180] video:0KiB audio:16768KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.000454%
size=   16768KiB time=00:02:58.87 bitrate= 767.9kbits/s speed= 557x elapsed=0:00:00.32    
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
[aist#0:0/pcm_s16le @ 0x760c14180] Guessed Channel Layout: mono
Input #0, wav, from 'out2/porters-top-audio.wav':
  Metadata:
    encoder         : Lavf63.16.100
  Duration: 00:02:58.86, bitrate: 768 kb/s
  Stream #0:0: Audio: pcm_s16le ([1][0][0][0] / 0x0001), 48000 Hz, mono, s16, 768 kb/s
Stream mapping:
  Stream #0:0 -> #0:0 (pcm_s16le (native) -> mp3 (libmp3lame))
Press [q] to stop, [?] for help
Output #0, mp3, to 'out2/elbow-to-top.mp3':
  Metadata:
    TSSE            : Lavf63.16.100
  Stream #0:0: Audio: mp3, 48000 Hz, mono, s16p
    Metadata:
      encoder         : Lavc63.24.100 libmp3lame
[out#0/mp3 @ 0x761404180] video:0KiB audio:494KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.046850%
size=     494KiB time=00:00:48.00 bitrate=  84.4kbits/s speed= 271x elapsed=0:00:00.17    
a=45.699s (clip  1.70s) | cue          | {'id': 'off', 'o': None}
a=45.699s (clip  1.70s) | silence      | {'fade': 2.5}
a=45.705s (clip  1.70s) | line         | {'text': 'Eleven.', 'who': 'Oskar'}
a=46.786s (clip  2.79s) | make         | {'what': 'breath', 'level': 0.4, 'stop': False, 'bout': 'herring-elbow', 'g': None, 'clock': 1}
a=50.709s (clip  6.71s) | line         | {'text': 'How did you know I was lost?', 'who': 'Berit'}
a=50.709s (clip  6.71s) | bout_end     | {'id': 'herring-elbow', 'over': 'done', 'value': 0.9}
a=50.866s (clip  6.87s) | line         | {'text': "You'd stopped looking at anybody. You told us that's when a patient falls.", 'who': 'Oskar'}
a=51.076s (clip  7.08s) | line         | {'text': "and that's how it was, that night, we lost count, and nobody had our elbow", 'who': 'BREATH'}
a=51.250s (clip  7.25s) | line         | {'text': "I had the count. I couldn't tell you where you were in it.", 'who': 'EAR'}
a=51.425s (clip  7.42s) | line         | {'text': 'Oskar still has your elbow. You let him keep it for a count.', 'who': None}
a=51.584s (clip  7.58s) | cue          | {'id': 'off', 'o': None}
a=51.584s (clip  7.58s) | silence      | {'fade': 2.5}
a=51.585s (clip  7.59s) | line         | {'text': 'From the top, Lome? Or Herring once more?', 'who': 'Pell'}
a=52.520s (clip  8.52s) | cue          | {'id': 'learn-herring', 'o': {'from': 0, 'now': True}}
a=52.526s (clip  8.53s) | line         | {'text': "Places. I've written them down.", 'who': 'Wen'}
a=60.281s (clip 16.28s) | make         | {'what': 'breath', 'level': 0.4, 'stop': False, 'bout': 'herring-again', 'g': None, 'clock': 7}
a=75.097s (clip 31.10s) | cue          | {'id': 'off', 'o': None}
a=75.097s (clip 31.10s) | silence      | {'fade': 2.5}
a=75.097s (clip 31.10s) | line         | {'text': 'Again? From the top, or Herring?', 'who': 'Pell'}
a=75.097s (clip 31.10s) | bout_end     | {'id': 'herring-again', 'over': 'done', 'value': 0.8}
a=76.124s (clip 32.12s) | cue          | {'id': 'off', 'o': None}
a=76.124s (clip 32.12s) | silence      | {'fade': 2.5}
a=76.124s (clip 32.12s) | line         | {'text': 'The porters stand back to the wall and look at you.', 'who': None}
a=76.124s (clip 32.12s) | top_state    | {'state': 'place', 'g': 0, 'clear': False}
a=78.071s (clip 34.07s) | top_state    | {'state': 'ready', 'g': 0, 'clear': True}
a=78.825s (clip 34.83s) | make         | {'what': 'breath', 'level': 0.4, 'stop': False, 'bout': 'from-the-top', 'g': 0, 'clock': -0.08}
a=78.827s (clip 34.83s) | top_state    | {'state': 'run', 'g': 0, 'clear': True}
a=78.892s (clip 34.89s) | make         | {'what': 'knuckle', 'level': 0.25, 'stop': False, 'bout': 'from-the-top', 'g': 0, 'clock': 0.004}
a=79.692s (clip 35.69s) | make         | {'what': 'knuckle', 'level': 0.25, 'stop': False, 'bout': 'from-the-top', 'g': 0.998, 'clock': 1.009}
a=80.450s (clip 36.45s) | cue          | {'id': 'top-herring', 'o': {'from': 0, 'now': True, 'memory': 'follow'}}
a=80.451s (clip 36.45s) | top_cued     | {'g': 1.956, 'clock': 1.956, 'silent': False}
```
### Inspect balance timing and porters clearance telemetry

```sh
python3 - <<'EOF'
import json
tel = json.load(open('out2/stills-top/telemetry.json'))
bf = [x for x in tel['balanceFrames'] if 26.0 <= x['g'] < 27.0]
print("balanceFrames count:", len(bf), "first:", bf[0], "last:", bf[-1], "dt:", round(bf[-1]['t'] - bf[0]['t'], 3))
print("jumps:", tel['jumps'])
print("vanishes:", tel['vanishes'])
print("layClearance:", tel['layClearance'])
EOF
```

```text
Command exited with code 0.

Command output:
balanceFrames count: 97 first: {'t': 101.947, 'g': 26.009, 'f': 733.3} last: {'t': 102.734, 'g': 26.993, 'f': 764} dt: 0.787
jumps: []
vanishes: []
layClearance: {'maxBeritJointX': 3.84, 'minPorterJointX': 3.995, 'minGapM': 0.155, 'worstAt': {'g': 27.127, 'f': 768, 'beritMaxX': 3.84, 'porter': 'Porter1', 'porterMinX': 3.995, 'wall': 4.14}}
```
### Convert and measure square rain audio around far-side

```sh
ffmpeg -y -i out2/check5/square-rain.webm -codec:a libmp3lame -q:a 3 out2/check5/square-rain.mp3 && ffmpeg -y -i out2/check5/square-rain.webm -ac 1 -ar 48000 out2/check5/square-rain.wav && python3 - <<'EOF'
import json, wave, numpy as np
s = json.load(open('out2/check5/summary.json'))
print("=== SQUARE CUE LOG ===")
for e in s['squareLog']:
    print(f"  a={str(e['a']):>7s}s | {e['kind']:10s} | { {k:v for k,v in e.items() if k not in ('a','kind')} }")
w = wave.open('out2/check5/square-rain.wav', 'rb')
sr = w.getframerate()
sig = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float64) / 32768.0
# Print RMS in 0.5s bins from 25s to end
dur = len(sig) / sr
print(f"\n=== SQUARE WAV RMS (dur={dur:.2f}s) from 25s ===")
for t in np.arange(25.0, dur - 0.4, 0.5):
    s0, s1 = int(t*sr), int((t+0.5)*sr)
    db = 20 * np.log10(np.sqrt(np.mean(sig[s0:s1]**2)) + 1e-12)
    print(f"  {t:5.1f}s: {db:6.1f} dB")
EOF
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
Input #0, matroska,webm, from 'out2/check5/square-rain.webm':
  Metadata:
    encoder         : Chrome
  Duration: N/A, start: 0.000000, bitrate: N/A
  Stream #0:0(eng): Audio: opus, 48000 Hz, stereo, fltp (default)
Stream mapping:
  Stream #0:0 -> #0:0 (opus (native) -> mp3 (libmp3lame))
Press [q] to stop, [?] for help
Output #0, mp3, to 'out2/check5/square-rain.mp3':
  Metadata:
    TSSE            : Lavf63.16.100
  Stream #0:0(eng): Audio: mp3, 48000 Hz, stereo, fltp (default)
    Metadata:
      encoder         : Lavc63.24.100 libmp3lame
[out#0/mp3 @ 0x7cac08600] video:0KiB audio:1111KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.020840%
size=    1111KiB time=00:00:58.74 bitrate= 154.9kbits/s speed= 122x elapsed=0:00:00.47    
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
Input #0, matroska,webm, from 'out2/check5/square-rain.webm':
  Metadata:
    encoder         : Chrome
  Duration: N/A, start: 0.000000, bitrate: N/A
  Stream #0:0(eng): Audio: opus, 48000 Hz, stereo, fltp (default)
Stream mapping:
  Stream #0:0 -> #0:0 (opus (native) -> pcm_s16le (native))
Press [q] to stop, [?] for help
Output #0, wav, to 'out2/check5/square-rain.wav':
  Metadata:
    ISFT            : Lavf63.16.100
  Stream #0:0(eng): Audio: pcm_s16le ([1][0][0][0] / 0x0001), 48000 Hz, mono, s16, 768 kb/s (default)
    Metadata:
      encoder         : Lavc63.24.100 pcm_s16le
[out#0/wav @ 0x967040180] video:0KiB audio:5507KiB subtitle:0KiB other streams:0KiB global headers:0KiB muxing overhead: 0.001383%
size=    5507KiB time=00:00:58.74 bitrate= 767.9kbits/s speed= 511x elapsed=0:00:00.11    
=== SQUARE CUE LOG ===
  a=   Nones | cue        | {'id': 'rain-square', 'o': None}
  a=  0.571s | bout_start | {'id': 'herring-over'}
  a=  8.918s | bout_end   | {'id': 'herring-over'}
  a=  9.108s | bout_start | {'id': 'herring-back'}
  a=  17.43s | bout_end   | {'id': 'herring-back'}
  a= 27.079s | cue        | {'id': 'learn-herring', 'o': {'from': 0, 'now': True}}
  a= 27.089s | bout_start | {'id': 'herring-far-side'}
  a=  34.53s | cue        | {'id': 'off', 'o': None}
  a=  34.53s | silence    | {'fade': 2.5}
  a= 34.531s | bout_end   | {'id': 'herring-far-side'}
  a= 34.906s | cue        | {'id': 'learn-herring', 'o': {'from': 0, 'now': True}}
  a= 34.907s | bout_start | {'id': 'herring'}
  a= 50.953s | bout_end   | {'id': 'herring'}
  a= 53.797s | cue        | {'id': 'rain-square', 'o': None}

=== SQUARE WAV RMS (dur=58.74s) from 25s ===
   25.0s:  -26.9 dB
   25.5s:  -21.7 dB
   26.0s:  -23.6 dB
   26.5s:  -28.6 dB
   27.0s:  -32.7 dB
   27.5s:  -30.8 dB
   28.0s:  -27.9 dB
   28.5s:  -24.1 dB
   29.0s:  -24.5 dB
   29.5s:  -26.0 dB
   30.0s:  -25.7 dB
   30.5s:  -24.3 dB
   31.0s:  -22.0 dB
   31.5s:  -27.5 dB
   32.0s:  -24.6 dB
   32.5s:  -22.3 dB
   33.0s:  -22.5 dB
   33.5s:  -23.6 dB
   34.0s:  -24.2 dB
   34.5s:  -26.1 dB
   35.0s:  -24.3 dB
   35.5s:  -26.1 dB
   36.0s:  -23.9 dB
   36.5s:  -23.4 dB
   37.0s:  -25.4 dB
   37.5s:  -25.3 dB
   38.0s:  -25.7 dB
   38.5s:  -22.0 dB
   39.0s:  -24.1 dB
   39.5s:  -27.6 dB
   40.0s:  -23.3 dB
   40.5s:  -23.4 dB
   41.0s:  -23.9 dB
   41.5s:  -25.7 dB
   42.0s:  -23.2 dB
   42.5s:  -23.6 dB
   43.0s:  -28.4 dB
   43.5s:  -28.9 dB
   44.0s:  -32.0 dB
   44.5s:  -23.7 dB
   45.0s:  -24.2 dB
   45.5s:  -22.9 dB
   46.0s:  -21.5 dB
   46.5s:  -25.3 dB
   47.0s:  -26.5 dB
   47.5s:  -25.9 dB
   48.0s:  -24.7 dB
   48.5s:  -28.4 dB
   49.0s:  -25.8 dB
   49.5s:  -22.7 dB
   50.0s:  -23.0 dB
   50.5s:  -23.7 dB
   51.0s:  -25.0 dB
   51.5s:  -21.2 dB
   52.0s:  -22.0 dB
   52.5s:  -26.4 dB
   53.0s:  -27.9 dB
   53.5s:  -30.7 dB
   54.0s:  -26.6 dB
   54.5s:  -27.6 dB
   55.0s:  -27.9 dB
   55.5s:  -36.1 dB
   56.0s:  -44.8 dB
   56.5s:  -45.2 dB
   57.0s:  -44.7 dB
   57.5s:  -43.9 dB
   58.0s:  -43.1 dB
```
### Assemble 15 curated stills in `out2/review/`

```sh
python3 - <<'EOF'
import os, pathlib
from PIL import Image, ImageDraw

out = pathlib.Path("out2/review")
out.mkdir(parents=True, exist_ok=True)
for old in out.glob("*"):
    old.unlink()

def save_single(src, dst_name, q=80):
    im = Image.open(src).convert("RGB")
    dst = out / dst_name
    im.save(dst, "JPEG", quality=q, optimize=True)
    while dst.stat().st_size >= 390 * 1024 and q > 55:
        q -= 5
        im.save(dst, "JPEG", quality=q, optimize=True)
    print(f"{dst_name:44s} {dst.stat().st_size/1024:6.1f} KB (q={q})")

def save_row(srcs, labels, dst_name, target_w=1600, q=80):
    ims = [Image.open(s).convert("RGB") for s in srcs]
    n = len(ims)
    pad = 8
    top_bar = 26
    w_each = (target_w - pad * (n + 1)) // n
    resized = []
    for im in ims:
        h = int(round(im.height * w_each / im.width))
        resized.append(im.resize((w_each, h), Image.Resampling.LANCZOS))
    max_h = max(r.height for r in resized)
    sheet = Image.new("RGB", (w_each * n + pad * (n + 1), max_h + top_bar + pad * 2), (242, 236, 222))
    draw = ImageDraw.Draw(sheet)
    for i, (r, lab) in enumerate(zip(resized, labels)):
        x = pad + i * (w_each + pad)
        draw.text((x + 4, 6), lab, fill=(43, 35, 29))
        sheet.paste(r, (x, top_bar))
    dst = out / dst_name
    sheet.save(dst, "JPEG", quality=q, optimize=True)
    while dst.stat().st_size >= 390 * 1024 and q > 55:
        q -= 5
        sheet.save(dst, "JPEG", quality=q, optimize=True)
    print(f"{dst_name:44s} {dst.stat().st_size/1024:6.1f} KB (q={q})")

save_single("out2/stills-top/03-pell-asks.jpg", "01-pell-asks.jpg")
save_single("out2/stills-top/04-again-countin.jpg", "02-again-countin.jpg")
save_row(
    ["out2/stills-top/08-top-knocks-8.jpg", "out2/stills-top/09-top-lay-first5.jpg"],
    ["Knocks: Eight. Then hold space.", "Laying Out count 2: porters clear at the wall"],
    "03-top-knocks-and-wall-clear.jpg",
)
save_row(
    ["out2/stills-top/11-top-balance-start.jpg", "out2/stills-top/12-top-balance-mid.jpg", "out2/stills-top/13-top-balance-end.jpg"],
    ["Balance start (g=26.05, f=734)", "Balance mid (g=26.45, f=747)", "Balance end (g=26.85, f=760)"],
    "04-top-balance-strip.jpg",
    target_w=1800,
)
save_single("out2/stills-top/14-top-join-rise.jpg", "05-top-join-rise-porters-walk.jpg")
save_single("out2/stills-top-late/late-slow-turns.jpg", "06-top-late-rise-walk.jpg")
save_single("out2/stills-top/16-top-join-herring.jpg", "07-top-join-herring.jpg")
save_row(
    ["out2/stills-top/18-top-herring-c10-kick.jpg", "out2/stills-top/19-top-herring-c13-end.jpg"],
    ["From the top: Herring count 10 kick", "From the top: Herring count 13 end"],
    "08-top-herring-c10-and-c13.jpg",
)
save_single("out2/stills-top/20-top-porters-return.jpg", "09-top-porters-return.jpg")
save_single("out2/stills-top-late/late-tap-herring.jpg", "10-top-late-herring-7-fixed.jpg")
save_row(
    ["out2/stills-top/01-lost-strip-early.jpg", "out2/stills-top/02-lost-strip-3s.jpg"],
    ["Lost count (0.4 s): 7-8 gone, 9-13 fading", "Lost count (3.2 s): 1-6 remain, nothing to press"],
    "11-lost-strip-mended.jpg",
)
save_row(
    ["out2/check5/01-studio-rise-ready.jpg", "out2/check5/05-warped-c12.jpg"],
    ["Studio rise: Casimir centred (x=3.35), Berit left (x=1.5)", "herring-warped count 12: bow comes up behind Berit"],
    "12-studio-casimir-center-and-warped.jpg",
)
save_row(
    ["out2/check5/08-across-end.jpg", "out2/check5/11-argue-phone-ring.jpg"],
    ["herring-across end: Casimir stands on telephone", "Telephone ringing: phone still off-screen right"],
    "13-across-foot-on-phone-and-ring.jpg",
)
save_row(
    ["out2/check5/12-farside-ready.jpg", "out2/check5/14-farside-c10-kick.jpg"],
    ["herring-far-side ready: Casimir walks through Berit", "herring-far-side count 10: kick collides into Casimir"],
    "14-farside-ready-and-kick-still-overlap.jpg",
)
save_single("out2/check5/15-leave-c7-lights.jpg", "15-leave-porters-still-under-lights.jpg")
print("Total files:", len(list(out.glob("*.jpg"))))
EOF
```

```text
Command exited with code 0.

Command output:
01-pell-asks.jpg                              196.6 KB (q=80)
02-again-countin.jpg                          183.2 KB (q=80)
03-top-knocks-and-wall-clear.jpg              137.7 KB (q=80)
04-top-balance-strip.jpg                      132.8 KB (q=80)
05-top-join-rise-porters-walk.jpg             175.3 KB (q=80)
06-top-late-rise-walk.jpg                     176.9 KB (q=80)
07-top-join-herring.jpg                       186.8 KB (q=80)
08-top-herring-c10-and-c13.jpg                153.7 KB (q=80)
09-top-porters-return.jpg                     185.4 KB (q=80)
10-top-late-herring-7-fixed.jpg               191.6 KB (q=80)
11-lost-strip-mended.jpg                      155.9 KB (q=80)
12-studio-casimir-center-and-warped.jpg       124.2 KB (q=80)
13-across-foot-on-phone-and-ring.jpg          121.2 KB (q=80)
14-farside-ready-and-kick-still-overlap.jpg   169.8 KB (q=80)
15-leave-porters-still-under-lights.jpg       153.3 KB (q=80)
Total files: 15
```

## Curated stills in `out2/review/` (15 files, all under 400 KB)

| File | Size | What it shows |
|---|---:|---|
| `review/01-pell-asks.jpg` | 196.6 KB | Pell's question (`From the top, Lome? Or Herring once more?`): portrait, choices 1–3, offstage bubble overlapping Casimir's head. |
| `review/02-again-countin.jpg` | 183.2 KB | `herring-again` count-in (`Five.`) with Wen's line and porters in formation. |
| `review/03-top-knocks-and-wall-clear.jpg` | 137.7 KB | 2-panel sheet: knocks (`Eight. Then hold space.`) and Laying Out count 2 showing porters clear at the wall (15.5 cm min joint gap) and preview `1 (space)` on right of strip. |
| `review/04-top-balance-strip.jpg` | 132.8 KB | 3-panel strip of the 1-count balance (`frames 733–764`, `0.80 s`): poised arabesque throughout, plus truncated `1 2` `hold space` preview on right of strip. |
| `review/05-top-join-rise-porters-walk.jpg` | 175.3 KB | Laying Out → Getting Up join (`g = 36.15`, `+27.3 s`): Berit sitting (`hold ↓`, `arm`) as all eight porters step off the wall towards their places; truncated Herring `1 2 3 4` preview on strip. |
| `review/06-top-late-rise-walk.jpg` | 176.9 KB | `LATE=1` wait during Getting Up (`Too soon. Hold ↓ again.`): Berit holds her opening shape while porters stride naturally across behind her. |
| `review/07-top-join-herring.jpg` | 186.8 KB | Getting Up → Herring join (`g = 41.15`, `+33.5 s`): strip flips to full Herring `1..13` and all eight porters lift their arms with Berit in a natural wave. |
| `review/08-top-herring-c10-and-c13.jpg` | 153.7 KB | 2-panel sheet: all nine painted dancers kicking on Herring count 10 and finishing together on count 13. |
| `review/09-top-porters-return.jpg` | 185.4 KB | After `from-the-top` ends: all eight porters walking smoothly back to the wall in sight (`jumps: 0`, `vanishes: 0`). |
| `review/10-top-late-herring-7-fixed.jpg` | 191.6 KB | `LATE=1` wait on Herring count 7: red `7`, red `↑`, and `Press ↑.` all agree (C3's strip mismatch gone). |
| `review/11-lost-strip-mended.jpg` | 155.9 KB | 2-panel sheet of mended lost-count strip: `1–6` stay, `7–13` fade out, `You have lost the count. There is nothing to press.` |
| `review/12-studio-casimir-center-and-warped.jpg` | 124.2 KB | 2-panel sheet: Casimir centred (`x = 3.35`) for studio getting up (much better), and `herring-warped` count 12 bow ending right behind Berit's shoulder. |
| `review/13-across-foot-on-phone-and-ring.jpg` | 121.2 KB | 2-panel sheet: Casimir's bare foot standing directly on the telephone at the end of `herring-across`, and ringing telephone still 310 px off-screen right. |
| `review/14-farside-ready-and-kick-still-overlap.jpg` | 169.8 KB | 2-panel sheet: Casimir still walking straight through Berit at `herring-far-side` `ready` and colliding with her kick on count 10. |
| `review/15-leave-porters-still-under-lights.jpg` | 153.3 KB | `Leave` ending: all eight porters still standing in a row directly beneath the seven travelling lights despite `nobody there`. |

## Audio recordings in `out2/`

- `out2/top-ok-1.mp3`, `top-ok-2.mp3`, `top-ok-3.mp3` (plus `.webm`, `.wav`, `.json`, and sliced `ok1-top.mp3`, `ok2-top.mp3`, `ok3-top.mp3`, `ok1-again.mp3`): three painted normal runs of `?from=pell-asks` with `TOP=1` to `Restore`, all heard directly.
- `out2/top-late-1.mp3`, `top-late-2.mp3` (plus `.webm`, `.wav`, `.json`, and sliced `late1-top.mp3`, `late2-top.mp3`): two painted `LATE=1 TOP=1` runs of `?from=pell-asks` to `Restore`, all seven waits heard directly in both.
- `out2/porters-top-audio.webm` (`.wav`, `.json`, sliced `out2/elbow-to-top.mp3`): full stage run from `?from=porters` with `TOP=1`, heard directly across `herring-elbow` → Pell's question → `herring-again` → Pell's question → `from-the-top`.
- `out2/check5/square-rain.mp3` (`.webm`, `.wav`): square audio across `rain-square` → `herring-far-side` → `# music: off` → `herring` → `rain-square`, heard directly.

## Departures from the brief and what was not done

- **No departures from the brief.** One extra `?from=porters` audio run was added so Point 3 could be heard directly from `herring-elbow` through Pell's question into `herring-again` and `from-the-top`, and one `LATE=1` stills pass was added to verify the strip and porters' walk during waits visually.
- **Not checked:** `PRESS=1`, `MARK=1`, and mid-round saved-game reload inside `from-the-top`; `Remake` ending audio after the quick-stretch removal; chapter one and chapter three; the walk to the bench (still on a branch, not yet on main).
