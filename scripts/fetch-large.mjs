// Downloads large renders from Wikimedia Commons and saves them as WebP in public/large,
// for the zoomable viewer. Run: node scripts/fetch-large.mjs  (needs cwebp)
import { access, mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ARMS } from '../src/data.js';

const WIDTH = 3840;
const out = join(process.cwd(), 'public', 'large');
await mkdir(out, { recursive: true });
const tmp = await mkdtemp(join(tmpdir(), 'arms-'));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const failed = [];

for (const arm of ARMS) {
  const slug = arm.src.split('/').pop().replace(/\.png$/, '');
  const dest = join(out, `${slug}.webp`);
  if (await access(dest).then(() => true, () => false)) continue;
  try {
    let res;
    for (let attempt = 0; attempt < 4; attempt++) {
      res = await fetch(
        `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(arm.file)}?width=${WIDTH}`,
        { headers: { 'User-Agent': 'CoatOfArmsGrid/1.0 (personal project)' } }
      );
      if (res.status !== 429) break;
      await sleep(1000 * (Number(res.headers.get('retry-after')) || 20));
    }
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const png = join(tmp, `${slug}.png`);
    await writeFile(png, Buffer.from(await res.arrayBuffer()));
    execFileSync('cwebp', ['-quiet', '-q', '82', '-alpha_q', '90', '-m', '4', png, '-o', dest]);
    await rm(png);
  } catch (err) {
    failed.push(`${arm.file}: ${err.message}`);
  }
  await sleep(700);
}
await rm(tmp, { recursive: true });
console.log(failed.length ? `Failed:\n${failed.join('\n')}` : 'All large images saved.');
