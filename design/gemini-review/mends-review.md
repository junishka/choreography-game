# Review of the Mends

Syntax check (`run`): `node --check tree/score/score.js tree/src/figure.js tree/play/src/*.js` exited `0` (Node v26.3.0).

---

## A. Status of the 26 Earlier Faults

| # | Verdict | Evidence (`tree/` now) |
|---|---|---|
| 1 | `STILL THERE` | `tree/play/src/bout.js:39-44,57,65` untouched (`traced`: `Count` not edited; note only reachable if a cue is taken off mid-bout, not by `chapter1.ink`). |
| 2 | `STILL THERE` | `tree/play/src/company.js:85-87` untouched (`traced`: `Place.kept()` still omits `this.auto` while `Place.mark()` flips `on = 1`). |
| 3 | `CHANGED` | Audio wait/sync in `tree/play/src/company.js:139,149` is mended (`run`: reopen `keyAt=3s` diff `-0.000`, `keyAt=12s` diff `-0.000`), but the 0.5 s flash of count-10 poses (`main.js:89,165,168`, `company.js:135`) and `M` not unlocking sound (`main.js:110`) remain (`traced`), and the new wait logic adds 10 s / 19.5 s freeze states (see B7–B9). |
| 4 | `CHANGED` | Normal `Esc` pause in the game is mended by `score.js:1456-1458`, `sound.js:16-17`, `main.js:125` (`run`: `pause({now:true})` suspends at `2.05`, `L0` finishes to `8.06`, `L1` enters cleanly at `8.86`); however `Engine.pause()`/`unpause()` at `score.js:1170-1179` is untouched (`run`: slow `score.pause()` still collides `L0` `8.75` into `L1` `8.86`), and `pause({now:true})` has 50 ms / background-tab / resume-race edges (see B3–B4). |
| 5 | `MENDED` | Mended for the game's `Esc` pause by `score.js:1456-1458`, `sound.js:16-17,26`, `main.js:125` (`tally.B = null`), and `bout.js:75-76` (`drop(B)`): `sinceCue` stays anchored across pause (`run`: `before=13.5`, `whilePaused=13.5`, `afterResume=13.6125`, `nextBar=22`) and `"That was too short"` no longer flashes (`traced`). (Slow `score.pause()` without `now: true` still resets `p0` at `score.js:1177`.) |
| 6 | `STILL THERE` | `tree/play/src/bout.js:42,65` untouched (`traced`). |
| 7 | `STILL THERE` *(engine only; unreachable in ch. 1)* | Checked claim: `tree/score/score.js:1038-1042,1060` is unchanged (`run`: `short-count {now:true}` at `t=4.0` during bar wait still gets `nextPulseAt=8.86`), and grep of `chapter1.ink` and `play/src/` confirms every `bar: true` cue (`L519, L692, L700`) is followed only by `# music: off` (`L531, L694, L702`) (`traced`). Note one edge: calling `score.cue('off')` in the last 0.05 s before `L1.t0` (`run` at `t=8.84`) still lets `L1` schedule 13 notes (`steps 0..12`). |
| 8 | `CHANGED` | Both original repros are mended by `main.js:125` (`drop(B)`, `if (fell) B.floor(false)`) and `bout.js:75-76` (`traced`), but `keyup` (`main.js:111`) still lacks `!$('pause').hidden`, and `if (fell) B.floor(false)` runs after `drop(B)` without checking `B.auto` or marked `Lean`, breaking marked `Lean`, `Fingers.auto`, and `Count.auto` (see B2; `run`). |
| 9 | `STILL THERE` *(engine only; unreachable in ch. 1)* | Checked claim: `tree/score/score.js:1033,1040-1041,1206` is unchanged (`run`: `laying-out-certain` after `short-count` `freeze:0` at `t=2.0` still gives `nextPulseAt=8.86`), and `chapter1.ink` confirms `short-count` is the final cue (`L765`) with no finite-length cue in ch. 1 (`traced`). |
| 10 | `STILL THERE` | `tree/play/src/book.js:18`, `tree/play/src/main.js:77,101,105,119`, `tree/play/src/world.js:66` untouched (`traced`). |
| 11 | `STILL THERE` | `tree/play/src/world.js:83`, `tree/play/src/company.js:63`, `tree/play/src/sound.js:22-23`, `tree/score/score.js:1508-1511` untouched (`traced`; also now hits `Esc` + `drop(B)`, see B6). |
| 12 | `MENDED` | Mended by `tree/play/src/company.js:149`: wait condition broadened to `F.mine && !F.with && !(mus != null && m.started)` (`run`: after `m=null` tab-return frame, `F.t=0`, then bar snaps cleanly to `F.t=0.816, F.c=0.02, F.with=1`). Side effects of the broader guard are in B7–B8. |
| 13 | `STILL THERE` | `tree/play/src/main.js:48`, `tree/play/src/world.js:28`, `tree/story/chapter1.ink:639,723` untouched (`traced`). |
| 14 | `STILL THERE` | `tree/play/src/saved.js:20`, `tree/play/src/world.js:113` untouched (`traced`). |
| 15 | `STILL THERE` | `tree/play/src/main.js:149` added `&& B.join` (fixing off-tape display), leaving both Fault 15 bugs intact (`traced`: countdown release still prints `"That was too short"`, and `B.start - now > 1` still freezes `"in two"` through `21.0..22.5`). |
| 16 | `STILL THERE` | `tree/play/src/main.js:77,152` untouched (`traced`). |
| 17 | `MENDED` | Mended by `tree/play/src/book.js:23`: `card &&` changed to `card?.isConnected &&`, returning `null` after 60-line eviction (`traced`). |
| 18 | `STILL THERE` | `tree/play/src/bout.js:64`, `tree/play/src/saved.js:20`, `tree/play/src/world.js:54` untouched (`traced`). |
| 19 | `STILL THERE` | `tree/play/src/company.js:64,66-67` untouched (`traced`). |
| 20 | `STILL THERE` | `tree/play/src/main.js:48`, `tree/story/chapter1.ink:140` untouched (`traced`). |
| 21 | `STILL THERE` | `tree/play/src/main.js:65-66,86-89` untouched (`traced`). |
| 22 | `STILL THERE` | `tree/play/src/main.js:88,167`, `tree/play/src/shop-gen.js:5-6` untouched (`traced`). |
| 23 | `STILL THERE` | All six reload items untouched at `tree/play/src/saved.js:13,17,22`, `tree/play/src/main.js:35,88,165,168`, `tree/play/src/company.js:86` (`traced`). |
| 24 | `NOT A FAULT AFTER ALL` | Checked claim (`traced` via grep of `tree/play/src/` and `chapter1.ink`): in the game only `sound.cue()` calls `score.cue()`, and all ch. 1 cue ids (`pulse-lost`, `tape-laying-out`, `learn-laying-out`, `laying-out-certain`, `laying-out-remade`, `short-count`, `off`) are exact keys in `DEFAULT_CUES` (`score.js:526-577`), so `sound.place().id` (`sound.js:13`) cannot disagree with `score.clock().cue` in ch. 1 (only via `MARKING.sound.score` or if a future chapter passes an `ALIASES` name or unknown id). |
| 25 | `STILL THERE` | `tree/story/chapter1.ink:206`, `tree/play/src/company.js:98`, `tree/play/src/main.js:56` untouched (`traced`). |
| 26 | `STILL THERE` *(engine; ch. 1 reachability unverified)* | Checked claim: `tree/score/score.js:1405` is unchanged (`run`: `Math.max(0, 0.01 - undefined)` printed `NaN`); could not verify the claim that ch. 1 never hits it because `tree/score/samples/chapter1.js` is absent from `tree/`. |

---

## B. Breaking the Mends (1 to 3)

### Mend 1 — Pause (`score.js`, `sound.js`, `main.js`, `bout.js`)

#### B1. Clicking `#book` footer buttons or the object card while paused still acts on the game
- **How to see it in the game:** Press `Esc` while standing near `shop-door` (line 465->472, `"Go out to the steps."`), near any room choice (e.g. `eight-lasts`), during any bout (`"mark it, and skip..."`), during the final dance (`"skip the dance"`), near an `extra()` spot (`"Look at ..."`), at `atDoor()`, or with an object card visible in the book. Click that button or card in the uncovered `#book` column while `"Stopped. Nobody minds."` is showing.
- **What the player sees or hears:** `choose()` (`main.js:65`), `next()` (`main.js:69`), and `cv.pointerdown` (`main.js:116`) check `!$('pause').hidden`, but `#pause` is a floating 430 px box leaving `#book` clickable, and `feet()` (`main.js:74-77`), `act()` (`main.js:79`), `look()` (`main.js:60`), `early()` (`main.js:71`), `turnCard()` (`main.js:91`), and `book.js:16,18` have no pause check. Clicking `"Go out to the steps."` drops carried items and queues the travel transition while paused; clicking a room choice sets `going = c` and `w.path` so she walks and chooses on unpause; `"Look at ..."` and `"Go out of the shop."` append lines to the book while paused; `"mark it, and skip..."` starts `B.mark()` while paused (and in `Fingers` calls `sound.cue('pulse-lost', { now: true })`, shifting `own` wrongly on resume); `"skip the dance"` sets `w.finale.t = w.finale.len`; clicking the card flips it and queues a knuckle sound.
- **Evidence:** `traced` (`tree/play/src/main.js:60,65,69,71,74-79,91`, `tree/play/src/book.js:16,18`, `tree/play/src/style.css:35-37`).
- **Smallest fix:** Toggle `$('desk').inert = !p.hidden;` inside `pause()` (`main.js:125`), and add `if (!$('pause').hidden) return;` in `act()`, `look()`, `early()`, `turnCard()`, and `skip()`.

#### B2. `pause()`'s `if (fell) B.floor(false)` and unguarded `keyup` undo `drop(B)`'s `B.auto` and marked-`Lean` guards
- **How to see it in the game:**
  1. `?from=steps`, reach `ambrose-down` (`Lean`), hold `Down`/`S`, press `M`, press `Esc` (or press `M`, press `Esc`, then press and release `Down`/`S` while paused).
  2. `?from=tram`, reach `tram-hands` (`Fingers`), hold `Down`/`S`, press `M`, press `Esc` (or press `M`, press `Esc`, tap `Down`/`S` while paused).
  3. `?from=steps`, reach `laying-out` (`Count`), finish phrase 1, hold `Down`/`S` for phrase 2, press `M`, press `Esc`.
  4. Anywhere outside a bout, press `Up`/`Down`, press `Esc` within 240 ms, release `Up`/`Down` while paused.
- **What the player sees or hears:** `drop(B)` (`bout.js:75-76`) skips `B.auto` and keeps a marked `Lean` (`B.p >= 1`) going, but the very next statement in `pause()` (`main.js:125`) calls `if (fell) B.floor(false, performance.now())`, and `keyup` (`main.js:111`) runs without checking `!$('pause').hidden`:
  1. On `Lean`, `B.held` is cleared to `false` at `B.p = 1.0 < 1.05`, stalling the marked lean so it never finishes.
  2. On `Fingers`, `Fingers.up()` sets `B.start = null` while `B.auto` is active, immediately cutting short Berit's 5-count finger walk (`c - null >= 5` is true when `c >= 5`) or freezing her fingers until `c = 5`.
  3. On `Count` (steps), `Count.mark()` leaves `byDown = true`, so `B.floor(false)` calls `Count.up()` -> `B.start = null` -> `Count.auto` skips the 7-step walk and ends as a 4-step walk with no pair set.
  4. Releasing `Up`/`Down` within 240 ms while paused queues `w.walkTo(...)` so she walks in depth on unpause with no key held.
- **Evidence:** `run` (against `tree/play/src/bout.js` and `tree/play/src/company.js`) and `traced` (`tree/play/src/main.js:111,125`):
  - `3.1 Lean (Down + M + Esc): after drop(B) held= true after if(fell) B.floor(false) held= false finished after 0.5s= false`
  - `3.2 Fingers (Down + M + Esc): start after drop= 6 after if(fell) floor(false)= null B.over after 1 frame (expected undefined until c=11)= done B.copy= { n: 5, from: 6, end: 12.5 }`
  - `3.F Count steps (Down + M + Esc): after Esc + 1 frame: B.phrase= walk B.seq= [] B.start= 8; after 4 counts: B.over= marked B.seq= [ 4 ] B.steps= 4 settled= []`
- **Smallest fix:** In `main.js:125`, only call `B.floor(false, performance.now())` when `!B.auto && B.data.kind === 'count' && B.data.second !== 'down'` (shop kneeling is the only case where `Down` acts without setting `B.holding`), and add `if (!$('pause').hidden) return;` to `keyup` (`main.js:111`).

#### B3. `Esc` resume interrupted by another `Esc` (or tab-return resume interrupted by `Esc`) re-opens `rig.gate` and ticks while paused
- **How to see it in the game:** (a) Press `Esc` to pause, wait > 50 ms so `ctx` suspends, then press `Esc` twice quickly (second `Esc` before `ctx.resume()` resolves, ~5–30 ms — or three quick `Esc`s); or (b) return from a hidden tab and press `Esc` immediately while `onVisibility()`'s `await ctx.resume()` is in flight.
- **What the player sees or hears:** Neither `score.resume()` (`score.js:1461`) nor `onVisibility()` (`score.js:1367-1368`) checks `token === pauseToken` / `s.paused` after `await ctx.resume()`. When the earlier `ctx.resume()` resolves, it calls `eng.unpause()` (`glide(rig.gate.gain, 1, now + .02, .1)`) or `glide(rig.gate.gain, 1, now + .02, .25)` and `eng.tick()` *after* the later `pause()` has set `s.paused = true` and `glide(gate.gain, 0, now, .012)`. The gate ramps back up to `1` while paused (audible blip/swell before the 50 ms `ctx.suspend()` cuts it, and if `ctx.resume()` took > 50 ms, `ctx` ends suspended with `gate.gain` targeted to `1`).
- **Evidence:** `run` (against `tree/score/score.js` with 30–80 ms `ctx.resume()`):
  - `3A (Esc#2 30ms resume interrupted by Esc#3 pause at +10ms): gate.gain ops: [..., { op: 'target', v: 0, t: 1.05, tau: 0.012 }, { op: 'cancel', t: 1.07 }, { op: 'target', v: 1, t: 1.07, tau: 0.1 }]; final ctx.state= suspended s.paused= true`
  - `3B (onVisibility 40ms resume interrupted by Esc pause at +10ms): gate.gain ops: [..., { op: 'target', v: 0, t: 1.42, tau: 0.012 }, { op: 'cancel', t: 1.44 }, { op: 'target', v: 1, t: 1.44, tau: 0.25 }]; final ctx.state= suspended s.paused= true`
- **Smallest fix:** In `score.js:1461`, capture `const token = ++pauseToken;` and after `await ctx.resume();` check `if (disposed || token !== pauseToken || s.paused) return;`. In `score.js:1367`, after `await ctx.resume();` check `if (disposed || token !== visToken || s.paused) return;`.

#### B4. Pressing `Esc` and switching tabs within 50 ms lets the music drift ~1.25 counts while paused (and pausing within 50 ms of a `bar: true` entry mutes its downbeat)
- **How to see it in the game:** During the shop tape, steps count, tram hands, or final dance (or its bar wait), press `Esc` and immediately Cmd-Tab / switch to another tab (< 50 ms later); wait 2 s, switch back, and press `Esc`. Separately, pause within 50 ms before the bar of `laying-out-certain` or `laying-out-remade`.
- **What the player sees or hears:** `score.pause({ now: true })` (`score.js:1457-1458`) waits `setTimeout(..., 50)` before calling `ctx.suspend()`, and `onVisibility()` (`score.js:1358`) returns early whenever `s.paused === true`. Once the tab is hidden, browsers throttle `setTimeout(50)` to ~1 s (`guessing` exact browser throttle duration, though standard 1 Hz background throttling is well-known), so `ctx.currentTime` keeps advancing silently with `gate = 0` for ~1 s (~1.25 counts) while paused. On return, the music has jumped ahead ~1.25 counts (in the final dance, the dancers sprint at 1.5× for ~2 s to catch up; if paused within ~1 s of a `bar: true` entry, the dance music begins silently while paused). Even on a visible tab, pausing 30 ms before `L1.t0 = 8.86` lets `ctx.currentTime` cross `8.86` to `8.88` with `gate` closing, so `L1`'s step-0 downbeat fires muted before suspend.
- **Evidence:** `run` (against `tree/score/score.js`):
  - `TEST 4 (Esc then tab-hide, 1s timer throttle): cAtPause= 5 ctxAtSuspend= 5.06 cAfterResume= 6.3 driftCounts= 1.3`
  - `TEST 5 (Pause at t=8.83, 30ms before L1.t0=8.86): suspended at ctx.currentTime= 8.88 L1 notes already fired before suspend: [ [ 0, 8.864 ], [ 0, 8.86 ], [ 0, 8.861 ], [ 2, 9.266 ] ]`
- **Smallest fix:** In `onVisibility()` (`score.js:1358`), if `hidden() && s.paused && ctx.state === 'running'`, call `ctx.suspend()` immediately instead of returning early (gate is already ramping to 0). Optionally shorten `now: true` fade/delay to `tau = .005`, `until = ctx.currentTime + .025`.

#### B5. First frames after going on: `score.clock()` is non-null while `ctx` is still suspended, and short (< 250 ms) pauses jump forward then backward
- **How to see it in the game:** Press `Esc` to pause, wait ~150 ms (after the 50 ms suspend, under 250 ms), press `Esc` again, and read `score.clock()`, `sound.place()`, and `sound.counts()` on the first frames.
- **What the player sees or hears:**
  1. `score.resume()` (`score.js:1461`) sets `s.paused = false` synchronously *before* `await ctx.resume()`, so on Frame 1 (while `ctx.state === 'suspended'`), `score.clock()` returns a non-null active clock while `sound.place()` returns `null` and `sound.counts()` returns frozen `heard` (`sound.js:13,26`).
  2. In `eng.heard()` (`score.js:1119-1120`), any pause shorter than `0.25 s` passes `Math.abs(s.contextTime + (perf - s.performanceTime) / 1000 - guess.c) < .25`, so `heard()` trusts the pre-pause `getOutputTimestamp()` and extrapolates forward across the suspended interval! Until the audio hardware emits a fresh output timestamp after `ctx.resume()`, `score.clock()`, `sound.place()`, and `sound.counts()` jump forward by up to `+0.25 s` (`+0.31` counts) and then snap back.
  3. Also, `sound.resume()` (`sound.js:17`) does not clear `lost`, so if `lost` was stamped on a suspended frame right before `Esc` (e.g. returning from a hidden tab) and paused > 1.5 s, Frame 1 after resume immediately falls through to `own` (`traced`).
- **Evidence:** `run` (against `tree/score/score.js` + `sound.js` logic):
  - `long pause (4s): before= 5; Frame 1 (ctx suspended): clock!=null? true clock.sinceCue/2= 5.0625 place= null counts= 5; Frame 2 (ctx running): place.since= 5.0687 counts= 5.0687`
  - `short pause (~150ms): before= 5; Frame 1 (ctx suspended): clock.sinceCue/2= 5.2625 place= null counts= 5; Frame 2 (ctx running, stale ts): clock=place=counts= 5.2937; Frame 3 (fresh ts): counts= 5.0812`
- **Smallest fix:** In `score.js:1461`, move `s.paused = false` after `await ctx.resume()` (or check `ctx.state === 'running'` in `clock()`); record `resumedAt = performance.now()` on resume and ignore `getOutputTimestamp()` while `s.performanceTime < resumedAt`; reset `lost = null` in `sound.js:17`.

#### B6. Smaller pause-mend cracks: shop round-1 mid-walk keeps `B.join = true`; pausing while the hands answer on the tram erases the verdict; scheduled footsteps/knuckles survive `drop(B)`
- **How to see it in the game:**
  1. `?from=shop`, walk to the running tape, hold `Space` past the bar for 3 steps (`c = 25`), press `Esc`, resume, and hold `Space` at `c = 26`.
  2. `?from=tram`, complete round 1 (5 counts) so `"Five. Good. 1 of 2."` (or a miss `"That was four. Try for five."`, or round 2 `"Six. Good. That is it."`) shows while the child's fingers answer, press `Esc`, then press `Esc` again.
  3. On shop, steps, or tram, press `Esc` during a hold just after a step/knuckle has been scheduled (`ahead()` = `40 ms + latency()`, i.e. `60–290 ms` before the beat), wait 4 s, and press `Esc` to resume.
- **What the player sees or hears:**
  1. Because only `Count.up()` (`bout.js:42`) clears `B.join` and `drop(B)` (`bout.js:76`) does not, pausing mid-walk on round 1 forces a brand-new countdown (`"The tape comes round in seven."`, waiting until `c = 33`), whereas pausing mid-walk on round 2 or 3 resumes on the next count (`c = 26`).
  2. `main.js:125` runs `if (tally) tally.B = null;` even when `!B.holding` (no hold was dropped), wiping the verdict of the round the child is currently answering down to `"1 of 2."` or `""` (same on shop/steps if paused right after a round). The child's finger animation (`B.copy`) itself pauses and resumes cleanly.
  3. `drop(B)` cancels the hold, but any footstep or knuckle already scheduled into Web Audio ahead of `ctx.currentTime + 0.05` is frozen by `ctx.suspend()` and then sounds out of nowhere right after unpausing while Berit is back at rest (same root cause as Fault 11, now hit on `Esc` whenever `ahead() > 50 ms`).
- **Evidence:** `run` + `traced`:
  - `3.4 Shop Count (Esc mid-walk on round 1): stepsBeforeEsc= 3 B.join after drop= true next B.start at c=26= 33`
  - `3E Scheduled footstep surviving Esc + drop(B): foot scheduled at audio t= 1.2 suspended at= 1.05 still in future on resume? true`
  - Verdict erase: `traced` (`tree/play/src/main.js:125,145`).
- **Smallest fix:** (1) In `bout.js:76`, clear `B.join = false` when `B.start != null && (B.now() ?? 0) >= B.start`; (2) in `main.js:125`, only set `tally.B = null` when `B.holding && !B.auto && !B.over`; (3) cancel the last scheduled `note` handle in `drop(B)` (with Fault 11's fix).

---

### Mend 2 — The final dance (`danceStage()` in `company.js`)

#### B7. Pressing `M` (`skip()`) during the bar wait of `restore` or `remake` hangs the game for up to 10 seconds
- **How to see it in the game:** `?from=stage&as=restore` (or `&as=remake`), finish placing pairs and advance to line 692 (`restore`) or line 700 (`remake`), wait 0.6 s (just past the 0.5 s cut, while waiting for the bar of `learn-laying-out`), and press `M` or click `"skip the dance"`.
- **What the player sees or hears:** `skip()` (`main.js:78`) sets `F.t = F.len`. On the next frame (`company.js:139`), `if (F.t >= F.len) F.over = 1;` forces `m = null` (so `mus = null`). The broadened wait condition on `company.js:149` (`if (F.mine && !F.with && !(mus != null && m.started))`) now stays `true` — even after the bar arrives, because `F.over` keeps `m = null` — and zeroes `dt`. Thus `F.t` stays equal to `F.len`, `F.t > F.len` (`company.js:151`) stays `false`, `F.end` stays unset, and `watching()` (`main.js:68`) blocks `Space`/clicking. The dancers snap to their final pose while the music keeps playing, `"skip the dance [M]"` stays stuck in the footer, and the player cannot advance for the entire remaining `10 - F.T` seconds (up to **10 s**). (Before the mend, `mus != null && !m.started && !F.with` became `false` when `F.over` forced `m = null`, so `F.end` flipped on the next frame.)
- **Evidence:** `run` (against `Company.danceStage` in `tree/play/src/company.js`):
  - `2.2 Attack D2 (M pressed at F.T=1.0 during bar wait, even with bar arriving at +1s): F.end finally set after 9 seconds! (expected 0.05s)`
- **Smallest fix:** Guard the wait on `company.js:149` with `!F.over` (`if (!F.over && F.mine && !F.with && ...)`), and change `F.t > F.len` on `company.js:151` to `F.t >= F.len`.

#### B8. Taking music off (or changing cue) during the bar wait freezes the dancers for up to 10 seconds
- **How to see it in the game:** During the bar wait before `restore` or `remake` (`F.mine === true, !F.with`), take the music off (`MARKING.sound.cue('off')`) or ask for another cue.
- **What the player sees or hears:** Because `company.js:149` no longer checks whether `this.sound.now().id === its`, removing or replacing the cue leaves `F.mine === true`, `!F.with`, and `mus === null`, freezing the dancers in silence for the entire remaining `10 - F.T` seconds instead of starting the dance immediately.
- **Evidence:** `run` (against `Company.danceStage` in `tree/play/src/company.js`):
  - `2.3 Attack D1 (sound.cue("off") at F.T=1.0 during bar wait): dancers frozen for 9 seconds before moving!`
- **Smallest fix:** In `company.js:149`, check `this.sound.now().id === its`: `if (!F.over && F.mine && !F.with && !(mus != null && m.started)) { if (this.sound.now().id === its && F.T < 10) dt = 0; else F.mine = false; }`.

#### B9. Web Audio unavailable (`sound.score === null`) triggers a 10 s `shut` freeze; a stalled cue after `shut` freezes for up to ~20 s
- **How to see it in the game:** (a) Run in an environment where `createScore` fails (`sound.score === null`) and reach `restore`/`remake`; (b) reopen in `restore`/`remake`, wait 9.5 s with no input (`shut`), then unlock audio into a cue whose `started` never flips `true`.
- **What the player sees or hears:**
  - (a) `sound.cue(its)` (`sound.js:19`) sets `cueing = its` even when `score === null`, so `shut` (`company.js:139`) is `true` and freezes the dancers for 10 full seconds even though no key can ever start sound.
  - (b) On `company.js:149`, when `m` arrives after up to 10 s of `shut` wait, `F.T = 0` grants a second full 10-second wait, allowing up to ~20 s frozen if `m.started` stalls. (Note: no state in `danceStage()` can freeze the dancers forever while unpaused, since `F.T` always advances on un-zeroed `dt` and resets at most once.)
- **Evidence:** `run` (against `Company.danceStage` in `tree/play/src/company.js`):
  - `2.4 Attack D3a (sound.score===null / audio unavailable): dancers frozen for 10 seconds!`
  - `2.5 Attack D3b (9.5s shut wait + cue never starts): total frozen time= 19.55 seconds!`
- **Smallest fix:** Add `&& !!this.sound.score` to `shut` (`company.js:139`), and only reset `F.T = 0` if `!shut` (a reopened cue starts from silence in 0.5 s, so it never needs another 10 s bar wait — e.g. `F.T = Math.min(F.T, 8.5)`).

*(Checked and clean in Mend 2: `leave` ending (`laying-out-left`, `# music: off`) does not wait — `run`: `2.6 Attack D4 (leave ending): F.t after frame 1= 0.05`. Reopening and pressing a key within 10 s or 10–13.9 s syncs cleanly — `run`: `keyAt=3s` diff `-0.000`, `keyAt=12s` diff `-0.000`; after ~13.9 s `|d| >= 3.6`, dance runs alone per spec — `run`: `keyAt=14s` diff `4.750`.)*

---

### Mend 3 — Renderer's read-back (`tree/src/figure.js`)

#### B10. Variable-size `gl.bufferData` every drawing differs from `before/readback-test.html` and risks allocation churn / stalls on non-M2 drivers
- **How to see it in the game:** Any animated scene with drawn figures, especially `weighhouse-stage` (up to 6 `Chalk` line figures + Berit + Ambrose animating at 12.5–25 Hz) on Windows Chrome/Edge (ANGLE D3D11), Firefox, or Safari.
- **What the player sees or hears:** `figure.js:785` calls `gl.bufferData(gl.PIXEL_PACK_BUFFER, h.rect[2] * h.rect[3] * 4, gl.STREAM_READ)` with a byte count that changes on almost every drawing as the tight bounding box shifts by a pixel or two. By contrast, `before/readback-test.html:11` only measured **constant-size** orphaning (`W * H * 4`), and its `pingpong` path (line 10) was never included in the test matrix `V` (line 22).
  - *Memory leak*: unlikely to leak unboundedly (`traced`), because `!S.pending` ensures the prior fence has signaled and `getBufferSubData` has finished before the next `bufferData`, so at most one store per figure is in flight (`guessing` regarding driver-side GC pacing).
  - *Stalls / churn* (`guessing`, not measured on real GPUs here): exact-size staging-buffer caches (notably ANGLE D3D11 `CreateBuffer` for `D3D11_USAGE_STAGING`, Firefox WebGL/Mesa, and WebKit Metal `newBufferWithLength` outside size buckets) miss when every frame requests a slightly different byte length, causing frequent GPU buffer creation/destruction and possible frame hiccups on Windows/Intel/Firefox even though M2 Metal measured 0.85 ms.
- **Evidence:** `run` (against `tree/src/figure.js` with mock WebGL2):
  - `Scenario A (varying rect sizes): ['pbo.bufferData', 65, 112104, 54] -> ['pbo.bufferData', 65, 113488, 54]`
  - `traced` (`before/readback-test.html:10-12,22`).
- **Smallest fix:** Orphan with a constant size (`T.gw * GH * 4`, matching what `readback-test.html` actually tested) or round up to e.g. 64 KB buckets, and benchmark `pingpong` and `STREAM_COPY` on Windows Chrome, Firefox, and Safari.

#### B11. Minor `figure.js` readback edge cases: `WAIT_FAILED` sync leak, `0×H` canvas `NaN` rect, and `own === false` context restore
- **How to see it in the game:**
  - (a) Any `gl.WAIT_FAILED` return from `clientWaitSync` on a non-lost context (`figure.js:779`).
  - (b) Shrinking the browser window below 8 device pixels wide while `Chalk` is on stage (`company.js:49`: `Math.round(W * d / 16) * 16 === 0`), or any `NaN` joint reaching `sit()`.
  - (c) External callers passing an existing `WebGL2RenderingContext` (`own === false`) and experiencing context loss/restore (`figure.js:797`; not hit by the game, where `Drawn` and `Chalk` pass `<canvas>`).
- **What the player sees or hears:**
  - (a) `figure.js:779` sets `S.pending = null` without calling `gl.deleteSync(S.pending.fence)`, leaking the sync object.
  - (b) When `canvas.width === 0` (`cam.aspect === 0`) and `x0 === 0` (or `NaN` joint), `sit()` produces `rect = [NaN, ..., NaN, ...]` (`bytes = NaN`), which WebIDL coerces to `0` (or throws) — passing `length = 0` to `getBufferSubData` tells WebGL2 to copy to the end of `set.px` (`> buffer size` -> `GL_INVALID_VALUE`).
  - (c) When `own === false`, `webglcontextlost`/`webglcontextrestored` are never attached, leaving stale `S.pending` and dead GL objects after restore.
- **Evidence:** `run` (against `tree/src/figure.js` with mock WebGL2):
  - `TEST 4.1: aspect=0 & x0=0 (0xH canvas): rect=[null,218,null,4] bytes=NaN; NaN x0: bytes=NaN`
  - `Scenario C2 (WAIT_FAILED with non-null fence): undeletedSyncs= [ 66, 67 ]`
  - `Scenario C3 (own=false, context restored): listeners attached= 0 stale S.pending still present= true`
- **Smallest fix:** (a) In `figure.js:779`, call `if (S.pending.fence) gl.deleteSync(S.pending.fence);` before `S.pending = null`; (b) guard `if (w < 1 || h < 1) return stats;` in `render()` and use `Math.max(16, ...)` in `Chalk.draw` (`company.js:49`); (c) attach context listeners on `canvas` whenever `canvas` is present, not only when `own`.

*(Checked and clean in Mend 3:
- **Zero-area rectangle:** For all finite poses on a non-zero canvas (`T.gw >= 2`, `GH >= 440`), `sit()` (`figure.js:741`) clamps `X0 ∈ [0, T.gw-1]`, `X1 ∈ [X0+1, T.gw]`, `Y0 ∈ [0, GH-1]`, `Y1 ∈ [Y0+1, GH]`, so `r[2] >= 1` and `r[3] >= 1` (`>= 4` bytes) even off-screen or inverted — `run`: `far-left offscreen: rect=[0,0,1,1] bytes=4`, `inverted: rect=[527,439,1,1] bytes=4`.
- **Resize between `readPixels` and read-back:** `render()` calls `size()` first (`figure.js:774`), which runs `drop(f)` (deleting `fence` and `S.pb`) and `figs.clear()` on any change to `w`, `h`, or `GH`, so the pending read is dropped cleanly and `set.px` is never overrun — `run`: `Scenario B: deleteSync, deleteBuffer, sync.readPixels, undeleted syncs: 0`.
- **Normal context loss/restore (`own === true`):** `lost = true` short-circuits `render()`, and `webglcontextrestored` clears `figs` and rebuilds cleanly — `run`: `Scenario C1: recovered ok, figures count= 1`.)*

---

## C. Anything Else in `changes.patch`

Every other hunk in `changes.patch` was read (`traced`) and nothing else is plainly wrong:
- `tree/play/src/book.js:23` (`card?.isConnected`): cleanly fixes Fault 17.
- `tree/play/src/saved.js:11,18` and `tree/play/src/main.js:64` (tram `part` saved and kept across `offer()`): cleanly restores the selected body part on reload (both at the choices and while reading the chosen part's lines).
- `tree/play/src/main.js:17,20,82` (`drawClose`): `loadArt()` invokes its callback asynchronously via `img.onload`/`onerror` (`art.js:14`), so `let drawClose` has no TDZ risk, and `g.clearRect(0, 0, 220, 95)` matches the `g.scale(2, 2)` 440×190 closing canvas.
- `tree/play/src/main.js:149` (`&& B.join`): properly stops `"The tape comes round"` from appearing on the tram (Fault 15's two issues remain).
- `tree/play/src/world.js:25` (`size()` tram `this.Z`): matches `company.js:108` (`seat()`).
- `tree/play/src/world.js:45` (`|| this.drape`) and `tree/play/src/company.js:124` (`atWing()` clearing `said`/`next`): cleanly silences barks behind the curtain.
- `tree/play/src/handling.js:130` (`index-card` ink outline) and `tree/play/src/style.css:40` (`#close:focus` / `:focus-visible`): valid options (`draw.js:19-27`, hex `look.ink`) and valid CSS.

---

## What I Could Not Judge

- **Missing sample data (`tree/score/samples/chapter1.js`):** Not present in `tree/`, so I could not check whether every recording entry with `gain` supplies a numeric `at` (Fault 26 reachability in ch. 1).
- **Real WebGL2 driver behaviour across browsers/GPUs:** I could not run `tree/src/figure.js` or `before/readback-test.html` in Chrome (Windows D3D11 / macOS Metal / Linux Vulkan), Firefox, or Safari, so the allocation-churn / stall assessment for variable-size `gl.bufferData(..., STREAM_READ)` (B10) and driver GC behaviour are informed estimates rather than measured timings.
- **Real Web Audio timing and acoustics:** Exact `ctx.resume()` / `ctx.suspend()` latencies, exact `ctx.getOutputTimestamp()` refresh lag after short pauses (B5), background-tab `setTimeout(50)` throttling per browser (B4), and audible pop/click loudness during rapid `Esc` races (B3) or muted bar downbeats (B4) were simulated in Node, not heard on hardware.
- **Visual appearance:** The drawn ink border on `index-card` (`handling.js:130`), `#close:focus-visible` outline (`style.css:40`), closing-card redraw timing (`drawClose`), and tram resize zoom (`world.js:25`) were traced in code, not rendered in a browser.
