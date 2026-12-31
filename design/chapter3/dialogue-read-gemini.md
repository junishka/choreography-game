# Chapter three dialogue read, by Gemini (G9)

Read aloud against `repo/story/chapter3.ink` as it stands on main, after `words-mends.md`, the new outdoor knots (`dock_road`, `long_quay`, `quay_home`), Noor's hat, `noor_asks` with `by heart`, and the asides (`bark_` functions). Checked against the pictures and engine files (read only) for the two faults in the G7 brief:

- **1:** a thing nobody would say there (what both speakers can see or already know, a stage direction or interface prompt in a mouth, or exposition told only for the player).
- **2:** a missing bridge (a cut that left an answer without its question, a turn with no link, a pronoun with no noun, or a thing spoken of before it was brought in).
- **other:** a new fault made by a recent mend or addition, a slip of voice, or an untrue aside.

Points already mended in `words-mends.md` are not repeated. Where an earlier mend or a later addition made or left a fault, it is marked below.

---

## The five worst places first

### 1. `noor_asks`: the new `by heart` lines put interface words and the player's complaint into Noor's mouth (`noor_asks`, lines 347, 348 and 351)

The developer's friend asked for a way to see the dance without watching the strip, so she is likely to take these choices today. On line 347, if chosen on the first pass straight after Noor asks `"What comes before it?"`, `"Once more, by heart."` drops what `"Once more"` refers to (Fault 2; compare line 343 right above it, `"Let me do yours again first."`). On line 348, Noor tells Berit `"Don't count."` Nobody in *Inward*, where there is no chorus and the count is the only map, tells a dancer not to count; that is `"no strip"` put in Noor's mouth (Fault 1). On line 351, Noor says `"Good. This time I'm going to look."` She already looked the first time Berit danced from the top: she stood watching and asked `"Does he still kick like that?"` on line 339. That line puts the player's complaint about looking at the strip into Noor's head (Fault 1, new fault from `by heart`).

**As it is:**

```ink
+ [{Once more, by heart.|Your half, by heart.} # say]
    Noor: {Go on, then. Don't count.|Don't count.} # learn: mooring-noor-heart kind=heart with=noor at=belt # aim: Dance Noor's half by heart. Hold space, and watch.
    ++ [Go on. # learned]
+ {c03_tops > 0} [{All of it, by heart.|All of it, by heart, again.} # say]
    Noor: {Good. This time I'm going to look.|I'm looking.} # learn: mooring-top-heart kind=heart with=noor at=belt # aim: Dance all of it by heart. Hold space, and watch.
    ++ [Go on. # learned]
```

**As I would have it:**

```ink
+ [{Let me do yours once more, by heart.|Your half, by heart.} # say]
    Noor: {Go on, then. I won't call it.|I won't call it.} # learn: mooring-noor-heart kind=heart with=noor at=belt # aim: Dance Noor's half by heart. Hold space, and watch.
    ++ [Go on. # learned]
+ {c03_tops > 0} [{All of it, by heart.|All of it, by heart, again.} # say]
    Noor: {Good. Straight through, then. I'll be ready on seven.|Straight through.} # learn: mooring-top-heart kind=heart with=noor at=belt # aim: Dance all of it by heart. Hold space, and watch.
    ++ [Go on. # learned]
```

---

### 2. `post_`: the letter aside still leaves Noor deaf, and mend 4 sounds like a continuity patch (`post_`, lines 395 to 399 and 404)

This sits right after the chapter's main turn. Mend 12 fixed `"one of those"` on lines 396 and 398, yet left Berit dropping a private remark about Casimir's letter with no link to Noor's decision, and Noor never answers it at all. Worse, on the `letter == "left"` path (`"Casimir has a letter he never passed on. It's to me."`), Berit's very next spoken line (`"Give it to me, and I'll take it to him."`, line 402) has `"it"` and `"him"` landing right after Casimir's letter (Fault 2). Then on line 404, mend 4 (`"It's in my jacket. I brought it down tonight. But it's wrong."`) made a new Fault 1: it reads like a stage manager explaining how a prop moved down from the cab, with no human reason why Noor silently pocketed a twelve year old unposted letter tonight. Giving Noor four words (`"I thought you'd be seeing him."`) turns a patch into a quiet, revealing admission of what she hoped for.

**As it is:**

```ink
{ letter == "left":
    Berit: Casimir has a letter he never passed on. It's to me.
- else:
    Berit: I was given a letter last week. It was twenty years late.
}

// NEW: act letter-over
* [Give it to me, and I'll take it to him. # say]
    ~ envelope = "taken"
    Noor: It's in my jacket. I brought it down tonight. But it's wrong.
    Berit: Then he can correct it.
    Noor: He'd like that. He's a teacher. # act: letter-over
* [Write him a shorter one. # say]
```

**As I would have it:**

```ink
{ letter == "left":
    Berit: Casimir kept a letter of mine for twenty years. Don't wait that long.
- else:
    Berit: I got a letter last week, twenty years late. Don't wait that long.
}

Noor: What do I do with mine, then?

// NEW: act letter-over
* [Give it to me, and I'll take it to him. # say]
    ~ envelope = "taken"
    Noor: I brought it down in my jacket. I thought you'd be seeing him. But it's wrong.
    Berit: Then he can correct it.
    Noor: He'd like that. He's a teacher. # act: letter-over
* [Write him a shorter one. # say]
```

---

### 3. `crane_quay`: Noor's new hat line has no noun on the page, and her Mooring speech tells Berit what Berit already knows (`crane_quay`, lines 84 and 86)

The new hat mend on line 84 (`"Noor: That comes off."`) sits directly under `"Berit: And Mooring?"`. On the page, `"That"` has no noun and attaches to `"Mooring"` (Fault 2), and nobody calls the hard hat on their own head `"That"` (Fault 1, new fault from the hat mend). Straight after it, line 86 (`"Mooring's a boat and a post..."`) has Noor lecturing another member of the company, who watched Mooring every day from the side, on what Mooring is, solely so the player hears it (Fault 1). Starting line 86 with `"Same as the rope."` gives Noor a real reason to say it: she is proving her point from line 66 (`"This is about the dance."`) that the rope warm up was Mooring all along.

**As it is:**

```ink
- Berit: And Mooring?

// NEW: act helmet-off, the first time: nobody dances in a hard hat. It goes on again at ship-horn
Noor: That comes off. # act: helmet-off

Noor: Mooring's a boat and a post. One of us stands still with an arm out, and the other one goes out on the end of it. I'm the boat first, and then Piet is.
```

**As I would have it:**

```ink
- Berit: And Mooring?

// NEW: act helmet-off, the first time: nobody dances in a hard hat. It goes on again at ship-horn
Noor: Hold on. The hat comes off first. # act: helmet-off

Noor: Same as the rope. Boat and post. One of us stands still with an arm out, and the other one goes out on the end of it. I'm the boat first, then Piet is.
```

---

### 4. `cab`: two missing bridges in the opening night exchange (`cab`, lines 197 and 223)

Right after talking about a swinging shipping container (`"I leave it alone, and it stops."`), line 197 jumps cold to `"Was I frightened that night?"`. Opening night has not been mentioned once in the chapter, so `"that night"` has no noun inside the exchange and no link back to Pell sending Berit here (Fault 2). Twenty six lines later, mend 10 added `", that night"` to the end of line 223, but left the gap at the front: Noor says `"You sounded like somebody checking that they'd packed."`, private `BREATH` whispers that you cannot hum when you are frightened, and Berit leaps straight to Sunday's rehearsal of Herring without answering Noor aloud, as if Noor could hear `BREATH` (Fault 2, left after mend 10).

**As it is:**

```ink
Noor: If I chase it, it swings more. I leave it alone, and it stops.

* [Was I frightened that night? # say]
```

```ink
Noor: You sounded like somebody checking that they'd packed. # beat

BREATH: but you can't hum if you're frightened, there isn't the air for it

Berit: On Sunday I lost the count in the middle of Herring. I thought that was what happened, that night.
```

**As I would have it:**

```ink
Noor: If I chase it, it swings more. I leave it alone, and it stops.

* [Pell says you were next to me on opening night. Was I frightened? # say]
```

```ink
Noor: You sounded like somebody checking that they'd packed. # beat

BREATH: but you can't hum if you're frightened, there isn't the air for it

Berit: So I wasn't frightened. On Sunday I lost the count in Herring, and I thought that was what happened, that night.
```

---

### 5. `floor`: mend 9 leaves the rope wind up half explained, and Berit recites the move list aloud (`floor`, lines 289 and 292)

Mend 9 added `"If it's a spin,"` to line 289, which helps, yet nobody has said the word `"spin"` aloud to Noor (only narration on line 256 used it), and it still leaves a player wondering why a dancer needs a thick mooring rope to spin in a dance that has no rope in it: because they are starting on count thirteen from standing still, with no run up from counts one to twelve (Fault 2, left after mend 9). Then line 292 (`"Berit: I spin out, I go down on my hands, a leg goes up, and I go over."`) ignores Noor's `"and I'll pull"` completely and puts the gameplay strip's move list into Berit's mouth in flat first person narration (Fault 1). Answering the pull first (`"Not too hard."`) and marking the phrase as a dancer calls steps (`"Watch, then. Spin out, hands down, leg up, and over."`) fixes both and cuts four words.

**As it is:**

```ink
Noor: Boots off, then. If it's a spin, wind yourself up in the rope, and I'll pull.

// NEW: counts 13 to 18. She winds in first: hold left, and the spin runs backwards
Berit: I spin out, I go down on my hands, a leg goes up, and I go over. # learn: mooring-down kind=phrase with=noor at=belt # aim: Wind yourself in. Then spin, down, leg, over your arm, and up.
```

**As I would have it:**

```ink
Noor: Boots off, then. You won't get that spin from standing still. Wind yourself up in the rope, and I'll pull.

// NEW: counts 13 to 18. She winds in first: hold left, and the spin runs backwards
Berit: Not too hard. Watch, then. Spin out, hands down, leg up, and over. # learn: mooring-down kind=phrase with=noor at=belt # aim: Wind yourself in. Then spin, down, leg, over your arm, and up.
```

---

## Noor

- **Particular person or type?** A particular person, and one of the most solid in the game. Her details are hers alone: forty box shifts, the tug of war score against the west bank school, Frank in the other crane, dividing two china egg cups `"very fairly"`, saying `"Goodnight."` to `"The crane."`, and leaving a swinging load alone so it stops (which is also how she handles grief, without ever saying so). Even her denial is concrete and bodily: she runs the dance in her head forty times while unloading a ship, and only yields when Berit names the Friday splinters and shows her a closed empty fist. She only blurs or turns transparent where UI or patch lines slip into her mouth (lines 84, 86, 348, 351, 404 and 607). Mending those keeps her particular from start to finish.
- **What does she want from Berit?** On the surface, stated at once and kept to her last line, she wants a heavy anchor who leans instead of pulling for Saturday's tug of war against the west bank. That gives her a life and an errand before *Inward* even starts. Underneath, she wants two harder things she will not ask for aloud: first, a real post to lean on one last time so she can test her twenty year story against a body; second, someone else to carry the piece and make the call (`"Don't ask me. It's not my piece."` / `"Well, you're the one carrying it about."`), and quietly to carry her letter across the river to Piet, so she does not have to make the first move herself after nineteen years in a glass box. Mending line 404 (`"I thought you'd be seeing him."`) sharpens that unspoken want without making it sentimental.
- **Does she talk like nobody else in the game?** Yes. Ambrose is quiet, careful and apologetic for taking up space; Casimir is theatrical, defensive and always playing to an audience; Pell is crisp and procedural; Piet hesitates and corrects himself mid sentence; Sunniva speaks with brisk clinical command over other people's bodies. Noor has no preamble, measures weights and distances flatly, refuses fuss, and stops dead on a full stop (`"Stop there. That's where things land."`, `"I can lift and talk."`, `"The postbox is down there."`, `"We both won."`, `"Frank. He drives the other crane."`, `"No. Finish it. I want to see how long it is."`). Once the half dozen interface and patch lines above are mended, you could strip every speaker name off the page and still tell Noor from anyone else in the cast.

---

## Full table of mends

Every line number is from `repo/story/chapter3.ink`. Every `# ...` tag, variable, choice mark, gather mark and id is kept verbatim. No rewritten line contains a dash in its prose or speech.

| Line | As it is | Fault | Rewrite |
|---:|---|---|---|
| 71 | `- Noor: You didn't pull. Everybody pulls. Are you free on Saturday?` | 2 | `- Noor: You leaned. You didn't pull. Everybody pulls. Are you free on Saturday?` |
| 84 | `Noor: That comes off. # act: helmet-off` | 1, 2 (new fault from hat mend) | `Noor: Hold on. The hat comes off first. # act: helmet-off` |
| 86 | `Noor: Mooring's a boat and a post. One of us stands still with an arm out, and the other one goes out on the end of it. I'm the boat first, and then Piet is.` | 1 | `Noor: Same as the rope. Boat and post. One of us stands still with an arm out, and the other one goes out on the end of it. I'm the boat first, then Piet is.` |
| 105 | `Noor: I'm very patient. Stay on the old coal belt. It's dry, and it's softer than it looks.` | 2 | `Noor: I'm very patient. Come on, your turn. Stay on the old coal belt. It's dry, and it's softer than it looks.` |
| 108 | `Noor: It goes in threes. Reach, kick, turn, and then step, spring, and long. # learn: mooring-out kind=phrase with=noor at=belt # aim: Learn the way out. Reach, kick, turn, then step, spring, and a long step.` | 1 | `Noor: It goes in threes. Reach, kick, turn, and then step, spring, and a long step. # learn: mooring-out kind=phrase with=noor at=belt # aim: Learn the way out. Reach, kick, turn, then step, spring, and a long step.` |
| 163 | `Noor: Piet's got the other one. We divided everything very fairly. # aim: Look at one more thing.` | 2 | `Noor: There were two. Piet's got the other one. We divided everything very fairly. # aim: Look at one more thing.` |
| 197 | `* [Was I frightened that night? # say]` | 2 | `* [Pell says you were next to me on opening night. Was I frightened? # say]` |
| 223 | `Berit: On Sunday I lost the count in the middle of Herring. I thought that was what happened, that night.` | 2 (left after mend 10) | `Berit: So I wasn't frightened. On Sunday I lost the count in Herring, and I thought that was what happened, that night.` |
| 250 | `HANDS: We know this. We did everybody's part, at the back, small.` | 1, 2 | `HANDS: We know these threes. From the back, small. Put us down on the sill.` |
| 256 | `- Your fingers lean, and let go, and spin. Then they fall down on the sill, kick one leg in the air, and get up. They do it all again. # act: fingers-fall` | other | `- Your fingers lean, and spin. Then they fall down on the sill, kick one leg in the air, and get up. They do it all again. # act: fingers-fall` |
| 289 | `Noor: Boots off, then. If it's a spin, wind yourself up in the rope, and I'll pull.` | 2 (left after mend 9) | `Noor: Boots off, then. You won't get that spin from standing still. Wind yourself up in the rope, and I'll pull.` |
| 292 | `Berit: I spin out, I go down on my hands, a leg goes up, and I go over. # learn: mooring-down kind=phrase with=noor at=belt # aim: Wind yourself in. Then spin, down, leg, over your arm, and up.` | 1 | `Berit: Not too hard. Watch, then. Spin out, hands down, leg up, and over. # learn: mooring-down kind=phrase with=noor at=belt # aim: Wind yourself in. Then spin, down, leg, over your arm, and up.` |
| 347 | `+ [{Once more, by heart.\|Your half, by heart.} # say]` | 2 | `+ [{Let me do yours once more, by heart.\|Your half, by heart.} # say]` |
| 348 | `    Noor: {Go on, then. Don't count.\|Don't count.} # learn: mooring-noor-heart kind=heart with=noor at=belt # aim: Dance Noor's half by heart. Hold space, and watch.` | 1 | `    Noor: {Go on, then. I won't call it.\|I won't call it.} # learn: mooring-noor-heart kind=heart with=noor at=belt # aim: Dance Noor's half by heart. Hold space, and watch.` |
| 351 | `    Noor: {Good. This time I'm going to look.\|I'm looking.} # learn: mooring-top-heart kind=heart with=noor at=belt # aim: Dance all of it by heart. Hold space, and watch.` | 1 (new fault from by heart) | `    Noor: {Good. Straight through, then. I'll be ready on seven.\|Straight through.} # learn: mooring-top-heart kind=heart with=noor at=belt # aim: Dance all of it by heart. Hold space, and watch.` |
| 362 | `Noor: Now let me lean. Stand here, put your arm out, and be Piet. You let go on eight.` | 2 | `Noor: Not yet. Let me lean once. Stand here, put your arm out, and be Piet. You let go on eight.` |
| 396 | `    Berit: Casimir has a letter he never passed on. It's to me.` | 2 (left after mend 12) | `    Berit: Casimir kept a letter of mine for twenty years. Don't wait that long.` |
| 398 | `    Berit: I was given a letter last week. It was twenty years late.` | 2 (left after mend 12) | `    Berit: I got a letter last week, twenty years late. Don't wait that long.` |
| 399 | `}` | 2 (bridge after 396 and 398) | `}`<br>`Noor: What do I do with mine, then?` |
| 404 | `    Noor: It's in my jacket. I brought it down tonight. But it's wrong.` | 1 (new fault from mend 4) | `    Noor: I brought it down in my jacket. I thought you'd be seeing him. But it's wrong.` |
| 452 | `    Berit: You do it on this rope, tied to one of those iron things.` | 1 | `    Berit: You do it on this rope, tied to a bollard.` |
| 453 | `    Noor: A bollard. You can hang a ship on a bollard.` | 1 (answers 452) | `    Noor: You can hang a ship on a bollard.` |
| 535 | `    SPINE: You're walking as if you'd been sent for.` | other (voice) | `    SPINE: One is walking as if one had been sent for.` |
| 561 | `    That's the west bank. The offices have gone home, and there's one window still lit in the school.` | 1 | `    That's the west bank. The offices have gone home, and there's one window still lit down by the water.` |
| 602 | `    Noor: Not yet. It's cold up there, and there's no room to kick.` | other (untrue after cab) | `    Noor: Not up there. It's cold, and there's no room to kick.` |
| 607 | `    - "end": Noor: One minute. You've got something else to ask me.` | 1 | `    - "end": Noor: Hold on. You look like you've got another question.` |
| 608 | `    - else: Noor: Stay where I can see you. We haven't finished.` | other (Noor is up the ladder during `"ship"`) | `    - "ship": SPINE: She is up the ladder. One does not walk off now.`<br>`    - else: Noor: Stay where I can see you. We haven't finished.` |
| 625 | `    Noor turns one finger in the air, and it means turn.` | other (untrue on counts 1 and 2, unseen gesture) | `    Noor: Reach, kick, turn. Keep with me.` |
| 629 | `    Noor: You're standing up. I can feel it.` | other (untrue: fires on counts 9 to 12 after Noor let go) | `    Noor: Don't put that foot down yet. Stay up.` |
| 631 | `    KNEE: One leg. This one. I'm doing it.` | other (untrue: fires on count 8, still on both feet) | `    KNEE: That's eight. Let go.` |
| 653 | `    Noor: Don't stop. The next one's leg.` | 1, other (fires on the leg count itself, strip word) | `    Noor: Don't stop. Send the leg up.` |
| 686 | `    Noor: You've seen that one. It hasn't changed.` | other (untrue on a skipped cab object) | `    Noor: Leave that alone. Mind your elbows in here.` |

### Brief reasons for lines not in the top five

- **Line 71:** Right after a tug of war test, `"You didn't pull."` can briefly puzzle a reader into wondering why not pulling wins a place on a pulling team; adding `"You leaned."` links the lean to why Noor wants her (and echoes chapter four).
- **Line 105:** Noor jumps straight from her joke (`"I'm very patient."`) to `"Stay on the old coal belt."` without telling Berit it is her turn to try the steps.
- **Line 108:** `"step, spring, and long"` puts the bare strip label (`long`) into Noor's mouth; on line 93 she naturally said `"and a long one"`.
- **Line 163:** Noor cannot hear `HANDS: They sell those in twos.` on line 161, so `"Piet's got the other one."` answers a private inner voice with no spoken antecedent for `"the other one"`.
- **Line 250:** `HANDS` reciting Berit's own history to Berit (`"We did everybody's part..."`) is exposition for the player with a vague `"this"`; naming `"these threes"` and asking for the sill keeps the clue for players who missed Pell's optional line in chapter one while leading into the choice.
- **Line 256:** Two lone fingers walking on a metal sill are not holding anything, and `sillFingers` in `chapter3-sets.js` never holds or releases anything, so `"and let go,"` reads unphysically.
- **Line 362:** Straight after Berit says `"Another night."` or `"That'll do."` in `noor_asks`, `"Not yet. Let me lean once."` catches Berit before she stops instead of ignoring her attempt to finish.
- **Lines 452 and 453:** Berit lives in a port city and worked on the harbour ferries (`bible.md`); she would not call a bollard `"one of those iron things"` solely so Noor can define the word (especially if the player already saw `Look at the bollard.` on the quay).
- **Line 535:** `SPINE` calls itself and Berit `"one"`, never `"you"` (until chapter twelve).
- **Line 561:** Naming `"the school"` from across a dark rainy river on `long_quay` tells the player ahead of time what the binoculars close up (`small chairs, upside down on the tables`) is meant to show visually.
- **Line 602:** `"Not yet."` on the ladder makes sense before the ship arrives, but stays untrue once they have come down from the cab at ten o'clock.
- **Line 607:** `"You've got something else to ask me."` has Noor reading the player's aim bar when Berit has not hinted at another question; `"You look like you've got another question."` puts it back in the room.
- **Line 608:** During `c03_stage == "ship"`, Noor has already climbed forty metres up the ladder (`N.gone = 1`), so the `else` branch makes her call out from an empty quay; adding `"ship"` inside the existing `c03_stage` switch gives `SPINE` the reply.
- **Line 625:** In `chapter3-phrase.js`, `mooring-out` `off3` fires on counts 1, 2 and 3 while Noor is dancing beside Berit, and her figure does not hold a finger up in the air during `Phrase3`.
- **Line 629:** In `chapter3-phrase.js`, `mooring-lean` `off1` fires only on counts 9 to 12, after Noor has already opened her hand on count 8 and stepped back, so she can no longer feel Berit standing up.
- **Line 631:** In `chapter3-phrase.js`, `mooring-lean` `off2` fires only on count 8 (`let go`), when Berit is still on both feet in the lunge; her back foot does not leave the floor until the end of count 9.
- **Line 653:** In `chapter3-phrase.js`, `mooring-noor` `off1` fires on counts 16 and 21, which are the `leg` counts themselves (not before them), and `"The next one's leg."` reads like raw strip wording.
- **Line 686:** In `chapter3.js`, `thing` `early` fires in the cab on any inactive spot, including whichever of the three cab objects the player skipped once `c03_objects >= 2` moves to `swing`, making `"You've seen that one."` untrue on a skipped object.

---

## Word count

Spoken and narrated words only (excluding `# ...` tags, speaker labels and ink syntax; contractions counted as one word):

- **Across all 32 mends in the file** (every mandatory line, every conditional or optional branch, and every aside together): **74 words added** on lines that grow, **21 words taken away** on lines that shrink, for a net change of **+53 words** (378 words become 431).
- **Main mandatory path:** +38 added, 7 taken away, net **+31 words**.
- **Conditional and optional branches:** egg cup +3, `by heart` choices and replies +10 across all alternatives (+8 if each is played once), `letter == "left"` +2, `letter != "left"` +1, envelope taken +4, Remake -5 (sum across all mutually exclusive and optional branches: +15).
- **Asides (`bark_` functions):** +16 added, 9 taken away, net **+7 words**.
- **Single playthrough path (excluding asides):** **+27 words** minimum (`letter != "left"`, Remake, no egg cup or `by heart`) to **+48 words** maximum playing each `by heart` option once (**+50** if `mooring-noor-heart` is also danced a second time), well inside the brief's limit of about sixty more.

---

## Jokes: what works at once, and what needs the reader to go back

### Jokes that work at once

- **Line 49:** `Noor: Stop there. That's where things land.`
- **Lines 53 to 61:** `I've got a ship at nine. How heavy are you?` / `The man at the end of my rope has hurt his back.` / `I teach people how not to do that.` / `Then you'll be good at it.`
- **Line 74:** `Noor: People who think about it are always at a wedding.`
- **Lines 75 to 79:** `I know a man the size of a door.` / `Does he fall over?` / `He's a hospital porter. He's very careful.` / `Bring him.`
- **Line 105:** `Noor: I'm very patient.` (Now that mend 6 added twenty four on line 103, this lands at once.)
- **Lines 112 and 114:** `You kicked my crane.` / `It's very close.`
- **Line 131:** `KNEE: Nobody has asked me about ladders.`
- **Lines 161 and 163:** `HANDS: They sell those in twos.` / `Piet's got the other one. We divided everything very fairly.` (Cleaner once line 163 stops answering HANDS directly.)
- **Lines 171 and 173:** `You never posted this.` / `The postbox is down there.`
- **Line 203:** `Which one of us was going to give up dancing first. We both won.`
- **Line 207:** `Don't worry, I don't feel bad about it. We upset you, you couldn't go on, and I've thought it through. I think it through most nights.`
- **Lines 211 and 219:** `No, that's what was so annoying. You were humming.` / `You sounded like somebody checking that they'd packed.`
- **Lines 229 to 233:** `As long as it takes to read a letter twice.` / `Casimir says it was ninety seconds.` / `Casimir only reads the beginning.`
- **Lines 235 to 245:** `You haven't asked how he is.` / `How is he?` / `He's having a rest.` (or `Slower. It suits him.` / `In the middle, with people all round him.`) / `Good.`
- **Line 296:** `KNEE: We've met the floor now. It's rubber.`
- **Lines 339 and 340:** `Does he still kick like that?` / `Lower.`
- **Lines 383 to 387:** `For twenty years I've told everybody that he let go.` / `Who's everybody?` / `Frank. He drives the other crane.`
- **Lines 405 and 406:** `Then he can correct it.` / `He'd like that. He's a teacher.`
- **Lines 409 to 411:** `How short?` / `"It was me."` / `He'll want more than that. He'll want a drawing.`
- **Lines 427 and 431:** `SPINE: One looks round for whoever is in charge. One finds a crane.` / `Noor: I want to win on Saturday.`
- **Lines 464 to 466:** `You wanted to help me up.` / `It's my job.` / `I know. I saw you not doing it.`
- **Line 504:** `He'll tell you that night was all his fault, so have something to eat first.`
- **Asides that work at once:** lines 539 (`B. LOAM.`), 543 (`SUGAR` scratched in a fourth language), 553 (`Whoever coiled that is left-handed.`), 565 and 566 (`goes on going up.` / `KNEE: No.`), 579 (`A rope never dropped anybody.`), 585 (`That's two hundred years old. It's never been late.`), 595 and 596 (`East bank, five. West bank, twenty-six.` / `They've got a school. There's no end to them.`), 647 (`That was me. You're welcome.`), 663 (`You've stepped after me. Posts don't.`), 673 (`I'm not standing on that.`), 677 and 678 (`leaning on nobody` / `It's the levers.`), and 682 (`Noor: No.`).

### Jokes that need the reader to go back

- **Lines 492 to 496 (`Goodnight.` / `Who are you talking to?` / `The crane.`):** Lands at once if the player used the binoculars in the cab (or looked across the river on the long quay). On the skipped binoculars path, the reader does not learn whose window just went off until line 504, eight lines later, so the dodge only clicks in hindsight.
- **Line 507 (`And bring your door on Saturday.`):** Calls back `"a man the size of a door"` from line 75, more than four hundred lines and seven rounds earlier. Worth keeping because chapter four pays it off again, though a player who paused mid chapter or reads English as a second language may stop for a moment to remember who `"your door"` is.
- **Line 600 (`Soup. Have the lid. I had the lid last time.`):** Makes the reader pause and check whether they missed an earlier mention of soup, since Berit and Noor have not met for twenty years. Charming as a slip of Noor's old habits, yet needs a second look.
- **Line 657 (`Noor says it with her hands, forty metres big.`):** Good crane driver image, though while a player is mid round in `mooring-noor`, `"says it"` and `"forty metres big"` take a beat to tie back to signalling a crane cab forty metres up.
- **Line 520 (`Somebody on the ship is washing up.`):** Nice quiet callback if the player looked at the ship on the way in (line 557, `Somebody inside is frying onions.`); without that optional look, it still sits fine as dry eleven o'clock detail.
- **Lines 452 and 453 (`one of those iron things.` / `A bollard.`):** Reads more like a staged vocabulary lesson than a joke, especially from a former ferry hand. Mended in the table.

---

## What I was not sure of

- **`"and let go,"` on line 256:** The Mac note in `words-review-gemini.md` asked whether to keep it as an early hint of whose hand lets go. On the sill two lone fingers are not holding anything, and `sillFingers` in `chapter3-sets.js` has no grip or release, so I took those three words out in the table; if you want that early hint on the page regardless, leave line 256 as it is.
- **`EAR: You do that when you're about to go on.` (line 525):** Left out of the table because the Mac note kept it on purpose as the chapter's closing line. It still steps outside EAR's numbers first bookkeeper voice; if you ever want EAR back in character there, putting `One. One, two.` in front of it does the job.
- **Noor speaking while up the ladder (`c03_stage == "ship"`):** On line 608 I added a `"ship"` branch inside the existing `c03_stage` switch on `quay-end`, because Noor is already forty metres up (`N.gone = 1`) when Berit is told to climb the ladder. The same can happen on lines 585, 589, 596, 600 and 611 (`bollard`, `belt` `run`, `score-board`, `flask`, and `thing` `early`) if the player lingers on the quay before climbing. I did not add new `c03_stage` switches to those five barks; checking `N.gone` in `chapter3.js` or guarding them only if players actually hit them is cleaner.
- **Line 686 (`thing` `early` in the cab):** I rewrote it as one line true on both seen and skipped cab objects (`Leave that alone. Mind your elbows in here.`). If you want to keep `"You've seen that one. It hasn't changed."` while the player is still in `things`, splitting line 686 on `c03_stage == "cab"` is the alternative.
- **Line 561 (`in the school` on `long_quay`):** Changing `"in the school"` to `"down by the water"` keeps the binoculars close up (`very small chairs, upside down on the tables`) fresh. If `far-bank` on the long quay was deliberately meant to plant the school early for players who skip the binoculars in the cab, keep line 561 as it is.
- **Line 677 (`She's been leaning on nobody for years.`):** Kept untouched because Noor's blunt `"It's the levers."` undercuts it cleanly as a joke, though it sits close to explaining the chapter's metaphor aloud in narration.
