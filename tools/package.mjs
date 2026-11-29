// Builds dist/ then zips it for upload to the CrazyGames Developer Portal (index.html at the zip root).
import { execFileSync } from 'node:child_process';
import { readdirSync, statSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
execFileSync('node', [join(root, 'tools/build.mjs')], { stdio: 'inherit' });
const out = join(root, 'belly-blitz-crazygames.zip');
rmSync(out, { force: true });
const dist = join(root, 'dist');
const files = [];
const walk = (d, rel = '') => {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p, rel + f + '/');
    else files.push(rel + f);
  }
};
walk(dist);
execFileSync('python3', ['-c', `
import zipfile, sys
z = zipfile.ZipFile(sys.argv[1], 'w', zipfile.ZIP_DEFLATED, compresslevel=9)
for f in sys.argv[3:]:
    z.write(sys.argv[2] + '/' + f, f)
z.close()
`, out, dist, ...files], { stdio: 'inherit' });
console.log(`packaged ${files.length} files -> ${out} (${(statSync(out).size / 1024).toFixed(0)} KB)`);
