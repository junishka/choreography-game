# G38 proof read: chapters one, two and three

This is a read of what the friend has: `story/chapter1.ink`, `story/chapter2.ink`, `story/chapter2-alone.ink`, `story/chapter3.ink`, `story/chapter3-alone.ink`, and every player-visible string in `play/src` for chapters one to three. Nothing in `` was changed. No browser was started.

Across all three chapters I found no misspellings, no doubled words, no person or place names spelt two ways against `story/bible.md`, no American spellings where British is the rule, no dashes in the story text, no missing full stops, no doubled spaces, no unknown `# music:` cues against `score/score.js`, and no unknown `sound.make()` names. All thirteen faults below are broken or unheard tags and barks, prompts that name the wrong key or count, outdated closing-card copy, and one pair of curly quotation marks.

Note on ink edits: per `MAILBOX.md`, any change to `chapter1.ink`, `chapter2.ink` or `chapter3.ink` drops a player's saved place in that chapter. Where a mend can live in JavaScript alone, I say so.

---

## Faults (worst first)

### 1. Chapter two's three decision try-barks are never heard

**File and line:**
- `play/src/main.js:120`
- `play/src/how.js:16`
- `play/src/chapter2.js` (missing `remark` override; compare `play/src/chapter3.js:238-240`)
- `story/chapter2.ink:489, 497, 505` and `story/chapter2.ink:714-724`

**Text:**
- `play/src/how.js:16`:
  `decide: 'Walk to a choice and press space to hear what it would mean. To decide, hold space there, or the mouse on its line, until the line fills.',`
- `play/src/main.js:120`:
  `w.remark({ boathook: 'restore', stove: 'leave', ambrose: 'remake' }[id] || id, 'try');`
- `story/chapter2.ink:489`:
  `* [Restore it. Casimir dances it in the middle of the porters, and the programme says that Shoal came from here. # decision # voice: SPINE # at: bare-stage # do: stand]`
- `story/chapter2.ink:497`:
  `* [Leave it empty. A light comes on for each dancer, and nobody dances. # decision # voice: BREATH # at: work-light # do: stand]`
- `story/chapter2.ink:505`:
  `* [Remake it. Casimir makes it again, slower, for the people who are here. # decision # voice: HANDS # at: casimir # do: hold]`
- `story/chapter2.ink:714-724`:
  `=== function c02_bark_weighhouse_stage(what, how) ===`
  `- what == "restore" && how == "try":` (lines 717 and 718)
  `- what == "leave" && how == "try":` (lines 720 and 721)
  `- what == "remake" && how == "try":` (lines 723 and 724)

**What is wrong:**
When the player walks to a decision spot on the Weighhouse stage in chapter two and presses space, `main.js:120` only translates chapter one's spot names (`boathook`, `stove`, `ambrose`) into `restore`, `leave` and `remake`. It passes `'bare-stage'`, `'work-light'` or `'casimir'` with `'try'` straight to `c02_bark_weighhouse_stage`. Chapter three remaps its own spot names (`DECIDE_MAP = { belt: 'restore', 'empty-belt': 'leave', 'long-rope': 'remake' }` in `play/src/chapter3.js:238-240`), but `chapter2.js` has no remap. Pressing space on any of chapter two's three decisions stays silent, and all six lines at `chapter2.ink:717-718, 720-721, 723-724` are never heard.

**Mend offered:**
In `play/src/chapter2.js`, override `remark` as `chapter3.js:238-240` does, mapping `'bare-stage': 'restore'`, `'work-light': 'leave'` and `casimir: 'remake'` when `how === 'try'` (or add those three pairs to the map in `play/src/main.js:120`). This needs no ink change and keeps saves intact.

---

### 2. Wrong key prompt while winding in press-once mode

**File and line:**
- `play/src/chapter3-phrase.js:546` (checked against key listener at `play/src/chapter3-phrase.js:159-165`)

**Text:**
- `play/src/chapter3-phrase.js:546`:
  `return this.held('left') ? 'Winding in. Keep holding ←.' : press ? 'Press ← to wind yourself in.' : 'Hold ← to wind yourself in.';`

**What is wrong:**
In press-once mode (`TUNE.pressMode`), pressing `←` once sets `V.left = true` (`chapter3-phrase.js:163`), and releasing the key is ignored (`if (!on) return;` at line 160). Because `this.held('left')` is then true, line 546 tells a press-once player `'Winding in. Keep holding ←.'`, even though holding is not needed and line 545 just above checks `press`.

**Mend offered:**
At `play/src/chapter3-phrase.js:546`:
`return this.held('left') ? (press ? 'Winding in.' : 'Winding in. Keep holding ←.') : press ? 'Press ← to wind yourself in.' : 'Hold ← to wind yourself in.';`
No ink change needed.

---

### 3. Wrong key-action mistake prompts in press-once mode

**File and line:**
- `play/src/chapter3-phrase.js:235`
- `play/src/chapter3-phrase.js:259`
- Checked against key listener at `play/src/chapter3-phrase.js:159-160, 188-194`

**Text:**
- `play/src/chapter3-phrase.js:235`:
  ``this.bad = { t: 2.0, text: `Hold ${NAME3[e.key]} while you press ${NAME3[e.tap]}.` };``
- `play/src/chapter3-phrase.js:259`:
  ``const need = want.tap ? `Hold ${NAME3[want.key]}, and press ${NAME3[want.tap]}.` : want.do === 'press' || want.do === 'on' ? `Hold ${NAME3[want.key]}.` : want.do === 'free' ? `Let go of ${NAME3[want.key]}.` : `Press ${NAME3[want.key]}.`;``

**What is wrong:**
Neither line checks `TUNE.pressMode`. In press-once mode, `keyup` does nothing (`if (!on) return;` at line 160), a `'free'` count is ended by pressing the same key again (lines 188 to 190), and `'press'` or `'on'` toggles on a single press (lines 191 to 194). If a press-once player hits the wrong key on count 8 (`want.do === 'free'`), line 259 says `Wrong key. Let go of space.`, which cannot work because releasing a key is ignored. On holds and two-key counts, both lines tell press-once players to `Hold`.

**Mend offered:**
Check `const press = TUNE.pressMode;` at lines 235 and 259. When `press` is true, say `` `Press ${NAME3[e.key]}, then press ${NAME3[e.tap]}.` `` at line 235; at line 259, use `` `Press ${NAME3[want.key]}, then press ${NAME3[want.tap]}.` `` for `want.tap`, `` `Press ${NAME3[want.key]}.` `` for `'press'` and `'on'`, and `` `Press ${NAME3[want.key]} again to let go.` `` for `'free'`. No ink change needed.

---

### 4. Wrong "Let go of ↓" prompt on counts 18 and 24 in press-once mode

**File and line:**
- `play/src/chapter3-phrase.js:557`
- `play/src/chapter3-phrase.js:573`
- Checked against `play/src/chapter3-phrase.js:39, 47, 160, 185-186`

**Text:**
- `play/src/chapter3-phrase.js:557`:
  ``if (this.hang?.what === 'late' && this.hang.t > .3) { const one = `${e.tap ? `${press ? 'With' : 'Hold'} ${NAME3[e.key]}${press ? ',' : ' and'} press ${NAME3[e.tap]}` : e.free && this.held(e.free) ? `Let go of ${NAME3[e.free]}, and press ${NAME3[e.key]}` : `${e.do !== 'tap' && !press ? 'Hold' : 'Press'} ${NAME3[e.key]}`}`; return `You are late, and Noor is waiting. ${one}.`; }``
- `play/src/chapter3-phrase.js:573`:
  ``if (e.free && this.held(e.free)) return `Let go of ${NAME3[e.free]}, and press ${NAME3[e.key]}.`;``

**What is wrong:**
Counts 18 and 24 are `{ do: 'tap', key: 'up', free: 'down', word: 'up' }` (lines 39 and 47). In press-once mode, releasing `↓` is ignored at line 160, and pressing `↑` clears `V.down` automatically at lines 185 and 186. Neither line 557 nor line 573 checks `!press`, so both tell a press-once player `Let go of ↓, and press ↑.`.

**Mend offered:**
Change `e.free && this.held(e.free)` to `!press && e.free && this.held(e.free)` at both `play/src/chapter3-phrase.js:557` and `573`, so press-once mode says `Press ↑.`. No ink change needed.

---

### 5. Hold-only key instructions inside `# aim:` lines clash with press-once mode

**File and line:**
- `story/chapter2.ink:233, 460, 463`
- `story/chapter3.ink:353, 356`
- Checked against key listeners in `play/src/flock.js:317, 362`, `play/src/chapter2.js:105`, and `play/src/heart.js:9, 17`

**Text:**
- `story/chapter2.ink:233`:
  `Casimir: Backwards, Berit! That's how the way back goes. You look at where you've been. # learn: herring-back kind=flock with=casimir # aim: Run back with the crowd. When they all stop, take your hands off the keys.`
- `story/chapter2.ink:460`:
  `Pell: {Go on, then. No counting.|No counting.} # learn: herring-heart kind=heart at=bare-stage # aim: Dance Herring by heart. Hold space, and watch.`
- `story/chapter2.ink:463`:
  `Pell: {Good. This time I'll look up from the book.|I'm looking.} # learn: top-heart kind=heart at=bare-stage # aim: Dance all of it by heart. Hold space, and watch.`
- `story/chapter3.ink:353`:
  `Noor: {Go on, then. I'll keep quiet.|I'll keep quiet.} # learn: mooring-noor-heart kind=heart with=noor at=belt # aim: Dance Noor's half by heart. Hold space, and watch.`
- `story/chapter3.ink:356`:
  `Noor: {Good. I'll be here when you get to Mooring.|I'll be here.} # learn: mooring-top-heart kind=heart with=noor at=belt # aim: Dance all of it by heart. Hold space, and watch.`

**What is wrong:**
The `# aim:` tags are shown as the `"now:"` line regardless of `TUNE.pressMode`. In press-once mode:
- During `herring-back` (`flock.js:317`), taking your hands off the keys does not stop Berit; the player must press `←` again (as `chapter2.js:105` and `flock.js:362` state).
- During the four by-heart bouts, `heart.js:9` shows `Press space, and watch. Press again to stop.`, while the `"now:"` line above it still says `Hold space, and watch.`.

**Mend offered:**
When the ink files are next changed, remove the hold-only key wording from these five `# aim:` tags so `HOW` carries hold against press mode:
- `chapter2.ink:233`: `# aim: Run back with the crowd, and stop when they all stop.`
- `chapter2.ink:460`: `# aim: Dance Herring by heart.`
- `chapter2.ink:463`: `# aim: Dance all of it by heart.`
- `chapter3.ink:353`: `# aim: Dance Noor's half by heart.`
- `chapter3.ink:356`: `# aim: Dance all of it by heart.`

---

### 6. Prompt names `Shift to run` when running is already automatic and `Shift` is ignored in press-once mode

**File and line:**
- `play/src/chapter3-rope.js:222` (checked against `play/src/chapter3-rope.js:42-53, 151` and `play/src/chapter3.js:210`)

**Text:**
- `play/src/chapter3-rope.js:222`:
  `else say = this.L < 3.4 ? 'Half the rope. Follow Noor (← →, Shift to run).' : 'Keep the rope off the ground (← →).';`

**What is wrong:**
This prompt is only shown while `this.L < 3.4`, when line 151 (`run = this.held('shift') || this.L < 3.4;`) already makes Berit run without `Shift`. On top of that, in press-once mode `held(k)` (lines 50 to 53) only reads `left`, `right` and `space`, never `shift` (which is why `chapter3.js:210` omits `Shift to run` in its `press` text).

**Mend offered:**
At `play/src/chapter3-rope.js:222`:
`else say = this.L < 3.4 ? 'Half the rope. Follow Noor (← →).' : 'Keep the rope off the ground (← →).';`
No ink change needed.

---

### 7. Unknown spot tag `# at: coat` in chapter one's shop

**File and line:**
- `story/chapter1.ink:378` (compare sibling choice at `chapter1.ink:382`)
- Checked against `play/src/sets.js:21-29`, `play/src/shop-gen.js:8-10, 29-31`, `play/src/handling.js:49`, `play/src/main.js:37`, and `play/src/how.js:35`

**Text:**
- `story/chapter1.ink:378`:
  `* * [Keep the programme. # voice: HANDS # at: coat]`
- `story/chapter1.ink:382`:
  `* * [Put it back in the boot. It's working. # voice: KNEE # at: boots]`

**What is wrong:**
None of the `tull-shop` set definitions (`sets.js:21-29`, `shop-gen.js:8-10`, `shop-gen.js:29-31`) defines a `coat` spot, and `how.js:35` has no name for it. `spotOf(c)` at `main.js:37` returns falsy for line 378, so "Keep the programme." falls back to a numbered button (`1`) while its sibling choice at line 382 is placed in the room at `boots`.

**Mend offered:**
Either add a `coat` spot to `tull-shop` in `sets.js` and `shop-gen.js` (and `coat` in `how.js:35`, needing no ink edit), or remove `# at: coat` and `# at: boots` when `chapter1.ink` is next changed if both choices are meant as numbered buttons.

---

### 8. Wrong `"now:"` count shown after the second object in chapter two's store and chapter three's crane cab

**File and line:**
- `story/chapter2.ink:137, 145, 155` (against `chapter2.ink:118, 123`)
- `story/chapter3.ink:167, 177, 187` (against `chapter3.ink:146, 153`)
- Checked against `play/src/main.js:56, 64`

**Text:**
- `story/chapter2.ink:137`:
  `So he bought for thirteen dancers, and then he cut one. # aim: Look at one more thing.`
- `story/chapter2.ink:145`:
  `SPINE: One looks for Odile's name on it. One looks twice. # aim: Look at one more thing.`
- `story/chapter2.ink:155`:
  `You put it back. You'd like to see if he mentions it. # aim: Look at one more thing.`
- `story/chapter3.ink:167`:
  `Noor: There were two. Piet's got the other one. We divided everything very fairly. # aim: Look at one more thing.`
- `story/chapter3.ink:177`:
  `Noor: The postbox is down there. # aim: Look at one more thing.`
- `story/chapter3.ink:187`:
  `Noor: It goes off at eleven. # aim: Look at one more thing.`

**What is wrong:**
Both rooms ask the player to look at two things (`chapter2.ink:118, 123`; `chapter3.ink:146, 153`). Each of the three object stitches tags its final line `# aim: Look at one more thing.` unconditionally. On the second object, `main.js:64` displays that aim and waits for space while `"now:"` tells the player `Look at one more thing.`, even though two objects have already been seen and pressing space moves straight on to `= glass` or `= swing` with no third object offered.

**Mend offered:**
When these ink files are next changed, make the tag conditional (using `# aim: none`, already handled at `main.js:56`):
- On `chapter2.ink:137, 145, 155`: `# aim: {c02_objects == 0:Look at one more thing.|none}`
- On `chapter3.ink:167, 177, 187`: `# aim: {c03_objects == 0:Look at one more thing.|none}`

---

### 9. Unheard bark call `remark('floor', 'kneel')` in the shop count bout

**File and line:**
- `play/src/bout.js:78` (compare `play/src/world.js:76` and `story/chapter1.ink:963-964`)

**Text:**
- `play/src/bout.js:78`:
  `else if (on) { this.w.b.want.kneel = 1; if (!this.found) { this.found = true; this.w.remark('floor', 'kneel'); } }`
- `story/chapter1.ink:963-964`:
  `- what == "floor" && how == "touch":`
  `    HANDS: There's a floor here.`

**What is wrong:**
Outside a bout in `tull-shop`, kneeling calls `this.remark('floor', 'touch')` (`world.js:76`), which matches `chapter1.ink:963`. Inside `laying-out-tape`, pressing Down calls `this.w.remark('floor', 'kneel')`, which matches nothing in `bark_tull_shop` and is silently dropped.

**Mend offered:**
Change `'kneel'` to `'touch'` at `play/src/bout.js:78`. No ink change needed.

---

### 10. Bout bark calls with no matching handler in ink

**File and line:**
- `play/src/bout.js:29-34, 73, 80` vs `story/chapter1.ink:1001-1002`
- `play/src/phrase.js:91` vs `story/chapter2.ink:714-753`

**Text:**
- `play/src/bout.js:73`:
  `if (this.offs <= 3) this.w.remark(this.id, 'off' + this.offs); else this.w.remark(this.id, 'help');`
- `play/src/bout.js:80`:
  `if (this.idle > TUNE.helpIdle && this.started && !this.help) { this.help = true; this.idle = 0; this.w.remark(this.id, 'help'); }`
- `story/chapter1.ink:1001-1002`:
  `- what == "laying-out-arms" && how == "off1":`
  `    Ambrose: Not quite. Five, four, and then five on the one leg.`
- `play/src/phrase.js:91`:
  `if (this.idle > 14 && !this.told.help && this.state !== 'run' || this.hang?.t > 6 && !this.told.help) { this.told.help = 1; w.remark(this.id, 'help'); }`

**What is wrong:**
- In `tide-steps`, `laying-out-arms` defines three `off` entries (`bout.js:31-34`) and calls `remark('laying-out-arms', 'off2')`, `'off3'` and `'help'` (`bout.js:73, 80`), but `bark_tide_steps` only handles `off1` (`chapter1.ink:1001-1002`).
- On `weighhouse-stage` in chapter two, `phrase.js:91` calls `w.remark('herring-middle', 'help')` after 14 seconds idle or 6 seconds hung, but `c02_bark_weighhouse_stage` (`chapter2.ink:714-753`) has no branch for `"herring-middle"`.

**Mend offered:**
When the ink files are next changed, add `off2`, `off3` and `help` branches for `"laying-out-arms"` after `chapter1.ink:1002`, and a `help` branch for `"herring-middle"` in `c02_bark_weighhouse_stage` near `chapter2.ink:746`.

---

### 11. Unheard bark branches in ink whose zone, trigger or `off` code never fires

**File and line:**
- `story/chapter1.ink`:
  - `819-822` (`training-door`/`thing`, `early`): `main.js:90, 126-127, 144` only calls `early()` in `tull-shop`.
  - `823-830` (`room` `run`; `pell` `off1`/`off2`/`off3`): `rooms.js:18` has no `room` zone and `training-room` has no `pell` bout.
  - `835-838` (`strap` `touch`; `aisle` `run`): `rooms.js:26` has neither in `tram.zones`.
  - `873-876` (`neighbour` `near`; `dog` `run` in `patten-row`): absent from `barks.js:3` and `shop-gen.js:50`.
  - `943-944` (`calendar` `near`) and `947-948` (`kettle-curtain` `near` in `tull-shop`): present in `barks.js:4` and `genShop.zones` (`shop-gen.js:7`), but omitted from `boxShop.zones` (`shop-gen.js:28`), which is the default art mode (`art.js:11`, `main.js:20`).
  - `953-956` (`boathook` `touch`/`run`) and `961-962` (`key-machine` `touch`): absent from `tull-shop` zones.
  - `989-992` (`neighbour` `near`; `lamp` `run` in `tide-steps`): absent from `barks.js:5`.
  - `995-1000` (`ambrose-down` `off1`/`off2`/`off3`): `Lean` (`bout.js:94-99`) never calls `remark`.
  - `1082-1087` (`restore`/`leave`/`remake` `try` in `bark_weighhouse_stage`): chapter one's decision happens in `tull-shop` (`chapter1.ink:616-629`), not on `weighhouse-stage`.
- `story/chapter2.ink`:
  - `650-653` (`crowd` `near`/`run` in `tram-terminus`): `chapter2-sets.js:39` has only `window` in `square.zones`.
  - `731-732` (`ambrose-pairs` `near` in `c02_bark_weighhouse_stage`): absent from `stage.zones` (`rooms.js:40`).
- `story/chapter3.ink`:
  - `670-671` (`mooring-rope` `off3`): `Rope` (`chapter3-rope.js:160, 177, 181`) only emits `'off1'`, `'off2'` and `'help'`.
  - `700-701` (`mooring-again` `off2`): `PHRASES3['mooring-again'].off` (`chapter3-phrase.js:72`: `off: (what, n) => n >= 24 ? 'off3' : 'off1'`) never returns `'off2'`.
  - `718-719` (`mooring-post` `off3`): `Post` (`chapter3-post.js:73, 93, 117`) only emits `'off1'`, `'off2'` and `'help'`.

**Text (examples):**
- `story/chapter1.ink:943-944`:
  `- what == "calendar" && how == "near":`
  `    SPINE: This calendar has said March for four years.`
- `story/chapter1.ink:947-948`:
  `- what == "kettle-curtain" && how == "near":`
  `    HANDS: Two cups. One's facing the wall.`
- `story/chapter3.ink:700-701`:
  `- what == "mooring-again" && how == "off2":`
  `    KNEE: That was me. You're welcome.`
- `play/src/chapter3-phrase.js:72`:
  `off: (what, n) => n >= 24 ? 'off3' : 'off1',`

**What is wrong:**
These bark lines can never play in the shipped game. Two of them are plain omissions in code (`calendar` and `kettle-curtain` dropped from `boxShop.zones`, and `mooring-again` skipping `'off2'`); the rest appear to be zones or old mechanics that were removed without clearing the ink branches.

**Mend offered:**
In JavaScript (no ink change): add `['calendar', 1.75, .25]` and `['kettle-curtain', 5.2, .25]` to `boxShop.zones` at `play/src/shop-gen.js:28`, and in `play/src/chapter3-phrase.js:72` return `'off2'` for the knee/leg count before 24 (for instance `n >= 24 ? 'off3' : n >= 20 ? 'off2' : 'off1'`). For the remaining branches, either add their zones and triggers in JS if still wanted, or trim unused ink branches when the ink is next edited.

---

### 12. Closing cards for chapters one and two say "The rest is being made." above a button to the next chapter

**File and line:**
- `play/src/how.js:43` (beside `play/src/chapter2.js:58-59`)
- `play/src/chapter2.js:54` (beside `play/src/chapter3.js:108-115`)

**Text:**
- `play/src/how.js:43`:
  `last: 'This was the first chapter of eight. The rest is being made.',`
- `play/src/chapter2.js:54`:
  `el('p', 'last', 'This was the second chapter of eight. The rest is being made.');`

**What is wrong:**
On chapter one's closing card, `onward()` (`chapter2.js:59`) immediately places a `Go on to the second chapter` button under this line. On chapter two's closing card, `onward3()` (`chapter3.js:114`) places a `Go on to the third chapter` button under this line. Saying `The rest is being made.` is only accurate on chapter three's closing card (`chapter3.js:96`), where chapter four is still shut (`SHUT4`).

**Mend offered:**
Change `how.js:43` to `'This was the first chapter of eight.'` (or keep `'The rest is being made.'` only when `!window.MARKING_STORY_2`), and change `chapter2.js:54` to `'This was the second chapter of eight.'` while chapter three is open. No ink change needed.

---

### 13. Curly quotation marks on one line in chapter two

**File and line:**
- `story/chapter2.ink:336` (compare straight quotes at `story/chapter2.ink:303` and `story/chapter3.ink:417`)

**Text:**
- `story/chapter2.ink:336`:
  `    It's one page. “Dear Miss Lome, I did not see you dance last night. I would still like to.” # object: letter`

**What is wrong:**
This is the only line in chapters one to three that uses curly double quotation marks (`“` U+201C and `”` U+201D). Every other quoted passage in chapters one to three uses straight ASCII double quotes (`"`).

**Mend offered:**
When `chapter2.ink` is next edited, replace `“` and `”` with straight `"` at line 336.

---

## Things that look like faults and are not

1. **The dedication in `play/src/how.js:40`** (`forWhom`): read in a copy with the name taken out. Not a fault.
2. **`BREATH` lines with no capital letter and no final full stop** (for example `chapter1.ink:54, 98, 137, 194, 239`, `chapter2.ink:230, 425, 440`, `chapter3.ink:226, 607, 697`): deliberate rule for the `BREATH` voice (`story/bible.md:370`: "No capital, no final full stop.").
3. **`37½` on Berit's last (`play/src/sets.js:103`) against `Size thirty-eight.` (`story/chapter1.ink:639`)**: deliberate; the wooden last on the shelf is her old size from twenty years ago (`chapter1.ink:342`).
4. **`T. TULL` on Ambrose Tull's shop sign (`play/src/sets.js:59, 82`, `play/src/shop-gen.js:51`)**: deliberate; the shop was his uncle's (`story/bible.md:186`, `chapter1.ink:930`).
5. **`B. LOAM` (`story/chapter3.ink:571`) and `VOLD, DANCE` wearing to `OLD` (`story/chapter2.ink:584`)**: deliberate in-world touches (the gatekeeper's misspelling of Lome, and a worn brass plate).
6. **Disagreeing opening-night wait times (`Ten minutes` at `chapter1.ink:557`, `Ninety seconds` at `chapter2.ink:284`, `As long as it takes to read a letter twice.` at `chapter3.ink:234`)**: deliberate unreliable memories (`story/bible.md:127-138`).
7. **Disagreeing dance counts (`five and six` against `two, five and four` at `chapter1.ink:271-273, 522`; `twelve` against `thirteen` at `chapter2.ink:74, 78, 86, 384-399`)**: deliberate; testing the counts is the core of the game.
8. **`Turn in for two, walk for four, and stop on six.` (`chapter2.ink:92`) and `Four of them are walking.` (`chapter2.ink:625`) beside `Hold right for five counts, and let go on 6.` (`chapter2.js:102`, `phrase.js:17`)**: consistent; counts 1 and 2 turn in, counts 3 to 6 walk and stop on 6, holding `→` through 5 and releasing on 6.
9. **`how.js:28, 30, 31` in press-once mode (`Press space to stand ready... press again while the 5 is red.`)**: matches `main.js:125` and `bout.js:65-67`, where the first press stands ready and starts the hold on count 1, so the next press ends it on 5.
10. **Interrupted and trailing lines (`and four to.` at `chapter1.ink:439`; `actually that would be` at `chapter1.ink:137`)**: deliberate; Ambrose's hand finishes the sentence by hitting the bench on line 440, and `BREATH` trails off.
11. **Accepted British forms and CSS list dashes**: `learned` (`chapter1.ink:795`, `chapter2.js:108`, `top.js:241`, `chapter3.js:216`, `bible.md:397`), `spelled` (`chapter1.ink:1038`), `leaned` (`chapter3.ink:72`), `bath` as a verb (`chapter2.ink:706`), `nosy` (`chapter1.ink:109`), `postbox` (`chapter3.ink:177`), `Goodnight` (`chapter3.ink:524`), and the choice-list marker `content: '– ';` in `play/src/style.css:19, 32` (UI list dash, not story prose).

---

## Files read

### Story files
- `story/chapter1.ink`
- `story/chapter2-alone.ink`
- `story/chapter2.ink`
- `story/chapter3-alone.ink`
- `story/chapter3.ink`
- `story/marking.ink`
- `story/state.ink`
- `story/bible.md`
- `story/HANDOFF.md`
- `story/check/rules.cjs`
- `story/check/words.cjs`
- `story/check/words.mjs`

### Play source files (chapters one to three and shared UI/engine)
- `play/src/index.html`
- `play/src/style.css`
- `play/src/front.css`
- `play/src/again.js`
- `play/src/art.js`
- `play/src/barks.js`
- `play/src/beside.js`
- `play/src/body.js`
- `play/src/book.js`
- `play/src/bout.js`
- `play/src/clip.js`
- `play/src/company.js`
- `play/src/draw.js`
- `play/src/drawn.js`
- `play/src/elbow.js`
- `play/src/figure.js`
- `play/src/flock.js`
- `play/src/front.js`
- `play/src/handling.js`
- `play/src/heart.js`
- `play/src/how.js`
- `play/src/lead.js`
- `play/src/main.js`
- `play/src/passage.js`
- `play/src/phrase.js`
- `play/src/remembered.js`
- `play/src/rise.js`
- `play/src/roll.js`
- `play/src/rooms.js`
- `play/src/saved.js`
- `play/src/sets.js`
- `play/src/shop-gen.js`
- `play/src/sound.js`
- `play/src/story.js`
- `play/src/tint.js`
- `play/src/top.js`
- `play/src/tuning.js`
- `play/src/walks.js`
- `play/src/watched.js`
- `play/src/whereto.js`
- `play/src/which.js`
- `play/src/world.js`
- `play/src/chapter2.js`
- `play/src/chapter2-bench.js`
- `play/src/chapter2-people.js`
- `play/src/chapter2-sets.js`
- `play/src/chapter2-street.js`
- `play/src/chapter2-walk.js`
- `play/src/chapter3.js`
- `play/src/chapter3-binoculars.js`
- `play/src/chapter3-clip.js`
- `play/src/chapter3-coat.js`
- `play/src/chapter3-farbank.js`
- `play/src/chapter3-hat.js`
- `play/src/chapter3-move.js`
- `play/src/chapter3-people.js`
- `play/src/chapter3-phrase.js`
- `play/src/chapter3-post.js`
- `play/src/chapter3-rope.js`
- `play/src/chapter3-sets.js`
- `play/src/chapter3-top.js`
- `play/src/chapter3-walks.js`
- `play/src/chapter3-watched.js`
- `play/src/modelled/index.js` (and grepped all other files in `play/src/modelled/` for visible strings; only `index.js:54` `'Loading.'` is shown to a player)

### Reference files checked
- `MAILBOX.md` (top and bottom entries, including the G38 entry of 2026-12-31, 15:42 UTC)
- `HANDOFF.md`
- `play/HANDOFF.md`
- `play/build.mjs`, `play/build2.mjs`, `play/build3.mjs`
- `play/art/art.json` (lines 1 to 155)
- `score/score.js` (lines 1 to 300, 830 to 935, and 2460 to 2531, to verify every `# music:` cue and `sound.make()` name against `CUE_TABLE`, `ALIASES` and `TRIM`)

---

## What I did not read

- Story files for later chapters and outlines: `story/chapter4.ink` to `chapter8.ink` (and their `-alone.ink` and `-asks.ink` files), `story/outline.md`, `story/outline-eight.md`, `story/dance-list.md`.
- Play source files for chapters four to seven: `play/src/chapter4*.js`, `chapter5*.js`, `chapter6*.js`, `chapter7*.js`, and `play/src/modelled/four.js`, `piet.js`, `piet-ink.js`.
- The geometry and shader code in `play/src/modelled/` outside `index.js`, beyond grepping for quoted player-visible strings.
- Built bundles and shell outputs: `play/dist/`, `index.html`, `cg.html`, `shell/`, `src/`.
- Raster artwork (PNG and WebP files under `play/art/`), so any lettering painted straight into an illustration rather than drawn by code was not inspected by eye.
- `motion/motion.json`, `play/vendor/`, `design/`, `tools/`, and the rest of `score/` outside `CUE_TABLE`, `ALIASES` and `TRIM` in `score/score.js`.
