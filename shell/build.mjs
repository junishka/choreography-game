// node build.mjs [--story path.ink] [--out dir] [--renderer page.html | --no-renderer] [--score module.js | --no-score] [--panel-demo]
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
const here = path.dirname(fileURLToPath(import.meta.url)), at = (...p) => path.join(here, ...p);
const { Compiler, CompilerOptions } = createRequire(import.meta.url)('./vendor/inkjs/ink-full.cjs');
const opt = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : path.resolve(process.argv[i + 1]); };
const real = [at('../story/marking.ink'), at('../story/chapter1.ink')].find(f => fs.existsSync(f));
const storyFile = opt('story', real || at('story/test.ink')), out = opt('out', at('dist'));

// story
const checkConventions = async src => {
  const cfg = await import('./src/config.js'), body = src.replace(/\/\/.*$/gm, ''), say = m => console.warn('note: ' + m);
  const tags = [...body.matchAll(/#\s*([a-z-]+)(?::\s*([^#\]\n]+))?/gi)].map(m => [m[1].toLowerCase(), (m[2] || '').trim()]);
  const known = ['at', 'near', 'away', 'learn', 'learned', 'pace', 'hold', 'move', 'do', 'try', 'tide', 'light', 'chapter', 'scene', 'object', 'dance', 'beat', 'music', 'voice', 'decision'];
  for (const n of new Set(tags.map(t => t[0]))) if (!known.includes(n)) say(`unknown tag "${n}" (ignored by the shell)`);
  const missing = (kind, table, ids) => { const m = [...new Set(ids)].filter(i => !table[i]); if (m.length) say(`${kind} not in src/config.js, using a derived default: ${m.join(', ')}`); };
  missing('scenes', cfg.SCENES, tags.filter(t => t[0] === 'scene').map(t => t[1]));
  missing('dances', cfg.DANCES, tags.filter(t => t[0] === 'dance' && !/from=/.test(t[1])).map(t => t[1].split(/\s/)[0]));
  missing('voices', cfg.VOICES, [...body.matchAll(/(?:^|[\s{|:])([A-Z]{2,}(?: [A-Z]+)*):\s/gm)].map(m => m[1]).concat(tags.filter(t => t[0] === 'voice').map(t => t[1])));
};
const errors = [], notes = [], root = path.dirname(storyFile);
const files = { ResolveInkFilename: f => path.resolve(root, f), LoadInkFileContents: f => fs.readFileSync(f, 'utf8') };
let story;
if (storyFile.endsWith('.json')) story = { ToJson: () => fs.readFileSync(storyFile, 'utf8') };
else try { story = new Compiler(fs.readFileSync(storyFile, 'utf8'), new CompilerOptions(storyFile, [], false, (m, t) => (t === 2 ? errors : notes).push(m), files)).Compile(); } catch (e) { if (!errors.length) errors.push(e.message.slice(0, 400)); }
notes.forEach(n => console.warn('ink:', n));
if (errors.length || !story) { errors.forEach(e => console.error('ink:', e)); console.error('the story does not compile, so dist/ is left as it was'); process.exit(1); }

const whole = f => fs.readFileSync(f, 'utf8').replace(/^\s*INCLUDE\s+(.+?)\s*$/gm, (_, i) => whole(files.ResolveInkFilename(i)));
if (!storyFile.endsWith('.json')) await checkConventions(whole(storyFile));
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(path.join(out, 'fonts'), { recursive: true });
const js = s => s.replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
let head = `window.MARKING_STORY=${js(story.ToJson())};\n`;
const drawn = at('../index.html'), renderer = process.argv.includes('--no-renderer') ? undefined : opt('renderer', fs.existsSync(drawn) && /marking: 'ready'/.test(fs.readFileSync(drawn, 'utf8')) ? drawn : undefined), noScore = process.argv.includes('--no-score'), found = at('../score/score.js');
const score = noScore ? undefined : opt('score', fs.existsSync(found) ? found : undefined);
if (renderer) { fs.writeFileSync(path.join(out, 'dance.html'), fs.readFileSync(renderer)); head += 'window.MARKING_RENDERER="dance.html";\n'; }
// real things in made/ replace the generated ones (README, "Dropping in real things")
const made = {}, dir = at('made'), list = d => fs.existsSync(path.join(dir, d)) ? fs.readdirSync(path.join(dir, d)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true })) : [], pic = /\.(png|jpe?g|webp|svg)$/i;
const put = f => { const to = 'made/' + f; fs.mkdirSync(path.dirname(path.join(out, to)), { recursive: true }); fs.copyFileSync(path.join(dir, f), path.join(out, to)); return to; };
for (const f of list('.').filter(f => pic.test(f))) (made[f.replace(/(-\d+)?\.\w+$/, '')] ??= []).push(put(f)); // title, lamp, tape, paper-typing...
for (const f of list('marks').filter(f => pic.test(f))) (made[f.replace(/-\d+\.\w+$/, '')] ??= []).push(`data:image/${/svg$/.test(f) ? 'svg+xml' : /jpe?g$/.test(f) ? 'jpeg' : path.extname(f).slice(1)};base64,${fs.readFileSync(path.join(dir, 'marks', f)).toString('base64')}`); // masks, which file:// will not load as files
for (const d of ['decisions', 'objects', 'figures', 'idle']) for (const f of list(d).filter(f => pic.test(f))) (made[d] ??= {})[f.replace(/\.\w+$/, '')] = put(`${d}/${f}`);
let madeFaces = '';
for (const f of list('hands')) { const m = /^(.+)-(\d+)\.(woff2|otf|ttf)$/.exec(f); if (m) { put(`hands/${f}`); (made.hands ??= {}); (made.hands[m[1]] ??= []).push(`made-${m[1]}-${m[2]}`); madeFaces += `@font-face { font-family: 'made-${m[1]}-${m[2]}'; src: url('made/hands/${f}'); }\n`; } }
if (Object.keys(made).length) { head += `window.MARKING_MADE=${js(JSON.stringify(made))};\n`; console.log('from made/:', Object.keys(made).join(', ')); }
fs.writeFileSync(path.join(out, 'story.js'), head);
const common = { bundle: true, format: 'iife', target: ['chrome111', 'safari16.4'], minify: true, charset: "utf8", legalComments: 'none' };
await build({ ...common, entryPoints: [at('src/main.js')], outfile: path.join(out, 'app.js') });
await build({ ...common, format: 'esm', entryPoints: [at('src/shell.js')], outfile: path.join(out, 'marking-shell.js') }); // for embedding
let page = fs.readFileSync(at('src/index.html'), 'utf8');
if (score) { await build({ ...common, stdin: { contents: `import * as m from ${JSON.stringify(score)}; window.MarkingScore = m.createScore(); window.MarkingScoreVoices = m.VOICES?.map(v => v.id);`, resolveDir: here }, outfile: path.join(out, 'score.js') }); page = page.replace('<script src="app.js">', '<script src="score.js"></script>\n<script src="app.js">'); }
fs.writeFileSync(path.join(out, 'index.html'), page);
fs.writeFileSync(path.join(out, 'marking-shell.css'), madeFaces + fs.readFileSync(at('src/fonts.css'), 'utf8') + fs.readFileSync(at('src/style.css'), 'utf8'));
if (process.argv.includes('--panel-demo')) { await build({ ...common, entryPoints: [at('demo/panel.js')], outfile: path.join(out, 'panel.js') }); fs.writeFileSync(path.join(out, 'panel.html'), page.replace('app.js', 'panel.js')); }
for (const f of fs.readdirSync(at('fonts'))) if (/\.(woff2|txt)$/.test(f)) fs.copyFileSync(at('fonts', f), path.join(out, 'fonts', f));
fs.copyFileSync(at('vendor/inkjs/LICENSE.md'), path.join(out, 'inkjs-LICENSE.md'));
fs.writeFileSync(path.join(out, '.nojekyll'), '');
console.log(`built ${path.relative(process.cwd(), out) || out} from ${path.relative(process.cwd(), storyFile)}`);
