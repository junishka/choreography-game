# Resuming a saved game: what was found

Tested on the cloud machine on 29 December 2026, build of main at `2585e09`, flat figure (`?figure=plain`), Chromium, by script with real key presses. In each place the page was closed in the middle and opened again. Nothing in the game was changed. Scripts and pictures stayed on the cloud machine.

The question for each: would a player who closed the tab there and came back the next day know where they are and what to do, and has anything they did been lost or doubled?

## By place

| Closed in the middle of | On reopening |
|---|---|
| Training room | Right. The last choice is asked again. |
| Tram | In mid talk, right. After she has stood up: stuck. |
| Patten Row | Before the shop door is offered: back on the tram, stuck. After: right. |
| Shop | Right. |
| Tide steps | Playable. The choice about the pole is asked again. |
| Shop, the decision | Before the decision is offered: back on the steps. |
| Lobby | In its first lines: back in the shop, with the decision not made. Later: right. |
| Stage | Right. The eighth pair is back in her hand. |
| In the middle of a count in the shop | The count is lost; "Play the tape" is offered again. |
| After the decision, before leaving the shop | The decision is lost and can be made differently. |
| On the closing card | A new game, with no card. |

On every reopening the page on the right is empty except for the aim and the choices, and there is no music.

## Faults, worst first

1. Pressing reload (F5), or choosing "begin again" on the closing card or in the pause, freezes the picture for good in the training room, tram, lobby and stage. Every try. Closing and reopening the tab never did it (0 of 240). The console shows `Q.back is not a function`: `play/src/world.js` near line 118 draws before the room's pictures have loaded, and the throw ends `frame()` in `play/src/main.js` near line 143. Suggested: skip the draw while `set.back` is missing.
2. Tram: reopened after she has stood up, she is restored seated and no key or click does anything. `seated` is not saved. Suggested: save it, or restore her standing (`main.js` near lines 80 and 155).
3. The decision is lost. Only `offer()` saves (`main.js` near line 60), so anything chosen after the last offer is gone, and the held decision can be made again, differently. Suggested: save after `choose()` too, which needs the story to resume in the middle of text.
4. Same cause: the counts on the steps and the placings on the stage are lost, and up to eight lines are read again.
5. Closed at the curtain on the stage, Ambrose never leaves.

## Not tested

The painted figure (except reload, which freezes there too), other browsers, sound by ear, a full restart of the browser.
