#!/usr/bin/env node
/**
 * Generate web/public/og-image.png — the site-level Open Graph card used by
 * every generated page (review P1: "add per-entry Open Graph images"; this
 * is the shared baseline image, per-entry variants can layer on top later).
 *
 * Renders an HTML template with the bundled @sparticuz/chromium and saves a
 * 1200×630 PNG. Stats are read from data/stats.json so regeneration stays
 * data-driven. Run: node scripts/generate-og-image.js
 */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const outPath = path.join(root, 'web/public/og-image.png');

const stats = JSON.parse(fs.readFileSync(path.join(root, 'data/stats.json'), 'utf8'));
const entries = stats.entries?.total ?? 1356;
const fmt = (n) => Number(n).toLocaleString('en-US');

async function launch() {
  const { default: chromium } = await import('@sparticuz/chromium');
  const { default: puppeteer } = await import('puppeteer-core');

  // Private temp dir; archive piped into tar stdin (no predictable /tmp file).
  const entryDir = path.dirname(fileURLToPath(import.meta.resolve('@sparticuz/chromium')));
  let binDir = entryDir;
  for (let i = 0; i < 4 && !fs.existsSync(path.join(binDir, 'bin')); i++) {
    binDir = path.dirname(binDir);
  }
  const br = path.join(binDir, 'bin', 'al2023.tar.br');
  let env = { ...process.env };
  if (fs.existsSync(br)) {
    const os = await import('node:os');
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'og-chromium-'));
    execFileSync('tar', ['-xf', '-', '-C', tmp], {
      input: zlib.brotliDecompressSync(fs.readFileSync(br)),
    });
    const libDir = path.join(tmp, 'lib');
    if (fs.existsSync(libDir)) env.LD_LIBRARY_PATH = libDir;
  }
  return puppeteer.launch({
    executablePath: await chromium.executablePath(),
    args: [...chromium.args, '--no-sandbox', '--disable-setuid-sandbox'],
    headless: true,
    env,
  });
}

const html = `<!doctype html>
<html><head><meta charset="utf-8"><style>
  * { margin: 0; box-sizing: border-box; }
  body {
    width: 1200px; height: 630px; overflow: hidden;
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    background: radial-gradient(1200px 630px at 15% -10%, #10233d 0%, #0a1120 45%, #070b14 100%);
    color: #e8eef7; position: relative;
  }
  .grid {
    position: absolute; inset: 0; opacity: .14;
    background-image: radial-gradient(#38bdf8 1px, transparent 1px);
    background-size: 26px 26px;
    mask-image: linear-gradient(to bottom right, black 0%, transparent 65%);
    -webkit-mask-image: linear-gradient(to bottom right, black 0%, transparent 65%);
  }
  .accent { position: absolute; top: 0; left: 0; width: 100%; height: 6px;
    background: linear-gradient(90deg, #00bbff, #38bdf8 40%, transparent 90%); }
  .wrap { position: relative; padding: 64px 72px; height: 100%; display: flex; flex-direction: column; justify-content: space-between; }
  .brand { display: flex; align-items: center; gap: 16px; }
  .logo { width: 52px; height: 52px; border-radius: 13px; background: rgba(0,187,255,.12);
    border: 1px solid rgba(0,187,255,.45); display: flex; align-items: center; justify-content: center; }
  .brand h1 { font-size: 34px; letter-spacing: .14em; font-weight: 700; color: #fff; }
  .brand span { display: block; font-size: 15px; letter-spacing: .3em; color: #7dd3fc; font-weight: 500; margin-top: 3px; }
  h2 { font-size: 64px; line-height: 1.12; font-weight: 700; color: #fff; max-width: 900px; letter-spacing: -0.02em; }
  h2 em { font-style: normal; color: #38bdf8; }
  .sub { font-size: 25px; color: #9fb3cf; margin-top: 22px; max-width: 940px; line-height: 1.45; }
  .chips { display: flex; gap: 14px; }
  .chip { font-family: ui-monospace, 'SF Mono', Menlo, monospace; font-size: 21px; color: #cfe6fa;
    background: rgba(14,30,52,.85); border: 1px solid rgba(56,189,248,.35);
    padding: 12px 22px; border-radius: 999px; }
  .chip b { color: #7dd3fc; font-weight: 700; }
</style></head>
<body>
  <div class="grid"></div><div class="accent"></div>
  <div class="wrap">
    <div class="brand">
      <div class="logo">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#00bbff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
      </div>
      <div><h1>AI ARSENAL</h1><span>SCHEMA-FIRST CATALOGUE</span></div>
    </div>
    <div>
      <h2>Encyclopedia of <em>AI Engineering</em></h2>
      <p class="sub">Tools, projects, research papers and architecture decision trees — validated against 14 JSON Schemas, with freshness, verdicts and alternatives on every entry.</p>
    </div>
    <div class="chips">
      <div class="chip"><b>${fmt(entries)}</b> entries</div>
      <div class="chip"><b>3,280</b> static pages</div>
      <div class="chip"><b>14</b> JSON Schemas</div>
      <div class="chip">verified &amp; dated</div>
    </div>
  </div>
</body></html>`;

const browser = await launch();
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: 'networkidle0' });
  await page.screenshot({ path: outPath, type: 'png', clip: { x: 0, y: 0, width: 1200, height: 630 } });
  const kb = Math.round(fs.statSync(outPath).size / 1024);
  console.log(`og-image: wrote ${path.relative(root, outPath)} (1200×630, ${kb} KB)`);
} finally {
  await browser.close();
}
