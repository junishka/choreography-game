// Works out the fall of her coat for the whole dance in a thread of its own, so that the page can already be looked at. It is given the joints and gives back the points of the sheet.
import { Skeleton, restJoints } from './skeleton.js';
import { Coat } from './coat.js';
import { Wool } from './wool.js';
onmessage = async e => { const { names, count, joints, kind, more } = e.data, n = names.length * 3, K = new Skeleton(names, count, (i, q) => { q.set(joints.subarray(i * 2 * n, i * 2 * n + n)); }), rest = K.frames(restJoints(names)), poses = t => K.frames(joints.subarray(Math.round(t * 2) * n, Math.round(t * 2) * n + n), t);
  const W = kind === 'first' ? await Coat.whole(rest, count, poses, k => postMessage({ told: k })) : await Wool.whole(rest, count, poses, k => postMessage({ told: k }), { over: kind === 'over', ...(kind === 'over' ? {} : { cap: .004, shut: 6, slip: .02 }), ...more }); postMessage({ A: W.A, n: W.n, cost: W.cost }, [W.A.buffer]); };
