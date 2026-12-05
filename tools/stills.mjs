// Render beberapa still dari satu komposisi dengan sekali bundle.
// Pakai: node tools/stills.mjs <CompositionId> <outDir> <detik1,detik2,...> [browserExecutable]
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';
const [id, outDir, secs, browser] = process.argv.slice(2);
fs.mkdirSync(outDir, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const opts = browser ? {browserExecutable: browser} : {};
const comp = await selectComposition({serveUrl, id, ...opts});
for (const s of secs.split(',').map(Number)) {
  const frame = Math.min(comp.durationInFrames - 1, Math.round(s * comp.fps));
  const output = path.join(outDir, `${id}-${String(s.toFixed(2)).padStart(6, '0')}.jpg`);
  await renderStill({serveUrl, composition: comp, frame, output, imageFormat: 'jpeg', jpegQuality: 85, ...opts});
  console.log('ok', s, output);
}
