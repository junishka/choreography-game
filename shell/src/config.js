// Everything a writer or designer may want to touch without reading the code.

// Body voices. Any ALL-CAPS speaker is a body voice, written on the body's side of the book by hand.
// The tools differ, not the hues. The faces named here are stand-ins for real lettering: files in made/hands/
// (KNEE-1.woff2, KNEE-2.woff2, KNEE-3.woff2) replace them at build time and then alternate, letter by letter.
//   color  the tool's mark on paper      face/size/lead  typeface, scale, line height
//   from   where it starts on its page: 0 the outer edge, 1 the fold    tilt  a hand rising as it crosses unruled paper
//   pace   ms between words              press  extra stroke weight in em
export const VOICES = {
  KNEE:   { color: '#2b2725', face: 'Covered By Your Grace', size: 1.5,  lead: 1.05, from: .34, tilt: 0,    pace: 0,   press: .02, caps: true }, // carpenter's pencil, capitals
  SPINE:  { color: '#1d2c4a', face: 'La Belle Aurore',       size: 1.42, lead: 1.2,  from: .04, tilt: 0,    pace: 70,  press: .008, ruled: true }, // fountain pen on a ruled line
  BREATH: { color: '#403e3e', face: 'Nothing You Could Do',  size: 1.16, lead: 1.5,  from: .22, tilt: -1.6, pace: 130, press: 0 },               // soft pencil, barely lifted
  HANDS:  { color: '#8a1c18', face: 'Over the Rainbow',      size: 1.2,  lead: 1.25, from: .14, tilt: -.7,  pace: 45,  press: .03 },             // blunt red chinagraph
  EAR:    { color: '#3d4348', face: 'Annie Use Your Telescope', size: 1.3, lead: 1.2, from: .7, tilt: 0,    pace: 0,   press: 0 },               // hard pencil, figures in a column
};
export const VOICE_SPARES = [
  { color: '#4a3a1c', face: 'Over the Rainbow', size: 1.2, lead: 1.25, from: .28, tilt: -.7, pace: 45, press: .01 },
  { color: '#2f4136', face: 'Nothing You Could Do', size: 1.16, lead: 1.5, from: .1, tilt: -1.2, pace: 60, press: .01 },
];
// How often she has followed a voice, by Ink variable. A heeded voice is written larger and nearer the fold.
export const HEED = { KNEE: 'heed_knee', SPINE: 'heed_spine', BREATH: 'heed_breath', HANDS: 'heed_hands', EAR: 'heed_ear' };

// The running order. Ink variable -> what the book writes. voice: index in score.getState().voices, for the pencilled counts.
export const SECTIONS = {
  laying_out:   { title: 'Laying Out', length: '6:00', dance: 'laying-out', voice: 0, phrases: [7, 4], unit: 2 },
  herring:      { title: 'Herring', length: '3:30', dance: 'herring', voice: 1 },
  mooring_noor: { title: 'Mooring, Noor', length: '7:00', dance: 'mooring-noor', voice: 2 },
  mooring_piet: { title: 'Mooring, Piet', length: '7:00', dance: 'mooring-piet', voice: 3 },
  ebb:          { title: 'Ebb', length: '4:30', dance: 'ebb', voice: 4 },
  reeds:        { title: 'Reeds', length: '3:30', dance: 'reeds' },
  holding:      { title: 'The Holding', length: '1:20', dance: 'holding', voice: 6 },
  inward:       { title: 'Inward', length: '4:10', dance: 'inward', solo: true },
};

// Scene atmospheres. The ground behind the script is painted from these on arrival, and the scene is
// typed on its own stock.
//   paper colour of the page; stock  which scanned paper replaces it (made/paper-<stock>.jpg)
//   where the end of the sentence "Your place is kept, ..."
//   base/light/floor colours; shape: pool | lamp | window | overcast | strip
//   x,y centre of the light (0..1); angle of the brushwork in degrees
// An unlisted scene id gets a stable atmosphere derived from its name.
export const SCENES = {
  // chapter 1
  'training-room':    { paper: '#d3cdb8', stock: 'typing', where: 'in the basement at Vessen General', base: '#121a19', light: '#93a69b', floor: '#4c5a55', shape: 'overcast', x: .22, y: .08, angle: -86 },
  'tram-nine':        { paper: '#d6cbab', stock: 'exercise', where: 'on the number nine', base: '#16160f', light: '#b39a55', floor: '#33331f', shape: 'window',   x: .19, y: .36, angle: -12 },
  'tull-shop':        { paper: '#cfbd9c', stock: 'brown', where: 'in Ambrose\u2019s shop', base: '#1a100b', light: '#b9692c', floor: '#41271a', shape: 'lamp',     x: .16, y: .60, angle: 74 },
  'tide-steps':       { paper: '#c9cbbf', stock: 'sugar', where: 'on the tide steps', base: '#0d1821', light: '#7f9aa3', floor: '#25424f', shape: 'pool',     x: .20, y: .50, angle: 14 },
  'weighhouse-lobby': { paper: '#d6cbb0', stock: 'typing', where: 'in the Weighhouse lobby', base: '#1c1a14', light: '#c2ab74', floor: '#5a4b2c', shape: 'window',   x: .20, y: .42, angle: 82 },
  'weighhouse-stage': { paper: '#d6cdb6', stock: 'typing', where: 'on the Weighhouse stage', base: '#0f1112', light: '#b7ae97', floor: '#5a5142', shape: 'pool',     x: .20, y: .50, angle: -64 },
  'patten-row':       { paper: '#c8c9bb', stock: 'sugar', where: 'in Patten Row', base: '#12181a', light: '#8c9a94', floor: '#37444a', shape: 'overcast', x: .24, y: .14, angle: 4 },
  'stage-right-wing': { paper: '#d6cdb6', stock: 'typing', where: 'in the wing, stage right', base: '#0d0e0f', light: '#8f8672', floor: '#3b352b', shape: 'window', x: .14, y: .44, angle: 86 },
  // test script
  'studio-night':     { paper: '#cdc6b0', base: '#10181a', light: '#7e8a78', floor: '#4e4a3f', shape: 'pool',     x: .19, y: .50, angle: -62 },
  'ilse-kitchen':     { paper: '#d4c4a4', base: '#1c110c', light: '#c07a34', floor: '#3a2014', shape: 'lamp',     x: .17, y: .33, angle: 28 },
  'street-morning':   { paper: '#c8cbc4', base: '#1b2329', light: '#93a3a8', floor: '#48525a', shape: 'overcast', x: .22, y: .12, angle: 6 },
};
export const SCENE_SPARES = [
  { paper: '#cdc7ab', base: '#141915', light: '#8b8a62', floor: '#454231' },
  { paper: '#d4c4a4', base: '#1d1011', light: '#a8513f', floor: '#3d2320' },
  { paper: '#c4c9c2', base: '#121a22', light: '#7894a6', floor: '#38444c' },
  { paper: '#d4c4a4', base: '#1b1610', light: '#b08d5a', floor: '#43382a' },
  { paper: '#cfc6c0', base: '#15161b', light: '#a58f94', floor: '#3e393d' },
  { paper: '#c5cabb', base: '#0f1a19', light: '#6d9a8d', floor: '#33423c' },
];

// Fragments: which seconds of the motion clip a dance id means, when its tag gives no from/to.
// Provisional: chosen for length only, nobody has matched these to the choreography yet.
// Ids ending in -left show the lit stage with no dancer; empty: true or false overrides that.
export const DANCES = {
  'inward-marked':      { from: 0, to: 14 },
  'laying-out':         { from: 14, to: 37 },
  'laying-out-warped':  { from: 14, to: 37 },
  'laying-out-restored':{ from: 14, to: 37 },
  'laying-out-left':    { from: 0, to: 32 },
  'laying-out-remade':  { from: 5, to: 27 },
};
export const DANCE_DEFAULT_SECONDS = 16;

export const TEXT = {
  title: 'Marking',
  begin: 'begin',
  end: 'That is as far as the script goes for now.',
  standby: 'stand by',
  loading: 'stand by',
  fuse: 'Pell: It\u2019s a fuse.',
  hold: 'hold to write it in',
  press: 'press to write it in',
  stay: 'Stay with it until it\u2019s sure.',   // the two ways through a "# learn:" when no world is attached
  nearly: 'Let it go. It\u2019s nearly there.',
  kept: 'Your place is kept',
  broken: 'Something has gone wrong in the script. Your place is kept. Pell is looking at the fuse. Close this page and come back to it, and if it happens twice, tell whoever gave you this.',
  revised: 'The script has been revised since you were here, and your page is not in it any more. It begins again from the start.',
  unkept: 'This browser will not keep your place. Take it with you before you go.',
};
