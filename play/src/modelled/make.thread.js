// Makes some of the bodies in a thread of its own, for the trial page (design/trials/modelled-figure), which shapes them from these files as they are at that moment. The game has them from the build: make.mjs. It is given the names of the joints and what to make, and gives the parts back.
import { Skeleton, restJoints } from './skeleton.js';
import { build } from './model.js';
onmessage = e => { const { names, who, what } = e.data, K = new Skeleton(names), rest = K.frames(restJoints(names)); for (const n of what) for (const p of build(who, rest, x => x === n)) postMessage({ who, p }, [p.P, p.N, p.I, p.W, p.S, p.A, p.T].filter(Boolean).map(a => a.buffer)); postMessage({ who, done: 1 }); };
