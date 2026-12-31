# G37: The far-bank scene, read

A read of the far-bank scene in `story/chapter3.ink` (knot `far_bank`, lines 493 to 515, and the `far-*` remarks in `bark_crane_quay`, lines 643 to 659), `play/src/chapter3-farbank.js`, the hooks in `play/src/chapter3.js`, `play/src/chapter3-sets.js`, `play/src/main.js`, `play/src/world.js`, `play/src/modelled/index.js` and `play/src/modelled/things.js`, and the pictures in `play/art/chapter3/` (`far-bank.jpg`, `crane-quay.jpg`, `binoculars-a.jpg`, `cab-binoculars.webp`, `crane-cab.jpg` and `long-quay.jpg`).

**Nothing in `` was changed. No browser was started.**

`far-bank.jpg` is 2000 by 857 pixels. All positions below are given as fractions of its width (`W`) and height (`H`), along with the code coordinates in `THINGS` (`play/src/chapter3-farbank.js`, lines 19 to 26), where `WIDE = 2000` and `tall = 857`.

---

## 1. Each thing a player can find in the scene

The view opens at `START = [1010, 430]` (`0.505 W, 0.502 H`), just above the pale colonnaded building. Six things are listed in `THINGS`.

### 1.1 `far-bridge` (`bridge`)

- **Ink (`story/chapter3.ink`, line 644, under `- what == "far-bridge" && how == "look":` at line 643):**
  > `There's another bridge, a long way off. It's up for the night.`
- **Where it is in `far-bank.jpg`:**
  - Code hotspot (`chapter3-farbank.js`, line 20): `(197, 335)`, radius `62` (`0.099 W, 0.391 H`, radius `0.031 W` by `0.072 H`).
  - Painted bridge: spans `0.00 to 0.27 W` at `0.39 to 0.44 H`. Its two raised middle leaves sit at `0.071 to 0.114 W, 0.362 to 0.422 H` (centre `0.093 W, 0.392 H`). The code hotspot lands cleanly in the gap between the raised leaves.
- **Does the line say what is there?**
  - **Mostly yes.** There is a second bridge far in the background behind the dock buildings and cranes, and both middle leaves are standing straight up with no ship passing through.
  - **What differs:** "up for the night" is an inference rather than something the paint itself proves (a raised lifting bridge could also be open for river traffic), though it fits a late-night harbour well. Also, if a player pans straight up-left from `START` and finds `far-bridge` before seeing the foreground tram bridge, "another bridge" has no bridge in the scene yet to refer back to (the foreground bridge sits below the binocular barrels when looking at `bridge`).

### 1.2 `far-tram` (`tram`)

- **Ink (`story/chapter3.ink`, line 646, under `- what == "far-tram" && how == "look":` at line 645):**
  > `The tram has stopped on the bridge. Everybody in it is looking at a telephone.`
- **Where it is in `far-bank.jpg`:**
  - Code hotspot (`chapter3-farbank.js`, line 21): `(255, 528)`, radius `82` (`0.128 W, 0.616 H`, radius `0.041 W` by `0.096 H`).
  - Painted tram: a low-floor articulated tram spanning `0.055 to 0.197 W, 0.567 to 0.656 H` (centre `0.126 W, 0.612 H`), on a stone-and-iron arch bridge across `0.00 to 0.31 W, 0.55 to 0.77 H`. The code hotspot hits the middle of the tram.
- **Does the line say what is there?**
  - **No.** Two things differ clearly from the picture:
    1. **"Everybody in it is looking at a telephone."** Zoomed to 400%, the lit yellow windows hold only tiny, indistinct grey-brown shapes. No faces, bent heads, hands or glowing screens can be made out at all. The art brief (`design/chapter3/pictures.md`, line 94) asked for "windows lit, nearly empty ... nobody else readable", and the painting follows that.
    2. **"The tram has stopped on the bridge."** The tram sits in the middle of the span with bright white headlights shining down the empty track ahead and no tram stop, signal or obstacle in front of it. It looks still only because `far-bank.jpg` is a static painting (just as the ferry below it has bow foam and a wake yet does not move). Telling the player it has stopped makes them look for a reason in the picture that is not there.

### 1.3 `far-ferry` (`ferry`)

- **Ink (`story/chapter3.ink`, lines 648 to 649, under `- what == "far-ferry" && how == "look":` at line 647):**
  > Line 648: `That's the last ferry, with its lights on a string. Somebody will tie it up on the other side.`
  > Line 649: `HANDS: We know how, now.`
- **Where it is in `far-bank.jpg`:**
  - Code hotspot (`chapter3-farbank.js`, line 22): `(642, 706)`, radius `88` (`0.321 W, 0.824 H`, radius `0.044 W` by `0.103 H`).
  - Painted ferry: hull, cabin, bow foam and string lights span `0.264 to 0.378 W, 0.742 to 0.880 H` (centre `0.321 W, 0.823 H`; reflections reach down to `0.95 H`). The code hotspot sits squarely on the boat.
- **Does the line say what is there?**
  - **Mostly yes, with two snags:**
    1. **Matches:** There is a small single-deck ferry on the water with five lit cabin windows and a string of warm bulbs hung from stern mast to central mast to bow pole.
    2. **Direction ("on the other side"):** The stern flag and trailing wake are on the left (`0.264 W`), and the pointed bow with white foam is on the right (`0.378 W`), angled slightly down-right away from the far (west) bank and towards Berit's own (east) bank. Since Berit is already looking across at "the other side", saying "tie it up on the other side" is ambiguous: the boat appears to be heading towards *this* side (or downriver to the right), not into the far bank.
    3. **Line 649 (`HANDS: We know how, now.`):** Nothing in the picture shows tying up, and nothing in chapter 3 teaches Berit to tie a boat or a mooring knot (she leans on a rope, winds herself in a loose wrap, and in `remake` the rope is "tied to the bollard already" at line 483). Also, `story/bible.md` (line 144) notes Berit worked on the ferries years ago, so she would not only know how *now*.

### 1.4 `far-fox` (`fox`)

- **Ink (`story/chapter3.ink`, line 651, under `- what == "far-fox" && how == "look":` at line 650):**
  > `A fox is standing under the street lamp. It looks as if it's about to begin.`
- **Where it is in `far-bank.jpg`:**
  - Code hotspot (`chapter3-farbank.js`, line 23): `(1080, 575)`, radius `66` (`0.540 W, 0.671 H`, radius `0.033 W` by `0.077 H`).
  - Painted fox: spans `0.531 to 0.550 W, 0.654 to 0.688 H` (centre `0.541 W, 0.671 H`), facing left at the top of the curved stone steps. The tall street lamp stands just behind and right of it (`0.556 to 0.562 W, 0.562 to 0.665 H`), throwing a wide cone of light straight across the fox. The code hotspot is dead centre on the fox.
- **Does the line say what is there?**
  - **Yes.** The fox stands squarely in the bright pool of light from the street lamp (strictly a couple of metres forward-left of the post, directly inside its beam), all four feet planted, ears up, alone at the top of the steps as if on a stage mark. "It looks as if it's about to begin." is dry dancer's humour rather than a literal posture (the fox is standing still, not crouching or stepping), which fits the framing of the spotlight on the landing.

### 1.5 `far-hospital` (`hospital`)

- **Ink (`story/chapter3.ink`, line 653, under `- what == "far-hospital" && how == "look":` at line 652):**
  > `An ambulance has come in at the hospital. You'll probably meet whoever it is next week.`
- **Where it is in `far-bank.jpg`:**
  - Code hotspot (`chapter3-farbank.js`, line 24): `(1880, 490)`, radius `105` (`0.940 W, 0.572 H`, radius `0.053 W` by `0.123 H`).
  - Painted hospital and ambulance: the grey seven-storey hospital block spans `0.818 to 1.000 W, 0.307 to 0.650 H`. The ambulance canopy with a glowing red cross sits at `0.943 to 0.990 W, 0.570 to 0.625 H` (the red cross at `0.963 W, 0.583 H`). The white ambulance sits under that canopy at `0.948 to 0.962 W, 0.594 to 0.625 H` (centre `0.955 W, 0.610 H`, pixel `(1910, 523)`). The code hotspot sits slightly left and above the ambulance, between the main glass doors (`0.922 W, 0.608 H`) and the ambulance bay, with a wide `105`-pixel radius that covers the canopy, ambulance and lower entrance.
- **Does the line say what is there?**
  - **Mostly yes.** There is a white ambulance parked under the glowing red cross at the hospital bay, with red light reflected on the wet tarmac beneath it. Looking closely, the windscreen faces out towards the gate, so it has reversed into the bay (normal for an arrived ambulance, though it could equally be waiting to go out). "has come in" fits a still picture well.
  - **One small gap:** The huge lit upper half of the hospital (`0.31 to 0.45 H`) sits outside the `105`-pixel trigger radius (which stops at `y = 385`, `0.449 H`), so resting on the lit ward windows gives no line.

### 1.6 `far-window` (`window`)

- **Ink (`story/chapter3.ink`, lines 655 and 657):**
  - Line 655 (under `- what == "far-window" && how == "look":` at line 654):
    > `There's a man at the lit window. He's looking up at the crane.`
  - Line 657 (under `- what == "far-window" && how == "eleven":` at line 656):
    > `It's eleven. The window goes dark, and you can't tell if he's still there.`
- **Where it is in `far-bank.jpg`:**
  - Code hotspot (`chapter3-farbank.js`, line 25): `(1373, 455)`, radius `58` (`0.687 W, 0.531 H`, radius `0.029 W` by `0.068 H`).
  - Code `GLASS` (`chapter3-farbank.js`, line 27): `box: [1363, 449, 20, 34]` (`0.6815 to 0.6915 W, 0.5239 to 0.5636 H`, centre `0.687 W, 0.544 H`), glow `[1373, 463, 40]` (`0.687 W, 0.540 H`).
  - Painted school and figure: the three-storey dark brick school spans `0.605 to 0.878 W, 0.433 to 0.708 H`. The single lit top-floor window is at `0.6815 to 0.6915 W, 0.524 to 0.564 H`, and the dark backlit silhouette of a standing figure fills its lower half at `0.685 to 0.689 W, 0.539 to 0.561 H` (8 by 19 pixels).
- **Does the line say what is there?**
  - **Line 655 (`look`): Partly yes, with one clear mismatch in the picture and a larger mismatch across the scene's pictures.**
    1. **"He's looking up at the crane."** In `far-bank.jpg`, the figure is a faceless 8-by-19-pixel silhouette standing straight at the glass. No face, chin tilt or gaze direction is visible, so nothing in the picture shows him looking *up*, let alone up at the crane cab forty metres above Berit.
    2. **Cross-picture disagreements (`play/art/chapter3/`):**
       - *Camera height:* `far-bank.jpg` is painted from high up looking down onto roofs, bridge and river (`design/chapter3/pictures.md`, line 94: "seen from high up"), even though in `far_bank` Berit and Noor are standing at ground level under the crane (`chapter3.ink`, line 497: "I'm usually up there for this.").
       - *Window shape and bank layout:* `binoculars-a.jpg` (seen from the cab at line 183) shows a wide horizontal six-pane rectangular classroom window (`3 by 2`). `crane-quay.jpg` shows a low, almost empty dark far bank with a single square four-pane lit window to the **left** of centre (`0.373 W, 0.460 H`), and `crane-cab.jpg` shows a small gable-roofed building to the left with one small four-pane window. `far-bank.jpg` shows a tall, narrow, slightly arched upright window in a grand three-gabled brick school to the **right** of centre (`0.687 W`), on a busy lit waterfront.
  - **Line 657 (`eleven`): Yes.** `unlit()` (`chapter3-farbank.js`, lines 167 to 174) replaces the lit glass with the neighbouring dark window (`from: [26.4, 0.6]`) and cools the warm light on the bricks over `0.09 s` (`line 78`). In a Python simulation of `unlit()` on `far-bank.jpg`, the pane switches off cleanly and hides the figure completely, leaving only a very faint warm rim on the bricks outside the `40`-pixel glow radius. `S.farDark = 1` (`line 77`, used in `chapter3-sets.js`, lines 212 to 220) also puts out the little yellow window and its water reflection back on `crane-quay.jpg`, so when Berit lowers the binoculars the quay matches.

---

## 2. Anything in the picture worth a line that has none

The gilded spire (`~0.39 W, 0.33 H`), the dark dome (`~0.59 W, 0.34 H`) and the pale yellow colonnaded building (`~0.46 to 0.58 W, 0.49 to 0.61 H`) are left out on purpose; no lines are offered for them and no real place is named.

1. **The Weighhouse (strongly worth a line):**
   - **Where:** `0.308 to 0.440 W, 0.432 to 0.659 H` (centre `~0.372 W, 0.545 H`; warm lamp and big green double loading doors at `0.391 W, 0.580 to 0.640 H`; low side annex to `0.456 W`).
   - **Why:** `design/chapter3/pictures.md` (line 94) explicitly asked for it as item (2) of the picture: *"left of the middle, at the water's edge, a squat old brick weigh-house with one lamp over a big door."* It is one of the largest, most brightly lit foreground buildings on the whole waterfront, sitting directly between `fox` and `ferry`/`tram` with the only glowing doorway lamp on the embankment. It is also the theatre at the heart of the game, coming down in six weeks for the flood barrier. Leaving it completely silent is the single biggest missed beat in the picture.
2. **The hospital's lit upper wards (worth considering):**
   - **Where:** `0.818 to 1.000 W, 0.310 to 0.550 H` (lit stairwell column around `0.918 W, 0.35 to 0.53 H` and lit ward rows at `0.83 to 0.90 W, 0.37 to 0.46 H`).
   - **Why:** This is Vessen General, where Berit herself works (and where Sunniva works three floors above her in chapter 5). At present `far-hospital` triggers only around the lower entrance and ambulance bay; panning up onto the rows of lit night wards yields silence. Either a separate quiet line for the upper floors or widening/adjusting `far-hospital` so the building itself is acknowledged would stop those bright windows from feeling dead.
3. **The semicircular stone landing steps under the fox (minor; watch hotspot overlap):**
   - **Where:** `0.460 to 0.605 W, 0.677 to 0.758 H` (centre `~0.533 W, 0.715 H`).
   - **Why:** Wide curved stone steps going straight down into the river water look like Vessen's tide steps (where pattens are left out at spring tides, as in chapter 1). However, they sit directly inside the bottom edge of `far-fox`'s `66`-pixel radius (`y = 575 + 66 = 641`, `0.748 H`), so a separate hotspot would crowd `fox`; if used at all, the steps belong inside `far-fox` or slightly lower on the water edge.
4. **The tall dark brick chimney behind the Weighhouse (minor):**
   - **Where:** `0.357 to 0.367 W, 0.352 to 0.440 H` (with a smaller stack at `0.346 W, 0.415 H`).
   - **Why:** `story/bible.md` (line 29) mentions Vessen's sugar works ("makes the air taste burnt when the wind is in the east"), and `chapter3.ink` (line 575) already puts a container marked `SUGAR` on the dock road. Because the chimney is unlit and directly above the Weighhouse, it is a smaller optional detail rather than a must-have.
5. **The idle harbour cranes on the far left and mid-left (minor; crowding risk):**
   - **Where:** dark lattice quayside crane at `0.028 to 0.058 W, 0.344 to 0.517 H`; construction tower crane at `0.130 to 0.180 W, 0.335 to 0.415 H`; harbour crane behind the left houses at `0.280 to 0.315 W, 0.305 to 0.410 H`.
   - **Why:** Noor drives a crane on the east bank, so dark, idle cranes across the river fit the chapter. However, the waterside crane at `0.043 W` sits well outside `room().x[0]` (`0.117 W` on a `1512 by 860` window), so clamping it via `goal()` would stack it directly beside `far-bridge` (`0.099 W`, also clamped to `0.117 W`). The mid-left crane at `0.298 W, 0.358 H` has more space, though it is faint against the dark sky.
6. **The lit modern office block behind the Weighhouse (`0.365 to 0.452 W, 0.410 to 0.465 H`):**
   - Not necessarily in need of its own line (the scene should stay spare, not crowded), **except** that it is prominently lit right in the upper-left corner of the opening binocular view (`START`), which contradicts `bark_long_quay` (line 593: `That's the west bank. The offices have gone home, and there's one window still lit.`). Either a passing night-cleaners remark or leaving it quiet while being aware of that clash with line 593 is worth weighing.

---

## 3. Each line against the text rules

Checked against the rules in `HANDOFF.md` (lines 47 to 49, 142, 163), `story/bible.md` ("When: now", line 27; Berit, line 146; Noor, lines 235 to 252; HANDS, lines 376 to 380; "Plain telling" and "Pace", lines 564 to 586), and `story/outline.md` (lines 52 to 54, 69 to 70, 85).

No line in `far_bank` or `far-*` contains em dashes, en dashes or spaced dashes. None of these lines is matched by a text regex in `play/src/chapter3*.js` (the only regex matches in `chapter3.js` are lines 158 and 160).

### Knot `far_bank` (`story/chapter3.ink`, lines 497 to 513)

1. **Line 497:**
   `Noor: It's nearly eleven. I'm usually up there for this. # act: glasses-out # aim: Take the binoculars from Noor.`
   - **Check:** Mostly clean and very true to Noor's terse voice. One small bridge/pronoun gap if the player skipped the binoculars in the cab (`c03_saw_window` is `false`), because `this` and `up there` have no noun in the exchange yet (the cab was 300 lines earlier, and this line lands straight after the emotional decision ending with no bridge).
   - **Rules strained:** *"Every 'it', 'she', 'that' and 'them' has its noun inside the same exchange."* (`story/bible.md`, line 568); *"to make the dialogue simpler I think you did omit some context and bridges, at times it sounds choppy"* (`HANDOFF.md`, line 142).
   - **Offered rewording (keeps `# act: glasses-out` and `# aim:`):**
     `Noor: Nearly eleven. I'm usually up in the cab for this. # act: glasses-out # aim: Take the binoculars from Noor.`

2. **Line 500 (under `{ c03_saw_window:` at line 499):**
   `Berit: The window that goes off?`
   - **Check:** Clean. Short (5 words), dry Berit voice, directly recalls Noor's line 187 (`It goes off at eleven.`). No rule broken.

3. **Line 502 (under `- else:` at line 501):**
   `Berit: For what?`
   - **Check:** Clean on its own (2 words, natural question). No rule broken.

4. **Line 505:**
   `Noor: It's not much. Have a look.`
   - **Check:** Clean when `c03_saw_window` is `true` ("It" points back to line 500). **Broken when `c03_saw_window` is `false`:** Berit has just asked `For what?` (line 502), and Noor replies `It's not much. Have a look.` without ever saying what "it" is.
   - **Rules broken:** *"Every 'it', 'she', 'that' and 'them' has its noun inside the same exchange."* (`story/bible.md`, line 568); *"A mystery is a question the player can put into words. If a player couldn't say what they don't know yet, it is not a mystery, it is a gap."* (`story/bible.md`, line 576).
   - **Offered rewording (keeps `c03_saw_window`):**
     `Noor: {c03_saw_window:It's not much.|A light across the river goes off at eleven.} Have a look.`

5. **Line 507:**
   `* [Take the binoculars. # at: noor]`
   - **Check:** Clean. Matches `# aim: Take the binoculars from Noor.` and uses a plain action verb. No rule broken.

6. **Line 509:**
   `- Noor: Look round first. The school's the one with one light on. # act: glasses-take # learn: far-bank kind=far with=noor # aim: Look along the far bank. At eleven, be on the lit window in the school.`
   - **Check:** **Broken in two places.**
     1. In the spoken line, `"The school's the one with one light on."` disagrees slightly with `far-bank.jpg`, where two other buildings visible right at `START` (`0.493 W, 0.481 H` and `0.600 W, 0.564 H`) also have one lit window, and the Weighhouse has one outdoor lamp on.
     2. In `# aim:`, `"Look along the far bank. At eleven, be on the lit window in the school."` is two sentences instead of one, and worse, it misleads a first-time player about what counts as done: there is no clock on screen, and eleven arrives *only* when the player stays on the school window (not at a real-time deadline that can be missed).
   - **Rules broken:** *"The pictures ... are fixed. The text bends to them."* (`HANDOFF.md`, line 49); *"The aim is always on screen: one short sentence, an action the player can take."* (`story/bible.md`, line 574); *"At every moment the player can answer three questions ... what am I trying to do."* (`story/bible.md`, line 566); *"one plain sentence says what to do with the hands and what counts as done."* (`story/bible.md`, line 573).
   - **Offered rewording (keeps `# act: glasses-take`, `# learn: far-bank kind=far with=noor`, and `# aim:`):**
     `- Noor: Look round first. The big brick school on the right has one window lit. # act: glasses-take # learn: far-bank kind=far with=noor # aim: Look along the far bank, then stay on the lit window in the school until eleven.`

7. **Line 511:**
   `+ [Go on. # learned]`
   - **Check:** Standard engine choice for `# learn:`, not shown to the player. Clean.

8. **Line 513:**
   `- Noor: I've never waved. # act: glasses-back`
   - **Check:** Clean on the normal path (3 words, understated, completely Noor). No rule broken in the line itself. (See line 657 and section 5 for what happens if the player skips with `M` before seeing the man at the window.)

### Remarks in `bark_crane_quay` (`story/chapter3.ink`, lines 643 to 659)

9. **Line 644 (`- what == "far-bridge" && how == "look":`):**
   `There's another bridge, a long way off. It's up for the night.`
   - **Check:** Mostly clean (12 words, 2 short sentences). Minor pronoun/context snag if the player finds `far-bridge` before `far-tram`, because "another bridge" refers to a bridge the player has not looked at yet (the foreground bridge is out of frame when looking at `bridge`).
   - **Rule strained:** *"to make the dialogue simpler I think you did omit some context and bridges"* (`HANDOFF.md`, line 142); *"The oblique manner was asked for at the start, and it stands only where it doesn't cost the player the thread."* (`story/bible.md`, line 564).
   - **Offered rewording (keeps `- what == "far-bridge" && how == "look":`):**
     `A lifting bridge, far upriver, stands open for the night.`

10. **Line 646 (`- what == "far-tram" && how == "look":`):**
    `The tram has stopped on the bridge. Everybody in it is looking at a telephone.`
    - **Check:** **Broken on three counts.** First, nobody in the tram windows is readable in `far-bank.jpg`, and no phones or bent heads are visible; nor does anything show the tram has stopped (its headlights shine down clear rails). Second, calling a mobile phone on a modern low-floor tram "a telephone" reads as dated/period. Third, "Everybody in it is looking at a telephone" (singular) is slightly odd for a second-language reader.
    - **Rules broken:** *"The pictures ... are fixed. The text bends to them."* (`HANDOFF.md`, line 49); *"The game is set in the present day ... Nothing in a picture or a line should be 'corrected' towards a period."* (`story/bible.md`, line 27); *"Common words, short sentences, no idiom that needs a particular country. A fluent reader of English as a second language never has to guess."* (`story/bible.md`, line 571).
    - **Offered rewording (keeps `- what == "far-tram" && how == "look":`):**
      `A late tram on the bridge. Too far off to see who's still up.`

11. **Line 648 (`- what == "far-ferry" && how == "look":`, first line):**
    `That's the last ferry, with its lights on a string. Somebody will tie it up on the other side.`
    - **Check:** **Strained / slightly broken.** Eighteen words across two thoughts (slightly long beside the ~14-word pace rule), and `"on the other side"` clashes with the boat's heading in `far-bank.jpg`, where the bow points right and slightly towards Berit's own side rather than into the far bank.
    - **Rules broken:** *"The pictures ... are fixed. The text bends to them."* (`HANDOFF.md`, line 49); *"Every 'it', 'she', 'that' and 'them' has its noun inside the same exchange."* (`story/bible.md`, line 568, by the same clarity principle for `"the other side"`).
    - **Offered rewording (keeps `- what == "far-ferry" && how == "look":`):**
      `That's the last ferry, with its lights on a string, making for this side.`

12. **Line 649 (`- what == "far-ferry" && how == "look":`, second line):**
    `HANDS: We know how, now.`
    - **Check:** **Broken.** Length (4 words) and plural `"We"` fit HANDS, **but** HANDS are commenting on tying up a ferry far across the river, which breaks both HANDS' sensory rule and chapter 3's events (Berit never learns to tie a boat or knot in chapter 3, and `story/bible.md`, line 144 says she already worked on the ferries years ago).
    - **Rules broken:** *"A voice reports only what that part could know. KNEE has never seen a face. EAR has no colours. HANDS don't do distance."* (`story/outline.md`, line 69); *"A body voice speaks only when it tells the player something the scene has not: what the body notices, or which way it wants to go."* (`story/bible.md`, line 572).
    - **Offered rewording (keeps `HANDS:` under `- what == "far-ferry" && how == "look":`):**
      `HANDS: We remember that rope. Wet hemp.`

13. **Line 651 (`- what == "far-fox" && how == "look":`):**
    `A fox is standing under the street lamp. It looks as if it's about to begin.`
    - **Check:** Mostly clean and good dry Berit humour. One small borderline note: `"about to begin"` leaves out what it is about to begin, which can briefly puzzle a reader who does not immediately catch the stage-mark joke.
    - **Rules strained:** *"The oblique manner was asked for at the start, and it stands only where it doesn't cost the player the thread."* (`story/bible.md`, line 564); *"A fluent reader of English as a second language never has to guess."* (`story/bible.md`, line 571).
    - **Offered rewording (if made slightly clearer while keeping the dry joke and `- what == "far-fox" && how == "look":`):**
      `A fox stands in the pool of the street lamp, waiting for its cue.`

14. **Line 653 (`- what == "far-hospital" && how == "look":`):**
    `An ambulance has come in at the hospital. You'll probably meet whoever it is next week.`
    - **Check:** Mostly clean, dry Berit voice. Minor noun gap: the first sentence names only *an ambulance*, not a patient, so `"whoever it is"` jumps over the missing noun (especially opaque for a player who opened straight at chapter 3 and has not just played chapter 1's hospital scenes).
    - **Rules strained:** *"Every 'it', 'she', 'that' and 'them' has its noun inside the same exchange."* (`story/bible.md`, line 568); *"A fluent reader of English as a second language never has to guess."* (`story/bible.md`, line 571).
    - **Offered rewording (keeps `- what == "far-hospital" && how == "look":`):**
      `An ambulance is in at Vessen General. You'll probably help lift that patient next week.`

15. **Line 655 (`- what == "far-window" && how == "look":`):**
    `There's a man at the lit window. He's looking up at the crane.`
    - **Check:** **Broken.** Nothing in `far-bank.jpg` shows the tiny 8-by-19-pixel backlit silhouette looking *up* at the crane; he faces straight out, and Berit is down on the quay looking across a high-angle painting.
    - **Rule broken:** *"The pictures ... are fixed. The text bends to them."* (`HANDOFF.md`, line 49).
    - **Offered rewording (keeps `- what == "far-window" && how == "look":`):**
      `There's a man standing at the lit window, facing this way across the river.`

16. **Line 657 (`- what == "far-window" && how == "eleven":`):**
    `It's eleven. The window goes dark, and you can't tell if he's still there.`
    - **Check:** Clean when read straight after line 655. **Broken in two real paths:** if the player finds `far-window`, pans away to look at several other finds (adding up to five other lines in `#book`), and comes back, `"he"` is no longer inside the same exchange; and if the player skips with `M` before ever finding `far-window` (`chapter3-farbank.js`, line 141), `"he"` has no noun anywhere in the scene at all.
    - **Rule broken:** *"Every 'it', 'she', 'that' and 'them' has its noun inside the same exchange."* (`story/bible.md`, line 568).
    - **Offered rewording (keeps `- what == "far-window" && how == "eleven":`):**
      `It's eleven. The window goes dark, and you can't tell if the man is still there.`

17. **Line 659 (`- what == "far-bank" && how == "early":`):**
    `Noor: It isn't eleven yet.`
    - **Check:** **Partially broken.** It answers the early Space press in Noor's voice, **but** it does not say what is still to do, and because `this.clock` is frozen while the binoculars are lowered (`chapter3-farbank.js`, line 120), a player who takes Noor at her word and waits on the quay will never reach eleven.
    - **Rule broken:** *"Nothing that can be touched is silent. A door that isn't ready, or a thing touched while somebody is waiting, gets an answer from a person in the room, and the answer says what is still to do."* (`story/bible.md`, line 575).
    - **Offered rewording (keeps `- what == "far-bank" && how == "early":`):**
      `Noor: Not eleven yet. Keep looking.`

### Interface slip strings (`play/src/chapter3-farbank.js`, line 154)

- Existing strings:
  - `'Press space to look again.'`
  - `'Press space to put them down.'`
  - `'Hold ← → ↑ ↓ to look about. Press space to put them down.'`
  - `'Press ← → ↑ ↓ to look about, and again to stop. Press space to put them down.'`
- **Check:** **Partially broken** against *"The first time each kind of interaction appears, one plain sentence says what to do with the hands and what counts as done. The interface says it, not the narration."* (`story/bible.md`, line 573). None of the strings tells the player to **pause on a thing to look closely** (or what counts as done), and advertising `Press space to put them down.` right from the opening frame invites early Space presses before eleven (and before the binoculars are even at her eyes!).
- **Offered rewording (keeping `slip3` structure in `chapter3-farbank.js`, line 154):**
  - While `B.down_`: `'Press space to look again.'`
  - While `B.F.dark` (once `B.after > 1.6`): `'Press space to put them down.'`
  - While `hold` (once `B.F.v >= 1`): `'Hold ← → ↑ ↓ to look about, and pause on what you want to see.'`
  - While `press` (once `B.F.v >= 1`): `'Press ← → ↑ ↓ to look about, and again to stop on what you want to see.'`

---

## 4. The timing for a first-time player, from the code

All timings below come from `play/src/chapter3-farbank.js`, `play/src/chapter3.js`, `play/src/main.js`, `play/src/world.js` and `story/chapter3.ink`. Viewport figures use a 14-inch laptop window (`1512 by 860` CSS pixels; `#book` takes `400 px` per `play/src/style.css`, line 11, leaving `#stage` at `1112 by 860`).

Before the binocular view opens, `glasses-take` runs a hand-over and raise (`chapter3-farbank.js`, lines 58 to 75): Noor finishes pulling them out (`F.out > 1.3`), `pass()` takes `1.4 s` (with a soft `knuckle` tap at `0.72 s`, line 60), Berit raises them for `0.8 s` (line 72), and at `0.62 s` into the raise `F.v` fades from `0` to `1` over `0.95 s` (line 75). Total: about `3.0 s` from `glasses-take` until `F.v === 1` and controls unlock (line 120).

### 4.1 The hint after 8.5 s

- **From the code:**
  - `play/src/chapter3-farbank.js`, line 30: `HINT = 8.5`.
  - Line 120: `if (F.v < 1) return; this.clock += dt;` (only ticks while fully open).
  - Line 131: `this.idle += dt;` ticks **continuously**, even while the player is holding arrow keys and panning. It resets to `0` **only** when a new thing is found (line 132: `this.idle = 0`).
  - Line 134: `F.hint = clamp(F.hint + (this.idle > HINT && !(near === 'window') ? dt / 1.6 : -dt / .5)); if (F.hint <= 0 || !F.to) F.to = this.next();`
    - The glow begins fading in at `8.5 s`, reaches full strength `1.6 s` later (at `10.1 s`), and fades out over `0.5 s` once a find triggers or the player enters the `window` hotspot. While `F.hint > 0`, `F.to` stays locked to the chosen target.
  - Lines 136 to 138 (`next()`): picks the nearest unseen thing, **except** once `Object.keys(this.found).length >= 3` or `this.found.window` is set (or nothing is left), it always picks `'window'`.
  - Lines 186 to 189 (`drawFar()`): draws an additive (`lighter`) pulsing warm gold gradient (`rgba(255,214,146,...)`, breathing with `sin(t * 2.2)`, period `2.86 s`), either on the inner edge of the lens (`!inside`, peak alpha `0.62`) or centred over the target (`inside`, peak alpha `0.30`).
- **What the player sees while it runs:**
  - From `0` to `8.5 s`: the gently swaying binocular view (`drawFar`, line 181), the top slip (`line 154`), the right-hand `#book` column showing the aim, and the footer (`mark it, and skip this [M]`, `main.js`, line 94). No crosshair.
  - From `8.5 s` to `10.1 s`: the pulsing warm amber halo fades in.
  - **At `START` (`1010, 430`) on a `1512 by 860` window:** `next()` picks `fox` (`1080, 575`), which is already visible at the bottom of the right barrel (`inside` evaluates `false` because `dy = 342 px > 0.66 * R = 253 px`). The warm yellow edge-glow lands **straight on top of the bright yellow street lamp next to the fox**, blending into the lamp's painted cone of light so closely that a player can easily miss it.
  - **While actively panning:** Crossing the panorama horizontally from `bridge` to `hospital` takes `~6.1 to 6.6 s` at `250 px/s` (`line 122`) without Shift. An explorer who lingers on the silent Weighhouse or sweeps across the skyline hits `8.5 s` while actively holding arrows.
- **What the player hears while it runs:**
  - **Nothing.** Music was stopped at `# music: off` after the decision dance (`chapter3.ink`, lines 473, 476, 487), and `far_bank` starts no cue and plays no rain bed, harbour sound or hint sound.
- **Verdict: Too short while exploring; right (if made visible) only when truly idle.**
  - `8.5 s` would be about right for a player whose hands are off the keys, **except** that `this.idle` keeps counting while arrows are held, so active players get nudged before finishing a slow pan across the bank. Worse, once three things are found, `next()` stops guiding them to the other unseen finds and pulls them straight to `'window'`, cutting exploration short. Resetting or slowing `this.idle` while arrows are held, moving the opening hint away from the street lamp (or moving `START`), and letting `next()` point to unseen finds before `'window'` would make `8.5 s` (or `10 to 12 s`) work cleanly.

### 4.2 The 0.5 s rest (`REST = 0.55 s` in code)

- **From the code:**
  - `play/src/chapter3-farbank.js`, line 30: `REST = .55`, `GAP = 2.4`.
  - Lines 121 to 122: max pan speed `250 px/s` horizontally (`425 px/s` with Shift) and `190 px/s` vertically (`323 px/s` with Shift); deceleration ease `1 - Math.exp(-7 * dt)`.
  - Line 128: `near` picks the closest thing with `this.far(n) < THINGS[n][2]`; `calm = Math.hypot(this.vx, this.vy) < 60`.
  - Lines 129 to 130: `this.rest` resets when `near` changes or leaves all hotspots, and increments only while `near && calm` (note: brief motion inside the same hotspot pauses `this.rest` without resetting it).
  - Line 132: `if (near && !this.found[near] && this.rest > REST && w.t - this.said > GAP)` fires `this.speak('far-' + near, 'look')`.
  - **Actual wait from releasing an arrow at full speed:** dropping `vx` from `250` to `< 60 px/s` under `exp(-7t)` takes `0.204 s` (drifting `~36 px`; from Shift speed `425 px/s`, `0.280 s` and `~61 px`). Adding `REST = 0.55 s` gives **`0.75 s` total** (`0.83 s` from Shift). If another line fired recently (e.g. panning straight from `tram` up to `bridge`, only `~1.2 s` apart), `GAP = 2.4 s` stretches the wait to up to **`~1.2 s` longer**.
- **What the player sees while it runs:**
  - The picture glides to a soft stop over `0.20 s` and breathes gently. Nothing on the binocular canvas signals that the centre has locked onto a find.
  - When it fires, the narration line prints silently in italic over in the **right-hand `#book` column** (`world.js`, line 47; `main.js`, line 119; `book.js`, line 23). Only `HANDS: We know how, now.` (`chapter3.ink`, line 649) appears on the binocular canvas at the bottom (`drawFar`, line 193), arriving **`2.1 s` later** (`line 124`), and it is not printed in `#book`.
- **What the player hears while it runs:**
  - **Nothing.** Complete silence during the rest and when the line appears.
- **Verdict: Right.**
  - `0.55 s` (making `~0.75 s` from key release) is well judged. Passing straight through a hotspot at `250 px/s` (`calm` is false) never fires lines by accident, and stopping on purpose feels natural and unhurried. The only friction comes not from the `0.55 s` length itself, but from the lack of any visual/audio cue that you are centred on a find (and `GAP = 2.4 s` occasionally delaying `bridge` right after `tram`).

### 4.3 The wait for eleven

- **From the code:**
  - `play/src/chapter3-farbank.js`, line 30: `STAY = 5`, `BACK = 1.1`, `SOONEST = 14`.
  - Line 129: leaving `window` after finding it sets `this.left = 1`.
  - Line 133:
    `if (near === 'window' && this.found.window) { this.stay += dt; const wait = this.left ? BACK : STAY; if (this.stay > wait && this.rest > .4 && this.clock > SOONEST && w.t - this.said > 3.2) { F.dark = 1; this.after = 0; w.after_(.7, () => this.speak('far-window', 'eleven')); } } else this.stay = 0;`
  - Six conditions must hold together: centred within `58 px` of `window`, already found `far-window`, `this.stay > 5 s` (first visit) or `> 1.1 s` (return visit), `this.rest > 0.4 s`, total open-binocular time `this.clock > 14 s`, and `> 3.2 s` since the last line. Leaving the `58 px` radius resets `this.stay` to `0`.
  - **After `F.dark = 1`:**
    - Line 78: `F.fade` goes `0` to `1` in **`0.09 s`** (a sharp switch off).
    - Line 133: **`0.7 s`** later, `far-window` `eleven` prints in `#book`.
    - Line 154 vs line 107: the top slip changes **immediately** (`0.0 s`) to `'Press space to put them down.'`, **but** `down()` ignores Space until **`this.after > 1.6 s`** (line 107).
    - Line 125: if Space is not pressed, the scene ends automatically at **`this.after > 7 s`**.
    - Line 140: `end()` waits **`0.62 s`** before `o.finish(null)` while `F.v` fades down over `0.7 s` (line 75) and Berit lowers the binoculars (`0.7 s`, lines 73, 80), then `glasses-back` hands them to Noor (`1.2 s`, `knuckle` tap at `0.66 s`, line 65; `waitFar` holds `lights_out` until `F.away > 1.15 s`, lines 44, 67).
- **What the player sees while it runs:**
  - **If the player goes straight to the school window first** (about `1.8 s` pan from `START`, line at `~2.5 s`): they sit on a completely motionless, silent 8-by-19-pixel silhouette for **`~11.5 seconds`** (`clock` from `2.5` to `14.0 s`). No clock, no movement, no hint (line 134 hides the hint while `near === 'window'`), and the slip still says `Press space to put them down.`
  - **If the player explores first (`clock > 14 s`) and arrives at the window for the first time:** after `far-window` `look` prints (`~2 s` to read 11 words), they must still sit motionless for **`STAY = 5 s`** (`3 s` of dead air after reading) with nothing moving and nothing telling them waiting is what brings eleven.
  - **If the player returns to the window after looking elsewhere (`this.left === 1`, `clock > 14 s`):** after **`BACK = 1.1 s`**, the light snaps off cleanly in `0.09 s`, followed `0.7 s` later by the line in `#book`.
- **What the player hears while it runs:**
  - **Nothing.** Silence throughout the wait, silence at the instant the light switches off (no switch click, no distant harbour clock striking eleven, even though `story/bible.md`, line 112 mentions the harbour clock striking eight on opening night), and silence through the `7 s` after-dark beat until the soft `knuckle` tap (`line 65`) when Berit hands the binoculars back.
- **Verdict:**
  - **`BACK = 1.1 s` (return visit): Right.** Short enough to feel responsive, long enough to re-register the lit silhouette before it goes dark.
  - **`STAY = 5 s` (first visit once `clock > 14 s`): Too long.** Three full silent seconds after finishing an 11-word line is enough to make a first-time player pan away or press Space early. About `3.0 to 3.5 s` (matching the existing `3.2 s` gap after `this.said`) would feel deliberate without stalling.
  - **`SOONEST = 14 s`: Too long for a player who goes straight to the window.** Staring at a dead-still window for `11.5 s` with no clock looks like a soft-lock, whereas a player who visits even two other finds first already passes `14 s` naturally.
  - **Post-dark timings:** `0.7 s` text delay and `7 s` auto-end are **right**; the **`1.6 s` Space lockout while the slip already says `Press space to put them down.`** is a mismatch (too long by `1.6 s` relative to the prompt on screen).

---

## 5. What a first-time player might take for a fault

1. **Clicking on something in the binocular view puts the binoculars down (`play/src/main.js`, lines 122, 125, 142; `play/src/chapter3-farbank.js`, lines 104 to 108).**
   - `stage(B)` is `true` for `kind === 'far'`, so clicking anywhere on `#stage` calls `B.down()`. A first-time player who clicks on the fox, ferry or lit window to inspect it instead lowers the binoculars and hears `Noor: It isn't eleven yet.`
2. **Pressing Space right after the window goes dark does nothing for 1.6 s (`chapter3-farbank.js`, lines 107, 154).**
   - `slip3` switches to `'Press space to put them down.'` as soon as `F.dark` becomes `1`, yet `down()` ignores Space until `this.after > 1.6`.
3. **The top instruction slip appears 3 to 4.5 s too early (`chapter3-farbank.js`, lines 58 to 75, 105, 120, 154; `main.js`, lines 72, 172, 176).**
   - `Far` starts on the frame line 509 shows, before Noor has even handed the binoculars over. `slip3` does not check `B.F.v >= 1`, so the top slip tells the player `Hold ← → ↑ ↓ to look about. Press space to put them down.` while arrows and Space are ignored for 3 to 4.5 seconds.
4. **Waiting with the binoculars down after `"It isn't eleven yet."` freezes time forever (`chapter3-farbank.js`, line 120; `chapter3.ink`, line 659).**
   - `this.clock += dt` runs only when `F.v >= 1`. A player who lowers the binoculars early, hears `Noor: It isn't eleven yet.`, and waits on the quay will wait forever because eleven never arrives until they look back through the lenses and rest on the school window.
5. **Going straight to the school window looks stuck for ~11.5 s (`chapter3-farbank.js`, lines 30, 133 to 134; `chapter3.ink`, line 509).**
   - Because `# aim:` says `At eleven, be on the lit window in the school.` and there is no clock, obeying it straight away leaves the player staring at a still window for over eleven seconds with no progress, no hint (suppressed on `'window'`) and no sound.
6. **The fox is in plain sight at `START` yet triggers nothing, and the Weighhouse is completely silent (`chapter3-farbank.js`, lines 18 to 26, 128).**
   - On a `1512 by 860` window, the fox is plainly visible at the bottom of the right barrel on frame one, yet nothing happens until you pan down-right to put the invisible centre point within `66 px`. Likewise, the large lit Weighhouse at `0.37 W, 0.55 H` and the bright upper storeys of the hospital (`0.31 to 0.45 H`) give no response when centred on, which feels like broken hotspots.
7. **The 8.5 s hint hides inside the yellow street lamp at `START`, and looks like a lens glow/glitch when panning (`chapter3-farbank.js`, lines 131, 134, 186 to 189).**
   - At `START` on `1512 by 860`, the amber edge glow for `fox` sits directly on top of the street lamp next to the fox. Elsewhere, because `this.idle` does not reset while arrows are held, an unlabelled amber patch can fade in at the lens edge mid-pan.
8. **Finds print silently in `#book` while eyes are inside the dark barrels, and `HANDS` pops up in a different place 2.1 s later (`world.js`, line 47; `main.js`, line 119; `chapter3-farbank.js`, lines 124, 193).**
   - Narration lines appear quietly on the right-hand page with no cue on the canvas; `HANDS: We know how, now.` (`chapter3.ink`, line 649) appears 2.1 s later at the bottom of the binocular canvas instead of in `#book`. If the player has already panned away from the ferry, `HANDS` pops up over whatever unrelated dark water or building they are now looking at.
9. **Pressing `M` early gives a dangling `"he"`, keeps the view off the window, and flashes black if lowered (`main.js`, line 94; `chapter3-farbank.js`, lines 119, 141; `chapter3.ink`, line 657).**
   - The footer says `mark it, and skip this [M]` (dance-bout wording for a binocular scene). Pressing `M` before finding `far-window` fires `It's eleven. The window goes dark, and you can't tell if he's still there.` without ever panning to the school or introducing a man. If the binoculars were lowered (`down_ === 1`), `mark()` starts raising them (`~1.75 s` to open) while `this.auto > 1.2` ends the bout at `1.2 s`, so the screen dims halfway to black and pulls back out without ever showing the window.
10. **Total silence while rain is falling (`chapter3.ink`, lines 473, 476, 487, 493 to 515).**
    - Painted rain streaks cross `far-bank.jpg` and animated rain falls outside the crane legs on `crane-quay.jpg`, yet the entire scene runs in dead silence until the soft `knuckle` tap on hand-back. A player may wonder if sound has dropped out.
11. **The binoculars visibly swap from flat paint to modelled 3D mid-pass (`play/src/modelled/index.js`, line 58; `play/src/modelled/things.js`, line 14; `MAILBOX.md`, 15:13 and 15:38 UTC).**
    - Already known on main: in Noor's hands the binoculars are the flat cut-out (`cab-binoculars.webp`), and at `0.72 s` into the take (and `0.66 s` into the give-back) they swap to and from Berit's modelled pair.
12. **Visual and text clashes across the scene (`far-bank.jpg`, `crane-quay.jpg`, `binoculars-a.jpg`, `chapter3.ink`).**
    - The painting is seen from high up while Berit stands on the quay; the school window changes shape and side of the river across the three pictures; the tram line mentions unreadable people on telephones while headlights shine down empty rails; the ferry's bow foam is frozen and angled towards Berit's side; and two smaller single-lit windows appear right at `START` despite Noor saying `"The school's the one with one light on."`
13. **Press-once mode (`TUNE.pressMode`) leaves edge latches active (`chapter3-farbank.js`, lines 110 to 111, 122 to 123).**
    - Hitting the left or right edge zeroes `vx` (so the view looks stopped and `calm` becomes `true`), but does not clear `this.latch.x`. Pressing the same arrow again silently unlatches instead of moving; pressing the opposite arrow immediately starts continuous panning rather than stopping first.

---

## 6. What I was not sure of

1. **Live feel, sway and audio in a real browser:** No browser was started and no sound was listened to by ear (per the brief). All framing, `unlit()` checks and timings were worked out from the source files and Python calculations/simulations on `far-bank.jpg`. I could not verify by ear whether the fade-out tail of `mooring-noor-certain` or `mooring-noor-remade` still lingers into the start of `far_bank`, or how heavy the hand sway (`drawFar`, line 181) and `0.09 s` dark switch feel in live motion at 60 frames a second.
2. **Why the Weighhouse has no line:** `design/chapter3/pictures.md` (line 94) asked for the Weighhouse explicitly as item (2) of the painting, yet `chapter3-farbank.js` omits it. I was not sure whether it was left out on purpose (to keep the list to six, or because of which bank the Weighhouse stands on in later chapters) or simply not wired up yet.
3. **Why `far-tram` mentions stopped tram and telephones:** Because `MAILBOX.md` (12:49 UTC) notes the scene was first built with a stand-in picture while waiting for `far-bank-2.jpg`, I was not sure whether line 646 was written before the final painting arrived or intentionally meant as Berit imagining/inferring what people on a late tram are doing.
4. **The ambulance's red ground glow and orientation:** At 400% zoom on `far-bank.jpg`, the white ambulance faces out towards the gate (backed into the bay), and the red wash on the wet tarmac sits directly beneath the glowing red `+` sign on the canopy. I could not be completely sure whether the artist meant that red glow as the canopy sign's reflection or as the ambulance's own beacon.
5. **The ferry's intended direction:** In `far-bank.jpg`, the ferry moves left to right, angled slightly away from the far bank and towards the bottom-right foreground. I was not sure whether "on the other side" (line 648) was meant to mean Berit's own east bank (the other side from the west bank she is looking at) or the west bank itself.
6. **Whether the brief's `0.5 s rest` means `REST = 0.55` is meant to stay rounded, or was thought to be `0.5`:** `chapter3-farbank.js` line 30 defines `REST = .55` (not `0.5`), and deceleration adds another `~0.20 s` (`~0.28 s` with Shift) before `calm` is reached. I treated `0.55 s` (and `~0.75 s` wall-clock from key release) as the true value from code.
7. **Whether the pace rule of ~14 words (`story/bible.md`, line 583) is strictly applied to optional narration barks:** That rule opens with *"A line of speech is one thought."*, whereas most `far-*` lines are unmarked narration asides. I noted where a narration bark ran long (`far-ferry`, 18 words) without treating word count alone as a hard break.
