// EVERY NUMBER WORTH ARGUING ABOUT IS HERE. Change one, run `node build.mjs`, reload.
// In the running game they are also live in the console: MARKING.tune.accel = 8
export const TUNE = {
  // --- getting about ---
  walkSteps: 112,        // steps a minute: three to every two counts, so walking is slightly across the music
  runSteps: 150,         // one to a pulse
  carrySteps: 75,        // with a pair in her hands: one to a count
  walkStep: .74, runStep: 1.05, carryStep: .58,   // metres a step. Speed is steps times length and is never set by itself
  accel: 5,              // metres per second per second: how quickly she gets going
  brake: 7,              // how quickly she stops
  wetBrake: 3.4,         // the same on wet stone, running: this is the skid
  wade: .8,              // share of her speed she keeps in ankle-deep water
  turn: 8,               // how quickly she comes round to face the way she is going
  near: .55,             // metres: how close is near enough to touch
  downTime: .5, sitTime: 1.5,    // seconds of keeping Down before she kneels, and before she sits
  remarkGap: 12,         // seconds between one passing remark and the next
  drawings: 12.5,        // drawings a second of the walked figure ("on twos"). 60 is smooth and wrong
  look: 'drawn',         // drawn, oil or red: how she is painted (../src/README.md)
  stepped: false,        // true holds each drawing still ("on twos"); false lets the marks renew 12.5 times a second and the movement stay smooth
  walkCycle: 12,         // different drawings in one walking cycle

  // --- learning: hold through a phrase, let go at its end. Everything is judged in whole counts, never in milliseconds ---
  // THE RULE: no two rounds alike. What changes from round to round is a list in bout.js (`match`, `off`), one thing a round. A wrong
  // length never plays the same phrase back: it comes back altered, and after the fifth the scene moves on. Six rounds is about 80 s.
  half: .5,              // counts either side of a number that still make it that number: .5 leaves no early or late at all
  join: 1.2,             // counts she may leave between letting go and holding again and still be going straight on
  shortest: 2.5,         // counts. Anything shorter is a stumble and not a phrase: she goes back to the tape
  trueGain: .2,          // what a round adds when somebody in the piece really counted it that way
  steadyGain: .04,       // what a steady round that is nobody's adds, once
  wobble: .15,           // how far the picture may move under her hand, either side of what she has earned so far
  doubt: .1,             // how much less certain the picture comes back after a round that was nobody's
  gather: 4,             // counts of holding it takes to pull the picture all the way in. Smaller is more direct
  slip: 3,               // counts of not holding before it has slid all the way out
  memoryEase: 3.2,       // how fast the picture follows (per second)
  helpIdle: 20,          // seconds with nothing pressed before somebody gets up and does it with her
  pressMode: false,      // true: one press begins a hold and the next one ends it. Trackpad play starts in it by default in the finished game
  showCount: false,      // pencil the count at the foot at all times (N in the game)
  fragFour: [113.75, 115.0],     // seconds of motion.json: the way down
  zoom: 1.45,            // how much larger the danced figure is

  idleHand: 12,          // seconds of nothing before her hand begins the solo
  volume: .8,
};
