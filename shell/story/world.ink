// Panel test: the same conventions, with choices that a world acts out.
VAR seen = 0
VAR sure_laying_out = 0.0
VAR laying_out = ""
VAR herring = ""
-> shop
=== shop ===
# scene: tull-shop
The shop is shut. He has left you alone in it, which he would say was only so that he could see to the kettle.
KNEE: There's a chair. I'm only mentioning it.
-> about
=== about ===
* [the pair in the window # at: window]
    # object: eighth-pair
    One pair stands by itself on a square of felt. The straps have never been creased.
    HANDS: Don't pick them up.
    You pick them up.
    ~ seen++
    -> about
* [the bench # at: bench]
    The bench has a dip in it, where a right hand has rested for twenty years. Yours fits. # beat
    Ambrose: Tea's coming. Don't tidy.
    ~ seen++
    -> about
* [past the stove # near: stove]
    BREATH: warm on the one side, and
    -> about
* { seen > 0 } [the door # at: door]
    The bolt is stiff. Outside, the water has found the kerb.
    -> settle
=== settle ===
Ambrose: You're off, then.
* [Stay for the tea. # voice: KNEE]
    KNEE: Finally.
* [Go out and look at it. # voice: BREATH]
    BREATH: and there it is, all that air
- Ambrose: Go on, then. Seven, and see what's left. # learn: laying-out kind=count writes=sure_laying_out # pace: slow
+ [Go on. # learned]
- { sure_laying_out >= 0.75: Ambrose: That's it. That's the four. | Ambrose: Nearly. It'll come when you're not looking. }
~ laying_out = "remake"
~ herring = "leave"
He watches you decide. # dance: laying-out memory=0.6 from=14 to=22
-> END
