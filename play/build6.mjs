// Chapter six in the build: its story, which stands by itself (../story/chapter6-alone.ink), and the pictures in art/chapter6: the developer's four places, and what tools/pictures6.py makes from them.
// The names: school-landing, life-class (with Hedda on her box), life-class-empty (the same without her), brill-hall, brill-kitchen (2000 by 1125), mags-drawing (1020 by 624), cigarette-case (680 by 380); the pieces are listed in src/chapter6-sets.js. Each .jpg, .png or .webp
import fs from 'node:fs';
import path from 'node:path';

export function sixth(compile, at, data, js) {
  const dir = at('art/chapter6'), art = {};
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) {
    const m = f.match(/^(.+)\.(png|jpe?g|webp)$/i); if (!m) continue; const id = 'chapter6/' + m[1].replace(/^(school-landing|life-class|life-class-empty|brill-hall|brill-kitchen)$/, '$1-ground').replace(/^(mags-drawing|cigarette-case)$/, '$1-a');
    if (art[id]) throw new Error('two pictures called ' + m[1]); art[id] = { always: true, src: `data:image/${m[2].toLowerCase().replace('jpg', 'jpeg')};base64,` + fs.readFileSync(path.join(dir, f)).toString('base64') };
  }
  fs.appendFileSync(data, `window.MARKING_STORY_6=${js(compile('chapter6-alone.ink'))};\nObject.assign(window.MARKING_ART,${JSON.stringify(art)});\n`);
}
