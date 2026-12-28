// What to do with the hands: one sentence for each kind of thing, shown the first time it is needed and never again. When each is shown is howTo() in main.js.
// A count also shows its numbers and says how each round went: `good` is how many it takes (bout.js decides, this only tells).
// A count or a lean is named by its bout id, so a new one needs a line here. `press` is the wording when "press once to begin, once to end" is on.
export const HOW = {
  read: 'Press space, or click the page, whenever you see "go on" at the foot of the page.',
  walk: 'Hold down the left or right arrow key to walk.',
  door: 'Press space when you reach the door to open it.',
  touch: 'Walk up to a thing and press space to look at it.',
  answer: 'Press the number beside a line, or click it. No answer is wrong, and some are remembered later.',
  ways: 'Press a number to go and do it, or walk there yourself. Any of these will work.',
  one: 'Press 1 to do it, or walk there and hold space.',
  watch: 'There is nothing to press. Watch until "go on" is back at the foot of the page.',
  hold: 'Keep space held down here until it is done.',
  turn: 'That is one of your three things. To see its back too, if you like, click the picture, or hold space beside the thing.',
  put: 'Press space to put down what you are carrying.',
  decide: 'Press space beside a choice to hear what it would mean. To decide, hold space, or the mouse on its line, until the line fills: it cannot be undone.',
  mark: 'Press M if you would rather skip the counting: you mark it, small, and the story goes on.',
  back: 'Ambrose is waiting to walk with you: press space to go back to your place.', // the one line that comes back as often as it is needed
  'laying-out-tape': { good: 3, hold: 'Hold space to walk: each step is one count. Let go while the 7 is red, not before and not after. That is one good round, and you need three.', press: 'Press space to walk: each step is one count. Press again while the 7 is red, not before and not after. That is one good round, and you need three.' },
  'ambrose-down': { hold: 'Hold space for about five seconds, until this slip has filled, and you both go down.', press: 'Hold space for about five seconds, until this slip has filled, and you both go down.' },
  'laying-out': { good: 3, hold: 'Hold space to walk, and let go while the 7 is red. Hold again to go down, and let go while the 4 is red. Both together are one good round, and you need three.', press: 'Press space to walk, and again while the 7 is red. Press to go down, and again while the 4 is red. Both together are one good round, and you need three.' },
};
