// Shell test script. Not the game: it exists to exercise every convention once.
VAR trust_knee = 0
VAR phrase = "undecided"

-> studio

=== studio ===
# chapter: What the Floor Kept
# scene: studio-night
# music: empty-room
The studio has been let to a man who teaches fencing. He has left the mirrors uncovered, and one light on.
You take your shoes off at the door. Nobody asked you to.
KNEE: Left first. Always the left first, so I know what sort of day it is.
The floor is colder than the one you remember, and it gives in a different place. You stand on it with your weight nowhere in particular, the way you would stand in a stranger's kitchen.
BREATH: In for four.
BREATH: You're holding the third one. You have been holding it since the stairs. # beat
Then the door, and an umbrella being shaken out in the corridor.
Ilse: You came early. You used to come late, and blame the tram.
Ilse: I brought the thing. I don't know that it's what you want. I only know I never managed to throw it away.
SPINE: Stand up straight, she's looking.
HANDS: Take it from her. Take it before she explains it.
+ [Ask her what she remembers of the second section.]
    -> remember
+ [Hold out your hands. # voice: HANDS]
    -> tape
+ [Say you can't stay long. # voice: KNEE]
    ~ trust_knee = trust_knee + 1
    KNEE: Thank you. Somebody had to say it.
    Ilse puts the bag down anyway, between you, where a person might put a sleeping child.
    -> tape

=== remember ===
Ilse: The second section. God. You came in from the left, and I was already on the floor.
Ilse: Or you were on the floor.
SPINE: She was on the floor.
KNEE: I was on the floor. Ask me how I know.
-> tape

=== tape ===
# object: the-shoe
A canvas shoe, the left one, split along the outside seam and sewn shut again in red thread. The stitches are small at the heel and get longer toward the toe, as though whoever was sewing had begun to hear people coming in to their seats.
Inside, in ballpoint, a name that is not yours and not hers.
HANDS: That's my stitching. I'd know it anywhere. I was never any good at it.
Ilse: I thought it was Tomas who mended them.
+ [Let her go on thinking so.]
+ [Tell her it was you.]
    THROAT: It was us. It was us, say it was us.
- # music: second-section
You ask her to show you. She laughs, and then she sees you mean it, and she puts her cardigan over the back of the chair. # dance: ilse-second-section memory=0.75 from=0 to=12
She stops with one arm still out. It takes her some time to notice it, and to bring it in.
Ilse: There was more. There was something with the head.
-> kitchen

=== kitchen ===
# scene: ilse-kitchen
# music: off
Later, her kitchen. A lamp with a scorched shade, two cups, the rain keeping its own count on the skylight.
Ilse: He never wrote any of it down, you know. He said if it was good it would stay in somebody.
BREATH: Out.
SPINE: He said that because he couldn't draw. # beat
You have three versions of eleven seconds now. In one of them you fall. In one of them somebody lowers you. In the third there is only a gap, and in the gap Ilse's hands, turning over. # dance: the-fall memory=0.2 from=14 to=24
KNEE: That's it. That one. That's what I've been carrying.
BREATH: It was slower.
The phrase has to be set down as something. You find you have already moved the chair out of the way.
+ [Restore it. A fall, as she remembers it. # decision]
    ~ phrase = "restored"
    You let it be a fall. You let it be hers.
+ [Leave the gap where it is. # decision]
    ~ phrase = "left"
    You leave it open. You put the chair back, but not quite where it was.
+ [Remake it, and let yourself be lowered. # decision # voice: KNEE]
    ~ phrase = "remade"
    You make it a lowering. There was nobody there to do it, so you do it slowly.
- # scene: street-morning
# music: walking
By the time you leave it is nearly light. The street has been washed, or it has only rained.
KNEE: Left first. # beat
{ trust_knee > 0: KNEE: You listened to me, before. I noticed. }
You go down the steps one at a time, and it is not graceful, and nobody who saw it would have called it dancing.
-> END
