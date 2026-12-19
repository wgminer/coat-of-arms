import { mkdir, writeFile, access } from 'node:fs/promises';
import { join } from 'node:path';
import { ARMS } from '../src/data.js';

function slugify(filename) {
  return filename
    .replace(/\.svg$/i, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function download(filename) {
  const url = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=600`;
  const headers = { 'User-Agent': 'CoatOfArmsGrid/1.0 (personal project)' };

  for (let attempt = 0; attempt < 2; attempt++) {
    const response = await fetch(url, { headers, redirect: 'follow' });
    if (response.status === 429) {
      console.warn(`Rate limited on ${filename}, waiting 30s...`);
      await sleep(30000);
      continue;
    }
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return Buffer.from(await response.arrayBuffer());
  }
  throw new Error('Rate limited after retry');
}

const FILES = ARMS.map((a) => a.file);
const outDir = join(process.cwd(), 'public', 'assets');
await mkdir(outDir, { recursive: true });

const failed = [];
let ok = 0;
let skipped = 0;

for (const file of FILES) {
  const slug = slugify(file);
  const dest = join(outDir, `${slug}.png`);
  try {
    await access(dest);
    skipped++;
    console.log(`[skip] ${slug}.png`);
    continue;
  } catch {
    // file missing — download
  }

  try {
    const data = await download(file);
    await writeFile(dest, data);
    ok++;
    console.log(`[${ok + skipped}/${FILES.length}] ${slug}.png`);
  } catch (err) {
    failed.push({ file, error: err.message });
    console.error(`FAILED: ${file} — ${err.message}`);
  }
  await sleep(1500);
}

console.log(`\nOK: ${ok} downloaded, ${skipped} skipped, ${FILES.length} total`);
if (failed.length) {
  console.error('Misses:', failed);
  process.exit(1);
}
