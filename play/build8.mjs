// Chapter eight in the build: its story, which stands by itself (../story/chapter8-alone.ink), and any pictures in art/chapter8. There are none yet: until a picture is there its place is drawn by src/chapter8-sets.js.
// The names: weighhouse-wings, weighhouse-wings-open (the black curtains gone), dressing-rooms, own-street (3000 by 1125), back-stairs, last-step (2000 by 1125), each .jpg, .png or .webp. Emil's portrait is art/portraits/emil.webp
import fs from 'node:fs';
import path from 'node:path';

export function eighth(compile, at, data, js) {
  const dir = at('art/chapter8'), art = {};
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) {
    const m = f.match(/^(.+)\.(png|jpe?g|webp)$/i); if (!m) continue; const id = 'chapter8/' + m[1].replace(/^(weighhouse-wings|weighhouse-wings-open|dressing-rooms|own-street|back-stairs)$/, '$1-ground');
    if (art[id]) throw new Error('two pictures called ' + m[1]); art[id] = { always: true, src: `data:image/${m[2].toLowerCase().replace('jpg', 'jpeg')};base64,` + fs.readFileSync(path.join(dir, f)).toString('base64') };
  }
  const story = compile('chapter8-alone.ink').replaceAll('c08_bark_weighhouse_stage', 'bark_weighhouse_stage').replaceAll('c08_bark_weighhouse_lobby', 'bark_weighhouse_lobby'); /* its own remarks for two places that chapter one has too, by the names that the game asks for */
  fs.appendFileSync(data, `window.MARKING_STORY_8=${js(story)};\nObject.assign(window.MARKING_ART,${JSON.stringify(art)});\n`);
}
