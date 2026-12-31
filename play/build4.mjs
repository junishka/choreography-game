// Chapter four in the build: its story, which stands by itself (../story/chapter4-alone.ink), and any pictures in art/chapter4 if present.
import fs from 'node:fs';
import path from 'node:path';

export function fourth(compile, at, data, js) {
  const dir = at('art/chapter4'), art = {};
  if (fs.existsSync(dir)) {
    for (const f of fs.readdirSync(dir)) {
      const m = f.match(/^(.+)\.(png|jpe?g|webp)$/i);
      if (!m) continue;
      const id = 'chapter4/' + m[1].replace(/^(piet-classroom|school-hall|school-street)$/, '$1-ground');
      if (art[id]) throw new Error('two pictures called ' + m[1]);
      art[id] = { always: true, src: `data:image/${m[2].toLowerCase().replace('jpg', 'jpeg')};base64,` + fs.readFileSync(path.join(dir, f)).toString('base64') };
    }
  }
  fs.appendFileSync(data, `window.MARKING_STORY_4=${js(compile('chapter4-alone.ink'))};\nObject.assign(window.MARKING_ART,${JSON.stringify(art)});\n`);
}
