# Places That Read as a Crash (Chapters 5–8)

This report lists every place across chapters 5, 6, 7, and 8 where a stillness, gap, abrupt ending, or late/early line is likely to read as a frozen or broken game. Stillnesses that a line on the page already explains while they last (such as Hedda posing on the box, `reeds-warped`, Pell holding her pencil, `holding-short`, `holding-stay`, `nothing-comes`, and Berit waiting on her knee) are left out.

Where a timing lives in a shared file not present in this folder (such as `START` and `settle()` / `afterRest()` in `rest.js`, or external music cues), it is marked **not found**.

---

## First: The Planned Mend for `ebb-warped` (Chapter 5)

- **Location:** Chapter 5, `story/chapter5.ink:138–144` (`midwives_room`), watched dance `ebb-warped`; timing in `play-src/chapter5-watched.js:26–28, 74, 80`, `play-src/chapter5.js:137, 286`, `play-src/chapter5-clip.js:62, 72`, `play-src/chapter5-air.js:36, 41`.
- **Verdict: Not enough as coded right now.** The idea of ending `0.5 s` after she sticks and keeping her stuck and shaking through the two lines about it is the right shape, and `watch5On` (`chapter5-watched.js:74`) already keeps calling `frame()` after `S.done`. Four things still need attention:
  1. **A bug releases her on the wrong line (`play-src/chapter5.js:137`).** The release check reads `w.watch5?.id === 'ebb-warped' && l.who`, omitting `!l.voice` (unlike lines `92`, `101`, and `136`, which all check `l.who && !l.voice`). Line 142 (`BREATH: and she's still got all of it, she hasn't let go`) is a voice line with `l.who` set, so `endWatch5(w)` fires on line 142 instead of line 144 (`Sunniva: There's more...`). Sunniva lets go and stands up over `REST5 = 1.1 s` (`chapter5-clip.js:72`) on the very line that says *"she hasn't let go"*. **Fix:** change `l.who` to `l.who && !l.voice` (or `l.who === 'Sunniva'`).
  2. **`len` is still `5.4` s (`play-src/chapter5-watched.js:26`).** `u = clamp(S.t / 2.2)` sticks at `2.2 s`, so she still hangs `3.2 s` before line 140 appears. **Fix:** shorten `len` to `2.7` (`2.2 + 0.5 s`, matching `stuck = smooth(2.1, 2.6, S.t)`).
  3. **The shake is almost invisible (`play-src/chapter5-watched.js:28`, `play-src/chapter5-clip.js:62`, `play-src/chapter5.js:286`).** `f` moves by `±0.22` of one clip frame at `31 rad/s`, and `shrug` moves by `±0.03` (`±1.56 mm` via `52 * shrug`) at `24 rad/s` *before* exponential smoothing (`1 - exp(-14 * dt)` at `chapter5.js:286`) and `soft5`, which strongly damp fast tremors. **Fix:** slow and widen the strain slightly (for example `10–14 rad/s`, `±0.08–0.12` on `shrug`, or a slow creep upward in her shoulders while `stuck` lasts) so a player can see she is straining and not frozen.
  4. **Her breath cuts dead at `2.2 s` (`play-src/chapter5-watched.js:28`, `play-src/chapter5-air.js:36, 41`).** `breathOf(w, 'sunniva').at('in', u, u < 1 ? 1 : 0, 1.2)` drops `move` to `0` at `2.2 s` and `stale()` hushes it in `150 ms`. **Fix:** add a quiet held-breath catch or tight high-chest sound when she sticks, and a short let-go exhale when `endWatch5` releases her on line 144.

None of these four changes touches `story/chapter5.ink`.

---

## All Other Findings, Worst First Across Chapters 5–8

### 1. `inward-top` (`Top8` final stretch `Add8`): strip and key prompts stay hidden forever if stuck
- **Where:** Chapter 8, `story/chapter8.ink:377` (`asks`), round `inward-top`; `play-src/chapter8-top.js:13, 23–26`, `play-src/chapter8-phrase.js:35, 104, 122–123, 151–153`.
- **Kind:** `a`
- **What is seen and when:** When `Top8` reaches its last stretch (`Inward`, an `Add8` round with `bare: 1, keys: 0`), `strips()` (`chapter8-top.js:25–26`) puts `.known8` (`visibility: hidden !important`) on `#how` — which hides both the strip and `#verdict`. It only removes `.known8` when `stuck` is true, checking `I.hang && (I.hang.what || I.hang.said || I.hang.t != null)`. `Add8` has no `hang` property (it uses `this.wait` and `this.why`), so `stuck` is always `false`. If the player forgets a key, Berit stops indefinitely (only `±5 mm` vertical breath, `chapter8-phrase.js:122`). At `2.0 s` her hand stirs (`34 mm`) and `Add8` writes the needed key into `#verdict`, and at `4.0 s` adds `"Or hold space, and your hands do it."`, but `#how` remains hidden forever. Meanwhile the page shows line 377 (aim: *"Dance all of it, from the first step to the last."*), then a bark at `4.0 s` (`story/chapter8.ink:1345`, *"BREATH: whenever you like, it isn't going anywhere"*) and at `12.0 s` (`story/chapter8.ink:1347`, *"HANDS: Fold, back, arms, look, let go."*) — neither names a key.
- **Confidence:** `sure`
- **Smallest fix:** In `play-src/chapter8-top.js:26`, include `Add8` waiting in `stuck`: `const stuck = !!(I.hang && (I.hang.what || I.hang.said || I.hang.t != null) || I.wait > 0);`. When `K.show` flips on, `#verdict` becomes visible; also clearing `bare: 1` once `K.show` is true lets the five-bar strip appear too.

### 2. `evening()` watch mode (`inward === "leave"` and `*-left` parts): 30.0–33.4 s of frozen, silent empty stage with no text
- **Where:** Chapter 8, choice at `story/chapter8.ink:419–420` (`inward_decision`) and `728, 789, 801, 829, 852, 876` (`night`), replayed via "Watch it again" / programme `watch`; `play-src/chapter8.js:92–104, 127, 263`, `play-src/chapter8-programme.js:8, 26–27`, `play-src/chapter8-night.js:32–38, 47–53, 82, 84`.
- **Kind:** `a, b`
- **What is seen and when:**
  - Watching `Inward` (`steps` containing `7`, `hands = 0`) with `inward === "leave"` draws a static spotlight on an empty stage (`chapter8.js:263`), leaves Berit frozen in the wing, plays no music or sound, shows no story text (`w.said = null`, only `'M ends it.'`), and waits **`30.0 s`** (`w.solo8.t > 30`, `chapter8.js:98`) — **`31.6 s`** if watched alone (`chapter8.js:101`) — with zero motion and no ending cue.
  - In the same watch mode (`hands = 0`), every `*-left` part except `herring-left` (moving lights) is also completely motionless on stage with no story text, no music (`performance` is deleted at `chapter8.js:127`), and only a low `step` bell every `0.8 s` (`chapter8-night.js:82`), plus `0.8 s` and `afterRest` settle time (**not found**): `laying-out-left` (**`33.43 s`**, `1003 / 30` frames of empty light + 8 shoes), `mooring-noor-left` (**`19.73 s`**, Oskar frozen with arm out), `mooring-piet-left` (**`12.60 s`**, empty light), `ebb-left` (**`12.33 s`**, 6 porters frozen with no breathing, unlike ch. 5), `holding-left` (**`12.10 s`**, Emeric frozen with no arm movement, unlike ch. 7), and `reeds-left` (**`10.47 s`**, Hedda frozen with no wind or sleeve shake, unlike ch. 6). Even in story mode `=== night ===`, if the player watches without pressing keys, those six empty parts stay completely still on stage for the same `10.5–33.4 s` (though the story line on the right explains the empty stage; note `reeds-left` line 852 says *"The band stops"* and `holding-left` line 876 says *"The music stops dead"*, while the `0.8 s` `step` bell keeps tapping).
- **Confidence:** `sure`
- **Smallest fix:** In `play-src/chapter8.js:96, 98`, shorten `w.solo8.how === 'leave'` in watch mode from `30` to `7–8 s`, seat Berit beside Odile, fade the spotlight out over the last `1.5 s`, and name the part in `slip` (e.g. `"Inward — empty light. M ends it."`). In `play-src/chapter8-night.js`, cap empty `*-left` parts in watch mode (or add Ch. 5 breathing to `ebb-left`, Ch. 6 sleeve tremor to `reeds-left`, and a fade-out of the light at `S.done`), and mute the `step` bell during `reeds-left` and `holding-left`.

### 3. `reeds-restored`: 8.2 s silent freeze with left hand up (5.2 s past 35 pulses) before the page says it shakes
- **Where:** Chapter 6, `story/chapter6.ink:643–645` (`reeds_decision`), dance `reeds-restored`; `play-src/chapter6-watched.js:28–29, 38–40, 69`, `play-src/chapter6-phrase.js:40–41`, `play-src/chapter6.js:97, 168–170, 251`.
- **Kind:** `a, b`
- **What is seen and when:** First, `gather()` waits for Oskar to move Hedda's chair (`fetch6`: `1.1 s` delay + walking to chair + carrying it ~`2.6 m` at `1.1 m/s`; exact total not fixed) while line 643 already narrates her dancing. Once started, `len = 35 * 0.6 + 5.2 = 26.2 s`. Wind 5 ends at `p = 28.6` (`16.56 s`), `w.wind6` clears at `p = 30` (`17.4 s`), and Hedda's left hand finishes rising by `p = 31` (`18.0 s`). Because the 35-pulse score cue is not yet in the score (`chapter6-phrase.js:40`), there is no music at all (and even with a 35-pulse cue at rate `2/3`, music ends at `21.0 s`, `5.2 s` before `len`). From **`18.0 s` to `21.24 s` (`3.24 s`)**, Hedda stands completely frozen in silence (`S.shake = smooth(36.4, 39, p)` is `0`); from **`21.24 s` to `26.2 s` (`4.96 s` more; `8.2 s` total since hand went up, `6.4 s` frozen at `p = 34`)**, she remains frozen in silence with only a `±7 mm` hand tremor (`chapter6-watched.js:29`). The page still only shows line 643 (*"...Then she puts the left one up."*). Only at `26.2 s` does line 644 (*"It's still, and then it isn't. Nobody coughs."*) appear — even though `watch6On` (`line 69`) and `chapter6.js:97` already keep her hand held up through line 644 until line 645 (*"That's enough."*).
- **Confidence:** `sure`
- **Smallest fix:** Shorten `len` in `play-src/chapter6-watched.js:38` to `35 * .6 + 1.2` (`22.2 s`), start `S.shake = smooth(34.5, 36.5, p)` (`20.1–21.3 s`) with a clearer tremor (`±14 mm` in `restored6`), and let `S.done` keep her shaking hand up while line 644 is read. Optionally add four words to `story/chapter6.ink:643`: *"She goes only as far down as she can come up from, five times, with her right hand on the back of the chair. Then she puts the left one up, and keeps it there."*

### 4. `reeds-remade`: all 8 people frozen with hands up in silence for 6.2 s before the page explains why
- **Where:** Chapter 6, `story/chapter6.ink:657–660` (`reeds_decision`), dance `reeds-remade`; `play-src/chapter6-watched.js:44–53, 69`, `play-src/chapter6.js:97, 168–170`.
- **Kind:** `a, b, c`
- **What is seen and when:** First, `gather()` waits while Oskar fetches Hedda's chair (`1.1 s` delay + walks) and Hedda walks to sit (several seconds; exact total not fixed) while line 657 already says *"She puts her hand up, and it's still, and then it starts. Seven people go over like grass."* Once running (`len = 21.0 s`), the third wind fires at `11.2 s` and wind sound/visual stops at `12.1 s`. All 7 dancers reach `p = 34` (hands up) by **`14.74–14.84 s`**. From **`14.84 s` to `21.0 s` (`6.16 s`)**, all 8 figures stay frozen with hands raised in silence (`8.9 s` since wind stopped; no 35-pulse music yet, and any 35-pulse cue would end around `14 s`; porters get only a `±5 mm` hand tremor from `16.5 s`, Berit gets none, and Hedda's head never looks across them). The page still shows only line 657. Only at `21.0 s` does line 658 (*"She takes a good long look at all of you, and she doesn't put it down until she's finished."*) appear — even though `watch6On` (`line 69`) and `chapter6.js:97` already keep all 8 hands up through lines 658–659 until line 660 (*"It was me."*).
- **Confidence:** `sure`
- **Smallest fix:** Shorten `len` in `play-src/chapter6-watched.js:44` from `21` to `16.2` (`~1.4 s` after the 7 hands come up, letting `S.done` hold them through lines 658–659), and animate Hedda's `b.look` sweeping slowly across the 7 dancers from `S.t = 14.5 s` onward so the look is visible.

### 5. `inward-all`, `inward-night` (`inward-restored`), and `inward-open`: lines describe arms up and pointing at the curtain while dancers are folded up on the floor (plus 1.3–2.2 s blank post-finish freezes)
- **Where:**
  - `inward-all`: Chapter 8, `story/chapter8.ink:472–479` (`friday`); `play-src/chapter8-phrase.js:20, 27, 48, 110`, `play-src/chapter8-clip.js:11–16`, `play-src/chapter8.js:115, 130, 137, 216, 222`.
  - `inward-night` (`inward-restored`): Chapter 8, `story/chapter8.ink:923, 927–931` (`solo.go_on`); `play-src/chapter8-phrase.js:20, 29, 48, 110`, `play-src/chapter8.js:115, 130, 216, 222`.
  - `inward-open`: Chapter 8, `story/chapter8.ink:334, 338–342` (`alone`); `play-src/chapter8-phrase.js:25, 110`, `play-src/chapter8-clip.js:16`.
- **Kind:** `c, a, b`
- **What is seen and when:** In `STEPS8` (`chapter8-clip.js:14–16`), pointing at the second curtain (`look`) is five 4 (`pulses 16–21`, frames `3788–3846`) and turning to the front (`let go`) is five 5 (`pulses 21–26`, frames `3846–3904`). Pass `1` (`pulses 1–6`, frame `3671`) is folded on the floor with arms down.
  - Both `inward-all` and `inward-night` use `passes: UP = [1, 2, 3, 4, 5, 4, 3, 2, 1]` and `keeps: 1`. Pass 5 happens in the middle; four passes (`4, 3, 2, 1`, 50 pulses + 4 backward folds, **`22+ s`** at `SUNG8 = 0.4 s`) follow, so both end folded up at **`frame 3671`**. At finish (`chapter8-phrase.js:110`), `keeps` holds everyone frozen at `frame 3671` with blank verdict text and silence for **`1.3 s`** (`inward-all`) or **`2.2 s`** (`inward-night`), then `w.rest8` locks them in `frame 3671` while:
    - `inward-all` line 477 says *"Thirteen people are pointing at the second curtain. Then thirteen heads come round to the front."* (`chapter8.js:137` sets `w.look8 = 1`, which is never read anywhere, so no heads turn; `story/chapter8.ink:472` comments that `inward-all` was meant to be `pulses 1 to 25`, not `UP`).
    - `inward-night` lines 927–931 say *"Your left arm doesn't get as high as it used to. It stays there all the same. / You look along the other one, at the second curtain... / Then you look round to the front, and they're all there."* while Berit is frozen folded on the floor with arms down.
  - In `inward-open` (`passes: [1, 2, 3, 4, 5]`, `keeps: 1`), Berit finishes five 5 (`let go`, `frame 3904`), freezes **`1.3 s`** with blank verdict (`~3.8 s` after five 4 `look` ended at `frame 3846`), then line 338 says *"Your right hand's pointing at the second curtain, and you're looking along it."* and line 342 says *"Then your head comes round to the front."* with no head animation.
- **Confidence:** `sure`
- **Smallest fix:**
  - `inward-all`: set `passes: [1, 2, 3, 4, 5]` in `chapter8-phrase.js:27`, trim the `1.3 s` wait (`line 110`) to `0.5 s`, hold `frame 3846` for line 477, and read `w.look8` to animate the 13 heads turning front (`3846 -> 3904`).
  - `inward-night` (`inward-restored`): cut the `2.2 s` freeze (`chapter8-phrase.js:110`) to `0.6 s`, and rewrite `story/chapter8.ink:927–931` in past tense to match ending on pass 1:
    > *At the top your left arm didn't get as high as it used to. It stayed there all the same.*
    > *You looked along the other one, at the second curtain. There's nobody behind it but an old lady in a coat.*
    > *Then you looked round to the front, and they were all there, all the way back down to one.*
  - `inward-open`: hold `frame 3846` until line 342 and animate `3846 -> 3904` on line 342, or rewrite line 338 in past tense: *"Your right hand pointed at the second curtain, and you looked along it."*

### 6. `ebb-six` / Sunniva coming out of the lift: line says she gets out of the lift 15–25 s after she already got out
- **Where:** Chapter 5, `story/chapter5.ink:487–495` (`six`), round `ebb-six`; `play-src/chapter5.js:142, 149, 177–180`, `play-src/chapter5-phrase.js:42, 146`.
- **Kind:** `c`
- **What is seen and when:** `chapter5.js:149` calls `w.after_(3, () => comesDown(w))` when `ebb-six` begins. At `3.0 s` the lift opens (`sound5('lift')`), at `4.3 s` Sunniva steps out, by `~5.5 s` the lift shuts, and by `~9–11 s` she is standing across the hall at `A.desk`. Meanwhile `ebb-six` runs walk-to-cross + `1.6 s` count-in + `18.0 s` (`45 * 0.4 s`) + `1.35 s` (`REST5 + 0.25`) = **`~22–26 s`** (longer if the player pauses), plus Oskar (line 491) and Wen (line 493). Only then does line 495 appear: *"Sunniva gets out of the lift, and nobody gets in."* — **`15–25 s` after she stepped out and the lift doors closed**, while she is already standing across the hall.
- **Confidence:** `sure`
- **Smallest fix (no Chapter 5 ink change):** Remove `if (t.learn === 'ebb-six') w.after_(3, () => comesDown(w));` at `play-src/chapter5.js:149` and instead call `comesDown(w, 1)` when `/^Sunniva gets out of the lift/` is shown (`chapter5.js:142`), keeping the fallback on `I'm off shift` for saved games or `?from=asks`.

### 7. `ebb-remade`: line says Sunniva's hands stay up ~20 s after they fell (plus 1.5 s stuck breath hiss at end)
- **Where:** Chapter 5, `story/chapter5.ink:607–608` (`odile`), dance `ebb-remade`; `play-src/chapter5-watched.js:14–15, 24, 36–50`, `play-src/chapter5-clip.js:72`.
- **Kind:** `c, b`
- **What is seen and when:** After `gather()`, `before()` runs `4.45 s` (`ON = 1.15`, `IN = 2.5`, `OUT = 4.1`, `LATE = 0.35`), then `goes()` walks Berit ~`0.9 m` (`~0.5 s`). Once `S.t` starts (`len = 23.1 s`), `falls()` (`chapter5-watched.js:24`) holds Sunniva's hands in the air for **`0.8 s`** and lowers them from `0.8 s` to **`3.3 s`** (`S.hands = null`). Berit finishes at **`21.6 s`** and comes to rest over `REST5 = 1.1 s` (`21.6–22.7 s`), while `sixth()` (`line 14, 49`) keeps passing `S.p = 46` for the entire **`1.5 s`** tail (`21.6–23.1 s`), playing a steady `u = 0` exhale hiss on the six porters until `23.1 s` cuts it off abruptly. Only at **`23.1 s`** — **`19.8 s` after Sunniva's hands dropped** and ~`24 s` after they breathed together — does line 608 appear in present tense: *"She breathes, and a moment later so do you. Then you go, and she doesn't come with you. Her hands stay up where your back was."*
- **Confidence:** `sure`
- **Smallest fix (no Chapter 5 ink change):** Have the game surface line 608 earlier in code (around `S.t = 0.5 s`, while Sunniva's hands are actually held in empty air, without ending the dance early), or slow `falls()` / hold a slight raised gesture at the end; and in `sixth()` (`chapter5-watched.js:14`), mute `breathOf(w, 'six')` once `S.p >= 45.9` so the `1.5 s` settle tail ends cleanly.

### 8. `mooring-piet-restored` when `mooring_noor == "leave"`: line says Noor is standing next to you ~11 s after she walked off stage
- **Where:** Chapter 8, `story/chapter8.ink:811–812` (`night`), dance `mooring-piet-restored` / round `night-mooring-piet`; `play-src/chapter8-night.js:49–50, 64–65, 73, 82, 85, 125, 128`.
- **Kind:** `c`
- **What is seen and when:** During `mooring-noor-left`, `beside: 'Noor'` (`chapter8-night.js:49`) keeps Noor next to Berit in the wing. When `mooring-piet-restored` starts (`line 50`), `'Noor?'` is skipped because `mooring_noor === 'leave'` (`line 64`), and `FORMS['mooring-piet-restored']` has no `beside: 'Noor'`. `begin8()` (`line 65`) therefore calls `leaves(w, 'Noor')` (`line 73`): after **`0.5 s`**, Noor walks off stage left (`x: 0.6`, `v: 2.1`) and vanishes (`Q.gone = 1`) within **`~1.5–2 s`**. Piet dances for **`12.60 s`** (`378 / 30` frames) + `0.6 s` + `afterRest(.5)` (settle duration **not found**). Then — **`~11 s` after Noor has gone** — line 812 says: *"At the end he puts his hand out for Noor. She's standing next to you, and hers goes out too."*
- **Confidence:** `sure`
- **Smallest fix:** In `play-src/chapter8-night.js:64`, when `n === 'Noor?'` and `Xs.f8?.['mooring-noor'] === 'leave'`, set `S.side = 'Noor'` instead of dropping her, and give `S.side` (`Noor`) `ARM8` at `S.done` in `night8On` (`line 85`) until `free8(w)` releases it.

### 9. `=== night ===` post-part lines narrate finished moves in present tense after dancers have come to rest (plus silent `hush` and frozen `reeds-restored`)
- **Where:** Chapter 8, `story/chapter8.ink:738–739` (`laying-out-restored`), `745–746` (`laying-out-remade`), `772` (`herring-restored`), `779` (`herring-remade`), `839` (`ebb-restored`), `862` (`reeds-restored`) (all in `night`); `play-src/chapter8-night.js:32–37, 47–52, 82, 84, 95, 125, 128`, `play-src/chapter8.js:131`, `play-src/chapter8-air.js:16`.
- **Kind:** `c` (and `a` on `reeds-restored`)
- **What is seen and when:** Every `night-*` round runs to `S.f >= D.f[1]`, waits **`0.6 s`** (`chapter8-night.js:125`), and calls `afterRest(w, .5, go)` (`line 128`; total settle duration **not found**, at least `1.1 s+`). For all non-`keeps` parts (`laying-out`, `herring`, `ebb`), everyone has already stopped and come to rest standing motionless before the post-part lines appear:
  - `738–739` (`laying-out-restored`): *"That's Ambrose, going down. / And that's Ambrose, getting up."* — Ambrose is already standing still at rest.
  - `745–746` (`laying-out-remade`): *"Nobody's going down to the floor. / They're passing them along."* — all 7 are standing still and all 8 pairs of shoes are already piled on the floor (`S.t` stopped at `33.43 s`, `chapter8-night.js:95`).
  - `772` & `779` (`herring-restored` / `herring-remade`): *"On twelve somebody claps, all alone. On thirteen Casimir looks back, and waits for Mags."* / *"On thirteen they all look back, and they don't stop."* — they have already stopped and come to rest, and no clap sound plays on twelve.
  - `839` (`ebb-restored`): *"One hand comes down, and then the other. You can hear three hundred people breathe out."* — Sunniva is standing upright at rest, and `sound8(w, 'hush')` (`chapter8-air.js:16`) is never called anywhere.
  - `862` (`reeds-restored`): `keeps: 1` holds Hedda frozen at frame `3247` with **no tremor** in `chapter8-night.js:84` while line 862 says *"Her left hand goes up. It's still, and then it isn't, and nobody makes a sound until she says so."* — it neither rises nor starts shaking, and she never speaks before `free8(w)` drops it on Odile's line 863 (`chapter8.js:131`).
- **Confidence:** `sure`
- **Smallest fix:** Put the completed actions in past tense in `story/chapter8.ink`:
  - `738–739`: *"That was Ambrose, going down."* / *"And getting up."*
  - `746`: *"They passed them along."*
  - `772`: *"On twelve somebody clapped, all alone. On thirteen Casimir looked back, and waited for Mags."*
  - `779`: *"On thirteen they all looked back, and didn't stop."*
  - `839`: *"One hand came down, and then the other. Three hundred people breathed out."* — and call `sound8(w, 'hush')` in `tell8` on line 839.
  - `862`: *"Her left hand went up. It's still, and then it isn't, and nobody makes a sound until she says so."* — and add `shakes6` tremor in `chapter8-night.js:84` when `S.id === 'reeds-restored' && S.done`.

### 10. `holding-place`: 6.2 s completely motionless on the floor (last 1.0 s total silence) with no line saying he stays down
- **Where:** Chapter 7, `story/chapter7.ink:495–497` (`curtain`), dance `holding-place`; `play-src/chapter7-watched.js:26–28, 55–56`, `play-src/chapter7-air.js:2, 11`.
- **Kind:** `a, b`
- **What is seen and when:** After `gather()` and `START` lead-in (**not found**), `len = 30 * 0.4 + 0.6 = 12.6 s`. Emeric folds onto the floor at `p = 17` (`6.4 s`). From **`6.4 s` to `12.6 s` (`6.2 s`)**, Emeric lies completely motionless (no `air5`, no `lift`), Berit stands still behind the curtain, and there is no `# music:` tag — only soft stand-in water drops (`soft: .6`) until `p = 30` (`11.6 s`), then **`1.0 s` of total silence** (`11.6–12.6 s`). The page still shows only line 495 (*"His leg just misses your curtain. Then he's gone, and he goes down on the floor five steps away from you."*, aim: *"Ask Emeric what he saw that night."*). Only at `12.6 s` does Emeric speak line 497, even though `held: 3611` already keeps him folded for the next 90 lines.
- **Confidence:** `likely`
- **Smallest fix:** Shorten `len` in `play-src/chapter7-watched.js:26` to `20 * SUNG7` (`8.0 s`, ending `1.6 s` after he settles while `held: 3611` keeps him on the floor), give him faint `air5` breathing, and add three words to `story/chapter7.ink:495`: *"His leg just misses your curtain. Then he's gone, and he goes down on the floor five steps away from you, and stays there."*

### 11. `reeds-three` and `reeds-six`: strip says `"done"` / `"Hedda says that you can stop."` 2.0 s before Hedda speaks, while hands stay frozen up
- **Where:** Chapter 6, `story/chapter6.ink:349–353` (`brill_kitchen`, `reeds-three`) and `498–502` (`sunday`, `reeds-six`); `play-src/chapter6-phrase.js:35, 37, 78, 129, 143, 149, 174, 205`, `play-src/chapter6.js:98`.
- **Kind:** `a, c`
- **What is seen and when:** Both rounds set `keeps: 1` so Hedda's ink line (`353`: *"Put it down now."*, `502`: *"You can all put your hands down."*) lowers the hands (`chapter6.js:98`). Yet at `p >= p1 - 0.02`, `chapter6-phrase.js:143` still triggers `this.said6 = 1.7`, followed by `w.after_(.3, go)` (`line 149`) = **`2.0 s`** (plus `0.5 s` after Hedda speaks at `chapter6.js:98`). For those **`2.0 s`**, `key()` ignores input (`line 78`), `big()` says **`done`** (`line 205`), `saying()` says **`"Hedda says that you can stop."`** (`line 174`) even though Hedda has said nothing, AND line 129 skips `this.let6 ??= 0` because `this.data.keeps` is true — leaving Berit's (and all 6 porters') hands frozen in the air for 2 seconds after the strip says she can stop.
- **Confidence:** `likely`
- **Smallest fix:** In `play-src/chapter6-phrase.js:143`, skip `said6` when `this.data.keeps` is set: `if (this.last === 35 && !this.heart && !this.auto && !this.data.next && !this.data.keeps)`. Hedda's real ink line then arrives in `0.3 s` and lowers the hands `0.5 s` later.

### 12. `ebb-restored`: 1.2 s total freeze on her hands + 1.8 s post-dance overshoot where porters start a 6th breath and cut off
- **Where:** Chapter 5, `story/chapter5.ink:594–595` (`odile`), dance `ebb-restored`; `play-src/chapter5-watched.js:14, 29–31`, `play-src/chapter5-clip.js:10–11, 20–23, 72–74`, `play-src/chapter5-phrase.js:30–31`.
- **Kind:** `a, b`
- **What is seen and when:** `len = PULSES5 * SUNG5 + 3 = 21.0 s` (adding 3 seconds for a 3-pulse hold).
  - From **`16.4 s` (`q = 42`) to `17.6 s` (`q = 45`, `1.2 s`)**: `p` clamps at `42`, Sunniva freezes on frame `2918.6`, and her breath cuts silent (`q < 42 || q > 45 ? 1 : 0`), with no mention of a hold on line 594.
  - At **`19.2 s`**, `p = q - 3` reaches `46` (`LAST5 = 2932`). At `19.3 s`, `wear5` stands Sunniva up over `REST5 = 1.1 s` (`19.3–20.4 s`), leaving `0.6 s` (`20.4–21.0 s`) standing completely idle.
  - Meanwhile from **`19.2 s` to `21.0 s` (`1.8 s`)**, `sixth()` passes unclamped `p = 46..50.5` into `breathAt(p)`, which wraps modulo 9 back to `'out'` (`full: 1 -> ~0.04`). After Sunniva finishes and stands up, all six porters suddenly start a phantom 6th exhale and dip down again until `21.0 s` cuts them off abruptly (`stale()` hushes them `150 ms` later) and line 595 appears.
- **Confidence:** `likely`
- **Smallest fix (no Chapter 5 ink change):** In `play-src/chapter5-watched.js:29`, change `len` to `(PULSES5 + 3) * SUNG5 + REST5` (`20.3 s`); clamp `p` and mute `breathOf(w, 'six')` in `sixth()` once `p >= 45.9`; and give Sunniva a subtle shoulder/torso strain during `q = 42..45` so the `1.2 s` hold on her hands reads as effort.

### 13. `palm-wall` (and line 120 hand-on-wall): page says hand is on the wall and watch rises while Sunniva walks ~2.5–3 s off-camera, and the watch never rises
- **Where:** Chapter 5, `story/chapter5.ink:120` and `257–261` (`midwives_room`), act `palm-wall`; `play-src/chapter5.js:87, 165–166, 244, 298, 343`, `play-src/chapter5-sets.js:62`.
- **Kind:** `c`
- **What is seen and when:**
  - On line 257 (*"She puts her hand flat on the wall, and starts to go down, to prove it. The watch on her chest goes up."*), Sunniva walks `~3.3 m` around the cupboard (`CAB = 1366`, `chapter5.js:244`) from `A.sit` to `A.palm` at `v = 1.3 m/s` (`~2.6–3.0 s`; exact duration with `step5` easing not fixed). While she walks, `near()` (`chapter5.js:343`) stays zoomed on `exam-bed` (`!this.palm5 && !this.wall5`), so she walks off the left edge of the picture. `before5` (`chapter5.js:87`) only holds line 261 (*"Why is it under my chin?"*), not line 257 or line 259 (*"Look at your watch."*). Once she arrives, `gestures()` (`chapter5.js:298`) puts her hand on the wall and folds slightly, but never sets `b.air5`, so her chest and watch never visibly rise.
  - On line 120 (*"She puts her hand flat on the wall, and it's a moment before she speaks."*), she walks `~2.9 m` from `A.chair` to `A.palm` at `v = 1.3 m/s` (`~2.2–2.5 s`) with no `before5` hold.
- **Confidence:** `likely`
- **Smallest fix (no Chapter 5 ink change):** Widen `near()` (`chapter5.js:343`) to keep Sunniva in frame whenever `this.walks5.Sunniva` is heading to `A.palm` (or `X.wall`); hold lines 120 and 257 briefly in `before5` while she walks to the wall (or start her walk on line 251/254); and set `b.air5 = { k: smooth(0, 1.5, t), shrug: .65 * smooth(.5, 2, t) }` inside `w.palm5` (`chapter5.js:298`) so her shoulders and watch actually rise.

### 14. `sunniva-to-door` / line 664: page says Sunniva is holding the front door ~3.7–4.8 s before she gets there
- **Where:** Chapter 5, `story/chapter5.ink:662–664` (`ten_o_clock`), acts `sunniva-to-door` and `porters-stairs`; `play-src/chapter5.js:154, 282, 302`, `play-src/chapter5-sets.js:43`.
- **Kind:** `c`
- **What is seen and when:** On line 662 (*"Well, not me. I'm off shift."*), `chapter5.js:154` waits **`1.5 s`** (`w.after_(1.5, ...)`) before starting Sunniva's walk to `A.door` (`~3.5–5.3 m` at `v = 1.6 m/s`, `~2.2–3.3 s`, total `~3.7–4.8 s`). Advancing past line 662 in 1–2 s shows line 664 (*"The other porters take the stairs. Sunniva is at the front door, and this time she's holding it."*) before Sunniva has even moved. Even after reaching `A.door`, `chapter5.js:282, 302` gives her no door-holding hand pose.
- **Confidence:** `likely`
- **Smallest fix (no Chapter 5 ink change):** Drop the `1.5 s` delay at `play-src/chapter5.js:154` so she walks immediately on line 662, optionally hold `act === 'porters-stairs'` in `before5` for up to `2.5 s` until she nears `A.door`, and add a hand-out-to-door pose in `gestures()` when `X.atDoor && !w.walks5.Sunniva`.

### 15. `closing8` closing card: 10.0 s with no buttons and no sign anything is coming
- **Where:** Chapter 8, after `story/chapter8.ink:1100` (`home`); `play-src/chapter8.js:80, 84`.
- **Kind:** `a, b`
- **What is seen and when:** The closing card draws the step picture and credits while hiding the button row (`Watch it again`, `Begin it again`, `Back to the first chapter`) via `visibility:hidden` and `setTimeout(..., 10000)` (`chapter8.js:84`). For **`10.0 s`**, the card sits static and buttonless with no sound, motion, or prompt to say controls will appear.
- **Confidence:** `likely`
- **Smallest fix:** Shorten the delay from `10000` to `2500–3000 ms` with a gentle `opacity` transition, and also reveal the buttons immediately on any click or keypress.

### 16. `holding-restored`: 11.6 s on the floor (6.0 s frozen past end of clip, Emeric motionless) + walk-in lag behind line 633
- **Where:** Chapter 7, `story/chapter7.ink:625, 633–635` (`holding_decision`), act `places-holding` and dance `holding-restored`; `play-src/chapter7.js:118`, `play-src/chapter7-watched.js:20, 29–30, 48, 54–56`, `play-src/chapter7-six.js:19`, `play-src/chapter7-air.js:2`.
- **Kind:** `a, b, c`
- **What is seen and when:** First, `gather()` (`chapter7-watched.js:48`) waits until all 6 porters finish their staggered `places-holding` walk (`0.2 + i * 0.6 s` + carrying cups across stage + walking to `seven.six`; exact duration depends on when the player clicks line 627), while line 633 already says *"Seven people run, and stop, and go down."* Once started (`+ START`, **not found**), `len = 45 * 0.4 = 18.0 s`. All 7 go down at `p = 17` (`6.4 s`). From **`6.4 s` to `18.0 s` (`11.6 s`)**, nobody leaves the floor (`5.6 s` on `p = 17..31`, then **`6.0 s`** clamped at `frame 3611`). Emeric is **100% motionless** (`chapter7-watched.js:30` gives `lift(p)` only to `S.six`, not Emeric), and the 6 porters lift slightly only once every `2.0 s`. Because *"There is no music for the Holding yet"* (`chapter7-air.js:2`), only water drops play (silence if muted), and at `18.0 s` nothing visibly ends it (`lets7` waits for line 635). Line 633 warns (*"After that there's only the five, going round"*), but `11.6 s` still feels stuck — and in "Watch it again" from the closing card (`chapter7.js:71`), there is no text at all.
- **Confidence:** `likely`
- **Smallest fix:** Give Emeric `air5` with `lift(p)` (`chapter7-watched.js:30`), shorten `len` from `45 * SUNG7` (`18.0 s`) to `35 * SUNG7` (`14.0 s`, one extra five instead of three) so line 634 arrives while they remain down, and tighten the `places-holding` stagger (`chapter7.js:118`) from `0.6 s` to `0.25 s`.

### 17. `holding-left`: light stays off while porters walk in after line says "The light comes on", then line narrates arm-folding 6–9 s after it finished
- **Where:** Chapter 7, `story/chapter7.ink:625, 638–639` (`holding_decision`), act `places-holding` and dance `holding-left`; `play-src/chapter7.js:118`, `play-src/chapter7-watched.js:31–33, 48, 54`.
- **Kind:** `c, a, b`
- **What is seen and when:** Choosing line 627 immediately shows line 638 (*"The light comes on, and it's a very big floor."*), yet `gather()` (`chapter7-watched.js:48`) keeps `S.ready = 0` and `S.light = 0` until all 6 porters finish their staggered `places-holding` walk (`0.2 + i * 0.6 s` + crossing the stage) and Emeric reaches `A.stool`. Once started (`len = 12.0 s`), one `light` knock plays at `0 s` followed by **`12.0 s` of silence**. Emeric folds his arms (`2.6–3.4 s`), unfolds them (`5.6–6.3 s`), drops them (`7.0–9.2 s`), takes Oskar's cup (`9.4–10.4 s`, jumping across stage from Oskar at `x = 4.2` to Emeric at `x = 6.6`), then sits motionless for **`1.6 s`** (`10.4–12.0 s`) with no ending cue (`S.light` stays `1`). Only at **`12.0 s`** — **`6–9 s` after he folded and unfolded his arms** — does line 639 say in present tense: *"Emeric sits on Pell's stool. He folds his arms, and he unfolds them. In the end he looks after Oskar's tea."*
- **Confidence:** `likely`
- **Smallest fix:** Begin fading `S.light` in on `begin7` rather than waiting for `gather()`, shorten `len` to `10.8 s`, and revise `story/chapter7.ink:639` to past tense for the earlier moves: *"Emeric sat on Pell's stool. He folded his arms, and he unfolded them. In the end he's looking after Oskar's tea."*

### 18. `flood` with parts left empty: up to 27.1 s of silent empty stage while line 985 says "Then they all set off", explained only afterwards
- **Where:** Chapter 8, `story/chapter8.ink:985–993` (`flood`), dance `flood`; `play-src/chapter8-night.js:140–155`, `play-src/chapter8.js:127`.
- **Kind:** `a, c`
- **What is seen and when:** `flood8.len = 27.1 s`, and `# music: flood` is deleted (`chapter8.js:127`). Every part decided as `"leave"` has `l.who = []` — no dancer, no footsteps, total silence, only a spotlight sliding `1.8 m` over `4.7 s` (`chapter8-night.js:147, 154`). If early parts (or all 7) were left empty, the player watches `4.7–27.1 s` of silent empty stage while line 985 says *"Then they all set off, and the whole evening goes home backwards."* Only after `27.1 s` does line 990 explain *"Where {c08_gaps()} should be, it goes quiet, and only the light goes over."* Also at `27.1 s`, line 993 says *"Odile says who's landing, under her breath. She gets one of them wrong. It's Oskar."* in present tense after everyone has landed and walked back (and Oskar is not in `ORDER` at `chapter8-night.js:140`).
- **Confidence:** `likely`
- **Smallest fix:** Branch `story/chapter8.ink:985` on `c08_lefts > 0`:
  > `{ c08_lefts == 0: Then they all set off, and the whole evening goes home backwards. | Then the ones who are in it set off backwards, and where the rest would be, only a light goes over. }`
  Also sound one soft `note8` or `step` as each empty light begins, and put line 993 in past tense (*"Odile said who was landing, under her breath. She got one of them wrong. It was Oskar."*).

### 19. `ebb-left`: 18.0 s empty floor with no music and no ending cue (and no text in "Watch it again")
- **Where:** Chapter 5, `story/chapter5.ink:600–601` (`odile`), dance `ebb-left`; `play-src/chapter5-watched.js:32–34, 74, 78`, `play-src/chapter5.js:67, 70`.
- **Kind:** `b, a`
- **What is seen and when:** In story mode, line 600 and the aim explain the empty floor (*"Watch the light, and nobody there. You can hear them breathe."*), so the emptiness itself is explained. Even so, it runs **`18.0 s`** (`16.4 s` after the `1.6 s` light fade-in) with `# music: off`, and at `18.0 s` nothing visibly ends it (`S.light` stays `1`, `sixth()` stops being called, breath fades `150 ms` later). In "Watch it again" from the closing card (`chapter5.js:67, 70`), there is no text at all — just `18.0 s` of a lit floor and slight back-bobbing (`0.1 m`), and silence if muted.
- **Confidence:** `possible` (story mode; `likely` on closing-card replay or muted audio)
- **Smallest fix (no Chapter 5 ink change):** Shorten `len` in `play-src/chapter5-watched.js:32` (for example `27 * SUNG5 = 10.8 s`, three breaths), ease the last exhale smoothly to rest over the last `1.2 s`, and dim `S.light` at the end when `w.again` is active.

### 20. `lift-shuts`: 1.5 s delay before doors close, missing `click` sound, and no elbow movement
- **Where:** Chapter 5, `story/chapter5.ink:47–49` (`lift_hall`), act `lift-shuts`; `play-src/chapter5.js:141, 301`, `play-src/chapter5-air.js:5, 45–56`.
- **Kind:** `c`
- **What is seen and when:** Line 47 triggers `act: lift-shuts`, which waits **`1.5 s`** (`w.after_(1.5, ...)`) before closing `w.lifts5[0]`, calls `sound5(w, 'click')` (missing from `MADE` at `chapter5-air.js:45–56`), and `gestures()` (`chapter5.js:301`) keeps Sunniva's arms fixed on `cups5` with no elbow motion. A reader clicking to line 49 (*"HANDS: She did that with her elbow."*) within `1.5 s` sees the lift still open and nothing having moved or clicked.
- **Confidence:** `possible`
- **Smallest fix (no Chapter 5 ink change):** Shorten the `1.5 s` delay at `play-src/chapter5.js:141` to `~0.5 s`, add `click` to `MADE` in `play-src/chapter5-air.js`, and add a quick elbow nudge in `gestures()`.

### 21. `ebb-held` end: 1.35 s completely motionless, silent pause after the strip vanishes
- **Where:** Chapter 5, `story/chapter5.ink:233–237` (`midwives_room`), round `ebb-held`; `play-src/chapter5-bed.js:36–42`, `play-src/chapter5-phrase.js:146, 203`, `play-src/chapter5.js:316`.
- **Kind:** `b, a`
- **What is seen and when:** `Held5` inherits `Phrase5.finish()` (`chapter5-phrase.js:146`), which hides `#how` immediately (`line 203`), cuts breath audio (`line 153`), and waits **`REST5 + 0.25 = 1.35 s`** (meant for standing-up dances) before showing line 237. Because Berit stays lying on her side and `bedside()` (`chapter5.js:316`) only resumes idle breathing when `!w.bout`, nothing moves or sounds for `1.35 s` after the strip disappears.
- **Confidence:** `possible`
- **Smallest fix (no Chapter 5 ink change):** Override `finish(v)` on `Held5` (`play-src/chapter5-bed.js`) to call `this.o.finish(this.value)` after `0.35 s` (and let `L.air` keep gently breathing during that brief beat).

### 22. `reeds-left`: 2.92 s dead gap before 5th wind and 2.56 s dead tail after 5th wind with no ending cue
- **Where:** Chapter 6, `story/chapter6.ink:650–651` (`reeds_decision`), dance `reeds-left`; `play-src/chapter6-watched.js:33, 41–43, 69`, `play-src/chapter6.js:62`.
- **Kind:** `a, b`
- **What is seen and when:** `len = 14.4 s`, `# music: off`. Wind 4 finishes at `7.44 s` and wind 5 does not start until `10.36 s` (**`2.92 s`** of silence and stillness); wind 5 ends at `11.84 s`, leaving **`2.56 s`** (`11.84–14.40 s`; **`3.06 s`** in closing-card replay via `S.lets > .5`, `chapter6-watched.js:69`) of silence and stillness (only small sleeve tremor) before line 651 appears with no visual ending cue (`S.light` stays `1`).
- **Confidence:** `possible`
- **Smallest fix:** Shorten `len` in `play-src/chapter6-watched.js:41` from `14.4` to `12.4` (`0.56 s` after wind 5 passes), and slightly raise `sleeve6` visibility near the end.

### 23. `over-tape` / `freeze`: line says "The tape stops there, and so does she" while Hedda is still walking
- **Where:** Chapter 6, `story/chapter6.ink:96–99` (`brill_hall`), acts `over-tape` and `freeze`; `play-src/chapter6.js:70, 108, 247`, `play-src/chapter6-sets.js:107`.
- **Kind:** `c`
- **What is seen and when:** `over-tape` walks Hedda `3.59 m` (`X(560)` to `X(1318) - 0.12`) at `v = 1.0 m/s` (`~3.6 s`; exact time with `step5` easing not fixed). Clicking past line 96 within `3.6 s` displays line 99 (*"The tape stops there, and so does she."*, `# act: freeze`) while Hedda is still walking across the hall, and `w.freeze6` (`chapter6.js:247`) plays and decays before she reaches the gap.
- **Confidence:** `possible`
- **Smallest fix:** In `before6` (`play-src/chapter6.js:70`), hold `act === 'freeze'` until `!w.walks5.Hedda` (up to `4.5 s` while she is visibly walking), so line 99 and `freeze6` land when her feet actually stop.

### 24. `holding-remade`: 7.2 s on the floor with Emeric motionless before his head turns (plus walk-in lag)
- **Where:** Chapter 7, `story/chapter7.ink:625, 644–645` (`holding_decision`), dance `holding-remade`; `play-src/chapter7-watched.js:34–35, 48`, `play-src/chapter7-air.js:2`.
- **Kind:** `a, c`
- **What is seen and when:** Same `places-holding` walk-in lag (`gather()`) while line 644 already says *"Seven people run, and stop, and go down"*. Once running (`len = 15.34 s`, `+ START` **not found**), all 7 go down at `7.2 s` and stay down **`7.2 s`** (`7.2–14.4 s`, Emeric completely motionless with no `air5` / `lift`, only stand-in water drops) before Emeric turns his head (`14.4–14.8 s`) and line 645 appears (`15.34 s`). Line 644 and the aim (*"Watch the Holding, and watch Emeric's head."*) do prepare the player, making this less severe than `holding-place` or `holding-restored`.
- **Confidence:** `possible`
- **Smallest fix:** Give Emeric `air5` with `lift(p)` (`chapter7-watched.js:35`) and turn his head one five sooner (`p = 30..31`, `len = 32.6 * SUNG7 + 0.8 = 13.84 s`).

### 25. `left-foot` (`solo.go_on`): line says "Your left foot goes first, over the seam" 5 m after crossing the seam
- **Where:** Chapter 8, `story/chapter8.ink:911–914` (`solo.go_on`), act `left-foot`; `play-src/chapter8-sets.js:11, 74`, `play-src/chapter8.js:145`.
- **Kind:** `c`
- **What is seen and when:** Choice 911 (`Go on. # at: solo-place`) walks Berit from the wing (`x ≈ 3.16 m`) across the seam (`x ≈ 5.16 m`) all the way to `solo-place` (`x ≈ 10.43 m`). Only after arriving `5.3 m` past the seam does line 914 say *"Your left foot goes first, over the seam in the floor and into the light. Then the rest of you does."*
- **Confidence:** `possible`
- **Smallest fix:** Change `# at: solo-place` on `story/chapter8.ink:911` to `# at: floor-seam` (and let `inward-night`'s `place` step walk her to the middle), or fire line 914 with `# by: floor-seam` as she crosses.

### 26. `inward-remade` (line 974–976): present-tense line says she is moving one hand and looking round after she has finished and come to rest
- **Where:** Chapter 8, `story/chapter8.ink:970–976` (`solo.stand_there`), dance `inward-remade` / round `inward-night`; `play-src/chapter8-phrase.js:29, 43, 48, 110`.
- **Kind:** `c`
- **What is seen and when:** For `inward === "remake"`, `inward-night` has `small: true`, `keeps: false`, `passes: UP`. After pass 1 ends, `afterRest(w, .5, go)` (settle duration **not found**) brings Berit to rest standing still before line 974 says *"It's a woman moving one hand. Nobody coughs."* and line 976 says *"Then you look round to the front, and they're all there."* (with no head movement, `22+ s` after pass 5).
- **Confidence:** `possible`
- **Smallest fix:** Rewrite `story/chapter8.ink:974, 976` in past tense: *"A woman moved one hand. Nobody coughed."* / *"You looked round to the front, and they were all there."*

### 27. `pell-crosses` / `cue-red`: red lamp and "Standing by?" fire while Pell is still halfway across the stage
- **Where:** Chapter 8, `story/chapter8.ink:707–710` (`wing`), acts `pell-crosses` and `cue-red`; `play-src/chapter8.js:118–120, 144`, `play-src/chapter8-sets.js:71`.
- **Kind:** `c`
- **What is seen and when:** `pell-crosses` walks Pell ~`12.5 m` from `lampman` to `A.desk` at `v = 1.6 m/s` (`~7.8 s`; exact time not fixed) with no hold in `before8`. Clicking past line 707 quickly lights the red cue lamp and speaks `Pell: Standing by?` while Pell is still crossing the middle of the stage.
- **Confidence:** `possible`
- **Smallest fix:** Hold `act === 'cue-red'` in `before8` (`play-src/chapter8.js:118`) until `!w.walks5.Pell` (line 707 *"Pell goes round to the desk, on the far side. You keep an eye on the lamp."* explains the brief wait while she visibly crosses).

### 28. `curtain-in` / line 1027: applause delayed 4.5 s, so BREATH hears it in silence
- **Where:** Chapter 8, `story/chapter8.ink:1025–1027` (`flood`), act `curtain-in`; `play-src/chapter8.js:146, 264`.
- **Kind:** `c`
- **What is seen and when:** The curtain falls over `0.5–7.0 s` (`chapter8.js:264`), and `sound8(w, 'clap')` waits **`4.5 s`** (`w.after_(4.5, ...)`, `line 146`). Advancing to line 1027 (`BREATH: and it's raining, no, it isn't, that's them`) within `4.5 s` shows BREATH reacting to applause before any clapping starts.
- **Confidence:** `possible`
- **Smallest fix:** Start `clap` at `~2.0 s` (and fire it immediately when line 1027 is shown if it has not started yet).

### 29. `ebb-remade` in `=== night ===`: Sunniva holds both hands out into empty air before Berit walks on
- **Where:** Chapter 8, `story/chapter8.ink:831` (`night`), dance `ebb-remade` / round `night-ebb`; `play-src/chapter8-night.js:51, 81, 84, 136`.
- **Kind:** `c`
- **What is seen and when:** Line 831 says *"Sunniva puts her hands flat on your back, and walks you on."* In code, Sunniva walks to stage centre alone (`X8 - 0.55`) and stands with `BACK8` hands held out into empty air while Berit is still in the wing (`Walk on with → when you like.`), only snapping behind Berit (`b.x = w.b.x - .5`) once Berit reaches the middle.
- **Confidence:** `possible`
- **Smallest fix:** Keep Sunniva's hands at her sides until `B?.on8` in `chapter8-night.js:84`, or rewrite `story/chapter8.ink:831`: *"Sunniva waits in the light for you, and puts her hands flat on your back."*

### 30. `Add8` (`keys: 0` rounds): 2.0 s blank pause with no key shown when the player forgets the next move
- **Where:** Chapter 8, `story/chapter8.ink:473` (`inward-all`), `387` (`inward-again`), `923/938/970` (`inward-night`); `play-src/chapter8-phrase.js:27–29, 104, 122–123, 141–144`.
- **Kind:** `a`
- **What is seen and when:** In `keys: 0` rounds, when the player stops at a move change (`at || this.why`), `shows(s)` is `false` for **`2.0 s`** (`this.wait <= 2`), so `saying()` returns `''` (blank verdict) and the strip shows no key while Berit sits nearly still (`±5 mm` vertical breath). At `2.0 s` the key appears and her hand stirs (`34 mm`). This is deliberate memory testing (`chapter8-phrase.js:7`), so it is only `possible`, though `2.0 s` of blank strip and still figure can briefly feel like missed input.
- **Confidence:** `possible`
- **Smallest fix:** Start the subtle hand stir (and a short cue like `"Next?"` or showing the key) at `1.2 s` instead of `2.0 s` (`chapter8-phrase.js:104, 123`).

---

## Short Table by Chapter (Chapter 5 First)

### Chapter 5 (Open to Players — Prefer Code-Only Fixes)
| Rank | Ink line (knot) | Id | Kind | Wait / mismatch | Sureness | Smallest code-only fix |
|---|---|---|---|---|---|---|
| *(Mend)* | `138–144` (`midwives_room`) | `ebb-warped` | a, b, c | Currently `3.2 s` stuck (`2.2–5.4 s`); planned mend drops her early on `BREATH:` line 142 (`l.who` missing `!l.voice`), tremor damped, breath cuts dead at `2.2 s` | `sure` | Fix `l.who && !l.voice` (`chapter5.js:137`), `len: 2.7`, slower/larger strain tremor, held-breath sound |
| 6 | `487–495` (`six`) | `ebb-six` / lift | c | Sunniva leaves lift at `4.3 s`; line 495 says she gets out `15–25 s` later | `sure` | Call `comesDown(w, 1)` on line 495 instead of `w.after_(3)` on `ebb-six` (`chapter5.js:142, 149`) |
| 7 | `607–608` (`odile`) | `ebb-remade` | c, b | Hands drop by `3.3 s`; line 608 says they stay up at `23.1 s` (`19.8 s` late); `1.5 s` stuck breath hiss at end | `sure` | Surface line 608 around `S.t = 0.5 s` (or keep hands slightly raised); mute `sixth()` at `S.p >= 45.9` |
| 12 | `594–595` (`odile`) | `ebb-restored` | a, b | `1.2 s` dead freeze on hands (`16.4–17.6 s`); `1.8 s` overshoot (`19.2–21.0 s`) starts phantom 6th breath on porters | `likely` | Set `len` to `20.3 s`; clamp/mute `sixth()` at `p >= 45.9`; add strain tremor during `q = 42..45` |
| 13 | `120`, `257–261` (`midwives_room`) | `palm-wall` | c | Sunniva walks `~2.2–3.0 s` (off-camera on line 257) while lines say hand is on wall; watch never rises | `likely` | Widen `near()` during walk, hold lines 120/257 in `before5` (or start walk earlier), set `b.air5` in `palm5` |
| 14 | `662–664` (`ten_o_clock`) | `sunniva-to-door` | c | `1.5 s` delay + `~2.2–3.3 s` walk; line 664 says she is holding the door before she moves; no door pose | `likely` | Remove `w.after_(1.5)` (`chapter5.js:154`), hold briefly in `before5`, add door-holding hand pose |
| 19 | `600–601` (`odile`) | `ebb-left` | b, a | `18.0 s` empty light, no music, no ending cue (no text in "Watch it again") | `possible` | Shorten to `10.8 s` (3 breaths), ease final exhale, dim light at end on `w.again` |
| 20 | `47–49` (`lift_hall`) | `lift-shuts` | c | `1.5 s` door delay, `click` sound missing, no elbow motion | `possible` | Cut delay to `0.5 s`, add `click` in `chapter5-air.js`, add elbow nudge |
| 21 | `233–237` (`midwives_room`) | `ebb-held` | b, a | `1.35 s` dead still/silent tail after strip hides | `possible` | Override `Held5.finish()` to wait `0.35 s` and keep gentle breathing |

### Chapter 6
| Rank | Ink line (knot) | Id | Kind | Wait / mismatch | Sureness | Smallest fix |
|---|---|---|---|---|---|---|
| 3 | `643–645` (`reeds_decision`) | `reeds-restored` | a, b | `8.2 s` silent freeze with hand up (`5.2 s` past 35 pulses) before line 644 (`+ ~5–6 s` chair-fetch lag) | `sure` | `len: 35 * .6 + 1.2` (`22.2 s`), start clearer tremor at `20.1 s`, let `S.done` hold through line 644 |
| 4 | `657–660` (`reeds_decision`) | `reeds-remade` | a, b, c | `6.2 s` silent freeze of all 8 hands up before line 658 (`+ ~6–9 s` chair-fetch lag); Hedda never looks across them | `sure` | Shorten `len` from `21` to `16.2`, animate Hedda's `b.look` sweeping across dancers from `14.5 s` |
| 11 | `349–353` (`brill_kitchen`), `498–502` (`sunday`) | `reeds-three`, `reeds-six` | a, c | Strip says `"done"` / `"Hedda says that you can stop."` `2.0 s` before Hedda speaks while hands stay frozen up | `likely` | Skip `said6 = 1.7` when `this.data.keeps` is true (`chapter6-phrase.js:143`) |
| 22 | `650–651` (`reeds_decision`) | `reeds-left` | a, b | `2.92 s` silent gap before 5th wind; `2.56 s` silent dead tail after (`3.06 s` on replay) with no ending cue | `possible` | Shorten `len` from `14.4` to `12.4`, slightly raise `sleeve6` near end |
| 23 | `96–99` (`brill_hall`) | `over-tape` / `freeze` | c | `~3.6 s` walk; line 99 and `freeze6` fire while Hedda is still walking | `possible` | Hold `act === 'freeze'` in `before6` until `!w.walks5.Hedda` |

### Chapter 7
| Rank | Ink line (knot) | Id | Kind | Wait / mismatch | Sureness | Smallest fix |
|---|---|---|---|---|---|---|
| 10 | `495–497` (`curtain`) | `holding-place` | a, b | `6.2 s` Emeric motionless on floor (last `1.0 s` silent) with no line saying he stays down | `likely` | Shorten `len` to `8.0 s` (`held: 3611` keeps him down), add faint `air5`, add *"and stays there."* to line 495 |
| 16 | `625, 633–635` (`holding_decision`) | `holding-restored` | a, b, c | `11.6 s` on floor (`6.0 s` clamped, Emeric motionless, no music) + teacup walk-in lag | `likely` | Give Emeric `lift(p)` breathing, shorten `len` to `14.0 s`, tighten `places-holding` stagger |
| 17 | `625, 638–639` (`holding_decision`) | `holding-left` | c, a, b | Light stays off during walk-in after line 638; line 639 describes arm-folding `6–9 s` late (`1.6 s` dead tail, silent) | `likely` | Fade light on `begin7`, `len: 10.8`, put line 639 arm-folding in past tense |
| 24 | `625, 644–645` (`holding_decision`) | `holding-remade` | a, c | `7.2 s` on floor with Emeric motionless before head turn + teacup walk-in lag | `possible` | Give Emeric `lift(p)` breathing, turn head one five sooner (`len: 13.84 s`) |

### Chapter 8
| Rank | Ink line (knot) | Id | Kind | Wait / mismatch | Sureness | Smallest fix |
|---|---|---|---|---|---|---|
| 1 | `377` (`asks`) | `inward-top` (`Top8`) | a | `#how.known8` hides strip & `#verdict` forever on `Add8` (no `.hang` field) | `sure` | Add `|| I.wait > 0` to `stuck` in `chapter8-top.js:26` |
| 2 | `419–420` (`inward_decision`), `728..876` (`night`) | `evening()` watch mode | a, b | `inward-left` freezes `30.0–31.6 s` silent with no text; `*-left` parts freeze `10.5–33.4 s` with no text or music | `sure` | Cut `inward-left` watch to `7–8 s` with title + fade-out; cap/animate `*-left` in watch mode |
| 5 | `472–479` (`friday`), `923–931` (`solo.go_on`), `334–342` (`alone`) | `inward-all`, `inward-night`, `inward-open` | c, a, b | Lines say arms point at curtain / heads turn while dancers are frozen folded on floor (`frame 3671`, `22+ s` after pass 5) after `1.3–2.2 s` blank pause; `w.look8` unread | `sure` | `inward-all` -> `[1..5]` + read `w.look8`; cut `2.2 s` wait to `0.6 s`; rewrite lines 927–931 & 338 in past tense (or hold `3846`) |
| 8 | `811–812` (`night`) | `mooring-piet-restored` | c | With `mooring_noor == "leave"`, Noor walks off `~11 s` before line 812 says she stands beside you | `sure` | Set `S.side = 'Noor'` in `chapter8-night.js:64` and give her `ARM8` at `S.done` |
| 9 | `738–862` (`night`) | `night-*` post-part lines | c, a | Present-tense narration after dancers have come to rest; `hush` never called; `reeds-restored` hand doesn't shake | `sure` | Put completed lines in past tense, call `sound8('hush')` on line 839, add `shakes6` on `reeds-restored` |
| 15 | after `1100` (`home`) | `closing8` card | a, b | `10.0 s` with buttons `visibility:hidden` and no prompt | `likely` | Show buttons after `2.5–3 s` with fade-in (or on click/keypress) |
| 18 | `985–993` (`flood`) | `flood` | a, c | Up to `27.1 s` silent empty stage while line 985 says *"they all set off"*; gaps explained only at end; line 993 names Oskar | `likely` | Branch line 985 when `c08_lefts > 0`, add soft pulse on empty lights, past tense on line 993 |
| 25 | `911–914` (`solo.go_on`) | `left-foot` | c | Line says left foot crosses seam `5.3 m` after Berit crossed it | `possible` | Move choice `# at: solo-place` to `# at: floor-seam` (or use `# by: floor-seam`) |
| 26 | `970–976` (`solo.stand_there`) | `inward-remade` | c | Present-tense line says she moves one hand / turns head after coming to rest | `possible` | Rewrite lines 974 and 976 in past tense |
| 27 | `707–710` (`wing`) | `pell-crosses` / `cue-red` | c | Red lamp & *"Standing by?"* fire while Pell is still walking `~7.8 s` across stage | `possible` | Hold `act === 'cue-red'` in `before8` until `!w.walks5.Pell` |
| 28 | `1025–1027` (`flood`) | `curtain-in` | c | `clap` delayed `4.5 s`, so BREATH hears applause in silence | `possible` | Start `clap` at `~2.0 s` (or when line 1027 shows) |
| 29 | `831` (`night`) | `ebb-remade` | c | Sunniva stands mid-stage holding hands to empty air until Berit walks on | `possible` | Keep hands down until `B?.on8` (or revise line 831) |
| 30 | `387, 473, 923` | `Add8` (`keys: 0`) | a | `2.0 s` blank verdict/strip when stuck before key appears and hand stirs | `possible` | Start stir/cue at `1.2 s` instead of `2.0 s` (`chapter8-phrase.js:104, 123`) |
