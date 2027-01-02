// The bodies, made when the game is built (build-thread.mjs calls this), in as many threads as there are, and packed into a text. It takes a second or two, and is only done again when one of the files that say what they look like has changed: until then the text is kept in the machine's folder for temporary things.
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { createHash } from 'node:crypto'; import { fileURLToPath } from 'node:url'; import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { Skeleton, restJoints } from './skeleton.js';
import { build } from './model.js';
import { pack } from './pack.js';

const HERE = path.dirname(fileURLToPath(import.meta.url)), FILES = ['skeleton.js', 'shape.js', 'piet.js', 'two.js', 'five-people.js', 'five-bed.js', 'five-chair.js', 'faces.js', 'props.js', 'model.js', 'cloth.js', 'order.js', 'pack.js', 'make.mjs'].map(f => path.join(HERE, f));
const WORK = [['noor', 'hair'], ['berit', 'hair'], ['noor', 'head'], ['berit', 'head'], ['noor', 'ends'], ['berit', 'ends'], ['berit', 'tunic'], ['noor', 'jacket'], ['berit', 'coat'], ['berit', 'arms'], ['noor', 'grip'], ...['trousers', 'inner', 'shins', 'collar', 'wisps'].flatMap(k => [['noor', k], ['berit', k]]), ['noor', 'arms'], ['berit', 'held'], ...['hair', 'wisps', 'head', 'ends', 'jacket', 'trousers', 'inner', 'collar', 'shins', 'arms'].map(k => ['piet', k]), ...['bruno', 'pell'].flatMap(p => ['hair', 'head', 'wisps', 'ends', 'jacket', 'trousers', 'inner', 'collar', 'shins'].map(k => [p, k])), ...['piet', 'noor', 'bruno', 'pell'].map(p => [p, 'props']),
  ...['sunniva', 'odile'].flatMap(p => ['hair', 'head', 'wisps', 'ends', 'jacket', 'trousers', 'inner', 'collar', 'shins', 'arms', 'props'].map(k => [p, k])), ['odile', 'more'], ['odile', 'chair'], ['porter', 'more'], ...['head', 'ends', 'jacket', 'trousers', 'inner', 'arms'].map(k => ['porter', k]), ['ines', 'more'], ['ines', 'jacket'], ['ines', 'inner'], ['ines', 'arms'], ['ines', 'bed']]; /* the longest first; and the last ones are chapter five's */
const BODY = ['pelvis', 'spine', 'chest', 'neck', 'head', 'nose', ...['l', 'r'].flatMap(s => ['Shoulder', 'Elbow', 'Wrist', 'Hand', 'Hip', 'Knee', 'Ankle', 'Heel', 'Toe', 'Thumb', 'Index', 'Pinky', 'Ear'].map(n => s + n))]; // the joints of the pose they are made in; in the game the order is that of the motion
const make = i => { const K = new Skeleton(BODY), rest = K.frames(restJoints(BODY)), [who, what] = WORK[i]; return build(who, rest, k => k === what).map(p => ({ who, p })); };

if (!isMainThread && workerData?.bodies) { parentPort.on('message', i => parentPort.postMessage({ i, L: make(i) })); }

export async function bodies() {
  const key = createHash('sha256'); for (const f of FILES) key.update(fs.readFileSync(f)); const kept = path.join(os.tmpdir(), `marking-bodies-${key.digest('hex').slice(0, 24)}.txt`); if (fs.existsSync(kept)) return fs.readFileSync(kept, 'utf8');
  const got = WORK.map(() => null), next = WORK.map((_, i) => i), n = Math.min(WORK.length, Math.max(1, os.availableParallelism?.() ?? os.cpus().length));
  await Promise.all(Array.from({ length: n }, () => new Promise((ok, no) => { const T = new Worker(fileURLToPath(import.meta.url), { workerData: { bodies: 1 } }), more = () => { const i = next.shift(); if (i === undefined) T.terminate().then(ok); else T.postMessage(i); }; T.on('error', no); T.on('message', ({ i, L }) => { got[i] = L; more(); }); more(); })));
  const text = pack(got.flat()); const half = `${kept}.${process.pid}`; fs.writeFileSync(half, text); fs.renameSync(half, kept); return text; }
