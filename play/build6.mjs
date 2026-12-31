// Chapter six in the build: its story, which stands by itself (../story/chapter6-alone.ink), and any pictures in art/chapter6. There are none yet: until a picture is there its place is drawn by src/chapter6-sets.js.
// The names: life-class (with Hedda on her box), life-class-empty (the same without her), brill-hall, brill-kitchen (2000 by 1125), mags-drawing (1360 by 760), cigarette-case (680 by 380), each .jpg, .png or .webp
import fs from 'node:fs';
import path from 'node:path';

export function sixth(compile, at, data, js) {
  const dir = at('art/chapter6'), art = {};
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) {
    const m = f.match(/^(.+)\.(png|jpe?g|webp)$/i); if (!m) continue; const id = 'chapter6/' + m[1].replace(/^(life-class|life-class-empty|brill-hall|brill-kitchen)$/, '$1-ground').replace(/^(mags-drawing|cigarette-case)$/, '$1-a');
    if (art[id]) throw new Error('two pictures called ' + m[1]); art[id] = { always: true, src: `data:image/${m[2].toLowerCase().replace('jpg', 'jpeg')};base64,` + fs.readFileSync(path.join(dir, f)).toString('base64') };
  }
  fs.appendFileSync(data, `window.MARKING_STORY_6=${js(compile('chapter6-alone.ink'))};\nObject.assign(window.MARKING_ART,${JSON.stringify(art)});\n`);
}
