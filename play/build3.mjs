// Chapter three in the build: its story, which stands by itself (../story/chapter3-alone.ink), and whatever pictures are in art/chapter3, by their file names.
import fs from 'node:fs';
import path from 'node:path';

export function third(compile, at, data, js) {
  const dir = at('art/chapter3'), art = {};
  if (fs.existsSync(dir)) {
    for (const f of fs.readdirSync(dir)) {
      const m = f.match(/^(.+)\.(png|jpe?g|webp)$/i);
      if (!m) continue;
      const id = 'chapter3/' + m[1].replace(/^(crane-quay|crane-cab|dock-road|long-quay)$/, '$1-ground');
      if (art[id]) throw new Error('two pictures called ' + m[1]);
      art[id] = { always: true, src: `data:image/${m[2].toLowerCase().replace('jpg', 'jpeg')};base64,` + fs.readFileSync(path.join(dir, f)).toString('base64') };
    }
  }
  fs.appendFileSync(data, `window.MARKING_STORY_3=${js(compile('chapter3-alone.ink'))};\nObject.assign(window.MARKING_ART,${JSON.stringify(art)});\n`);
}
