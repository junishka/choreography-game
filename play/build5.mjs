// Chapter five in the build: its story, which stands by itself (../story/chapter5-alone.ink), and any pictures in art/chapter5. There are none yet: until a picture is there its place is drawn by src/chapter5-sets.js.
// The names: lift-hall, maternity-corridor, midwives-room (2000 by 1125), peppermint-tin-a, tin-open-a (680 by 380), each .jpg, .png or .webp
import fs from 'node:fs';
import path from 'node:path';

export function fifth(compile, at, data, js) {
  const dir = at('art/chapter5'), art = {};
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) {
    const m = f.match(/^(.+)\.(png|jpe?g|webp)$/i); if (!m) continue; const id = 'chapter5/' + m[1].replace(/^(lift-hall|maternity-corridor|midwives-room)$/, '$1-ground');
    if (art[id]) throw new Error('two pictures called ' + m[1]); art[id] = { always: true, src: `data:image/${m[2].toLowerCase().replace('jpg', 'jpeg')};base64,` + fs.readFileSync(path.join(dir, f)).toString('base64') };
  }
  fs.appendFileSync(data, `window.MARKING_STORY_5=${js(compile('chapter5-alone.ink'))};\nObject.assign(window.MARKING_ART,${JSON.stringify(art)});\n`);
}
