// Chapter 4, one knot more: once she has danced all of Piet's half, he asks what she wants to do again. It is in a file of its own because chapter4.ink is not changed by the build.
// It belongs between Noor's "I've got binoculars." and piet_decision. In chapter4.ink that is one word: "-> piet_decision" at the end of the knot hall becomes "-> piet_asks".
// Until then play/src/chapter4.js goes there by itself, when the first line of piet_decision comes and c04_asked is still false.
VAR c04_asked = false
VAR c04_tops = 0

=== piet_asks ===
Piet: {I've never seen what comes before me. From the top, or this once more?|Again? I'm all right. I've got my shoes off already.|You can stop when you like. I never know how to.|Again?} # music: off # aim: Answer Piet.

+ [From the top. # say]
    Noor: {All of it? Then you'd better get off the floor, Piet.|Mind your feet, everybody.} # learn: piet-top kind=top with=piet at=hall-floor # aim: Dance all of it, from the beginning to the end of Piet's half.
    ++ [Go on. # learned]
    ~ c04_tops++
    { c04_tops:
    - 1: Piet: So that's what it's for. I only ever heard it. # aim: none
        Noor: You had your arms round your head.
    - 2: Bruno: That's a lot of counting. # aim: none
    }
+ [{This once more.|Your half once more.} # say]
    Noor: {Same foot. Bang.|Bang.} # learn: piet-again kind=phrase writes=sure_mooring_piet most=0.9 with=piet at=hall-floor # aim: Dance all of Piet's half once more, two counts after Noor's foot.
    ++ [Go on. # learned]
+ [{This, by heart.|Your half, by heart.} # say]
    Piet: {I'll sit down for it. I'll keep my hands still.|I'm sitting.} # learn: piet-heart kind=heart with=piet at=hall-floor # aim: Dance Piet's half by heart. Hold space, and watch.
    ++ [Go on. # learned]
+ {c04_tops > 0} [All of it, by heart. # say]
    Piet: {Good. I'll see it this time.|I'm watching.} # learn: piet-top-heart kind=heart with=piet at=hall-floor # aim: Dance all of it by heart. Hold space, and watch.
    ++ [Go on. # learned]
+ [{That'll do for now.|That'll do.} # say]
    ~ c04_asked = true
    -> piet_decision

- -> piet_asks
