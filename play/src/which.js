// Which figure the people are drawn as. The modelled figure is the one that is shipped; a chapter opens with it by itself once it has been turned, and until then it is painted.
// The address can still say: ?figure=modelled (wherever the modelled figure knows the place), ?figure=painted, or ?figure=plain, the flat stand-in for machines without WebGL2 and for quick tests.
import { THREE } from './chapter3.js';
import { FOUR, SHUT4 } from './chapter4.js';
import { FIVE, SHUT5 } from './chapter5.js';
const asked = new URLSearchParams(location.search).get('figure');
export const figure = asked || (THREE || FOUR && !SHUT4 || FIVE && !SHUT5 ? 'modelled' : null); /* the chapters that are turned: chapter three, and chapters four and five each from the day it is open to players. Add each here as it is ready, until it is all of them */
