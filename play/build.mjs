// node build.mjs            the game, in dist/. Opens from the file system.
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url'; import { build } from 'esbuild'; import { threads } from './build-thread.mjs'; import { second } from './build2.mjs'; import { third } from './build3.mjs'; import { fourth } from './build4.mjs'; import { fifth } from './build5.mjs'; import { sixth } from './build6.mjs'; import { seventh } from './build7.mjs'; import { eighth } from './build8.mjs';
const here = path.dirname(fileURLToPath(import.meta.url)), at = (...p) => path.join(here, ...p), { Compiler, CompilerOptions } = createRequire(import.meta.url)('./vendor/inkjs/ink-full.cjs');
const root = at('../story'), errors = [], file = path.join(root, 'chapter1.ink'), files = { ResolveInkFilename: f => path.resolve(root, f), LoadInkFileContents: f => fs.readFileSync(f, 'utf8') };
let story; try { story = new Compiler(fs.readFileSync(file, 'utf8'), new CompilerOptions(file, [], false, (m, t) => { if (t === 2) errors.push(m); }, files)).Compile(); } catch (e) { errors.push(e.message); }
if (errors.length || !story) { console.error(errors.join('\n')); process.exit(1); }
const art = {}, list = at('art/art.json'); if (fs.existsSync(list)) for (const [id, a] of Object.entries(JSON.parse(fs.readFileSync(list, 'utf8')))) art[id] = { ...a, src: `data:image/${/\.jpe?g$/i.test(a.file) ? 'jpeg' : /\.webp$/i.test(a.file) ? 'webp' : 'png'};base64,` + fs.readFileSync(at('art', a.file)).toString('base64') };
const faces = at('art/portraits'); if (fs.existsSync(faces)) for (const f of fs.readdirSync(faces)) { const m = f.match(/^(.+)\.(png|jpe?g|webp)$/i); if (m) art['portrait-' + m[1].toLowerCase()] = { src: `data:image/${m[2].toLowerCase().replace('jpg', 'jpeg')};base64,` + fs.readFileSync(path.join(faces, f)).toString('base64') }; } // a portrait only has to be there, under the person's name
const js = s => s.replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029'), out = at('dist.new'); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out);
fs.writeFileSync(path.join(out, 'data.js'), `window.MARKING_STORY=${js(story.ToJson())};\nwindow.MARKING_MOTION=${fs.readFileSync(at('../motion/motion.json'), 'utf8')};\nwindow.MARKING_ART=${JSON.stringify(art)};\n`);
const compile = name => { const file = path.join(root, name), wrong = [], made = new Compiler(fs.readFileSync(file, 'utf8'), new CompilerOptions(file, [], false, (m, t) => { if (t === 2) wrong.push(m); }, files)).Compile(); if (wrong.length || !made) { console.error(wrong.join('\n')); process.exit(1); } return made.ToJson(); };
second(compile, at, path.join(out, 'data.js'), js); /* chapter two */
third(compile, at, path.join(out, 'data.js'), js); /* chapter three */
fourth(compile, at, path.join(out, 'data.js'), js); /* chapter four */
fifth(compile, at, path.join(out, 'data.js'), js); /* chapter five */
sixth(compile, at, path.join(out, 'data.js'), js); /* chapter six */
seventh(compile, at, path.join(out, 'data.js'), js); /* chapter seven */
eighth(compile, at, path.join(out, 'data.js'), js); /* chapter eight */
const common = { bundle: true, target: ['chrome111', 'safari16.4'], minify: !process.argv.includes('--plain'), charset: 'utf8', legalComments: 'none', loader: { '.woff2': 'dataurl', '.webp': 'dataurl' }, plugins: [threads] };
await build({ ...common, format: 'iife', entryPoints: [at('src/main.js')], outfile: path.join(out, 'app.js') }); await build({ ...common, entryPoints: [at('src/style.css')], outfile: path.join(out, 'style.css') });
fs.copyFileSync(at('src/index.html'), path.join(out, 'index.html')); fs.mkdirSync(path.join(out, 'licences')); for (const f of fs.readdirSync(at('fonts'))) if (f.endsWith('.txt')) fs.copyFileSync(at('fonts', f), path.join(out, 'licences', f)); fs.copyFileSync(at('vendor/inkjs/LICENSE.md'), path.join(out, 'licences/inkjs.md'));
fs.rmSync(at('dist'), { recursive: true, force: true }); fs.renameSync(out, at('dist')); // the last one that worked stays until this one does
console.log('built dist/index.html');
