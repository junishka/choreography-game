// What to do with the hands: one sentence for each kind of thing, shown the first time it is needed and never again. When each is shown is howTo() in main.js.
// A count also shows its numbers and says how each round went: `good` is how many it takes (bout.js decides, this only tells).
// A count or a lean is named by its bout id, so a new one needs a line here. `press` is the wording when "press once to begin, once to end" is on.
export const HOW = {
  read: 'Press space, or click the page, to go on.',
  walk: 'Hold down the left or right arrow key to walk.',
  door: 'Press space when you reach the door to open it.',
  touch: 'Walk up to a thing and press space.',
  answer: 'Press the number shown beside an answer, or click the answer. None of them is wrong.',
  ways: 'Walk to any one of these. The page shows whether to press space there or hold it. Any of them will work.',
  one: 'Walk there, and hold space.',
  watch: 'There is nothing to press. Watch.',
  hold: 'Keep space held down here until it is done.',
  turn: 'That is one. To see its back, click the picture, or hold space.',
  put: 'Press space to put down what you are carrying.',
  decide: 'Walk to a choice and press space to hear what it would mean. To decide, hold space there, or the mouse on its line, until the line fills.',
  mark: 'Press M if you would rather skip the counting.',
  back: 'Walk to the tape on the floor. That is your place to begin from.', // these two come back as often as they are needed. Nothing walks her there
  beside: 'Walk up to Ambrose and stop just to the right of him.',
  'tram-hands': { good: 2, hold: 'Hold space while your fingers walk, and let go while the last number is red: first five, then six.', press: 'Press space to start your fingers walking, and again while the last number is red: first five, then six.' },
  'laying-out-places': { hold: 'Carry a pair to the cross where a dancer stood, and hold space until it is down.', press: 'Carry a pair to the cross where a dancer stood, press space once, and wait until it is down.' },
  // the four she walks, one after another. Each needs to say where that dancer stood
  'place-hedda': { hold: 'Hedda stood just to the right of Ambrose, with her back to him: walk to that cross, and hold space until she is there.', press: 'Hedda stood just to the right of Ambrose, with her back to him: walk to that cross, press space once, and wait until she is there.' },
  'place-casimir': { hold: 'Casimir always came the furthest: walk to the cross at the far right, and hold space.', press: 'Casimir always came the furthest: walk to the cross at the far right, press space once, and wait.' },
  'place-noor': { hold: 'Noor and Piet were never more than an arm apart: walk to the two crosses that are close together, and hold space.', press: 'Noor and Piet were never more than an arm apart: walk to the two crosses that are close together, press space once, and wait.' },
  'place-emeric': { hold: 'Emeric took whatever place was left: find the last empty cross, and hold space.', press: 'Emeric took whatever place was left: find the last empty cross, press space once, and wait.' },
  part: 'Left and right move from one part of you to another. Hold space to ask it.',
  'laying-out-tape': { good: 1, hold: 'Press space to stand ready. Two counts pass. Then hold space for five, and let go while the 5 is red.', press: 'Press space to stand ready. Two counts go by first, and nothing is pressed for them. Then five: press again while the 5 is red. Once is enough.' },
  'ambrose-down': { hold: 'Hold space for about five seconds, until this strip of paper has filled.', press: 'Press space once, and wait about five seconds, until this strip of paper has filled.' },
  'laying-out-arms': { good: 1, hold: 'Press space to stand ready. Two counts pass. Hold for five, and let go while the 5 is red. Hold again at once for four. Let two counts pass, and hold for the last five.', press: 'Press space to stand ready. Two counts go by. Press again while the 5 is red. Press at once for four, and again while the 4 is red. Let two counts go by, and do the last five the same way.' },
  'laying-out': { good: 1, hold: 'Press space to be ready. Two counts pass. Hold for five, and let go while the 5 is red. Hold again to go down, and let go while the 4 is red. Once is enough.', press: 'Press space to be ready. Two counts go by, with nothing pressed. Press again while the 5 is red. Press to go down, and again while the 4 is red. Once is enough.' },
};
// The aims are written in the story for a key that is held. With "press once to begin, once to end" on, these parts of them are said this way instead: aimAt() in main.js
const PRESSED = [['Hold space, and watch.', 'Press space, and watch.'], ['When they all stop, take your hands off the keys.', 'When they all stop, press ← again.'], ['Let go for longer than you hold.', 'Breathe out for longer than you breathe in.'], ['At the top of the jump, let go of everything.', 'At the top of the jump, press space to let go.']];
export const aimFor = (text, press) => press ? PRESSED.reduce((s, [a, b]) => s.replace(a, b), text) : text;
// what a place is called on the slip when it says the way: "Hold → to walk to the bench." By the id a choice names with `# at:`, or by the room and the id where one id is two things. A person is called by their name without being listed, and what isn't listed is "there"
export const PLACES = {
  'training-door': 'the door', whiteboard: 'the whiteboard', hoist: 'the hoist', 'index-card': 'Pell', 'tram-door': 'the tram door', 'shop-door': 'the shop door', ambrose: 'Ambrose', 'pass-door': 'the stage door', 'tape-cross-home': 'the pale cross', 'tape-cross-wing': 'the pale cross', 'stage-right-wing': 'the second curtain', 'nail-pair': 'the pattens', 'rehearsal-tape': 'the tape player', 'eight-lasts': 'the long shelf', 'eighth-pair': 'the window', boathook: 'the long pole', lamp: 'the lamp', stove: 'the stove',
  floor: 'the window', /* her place on the studio floor is over there. He has the middle, and comes when she is out of his way */ 'store-door': 'the open door', 'vold-store/store-door': 'the door', 'studio-door': 'the door', 'thirteen-shirts': 'the box of grey shirts', 'shoal-poster': 'the poster', 'vold-store/letter': 'the shelf', letter: 'the bench', 'tram-terminus/coat': 'the bench', glass: 'the glass', bench: 'the bench', 'square-edge': 'the edge of the square', 'bare-stage': 'the middle of the stage', 'work-light': 'the work light', 'stage-side': 'the side of the stage',
  watch: 'the coil of rope', 'crane-ladder': 'the ladder', 'egg-cup': 'the egg cup', 'noor-envelope': 'the envelope', binoculars: 'the binoculars', 'cab-sill': 'the window sill', 'cab-hatch': 'the hatch', 'quay-end': 'the end of the quay',
};
// the card before the first line of a new game, and the one at the end of the chapter
export const OPEN = { title: 'Marking', forWhom: 'for Valeriia', /* a dedication, in handwriting under the title. Empty: nothing is shown */ chapter: '1. Laying Out', sound: 'Best with sound. All of it can be played without.', begin: 'Begin', key: 'space' };
export const CLOSE = {
  title: '1. Laying Out', restore: 'Ambrose will go down to the floor for the last four counts, as it was made.', leave: 'The pairs will be there when the lights come up, and nobody will be seen to set them.', remake: 'The pairs will go from hand to hand, at the height of a bench.',
  home: 'The eighth pair has its toes towards the stage.', out: 'The eighth pair has its toes towards the way out.', his: 'Only Ambrose knows which way the eighth pair is facing.', last: 'This was the first chapter of eight.', again: 'Begin again',
};
