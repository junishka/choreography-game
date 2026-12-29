// What to do with the hands: one sentence for each kind of thing, shown the first time it is needed and never again. When each is shown is howTo() in main.js.
// A count also shows its numbers and says how each round went: `good` is how many it takes (bout.js decides, this only tells).
// A count or a lean is named by its bout id, so a new one needs a line here. `press` is the wording when "press once to begin, once to end" is on.
export const HOW = {
  read: 'Press space, or click the page, to go on.',
  walk: 'Hold down the left or right arrow key to walk.',
  door: 'Press space when you reach the door to open it.',
  touch: 'Walk up to a thing and press space.',
  answer: 'Press the number beside a line, or click it. No answer is wrong.',
  ways: 'Walk to any one of these and press space. Any of them will work.',
  one: 'Walk there, and hold space.',
  watch: 'There is nothing to press. Watch.',
  hold: 'Keep space held down here until it is done.',
  turn: 'That is one. To see its back, click the picture, or hold space.',
  put: 'Press space to put down what you are carrying.',
  decide: 'Walk to a choice and press space to hear what it would mean. To decide, hold space there, or the mouse on its line, until the line fills.',
  mark: 'Press M if you would rather skip the counting.',
  back: 'Walk to the tape on the floor. That is your place to begin from.', // these two come back as often as they are needed. Nothing walks her there
  beside: 'Walk up to Ambrose and stop just to the right of him.',
  'laying-out-tape': { good: 3, hold: 'Hold space to walk: each step is one count. Let go while the 7 is red. You need three good rounds.', press: 'Press space to walk: each step is one count. Press again while the 7 is red. You need three good rounds.' },
  'ambrose-down': { hold: 'Hold space for about five seconds, until this slip has filled.', press: 'Hold space for about five seconds, until this slip has filled.' },
  'laying-out': { good: 3, hold: 'Hold space to walk, and let go while the 7 is red. Hold again to go down, and let go while the 4 is red. You need three good rounds.', press: 'Press space to walk, and again while the 7 is red. Press to go down, and again while the 4 is red. You need three good rounds.' },
};
