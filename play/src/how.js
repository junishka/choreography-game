// What to do with the hands: one sentence for each kind of thing, shown the first time it is needed and never again. When each is shown is howTo() in main.js.
// A count also shows its numbers and says how each round went: `good` is how many it takes (bout.js decides, this only tells).
// A count or a lean is named by its bout id, so a new one needs a line here. `press` is the wording when "press once to begin, once to end" is on.
export const HOW = {
  read: 'Press space, or click the page, to read on.',
  walk: 'Hold down the left or right arrow key to walk.',
  door: 'Press space when you reach the door to open it.',
  touch: 'Walk up to a thing and press space to look at it.',
  answer: 'Press the number beside a line, or click it, to choose it.',
  hold: 'Keep space held down here until it is done.',
  turn: 'Click the picture, or hold space beside the thing, to see its other side.',
  put: 'Press space to put down what you are carrying.',
  decide: 'Press space beside a choice to try it, and hold space there to decide on it.',
  mark: 'Press M if you would rather skip the counting: she marks it, small, and the story goes on.',
  back: 'Ambrose is waiting to walk with you: press space to go back to your place.', // the one line that comes back as often as it is needed
  'laying-out-tape': { good: 3, hold: 'Each step is one count. Hold space to walk, and let go when the 7 lights up. Do it well three times.', press: 'Each step is one count. Press space to walk, and press again when the 7 lights up. Do it well three times.' },
  'ambrose-down': { hold: 'Hold space to go down together, and keep holding until you are both on the stone.', press: 'Press space to go down together, and wait until you are both on the stone.' },
  'laying-out': { good: 5, hold: 'Hold space, and let go when the 7 lights up. Hold it again to go down, and let go when the 4 lights up. Do it well five times.', press: 'Press space, and again when the 7 lights up. Press once more to go down, and again when the 4 lights up. Do it well five times.' },
};
