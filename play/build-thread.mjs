// import text from 'thread:./x.js' gives the bundled program of x.js as a text, for a thread that is started from a Blob: a page opened from the disk may not start one from a file. (Used by src/modelled.)
import path from 'node:path';
export const threads = { name: 'thread', setup(b) {
  b.onResolve({ filter: /^thread:/ }, a => ({ path: path.resolve(a.resolveDir, a.path.slice(7)), namespace: 'thread' }));
  b.onLoad({ filter: /.*/, namespace: 'thread' }, async a => ({ contents: (await b.esbuild.build({ entryPoints: [a.path], bundle: true, write: false, format: 'iife', minify: b.initialOptions.minify, target: b.initialOptions.target, charset: 'utf8', legalComments: 'none' })).outputFiles[0].text, loader: 'text' }));
} };
