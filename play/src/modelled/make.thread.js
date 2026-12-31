// Makes the bodies in a thread of its own while the page loads (three quarters of a second for each of them). It is given the names of the joints and what to make, and gives the parts back. build.mjs puts this file into the game as a text, because a page that is opened from the disk may not start a thread from a file.
import { Skeleton, restJoints } from './skeleton.js';
import { build } from './model.js';
onmessage = e => { const { names, who, what } = e.data, K = new Skeleton(names), rest = K.frames(restJoints(names)); for (const n of what) for (const p of build(who, rest, x => x === n)) postMessage({ who, p }, [p.P, p.N, p.I, p.W, p.S, p.A, p.T].filter(Boolean).map(a => a.buffer)); postMessage({ who, done: 1 }); };
