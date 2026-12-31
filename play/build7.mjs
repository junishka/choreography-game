// Chapter seven in the build: its story, which stands by itself (../story/chapter7-alone.ink), and any pictures in art/chapter7. There are none yet: until a picture is there its place is drawn by src/chapter7-sets.js.
// The names: sea-lock, sea-lock-emeric, sea-lock-open (3000 by 1125), lock-cabin (2000 by 1125), old-bag, lock-log (1360 by 760), each .jpg, .png or .webp. His portrait is art/portraits/emeric.webp
import fs from 'node:fs';
import path from 'node:path';

export function seventh(compile, at, data, js) {
  const dir = at('art/chapter7'), art = {};
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) {
    const m = f.match(/^(.+)\.(png|jpe?g|webp)$/i); if (!m) continue; const id = 'chapter7/' + m[1].replace(/^(sea-lock|sea-lock-open|lock-cabin)$/, '$1-ground');
    if (art[id]) throw new Error('two pictures called ' + m[1]); art[id] = { always: true, src: `data:image/${m[2].toLowerCase().replace('jpg', 'jpeg')};base64,` + fs.readFileSync(path.join(dir, f)).toString('base64') };
  }
  const story = compile('chapter7-alone.ink').replaceAll('c07_bark_weighhouse_stage', 'bark_weighhouse_stage'); /* its own remarks for a place that chapter one has too, by the name that the game asks for */
  fs.appendFileSync(data, `window.MARKING_STORY_7=${js(story)};\nObject.assign(window.MARKING_ART,${JSON.stringify(art)});\n`);
}
