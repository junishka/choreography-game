// Chapter two in the build: its story, which stands by itself (../story/chapter2-alone.ink), and whatever pictures are in art/chapter2, by their file names.
import fs from 'node:fs'; import path from 'node:path';
export function second(compile, at, data, js) {
  const dir = at('art/chapter2'), art = {};
  for (const f of fs.readdirSync(dir)) { const m = f.match(/^(.+)\.(png|jpe?g|webp)$/i); if (!m) continue; const id = 'chapter2/' + m[1].replace(/^(vold-studio|vold-store|tram-terminus|vold-street)$/, '$1-ground'); if (art[id]) throw new Error('two pictures called ' + m[1]); art[id] = { always: true, src: `data:image/${m[2].toLowerCase().replace('jpg', 'jpeg')};base64,` + fs.readFileSync(path.join(dir, f)).toString('base64') }; }
  fs.appendFileSync(data, `window.MARKING_STORY_2=${js(compile('chapter2-alone.ink'))};\nObject.assign(window.MARKING_ART,${JSON.stringify(art)});\n`);
}
