#!/usr/bin/env node
/**
 * UNIVERSAL TRIBUNAL — Video Asset Downloader (Node.js)
 * Downloads all Pexels video assets listed in manifest.json.
 *
 * Usage:
 *   cd website/assets/videos
 *   node download.mjs
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pipeline } from 'node:stream/promises';
import { Readable } from 'node:stream';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, 'manifest.json'), 'utf8'));

const seen = new Set();
const assets = manifest.assets.filter((a) => {
  if (seen.has(a.file)) return false;
  seen.add(a.file);
  return true;
});

async function download(url, dest) {
  const res = await fetch(url, {
    redirect: 'follow',
    headers: { 'User-Agent': 'Mozilla/5.0 (asset-downloader)' },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const tmp = dest + '.part';
  await pipeline(Readable.fromWeb(res.body), fs.createWriteStream(tmp));
  fs.renameSync(tmp, dest);
}

let ok = 0;
let fail = 0;
let skip = 0;

for (const asset of assets) {
  const out = path.join(__dirname, asset.file);
  fs.mkdirSync(path.dirname(out), { recursive: true });

  if (fs.existsSync(out) && fs.statSync(out).size > 100000) {
    console.log(`[SKIP] ${asset.id} ${asset.file}`);
    skip++;
    continue;
  }

  const urls = [asset.cdn_url, asset.download_url].filter(Boolean);
  let done = false;
  for (const url of urls) {
    try {
      console.log(`[GET ] ${asset.id} ${asset.file}`);
      console.log(`       -> ${url}`);
      await download(url, out);
      const size = fs.statSync(out).size;
      console.log(`[OK  ] ${asset.id} (${size} bytes)`);
      ok++;
      done = true;
      break;
    } catch (err) {
      console.warn(`       !! ${err.message}`);
      try { fs.unlinkSync(out + '.part'); } catch {}
    }
  }
  if (!done) {
    console.error(`[FAIL] ${asset.id} ${asset.file}`);
    fail++;
  }
}

console.log(`\n=== DONE === ok=${ok} skip=${skip} fail=${fail}`);
process.exit(fail > 0 ? 1 : 0);
