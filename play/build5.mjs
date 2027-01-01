// Chapter five in the build: its story, which stands by itself (../story/chapter5-alone.ink), and the pictures in art/chapter5: the developer's three places, and what tools/pictures5.py makes from them.
// The names: lift-hall, maternity-corridor, midwives-room (2000 by 1125), hospital-street (1868 by 804), peppermint-tin-a, tin-open-a (680 by 380); the pieces are listed in src/chapter5-sets.js. Each .jpg, .png or .webp
import fs from 'node:fs';
import path from 'node:path';

export function fifth(compile, at, data, js) {
  const dir = at('art/chapter5'), art = {};
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) {
    const m = f.match(/^(.+)\.(png|jpe?g|webp)$/i); if (!m) continue; const id = 'chapter5/' + m[1].replace(/^(lift-hall|maternity-corridor|midwives-room|hospital-street)$/, '$1-ground');
    if (art[id]) throw new Error('two pictures called ' + m[1]); art[id] = { always: true, src: `data:image/${m[2].toLowerCase().replace('jpg', 'jpeg')};base64,` + fs.readFileSync(path.join(dir, f)).toString('base64') };
  }
  fs.appendFileSync(data, `window.MARKING_STORY_5=${js(compile('chapter5-alone.ink'))};\nObject.assign(window.MARKING_ART,${JSON.stringify(art)});\n`);
}
