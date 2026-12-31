// import text from 'thread:./x.js' gives the bundled program of x.js as a text, for a thread that is started from a Blob: a page opened from the disk may not start one from a file. (Used by the trial page of the modelled figure; the game itself starts none.)
// import file from 'bodies:' puts bodies.js beside app.js, the bodies of the modelled figures, made here and now and packed (src/modelled/make.mjs), and gives its name. It is a file of its own because only the modelled figure asks for it: in app.js it would hold up every other opening too.
import fs from 'node:fs'; import path from 'node:path'; import { bodies } from './src/modelled/make.mjs';
export const threads = { name: 'thread', setup(b) {
  b.onResolve({ filter: /^thread:/ }, a => ({ path: path.resolve(a.resolveDir, a.path.slice(7)), namespace: 'thread' }));
  b.onLoad({ filter: /.*/, namespace: 'thread' }, async a => ({ contents: (await b.esbuild.build({ entryPoints: [a.path], bundle: true, write: false, format: 'iife', minify: b.initialOptions.minify, target: b.initialOptions.target, charset: 'utf8', legalComments: 'none' })).outputFiles[0].text, loader: 'text' }));
  b.onResolve({ filter: /^bodies:/ }, a => ({ path: a.path, namespace: 'bodies' })); b.onLoad({ filter: /.*/, namespace: 'bodies' }, async () => { fs.writeFileSync(path.join(path.dirname(b.initialOptions.outfile), 'bodies.js'), `window.MARKING_BODIES=${JSON.stringify(await bodies())};\n`); return { contents: 'bodies.js', loader: 'text' }; });
} };
