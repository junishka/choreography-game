# Review of `dance.patch`, `coming-from-the-other-author.patch`, and `settle.patch`

No `//` comment in `dance.patch` swallows code on a single-line function (`node --check` passes on all patched JS files and `settle.py` compiles cleanly).

Findings are ordered by player impact (worst first), followed by the exact numerical walkthrough for **A.1–A.11**, the **`coming-from-the-other-author.patch`** analysis, **B (`Place` & `rowWide`)**, **C (`settle.patch`)**, one-line confirmations of what is right, and what was not checked.

---

## Findings (worst first)

### 1. `danceStage()` + upcoming `bar: true`: stage freezes motionless for up to 8.4 s (mean ~4.0 s) at the start of `restore` and `remake` — **certain**

- **Functions**: `Company.danceStage(dt)` in `tree/play/src/company.js` (line 141) and `Engine.startCue()` in `coming-from-the-other-author.patch` (`score/score.js`, lines 62, 70).
- **Fragment**:
  ```js
  // company.js:141
  const mus = F.mine && m ? m.count - F.m0 : null;
  if (mus != null && !m.started && !F.with && F.T < 10) dt = 0;
  ```
- **What goes wrong**: Today `laying-out-certain` / `laying-out-remade` wait up to `2.06 s` (the next five of `learn-laying-out`), so after `startFinale()`'s `0.5 s` cut the hold at `F.t = 0` (`F.c = -1.0`) is `0–1.56 s` — brief and natural. Once `coming-from-the-other-author.patch` adds `bar: true` (`Math.ceil(pos / 44) * 44`), the cue waits up to `8.86 s` (`8.36 s + outputLatency` after the `0.5 s` cut). Because `8.4 s < 10`, `F.T < 10` does **not** time out early; instead, `F.t` stays frozen at `0` (`F.c = -1.0`) for up to **8.4 seconds** while `F.paint` dims the stage in `0.8 s`, `"There is nothing to press. Watch."` appears, `watching()` blocks Space, and every dancer stands completely rigid while `learn-laying-out` finishes its eleven.
- **How a player meets it**: Every playthrough of `restore` or `remake` with audio running once `coming-from-the-other-author.patch` merges (mean freeze ~`4.0 s`, half of runs > `4 s`, up to `8.4 s`). Players will think the game froze or press `M` to skip.
- **Smallest change**: Don't freeze the stage motionless for a full eleven — either omit `bar: true` (or cue with `{ now: true }` on finale lines), or let the dance start on the current five / have dancers take their marks during the bar wait rather than holding `dt = 0` for 8+ seconds. (Separately, see the `coming-from-the-other-author.patch` note below about `sound.counts()` vs `place()` if finale footsteps ever use `foot(..., on)`.)

---

### 2. `danceStage()`: `restore` and `remake` start ~1.4 counts late and chase at 1.5× speed whenever the new cue starts early inside the 0.5 s cut (`mus >= 0.4` on frame 1) — **certain**

- **Functions**: `Company.danceStage(dt)` (`tree/play/src/company.js`, line 142) and `Company.startFinale()` (`company.js`, line 131).
- **Fragment**:
  ```js
  // company.js:142
  if (mus != null && m.started) {
    const d = (mus + 1) * .8 - F.t;
    if (!F.with && F.t < .05 && mus < .4 || d > 2.6) F.t += d;
    else if (d > -2.6) F.t += Math.max(-dt * .5, Math.min(dt * .5, d));
    F.with = 1;
  }
  ```
- **What goes wrong**: `startFinale()` sets `this.cut(..., .5)`, so `world.update()` returns early for `0.50 s` (`0.625` counts) before `danceStage()` ever runs its first frame. Whenever `laying-out-certain` or `laying-out-remade` begins `0.06–0.14 s` after `show()` (at `40 ms` output latency; `0.06–0.17 s` at `10 ms` latency; wider if a slow frame extends the cut), on frame 1 `m.started` is already `true` and `mus` is `0.40–0.55` counts (`>= 0.4`). The initial snap fails because of `mus < .4` (and `d ≈ 1.15–1.20 s <= 2.6`). `F.with` locks to `1`, `F.t` sits at `0.025 s` (`F.c = -0.97`), and the dancers stand motionless while the music plays counts `0.5..1.15`, then walk/pass at `1.5×` speed for `~2.3 s` — not catching the music until count **`3.3`** of Ambrose's 7-step walk.
- **How a player meets it**: Roughly **4–6%** of `restore`/`remake` runs right now (whenever `learn-laying-out`'s five had `0.06–0.18 s` left when Space was pressed on line 672, or whenever a slow frame delays the cut), and ~1.5% once `bar: true` lands.
- **Smallest change**: Raise `mus < .4` to `mus < 1.2` (or drop `mus < .4` altogether — `F.mine` already requires `m.since * .8 < F.T + 1.5`, and `F.t < .05` only holds on frame 1–2 before movement starts).

---

### 3. `danceStage()` + `Engine.pause()`: `d > 2.6` jump breaks `restore`'s dancer positions/pairs — and can trigger from a single `Esc` pause because `HORIZON = 0.75 s` lets `holdAt` jump up to 3.44 counts (`2.75 s + L`) — **certain**

- **Functions**: `Company.danceStage(dt)` (`tree/play/src/company.js`, lines 142, 145–148) and `Engine.pause()` (`tree/score/score.js`, line 1170).
- **Fragment**:
  ```js
  // score.js:1170
  for (const x of this.layers) {
    x.holdAt = Math.min(x.holdAt, Math.ceil(Math.max(x.next, this.pulseAt(x, t)) / 10) * 10);
  }
  // company.js:142
  if (!F.with && F.t < .05 && mus < .4 || d > 2.6) F.t += d;
  ```
- **What goes wrong**: Two coupled issues:
  1. The comment in `danceStage()` assumes a pause advances the music by at most one five (`2.5` counts / `2.0 s`). In fact, `Engine.tick()` schedules `HORIZON = 0.75 s` (`3.75` steps) ahead into `l.next`. Whenever `Esc` is pressed with `P_ctx % 10 > 6.25` (~37.5% of the time; e.g., count `6.50`, `P_ctx = 26.2`, `l.next = 31`), `Math.ceil(l.next / 10) * 10` pushes `holdAt` to the **following** five (`40` instead of `30`), up to **`13.75` steps = `3.44` counts (`2.75 s`) + `outputLatency`** ahead of where the dance paused!
     - If the player unpauses after `2.61–2.65 s` (just before `timeAt(holdAt) - 0.1`, so `unpause()` skips the `0.15 s` pre-roll), `m.started` is already `true` and `d = 2.61..2.65 s > 2.6`, **jumping `F.t` instantly by ~`3.3` counts**.
     - Even on a `5 s` pause (where `F.t` advances `0.15 + L` during the unpause pre-roll), `d` on the first started frame is `(2.75 + L) - (0.15 + L) = 2.60 s` — only ~`2 ms` below `2.6`! Any small pre-existing lag (e.g., pausing a second time during the `5.1 s` catch-up, or `15 ms` of frame/timestamp jitter) crosses `2.6` and jumps.
  2. Whenever `d > 2.6` jumps `F.t` in `restore` (from `Esc` above, or from a 10 s hidden tab where `AudioContext` kept running), `restore` drives dancers by velocity only while `0 < c < 7` / `0 < k < 7` and triggers `putDown` only while `c <= 14.5` (Berit) or `c < 19` (Ambrose). Jumping across those windows causes Ambrose to drop his pair short of his mark, Berit's pair to vanish without ever being placed (`c > 14.5`), and chalk dancers first spawned at `o.x - 7 * F.step` with `k > 7` to kneel and drop their pairs **2.1 m to the left of their crosses**.
- **How a player meets it**: Pressing `Esc` during `restore` when the current five is ~65% through (especially resuming around `2.6 s` or pausing twice), or switching away for `10 s` if the browser keeps `AudioContext` running while throttling `rAF`.
- **Smallest change**: Raise the jump threshold in `danceStage()` from `2.6` to `3.6` (`4.5` counts, safely above `2.75 s + latency` so `Esc` never triggers a jump). For genuine large jumps (`d > 3.6` after a hidden tab) in `restore`, either snap `A.x`, `b.x`, and `q.x` to their target `c`/`k` positions and flush skipped `putDown`s, or catch up without jumping over walk/set-down windows.

---

### 4. `danceStage()`: `F.mine` timing heuristic can misfire both ways — `true` in `leave` (after `Esc` or late unlock) and `false` in `restore`/`remake` (after a slow cut or `Esc` during the 0.5 s cut) — **certain**

- **Functions**: `Company.danceStage(dt)` (`tree/play/src/company.js`, line 141), `Engine.unpause()` (`tree/score/score.js`, line 1175), `World.update()` (`tree/play/src/world.js`, line 61).
- **Fragment**:
  ```js
  // company.js:141
  if (F.mine == null && (m || F.T > .3)) {
    F.mine = !!m && m.since * .8 < F.T + 1.5;
    if (F.mine) F.m0 = m.count - m.since;
  }
  ```
- **What goes wrong**:
  1. **Wrongly `true` in `leave`**: Fast `M` + fast reading alone takes `>= 4.3 s` (safe). **However**, `Engine.unpause()` resets `l.p0 = l.holdAt` (`m.since = 0`). If a player pauses with `Esc` (`>= ~2 s`) on lines 664–672 (while `learn-laying-out` is still sounding) and advances into `leave` within ~`1.15 s` of resuming, `m.since * 0.8` on frame 1 of `danceStage` is `0.4–1.5 s < F.T + 1.5`, so **`F.mine` is set to `true`**. (The same happens if a player advances by clicking `#book` — which never calls `sound.unlock()` — and first presses Space on line 672, booting `learn-laying-out` right before `leave`.) `leave` then follows `learn-laying-out` at `1.5×` speed for up to `~4 s`, speeding up the ghost footsteps by 50% and finishing in `~14.8–15.6 s` instead of `16.8 s`.
  2. **Wrongly `false` in `restore` / `remake`**: Because `startFinale()` consumes `0.5 s` in `this.cut()` before `F.T` starts, and `main.js:143` clamps `dt <= 0.05`, a `>= 1.2 s` main-thread stall / low-fps crawl during the cut, or pressing `Esc` for ~`1.5 s` during the `0.5 s` cut (short enough not to reset `p0`), lets `laying-out-certain` reach `m.since * 0.8 > 1.55 s` while `F.T = 0.05 s`. Then `F.mine` locks to `false` and the entire dance runs detached from its music.
- **How a player meets it**: Pausing briefly on the lines between `Place` and `leave`, or hitting a GC/frame hitch or `Esc` during the `0.5 s` cut into `restore`/`remake`.
- **Smallest change**: Don't infer cue ownership from `m.since * .8 < F.T + 1.5`. Expose `cue: c.cue` in `sound.place()` and check `F.kind !== 'leave'` (or pass `!!t.music` from `show()` to `playDance()` / `startFinale()`), setting `F.cue = m.cue` once `m` appears so `danceStage()` follows only its own cue.

---

### 5. `Place.update()`: `this.here === this.at` drops the hold when Berit crosses the midpoint between Noor and Piet before letting go of Left/Right (plus stale `this.held` while walking away) — **certain**

- **Functions**: `Place.update(dt)` (`tree/play/src/company.js`, lines 76–77) and `hints()` (`tree/play/src/main.js`, line 120).
- **Fragment**:
  ```js
  // company.js:76
  if (this.held && dir && !this.came) this.held = false;
  else if (this.held && this.came && !dir) {
    this.came = false;
    if (this.here === this.at) { w.walkTo(this.x, this.z); b.face = 0; }
    else this.held = false;
  }
  ```
- **What goes wrong**:
  1. Noor (`x = 5.850`) and Piet (`x = 6.295`) are `0.445 m` apart and share one placement (`want.who = ['noor', 'piet']`, target `this.x = 6.073`, `this.z = 1.407`). Walking right onto Noor (`this.at = 'noor'`), pressing Space while Right is still held (`this.came = true`), and releasing Right `0.15 s` later at `x = 6.12` (5 cm from `this.x`) flips `this.here` from `'noor'` to `'piet'`. Because `'piet' !== 'noor'`, `Place.update()` drops `this.held = false` right on top of the pair's midpoint.
  2. While `this.came` is `true` and the player keeps holding Left/Right off the cross across the stage, `this.held` stays `true` until the arrow is released: line 77 (`this.good && this.held && mine`) keeps the previous dancer's chalk ghost lit at `alpha = 0.25` metres away, `hints()` (`!B.held`) hides `"hold space"` at other crosses she passes, and in `TUNE.pressMode = true` pressing Space again at a new cross while still holding the arrow calls `B.up(t)` (cancelling the stale hold) instead of starting the new cross.
- **How a player meets it**: Overlapping Right-release with Space-press on the Noor/Piet pair (very common, since the player aims for the midpoint between the two crosses), or pressing Space early while walking past a cross.
- **Smallest change**: Check `const on = this.here === this.at || this.good && this.want.who.includes(this.here);` every frame while `this.came`: if `!on`, drop `this.held = false` immediately; when `!dir && on`, clear `this.came = false` and call `w.walkTo(this.x, this.z); b.face = 0;`. Also add `&& !this.came` to `this.good && this.held && mine` on line 77.

---

### 6. `Place.floor()` + `blur`: holding `ArrowDown`/`S` on a cross and losing window focus (`blur`) walks Berit onto the cross and sets the pair down with no key held (rule violation) — **certain**

- **Functions**: `Place.floor()` (`tree/play/src/company.js`, line 75) and `keydown` / `blur` (`tree/play/src/main.js`, lines 98, 103).
- **Fragment**:
  ```js
  // main.js:98
  if (k === 'down' && w.bout && (w.bout.data.kind !== 'lean' || stage(w.bout))) w.bout.floor(true, e.timeStamp);
  // main.js:103
  addEventListener('blur', () => { w.keys = {}; const p = press; press = null; if (p?.bout) p.bout.up(performance.now()); });
  ```
- **What goes wrong**: `ArrowDown`/`S` is a second path into `Place.down()` (`Place.floor(true)`), and unlike Space/Enter/canvas-click it never sets `press`. If the window loses focus (`blur`) while `ArrowDown`/`S` is held (alone or with Left/Right), `blur` wipes `w.keys = {}` without calling `Place.up()` (`press` is `null`). If `ArrowDown` was held alone, `w.path` continues to the cross and sets the pair down; if `Right + ArrowDown` was held (`this.came = true`), wiping `w.keys = {}` actively flips `dir` to `false` and **initiates** `w.walkTo(this.x, this.z)` and places the pair with **no key held** — breaking the movement rule. (Also note `ArrowDown`/`S` ignores `TUNE.pressMode`.)
- **How a player meets it**: Using Down/S on the stage (as learned on the tide steps) and Alt-Tabbing or clicking outside the browser window.
- **Smallest change**: In `main.js:103`, also release `floor` on blur: `if (p?.bout) p.bout.up(performance.now()); else if (w.bout && !TUNE.pressMode) w.bout.floor(false, performance.now());`.

---

### 7. `start()` in `main.js` + `standOnTram()`: camera snap on tram reload is fixed, but `offer()` still overwrites `localStorage` with `seated: true` before `standOnTram()` runs — **certain**

- **Functions**: `Company.standOnTram(now, x)` (`tree/play/src/company.js`, line 105) and `start()` (`tree/play/src/main.js`, line 155).
- **Fragment**:
  ```js
  // main.js:155 (unchanged by dance.patch)
  offer();
  if (w.seated && !w.parts().length && choices.some(c => c.at && w.spot(c.at)))
    w.standOnTram(true, s.seated === false ? s.x : null);
  ```
- **What goes wrong**: `dance.patch` adds `this.cam = this.camAt();` inside `standOnTram(true, x)`, which fixes the camera pan on reload. However, the second half of previous Finding 6 was not patched: `offer()` runs *before* `standOnTram()`, so `save()` immediately overwrites `localStorage` with `seated: true, x: seat.x`, losing any saved aisle position `s.x` on a second reload (and flashing `← →` in `feet()` for `0.1 s` if saved at `tram-door`).
- **How a player meets it**: Reloading twice after standing up on the tram (or reloading once while standing at `tram-door`).
- **Smallest change**: Call `save(); feet();` immediately after `w.standOnTram(true, ...)` in `main.js:155` (or stand her up before `offer()` when `s.seated === false`).

---

### 8. `sound.js` `place()` + `danceStage()`: `count` resets to `0` on any `top: true` or `from: 0` cue (contrary to the comment), and such a cue arriving in the first 3.25 counts would drag `F.t` to half speed — **certain**

- **Functions**: `createSound().place()` (`tree/play/src/sound.js`, lines 10–13), `Engine.startCue()` (`tree/score/score.js`, lines 1034–1040), `Company.danceStage(dt)` (`tree/play/src/company.js`, line 142).
- **Fragment**:
  ```js
  // score.js:1034-1040
  if (from == null && cue.top) from = 0;
  let at = t, pulse = from != null ? Math.round(from * STEPS) : Math.ceil(this.position / 10) * 10;
  if (old) { ... if (from == null) pulse = next; }
  ```
- **What goes wrong**: `place()`'s comment says `count` goes on through a change of cue and through a pause. Through `unpause()` it **does** (`x.p0 = x.holdAt`), so `count - F.m0` stays continuous across `Esc`. Through a change of cue, however, **`startCue()` resets `l.p0 = 0` whenever the new cue has `top: true` or `from: 0`** (which applies to `laying-out-certain`, `laying-out-remade`, `learn-laying-out`, `short-count`, etc.). In Chapter 1 no cue can fire mid-finale because `watching()` blocks advancing (see A.7); if a future scene ever starts a `top: true` / `from: 0` cue mid-dance while `F.t < 3.4 s` (`F.c < 3.25`), `mus` drops to `0`, `d = 0.8 - F.t ∈ (-2.6, 0)` passes `d > -2.6`, and `danceStage()` drags `F.t` to **half speed** (`0.5 * dt`) for up to `5.2 s`. Past `F.c = 3.25`, `d <= -2.6` ignores it.
- **How a player meets it**: Not reachable in Chapter 1 without `MARKING.debugPull()`; latent trap for later chapters.
- **Smallest change**: Expose `cue: c.cue` in `place()`, save `F.cue = m.cue` when `F.mine` becomes `true`, and require `m.cue === F.cue` in `mus` (and clarify `sound.js`'s comment that `count` resets on `top: true` / `from` cues).

---

### 9. `settle.py` `by_hand()`: `assert` silently passes on an all-zero or all-one segment when `i0 <= 40` or `len(fl) - 1 - i1 <= 40` — **certain**

- **Function**: `by_hand(fl, start, table=None)` in `tree/tools/settle.py` (lines 49–53).
- **Fragment**:
  ```python
  while lo > 0 and fl[lo] < .999: lo -= 1
  while hi < len(fl) - 1 and fl[hi] > .001: hi += 1
  assert i0 - lo <= 40 and hi - i1 <= 40, f"the rule hands nothing back near frames {f0} to {f1}"
  ```
- **What goes wrong**: If `fl` is all zeros on a segment whose start is within 40 frames of `f0` (`i0 <= 40`), `lo` clamps at `0` with `fl[0] == 0 < .999`, `i0 - lo <= 40` passes, and `fl[0:i0] = 1` fabricates a floor-work block where none existed (and symmetrically at `hi == len(fl) - 1` on an all-one segment).
- **How a player meets it**: Offline tool only; no player impact unless a future edit puts a table entry within 40 frames of a segment boundary with no real hand-back.
- **Smallest change**: `assert fl[lo] >= .999 and fl[hi] <= .001 and i0 - lo <= 40 and hi - i1 <= 40, ...`.

---

## A. Exact numerical trace of `danceStage()` and `place()` (A.1–A.11)

All numbers below assume 60 fps (`dt = 1/60 ≈ 0.0167 s`), `outputLatency = 0.04 s` (`L`), `F.len = (len + 1) * 0.8` (`restore`: `22.4 s` / `27` counts; `remake`: `16.0 s` / `19` counts; `leave`: `16.8 s` / `20` counts), verified by standalone simulation of `score.js` + `sound.js` + `company.js`.

1. **`restore` (`learn-laying-out` playing, `laying-out-certain` cued on same line, starting `0.06–2.06 s` later)**:
   - `show()` cues `laying-out-certain` (`top: true` -> `l.p0 = 0`, `l.t0 = now + 0.06..2.06 s`) before `startFinale()` (`0.5 s` cut).
   - **~73% of runs (`l.t0 > now + 0.54 s`)**: On frame 1 (`0.5 s` after `show()`), `place()` returns `{ count: 0, since: 0, started: false }`. `F.mine = true`, `F.m0 = 0`. `dt = 0` holds `F.t = 0`, `F.c = -1.0` for `0.04–1.56 s` while `F.paint` ramps to `1`. At `t >= l.t0`, `m.started` flips `true`, `mus ≈ 0.01 < 0.4`, `F.t < 0.05` -> `F.t` snaps to `~0.81 s`, `F.c = ~0.01`, `F.with = 1`. Tracks music with `0.00` count lag; ends cleanly at `F.t > 22.4` (`F.c = 27.02`, `F.end = 1`) at `F.T ≈ 21.7–23.2 s`. **Nothing wrong.**
   - **~22% of runs (`now + 0.16 <= l.t0 <= now + 0.54 s`)**: On frame 1, `m.started` is already `true` with `mus ∈ (0, 0.40)`. `F.t` snaps immediately to `(mus + 1) * 0.8` (`0.80–1.12 s`, `F.c = 0.00..0.40`), in sync from frame 1; ends at `F.c = 27.02` (`F.T ≈ 21.3–21.7 s`). **Nothing wrong** (tiny 0–12 cm catch-up on Ambrose's first step).
   - **~4–6% of runs (`now + 0.06 <= l.t0 < now + 0.16 s`, Finding #2)**: On frame 1, `mus = 0.40..0.55 >= 0.4`! Snap is skipped; `F.t = 0.025 s`, `F.c = -0.97`, `F.with = 1`. Dancers stand still until music count `~1.15`, then chase at `1.5×` speed for `~2.3 s`, finally catching up at count **`3.3`**! **Player sees a ~1.4-count late start and sped-up first three steps.**
2. **`remake` (same setup, `laying-out-remade`, `F.len = 16.0 s` / `19` counts)**:
   - Identical clock behavior to `restore`: holds `F.t = 0, F.c = -1.0` (`F.pass = []`) for `0–1.56 s` then snaps to `F.t = 0.80, F.c = 0.00` (`at = -0.45`, matching `u = -0.5..0.45` cleanly) and finishes at `F.t > 16.0` (`F.c = 19.02`, `F.end = 1`) — except in the same **~4–6% `mus >= 0.4` window (Finding #2)** where it starts at `F.c = -0.97` (`1.4` counts late) and runs the first pass at `1.5×` speed until count `~3.3`.
3. **`leave` (no `# music:` tag, `learn-laying-out` still sounding)**:
   - In normal play, `learn-laying-out` has been running `>= 4.3 s` (even with instant `M` in `Place`) and typically `25–60+ s`. On frame 1, `m.since * 0.8 >= 4.3 s >= F.T + 1.5 (1.517 s)`, so **`F.mine = false`**. `mus = null`, `F.t` advances `0 -> 16.817 s`, `F.c` runs `-1.0 -> 20.02`, `F.end = 1` at `F.T = 16.82 s`. **Nothing wrong in normal play.**
   - **Exception (Finding #4)**: If `Esc` was paused `>= 2 s` and resumed `< 1.15 s` before line 680 (or sound was unlocked on line 672), `m.since` reset to `0`, `F.mine` becomes **`true`**, and `leave` speeds up to `1.5×` for up to `~4 s`, finishing in `14.8–15.6 s` with rushed footsteps.
4. **`M` at count 6 (`F.t = 5.6 s`, `F.c = 6.0`) of each**:
   - `skip()` sets `F.t = F.len` (`22.4` / `16.0` / `16.8`). Next frame: `F.t >= F.len` sets `F.over = 1`, `m = null`, `mus = null`, `F.t = F.len + dt` (`22.417` / `16.017` / `16.817`), `F.c = 27.02` / `19.02` / `20.02`, **`F.end = 1`** on that exact frame! `watching()` immediately clears and `danceStage()` never runs again.
   - Pre-existing visual/audio quirk on that final frame (not caused by `dance.patch`): in `restore`, `c = 27.02` fires all 6 chalk dancers' `putDown()` in one loud burst (`6 × patten`) at their starting `x` (`2.1 m` left of their crosses) while skipping Ambrose's and Berit's pairs; in `remake`, `3 × patten` fire at once; in `leave`, clean (no extra footsteps, chalk alpha `0`).
5. **`Esc` at count 6 (`F.t = 5.60 s`, `F.c = 6.0`, `P_heard = 24.0`, `P_ctx = 24.2`, `l.next = 28`, `l.holdAt = 30` = count `7.5`, `timeAt(30) = now + 1.16 s`, `until = now + 2.66 s`)**:
   - While paused: `s.paused = true`, so `score.clock()` returns **`null`** (and `step()` skips `w.update()` anyway). `frame()` keeps updating `last = now`, so on resume `dt` is a normal `~0.017 s`.
   - **Held 1 s**: `ctx` never suspends (`pauseToken++` cancels the `2.66 s` timer). On resume, `now = T0 + 5.84 < timeAt(30) - 0.1 (T0 + 5.90)`, so `unpause()` leaves `t0/p0` alone (`l.p0 = 0`). `place()` returns `{ count: 7.25, since: 7.25, started: true }`. `d = (7.25 + 1)*0.8 - 5.617 = +0.98 s` (`1.23` counts). `F.t` catches up at `1.5×` speed over **`1.97 s`** (synced by count `~9.7`). Ends cleanly at `F.c = 27.02`. **Smooth; nothing jarring.**
   - **Held 5 s**: `ctx` suspends at `t_pause + 2.66 s`. On resume, `now > timeAt(30) - 0.1`, so `unpause()` sets `l.p0 = 30`, `l.t0 = now + 0.15`, `l.next = 30`. For `0.15 + L ≈ 0.19 s`, `place()` returns `{ count: 7.5, since: 0, started: false }`. Because `F.with === 1`, `dt` is NOT zeroed (`F.t` advances `5.60 -> 5.79 s`, `F.c = 6.24`). When `m.started` turns `true`, `mus = 7.5 - 0 = 7.5`, `d = 6.80 - 5.79 = +1.01 s`, caught up over **`~1.98 s`** at `1.5×` speed. **No rewind, no jump.**
   - **Worst-case pause phase (Finding #3)**: At count `6.50` (`P_ctx = 26.2`, `l.next = 31` due to `HORIZON = 0.75 s`), `holdAt = 40` (count `10.0`, **`3.5` counts ahead**). Holding `Esc` for `2.63 s` gives `d = 2.63 s > 2.6` -> **instant `2.63 s` jump**; holding `5 s` gives `d = 2.58 s` (20 ms shy of jumping) and a `5.15 s` catch-up.
6. **Sound blocked**:
   - **Blocked for whole dance**: `place()` returns `null` every frame. At `F.T > 0.3` (`0.317 s`, `F.t = 0.317`, `F.c = -0.60`), `F.mine` locks to `false`. `F.t` runs `0 -> F.len` (`22.4` / `16.0` / `16.8 s`), `F.c` runs `-1.0 -> 27.02` / `19.02` / `20.02`, `F.end = 1`. **Clean.**
   - **Blocked at start, unlocked at count 8 (`F.t = 7.2 s`, `F.T = 7.2 s`)**: `F.mine` already locked to `false` at `F.T = 0.317 s`. When audio unlocks at count 8, `mus` remains `null`; `F.t` ignores the new music and finishes smoothly on its own clock (`F.c = 27.02` at `F.t = 22.42 s`). **No jump or rewind** (music starts at count 0 out of phase with count 8, unavoidable). *(Edge: if unlocked during `0 < F.T < 0.3`, `F.mine` becomes `true`, `F.t` pauses at `0.05..0.30` for `0.5 s` until `l.t0`, then catches up at `1.5×` over `~1.2 s`.)*
7. **`# music: off` arriving mid-dance**:
   - **Cannot happen in normal play**: `watching()` (`main.js:64`) returns `true` whenever `w.finale && !w.finale.end`, blocking `next()` (Space, book click, canvas click, foot button) and `auto` until `F.end = 1` (either natural end or `M`).
   - Even if forced (e.g., `MARKING.debugPull()`), `sound.cue('off')` clears `cueing = null` and `eng.current = null`, so `place()` returns `null`, `mus = null`, and `F.t` continues smoothly on its own clock (even if `off` arrived before `m.started`, releasing `dt = 0` immediately). **Safe.**
8. **Tab hidden for 10 s in the middle (say at count 6, `F.t = 5.60 s`) and shown again**:
   - **If `AudioContext` suspends (default, `pauseWhenHidden` is `true` in `score.js:1353`)**: `onVisibility()` waits `setTimeout(..., 420)` (throttled to `~1.0 s` in background tabs) before calling `ctx.suspend()`, without calling `eng.pause()`/`unpause()`. On return, `dt` clamps to `0.05 s` (`F.t = 5.65 s`), `mus` advanced `0.42–1.0 s` (`0.5–1.25` counts), `d = +0.35..+0.95 s <= 2.6`, and `F.t` smoothly catches up over `0.7–1.9 s`. **Fine** (unless background timer throttling exceeded `2.65 s` before suspend).
   - **If `AudioContext` keeps running for all 10 s**: On return, `dt = 0.05`, `F.t = 5.65`, `mus = 6.0 + 12.5 = 18.5`, `d = 15.60 - 5.65 = +9.95 s > 2.6` -> **`F.t` jumps instantly to `15.60 s` (`F.c = 18.5`)**.
     - In **`restore`** (Finding #3): Ambrose drops his pair `0.3 m` short of his mark; Berit skips `c <= 14.5` so her pair vanishes without ever being set down; Emeric/Sunniva/Hedda spawn at `o.x - 7 * F.step` with `k > 7` (`o.want = null`) and drop their pairs **`2.1 m` left of their crosses**; Noor runs short by ~`1.3 m`. (If hidden at count `>= 15`, `F.c` jumps past `27` and ends immediately.)
     - In **`remake`**: `F.c` jumps to `18.5`, dumping all 3 pairs (`3 × patten` at once) and ending `0.4 s` later.
     - In **`leave`** (`F.mine === false`): resumes seamlessly from `F.t = 5.65 s` (`F.c = 6.06`).
9. **First frame, tag order, slow frame, 0.5 s cut, `leave` fast reader**:
   - `show()` handles `t.music` (line 41) **before** `t.dance` (line 47), and `startCue()` sets `this.current = layer` synchronously, so `place()` **already** describes the new cue on frame 1 (which runs `0.5 s` later after `startFinale()`'s `this.cut(..., .5)`): `{ count: 0, since: 0, started: false }` if `l.t0` is still pending, or `{ count: mus, since: mus, started: true }` with `mus` up to `~0.55` if it already began.
   - `F.mine` can be wrongly **`false`** in `restore`/`remake` if a slow frame / low-fps crawl (`dt` clamped to `0.05`) or an `Esc` pause (`~1.5 s`) occurs during the `0.5 s` cut (Finding #4), and even when `F.mine === true`, `mus >= 0.4` during the `0.5 s` cut skips the snap (Finding #2).
   - `F.mine` **cannot** be wrongly `true` in `leave` from `M` + fast reading alone: `Place.mark()` takes `6 × >0.45 s + 0.9 s ≈ 3.7 s`, plus 5 ink lines (`>= 0.1 s`) + `0.5 s` cut = **`>= 4.3 s`** (`m.since * 0.8 >= 4.3 >= 1.517`). It **can** be wrongly `true` in `leave` after an `Esc` pause (`>= 2 s`) resumed `< 1.15 s` before line 680, or a late audio unlock on line 672 (Finding #4).
10. **`place()` itself (`c.pulse`, `c.sinceCue`, `c.phase`, `c.started`)**:
    - With `STEPS = 2`, `pd = 0.2 s`, `whole = Math.floor(P / 2) * 2`: `count = (c.pulse + c.phase) / 2 = P / 4` and `since = (c.sinceCue + c.phase) / 2 = (P - l.p0) / 4` are exact counts (`0.8 s`) — even if `l.p0` were odd (`whole` cancels identically). `started = t >= l.t0`.
    - **While pending (`t < l.t0`)**: `pulseAt` clamps `P = l.p0`, so `c.pulse = l.p0 / 2`, `c.sinceCue = 0`, `c.phase = 0`, `c.started = false` -> `{ count: l.p0 / 4, since: 0, started: false }` (`0, 0, false` for `top: true` cues).
    - **After `unpause()`**: `x.p0 = x.holdAt`, `x.t0 = now + 0.15`, so during the `0.15 + L` pre-roll `place()` returns `{ count: holdAt / 4, since: 0, started: false }`, then `started: true` with `count` rising smoothly from `holdAt / 4`. Thus `count - F.m0` **does** continue smoothly through `unpause()`, ahead of the dance by up to **`3.44 counts` (`2.75 s`) + `outputLatency`** (not `2.5` counts, due to `HORIZON = 0.75 s` — Finding #3).
    - **Mid-dance `top: true` / `from: 0` cue**: `startCue()` resets `l.p0 = 0`, resetting `count` to `0` (contrary to `sound.js`'s comment) — ignored if `F.c > 3.25`, drags `F.t` to half speed if `F.c < 3.25` (Finding #8).
11. **`F.over`, other `finale.t` writers, `F.lead` / `F.skip`**:
    - Nothing else writes `finale.t` (only `startFinale`, `danceStage`, and `skip()`). Nothing should follow music after `F.end = 1` (`companyStep()` stops calling `danceStage` once `F.end` is set). Nothing in `tree/play/src/` reads `F.lead` or `F.skip`. **`F.over` is right.**

---

## Impact of `coming-from-the-other-author.patch`

- **`startCue()` and `place()`**: Nothing in `coming-from-the-other-author.patch`'s `startCue()` breaks `place()` mathematically. `bar` is `true` for both `laying-out-certain` and `laying-out-remade` (since `LED_BY = 'band'` enables `SEVEN_CUES`, `learn-laying-out` has `score.plan === 'laying'` and `freeze: null`, and `show()` passes no `now`/`from`). `this.current` becomes the new layer immediately with `l.p0 = 0` and `l.t0 = now + 0.06..8.86 s`, so `place()` cleanly reports `{ count: 0, since: 0, started: false }` until `t >= l.t0`, then flips `started: true` and climbs from `0`.
- **Wait at the start (`F.T < 10`)**: Maximum wait after the `0.5 s` cut is `8.36 s + outputLatency` (`~8.4–8.6 s < 10 s`), so `F.T < 10` does **not** time out early — but that means the player stares at a **completely frozen stage for up to 8.4 s (mean ~4.0 s)** under `"There is nothing to press. Watch."` (Finding #1). *(Also note: pressing `Esc` during that wait sets `l.holdAt = 0`, so `Engine.pause()` waits until `l.t0 + 1.5 s` to suspend `ctx` while `learn-laying-out` stops at the next five `<= 2 s` away, leaving up to 6.5 s of silence.)*
- **`F.mine`**: Still decided right (~94% of runs see `m.since = 0, started = false`; ~6% see `m.since * 0.8 <= 0.44 s`), with the same ~1.5% slice still hitting `mus >= 0.4` (Finding #2).
- **Footsteps ahead of a count (`foot(surface, level, on)` / `make(kind, { on })`)**: Their `make()` computes `heardAt` from `this.counts()`, which uses `c.sinceCue` and does **not** check `c.started`. Two hazards if finale footsteps ever pass `on`: (a) during the up-to-8.8 s `bar: true` pending window, `counts()` returns `0` instead of negative time-to-start; (b) after `Esc` + `unpause()`, `counts()` resets to `0` while `danceStage()`'s `F.c` continues from `m.count - F.m0`, diverging by `holdAt / 4` counts.
- **Merge conflict note**: Both patches edit adjacent lines at the top of `createSound()` in `play/src/sound.js` (trivial 1-line conflict to merge cleanly).

---

## B. `Place` (`this.came`), `pressMode`, input paths, and `rowWide()`

### `Place` with `this.came`
- **Can she get stuck?** No: releasing the arrow clears `this.came` and either walks onto the cross or drops `this.held`; releasing Space (`up()`), pressing `M` (`mark()`), or Sunniva auto-filling (`c.on = 1`, which removes Sunniva from `this.here`) all exit cleanly.
- **Can she set a pair down away from a cross?** No: `go` requires `Math.hypot(b.x - this.x, b.z - this.z) < .15`, and every `(this.x, this.z)` is a real cross (or Noor/Piet midpoint) inside `S.bounds`, `S.z`, and `rowMid ± max(W/S/2 - .4, rowHalf + .4)`.
- **Noor/Piet midpoint drop & stale `this.held`**: Crossing from Noor to Piet before releasing Right drops the hold right on top of their midpoint; keeping Left/Right held off a cross keeps `this.held = true` (chalk alpha lit, `hints()` suppressed, and in `pressMode` swallows the next Space tap) — see **Finding #5**.
- **`TUNE.pressMode = true`**: Tapping Space while holding Left/Right sets `this.came = true, this.held = true`, ignores Space `keyup`, and begins `w.walkTo` when Left/Right is released if still at `this.at` (otherwise drops `this.held`). Aside from the stale `this.held` edge in Finding #5, press-once mode works cleanly.
- **Other paths to `Place.down()` & movement rule**:
  - `Enter` key (`main.js:99, 101`): routes through `down()`/`up()`, identical to Space.
  - Mouse click / touch (`pointerdown` on `#stage`, `main.js:106, 111`): `stage(B)` is always `true` for `Place`, so clicking/touching anywhere on the canvas calls `down(t)` and `pointerup`/`pointercancel` calls `up(t)`. Behaves identically to Space (and respects `this.came` and `TUNE.pressMode`). Clicking `#book` calls `next()`, which is blocked by `inBout`.
  - **`ArrowDown` / `S` (`main.js:98, 101`)**: calls `Place.floor(true/false)` -> `Place.down()`/`up()` directly, bypassing `press` and `TUNE.pressMode`. On window **`blur`**, `w.keys` is cleared without calling `Place.up()`, causing Berit to walk onto the cross and place the pair with **no key held** — **rule violation (Finding #6)**. Otherwise (with Space/Enter/pointer) she never moves without a direction key held beyond the allowed step onto a cross while Space is held.

### `rowWide()` at the four page sizes
From `style.css:10` (`#book = clamp(290px, 27vw, 400px)`, `box-sizing: border-box`, so `W = pageW - bookW`, `H = pageH`), `rooms.js:8,37` (`weighhouse-stage`: `k = 165`, `width = (1921 - 79) / 165 = 11.1636 m`, `tall[0] + tall[1] = (1016 - 195) / 165 = 4.97576 m`), `company.js:121` (`rowHalf = 4.45 / 2 = 2.225 m`), and `world.js:25,30` (`S = Math.max(clamp(min(H * 0.165, W / 7.2), 60, 190), H / 4.97576, W / 11.1036) = H / 4.97576` for all four sizes, so `W / S = (W / H) * 4.97576`; `rowWide()` is `W / S / 2 < 2.225 + 0.65 = 2.875 m`, i.e., `W / S < 5.75 m`):

| Page size | `#book` (px) | Canvas `W × H` | `S` (px/m) | `W / S` (m) | `W / S / 2` (m) | Margin / side (`W/S/2 - 2.225`) | `rowWide()` |
|---|---:|---|---:|---:|---:|---:|---|
| **1512 × 860** | 400.0 | 1112.0 × 860 | 172.84 | **6.434** | 3.217 | +0.992 m | **false** (static) |
| **1440 × 780** | 388.8 | 1051.2 × 780 | 156.76 | **6.706** | 3.353 | +1.128 m | **false** (static) |
| **1280 × 680** | 345.6 | 934.4 × 680 | 136.66 | **6.837** | 3.419 | +1.194 m | **false** (static) |
| **1000 × 900** | 290.0 | 710.0 × 900 | 180.88 | **3.925** | 1.963 | −0.262 m | **true** (pans) |

*(Also checked full-screen 16:10 `1440 × 900` and `1280 × 800`: `W / S = 5.812 m`, `W / S / 2 = 2.906 m >= 2.875 m` -> `rowWide() = false`, static with `0.68 m` margin per side, fixing the previous laptop panning bug; the `world.js:71` walk clamp `max(2.906 - 0.4, 2.225 + 0.4) = 2.625 m` still leaves `0.28 m` inside the frame edge.)*

---

## C. `settle.patch` (`tree/tools/settle.py`)

- **All three tables empty (`BY_HAND = HEAD = LEGS = []`)**: **Output is bit-for-bit identical** to before the patch (`by_hand()` returns an untouched copy of `fl`, so `flh`, `fll`, and `fl` are identical `(n, 1)` arrays at every call site).
- **Off-by-one check in `fl[lo:i0] = 1; fl[i0:i1 + 1] = 1 - x * x * (3 - 2 * x); fl[i1:hi + 1] = 0`**: **No off-by-one.** `x` has length `i1 - i0 + 1` with `x[0] = 0` (`fl[i0] = 1.0`) and `x[-1] = 1` (`fl[i1] = 0.0`); `fl[lo:i0]` sets `[lo, i0 - 1]` to `1`, `fl[i0:i1 + 1]` covers `[i0, i1]` inclusive, and `fl[i1:hi + 1]` sets `[i1, hi]` inclusive to `0` (idempotently rewriting `fl[i1] = 0.0`), valid even at `lo == i0`, `hi == i1`, `lo == 0`, or `hi == len(fl) - 1`. *(Only safeguard gap: the `assert` passes on an all-zero/all-one segment within 40 frames of a segment boundary — Finding #9.)*
- **Leg-bone test `c[1:] in ('Knee', 'Ankle', 'Toe')`**:
  - **No non-leg bone is caught** (all non-leg `c[1:]` values are `'pine'`, `'hest'`, `'eck'`, `'ead'`, `'ose'`, `'Shoulder'`, `'Elbow'`, `'Wrist'`, `'Hand'`, `'Index'`, `'Pinky'`, `'Thumb'`, `'Ear'`, `'Hip'`).
  - **Caught**: `('l/rHip', 'l/rKnee')` (thighs), `('l/rKnee', 'l/rAnkle')` (shins), and `('l/rHeel', 'l/rToe')` (though line 69 immediately skips `p[1:] == 'Heel'` after appending to `amount`; the real `Heel`/`Toe` frame `t, u` and positions are driven by `fll` on lines 74–86 via `k = np.maximum(k, fll)` and `calm(t1, t0, fl=fll)`, `calm(u1, u0, fl=fll)`).
  - **Not caught (uses `fl`)**: `('pelvis', 'lHip')` and `('pelvis', 'rHip')`. Keeping the hip line on `fl` (pelvis orientation) matches the comment `"thighs, shins and feet, and where the feet are"` and avoids twisting the hips out of phase with the spine.
- **Default argument `def calm(da, db, unit=nz, fl=fl):`**: **Bound to the right array.** `def calm` executes inside `for s in m['segments']:` *after* `fl = fl[:, None]`, so on every segment its default `fl` binds to that segment's 2D `(n, 1)` `fl` array and is never mutated afterwards.

---

## What is right (one line each)

- **`F.over` and skipping with `M`** (`company.js:135,143`): right — `F.t >= F.len` stops all music following immediately and ends all three finales in one frame without rewinding.
- **`Place.right()` guard** (`company.js:80`): right — adding `&& !this.auto` prevents the `2.1 s` delayed `w.cut` from firing mid-skip after `M`.
- **`standOnTram(now, x)` camera snap** (`company.js:105`): right — `this.cam = this.camAt()` eliminates the camera pan on tram reload (only the pre-existing `offer()`-before-`standOnTram()` save order in `main.js:155` remains).
- **`rowWide()`** (`world.js:30`): right — static framing at `1512×860`, `1440×780`, `1280×680`, and `1440×900`/`1280×800`, and pans at `1000×900`.
- **Sound blocked / unlocked at count 8** (`company.js:141–142`): right — `F.T > .3` locks `F.mine = false` cleanly so unlocking mid-dance causes no jump or rewind.
- **`# music: off` mid-dance** (`main.js:64`, `company.js:141`): right — `watching()` blocks advancing until `F.end = 1`, and even if forced `m = null` degrades cleanly to the game clock.
- **`settle.patch` core logic** (`settle.py:44–76`): right — bit-for-bit identical when tables are empty, zero off-by-ones in `by_hand()`, accurate bone-group filters, and correct per-segment default binding of `fl=fl` in `calm()`.

---

## What I did not check

- I did not run the bundled game in a live browser or exercise real WebAudio `AudioContext` / `getOutputTimestamp()` / hardware `outputLatency` jitter or `visibilitychange` timer throttling (all `danceStage()` / `score.js` timings were checked by static review plus a standalone Node simulation of the exact engine formulas).
- I did not run `settle.py` on actual first-pass / second-pass motion-capture JSON files (not present in `tree/`), so I did not verify the actual `floats()` curves around frames `1099–1115` and `3706–3796` or visual quality of joins `J05` and `J15`.
- I did not apply `coming-from-the-other-author.patch` to `tree/` (kept `tree/` untouched as instructed) or test real audio crossfade behavior of `bar: true` / `old.fadeUntil` in an `OfflineAudioContext`.
