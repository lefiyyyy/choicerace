// Build script: bundles src/ into dist/game.js and copies public/ assets.
// Usage: node tools/build.mjs [--watch]
import * as esbuild from 'esbuild';
import { cpSync, mkdirSync, rmSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const watch = process.argv.includes('--watch');
const root = new URL('..', import.meta.url).pathname;
const dist = join(root, 'dist');

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
cpSync(join(root, 'public'), dist, { recursive: true });

const options = {
  entryPoints: [join(root, 'src/main.js')],
  bundle: true,
  minify: !watch,
  sourcemap: watch ? 'inline' : false,
  target: ['es2019', 'safari14'],
  format: 'iife',
  outfile: join(dist, 'game.js'),
  legalComments: 'none',
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'info',
};

if (watch) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
  console.log('watching...');
} else {
  await esbuild.build(options);
  // report size + file count (CrazyGames limits: <=50MB initial, <=1500 files; aim <20MB for mobile homepage)
  let total = 0, count = 0;
  const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); const s = statSync(p); if (s.isDirectory()) walk(p); else { total += s.size; count++; } } };
  walk(dist);
  console.log(`dist: ${count} files, ${(total / 1024 / 1024).toFixed(2)} MB`);
}
