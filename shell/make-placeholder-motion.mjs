// One-off: thins the first unbroken passage of ../motion/motion.json to 10 fps, x/y only, for the placeholder stage.
import fs from 'node:fs';
const m = JSON.parse(fs.readFileSync(new URL('../motion/motion.json', import.meta.url)));
const b = Buffer.from(m.data, 'base64'), J = m.joints.length, end = m.segments[0].end, out = [];
for (let f = 0; f < end; f += 3) for (let j = 0; j < J; j++) for (const a of [0, 1]) out.push(b.readInt16LE((f * J * 3 + j * 3 + a) * 2));
const data = Buffer.from(new Int16Array(out).buffer).toString('base64');
fs.writeFileSync(new URL('src/placeholder-motion.js', import.meta.url), `export default ${JSON.stringify({ fps: m.fps / 3, joints: m.joints, data })};\n`);
