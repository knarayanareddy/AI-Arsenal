#!/usr/bin/env node
/**
 * Generate web/public/og-image.png — the site-level Open Graph card used by
 * every generated page (review P1: "add per-entry Open Graph images"; this
 * is the shared baseline image, per-entry variants can layer on top later).
 *
 * Renders an HTML template with the bundled @sparticuz/chromium (or a local
 * Chrome on macOS) and saves a 1200×630 PNG. Every number on the card is read
 * from the repository, never hardcoded:
 *   entries      data/stats.json
 *   static pages web/dist/sitemap.xml (build the web app first)
 *   schemas      schemas/*.schema.json
 *
 * Run: pnpm run generate:og-image   (after `cd web && pnpm run build`)
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');

export function countSitemapUrls(xml) {
  return [...String(xml ?? '').matchAll(/<loc>/g)].length;
}

// The PNG itself is a binary blob, so CI cannot tell which counts it shows.
// Store the counts in a tEXt chunk at render time; the freshness check reads
// this chunk and compares it with the current data without a browser.
const OG_COUNTS_KEYWORD = 'AIArsenalCounts';

function crc32(buffer) {
  let crc = 0xffffffff;
  for (let i = 0; i < buffer.length; i++) {
    crc ^= buffer[i];
    for (let j = 0; j < 8; j++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const typeBuffer = Buffer.from(type, 'latin1');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])));
  return Buffer.concat([length, typeBuffer, data, crc]);
}

function countsText(counts) {
  return JSON.stringify({ entries: counts.entries, pages: counts.pages, schemas: counts.schemas });
}

/** Insert or replace the counts tEXt chunk before IEND. */
export function withOgImageCounts(png, counts) {
  const chunks = [];
  const data = Buffer.from(`${OG_COUNTS_KEYWORD}\0${countsText(counts)}`, 'latin1');
  let offset = 8;
  while (offset + 12 <= png.length) {
    const length = png.readUInt32BE(offset);
    const type = png.toString('latin1', offset + 4, offset + 8);
    const end = offset + 12 + length;
    if (type === 'tEXt') {
      const text = png.subarray(offset + 8, offset + 8 + length);
      const nul = text.indexOf(0);
      if (nul !== -1 && text.toString('latin1', 0, nul) === OG_COUNTS_KEYWORD) {
        offset = end;
        continue;
      }
    }
    if (type === 'IEND') chunks.push(pngChunk('tEXt', data));
    chunks.push(png.subarray(offset, end));
    if (type === 'IEND') break;
    offset = end;
  }
  return Buffer.concat([png.subarray(0, 8), ...chunks]);
}

/** Read the counts stored in the PNG, or null when the chunk is missing. */
export function readOgImageCountData(png) {
  let offset = 8;
  while (offset + 12 <= png.length) {
    const length = png.readUInt32BE(offset);
    const type = png.toString('latin1', offset + 4, offset + 8);
    const end = offset + 12 + length;
    if (type === 'tEXt') {
      const text = png.subarray(offset + 8, offset + 8 + length);
      const nul = text.indexOf(0);
      if (nul !== -1 && text.toString('latin1', 0, nul) === OG_COUNTS_KEYWORD) {
        try {
          const parsed = JSON.parse(text.toString('latin1', nul + 1));
          const keys = ['entries', 'pages', 'schemas'];
          if (keys.every((key) => Number.isFinite(parsed?.[key]))) {
            return { entries: parsed.entries, pages: parsed.pages, schemas: parsed.schemas };
          }
        } catch {
          // Malformed chunk: treat as missing.
        }
        return null;
      }
    }
    if (type === 'IEND') break;
    offset = end;
  }
  return null;
}

export function readOgImageCounts(repoRoot = root) {
  const statsPath = path.join(repoRoot, 'data', 'stats.json');
  let stats;
  try {
    stats = JSON.parse(fs.readFileSync(statsPath, 'utf8'));
  } catch (error) {
    throw new Error(`cannot read ${path.relative(repoRoot, statsPath)}: ${error.message}`);
  }
  const entries = stats?.entries?.total;
  if (!Number.isFinite(entries)) {
    throw new Error(`${path.relative(repoRoot, statsPath)} has no numeric entries.total`);
  }
  const sitemapPath = path.join(repoRoot, 'web', 'dist', 'sitemap.xml');
  if (!fs.existsSync(sitemapPath)) {
    throw new Error('web/dist/sitemap.xml is missing — build the web app first (cd web && pnpm run build)');
  }
  const pages = countSitemapUrls(fs.readFileSync(sitemapPath, 'utf8'));
  if (pages === 0) {
    throw new Error('web/dist/sitemap.xml contains no <loc> URLs');
  }
  const schemaDir = path.join(repoRoot, 'schemas');
  const schemas = fs
    .readdirSync(schemaDir)
    .filter((name) => name.endsWith('.schema.json')).length;
  if (schemas === 0) {
    throw new Error('no schemas/*.schema.json files found');
  }
  return { entries, pages, schemas };
}

// Embed the brand fonts as data URLs. Serverless Chromium images can ship
// with no usable system fonts; without this the card renders icons, chips and
// background but no words. Vendored woff2 files also keep the card identical
// on CI, macOS and Linux.
const OG_FONTS = [
  { family: 'Funnel Sans', file: 'funnel-sans-latin-400-normal.woff2', weight: 400 },
  { family: 'Funnel Sans', file: 'funnel-sans-latin-700-normal.woff2', weight: 700 },
  { family: 'Funnel Display', file: 'funnel-display-latin-700-normal.woff2', weight: 700 },
  { family: 'JetBrains Mono', file: 'jetbrains-mono-latin-500-normal.woff2', weight: 500 },
];

export function ogImageFontCss() {
  return OG_FONTS.map(({ family, file, weight }) => {
    const fontPath = path.join(here, 'assets', 'fonts', file);
    if (!fs.existsSync(fontPath)) {
      throw new Error(`missing OG font ${path.relative(root, fontPath)}`);
    }
    const base64 = fs.readFileSync(fontPath).toString('base64');
    return `@font-face { font-family: '${family}'; font-style: normal; font-weight: ${weight}; src: url(data:font/woff2;base64,${base64}) format('woff2'); }`;
  }).join('\n');
}

export function ogImageHtml({ entries, pages, schemas }, { fontCss = ogImageFontCss() } = {}) {
  const fmt = (n) => Number(n).toLocaleString('en-US');
  return `<!doctype html>
<html><head><meta charset="utf-8"><style>
  ${fontCss}
  * { margin: 0; box-sizing: border-box; }
  body {
    width: 1200px; height: 630px; overflow: hidden;
    font-family: 'Funnel Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;
    background: radial-gradient(900px 600px at 92% 8%, #123a5a 0%, transparent 58%), radial-gradient(1200px 630px at 10% -10%, #10233d 0%, #0a1120 45%, #070b14 100%);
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
  .wrap { position: relative; padding: 52px 64px 50px; height: 100%; display: flex; flex-direction: column; justify-content: space-between; }
  .top { display: flex; align-items: center; justify-content: space-between; }
  .brand { display: flex; align-items: center; gap: 16px; }
  .logo { width: 54px; height: 54px; border-radius: 14px; background: rgba(0,187,255,.12);
    border: 1px solid rgba(0,187,255,.45); display: flex; align-items: center; justify-content: center; }
  .brand h1 { font-family: 'Funnel Display', 'Funnel Sans', sans-serif; font-size: 33px; letter-spacing: .12em; font-weight: 700; color: #fff; line-height: 1.05; }
  .brand span { display: block; font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 11px; letter-spacing: .16em; color: #7dd3fc; font-weight: 500; margin-top: 6px; }
  .source { font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 14px; color: #9fd8f7;
    border: 1px solid rgba(125,211,252,.28); background: rgba(12,35,58,.6); padding: 9px 14px; border-radius: 999px; }
  .hero { max-width: 1010px; }
  h2 { font-family: 'Funnel Display', 'Funnel Sans', sans-serif; font-size: 68px; line-height: 1.05; font-weight: 700; color: #fff; letter-spacing: -0.025em; }
  h2 em { font-style: normal; color: #38bdf8; }
  .sub { font-size: 22px; color: #a9bdd8; margin-top: 20px; max-width: 920px; line-height: 1.45; }
  .chips { display: flex; flex-wrap: wrap; gap: 11px; }
  .chip { font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: 17px; color: #cfe6fa; font-weight: 500;
    background: rgba(14,30,52,.85); border: 1px solid rgba(56,189,248,.35);
    padding: 10px 18px; border-radius: 999px; }
  .chip b { color: #7dd3fc; font-weight: 700; }
  .chip.hot { color: #062432; background: #38bdf8; border-color: #38bdf8; }
</style></head>
<body>
  <div class="grid"></div><div class="accent"></div>
  <div class="wrap">
    <div class="top">
      <div class="brand">
        <div class="logo">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#00bbff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>
        </div>
        <div><h1>AI ARSENAL</h1><span>OPEN-SOURCE AI ENGINEERING CATALOGUE</span></div>
      </div>
      <div class="source">website · JSON API · MCP</div>
    </div>
    <div class="hero">
      <h2>Find the right AI tool.<br><em>Skip the hype.</em></h2>
      <p class="sub">Tools, projects, papers and architecture guides — validated against ${schemas} JSON Schemas, with dated reviews, alternatives and agent-readable data.</p>
    </div>
    <div class="chips">
      <div class="chip hot"><b>${fmt(entries)}</b> entries</div>
      <div class="chip"><b>${fmt(pages)}</b> static pages</div>
      <div class="chip"><b>${schemas}</b> JSON Schemas</div>
      <div class="chip">MCP-ready</div>
    </div>
  </div>
</body></html>`;
}

function localChromePath() {
  if (process.platform !== 'darwin') return null;
  const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  return fs.existsSync(chrome) ? chrome : null;
}

async function launch() {
  const { default: chromium } = await import('@sparticuz/chromium');
  const { default: puppeteer } = await import('puppeteer-core');

  const local = process.env.OG_CHROME_PATH || localChromePath();
  if (local) {
    return puppeteer.launch({
      executablePath: local,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
      headless: true,
    });
  }

  // Private temp dir; archive piped into tar stdin (no predictable /tmp file).
  const entryDir = path.dirname(fileURLToPath(import.meta.resolve('@sparticuz/chromium')));
  let binDir = entryDir;
  for (let i = 0; i < 4 && !fs.existsSync(path.join(binDir, 'bin')); i++) {
    binDir = path.dirname(binDir);
  }
  const br = path.join(binDir, 'bin', 'al2023.tar.br');
  let env = { ...process.env };
  if (fs.existsSync(br)) {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'og-chromium-'));
    execFileSync('tar', ['-xf', '-', '-C', tmp], {
      input: zlib.brotliDecompressSync(fs.readFileSync(br)),
    });
    const libDir = path.join(tmp, 'lib');
    if (fs.existsSync(libDir)) env.LD_LIBRARY_PATH = libDir;
  }
  const executablePath = await chromium.executablePath();
  // executablePath() unpacks the bundled fonts to <tmp>/fonts. Minimal
  // containers do not run the package's AL2023 setup hook, so point
  // fontconfig at that directory explicitly or Chromium renders no text.
  env.FONTCONFIG_PATH ??= path.join(os.tmpdir(), 'fonts');
  env.FONTCONFIG_FILE ??= path.join(env.FONTCONFIG_PATH, 'fonts.conf');
  env.HOME ??= os.tmpdir();
  return puppeteer.launch({
    executablePath,
    args: [...chromium.args, '--no-sandbox', '--disable-setuid-sandbox'],
    headless: true,
    env,
  });
}

async function main() {
  const counts = readOgImageCounts(root);
  const html = ogImageHtml(counts);
  const outPath = path.join(root, 'web', 'public', 'og-image.png');
  const distDir = path.join(root, 'web', 'dist');
  const distPath = path.join(distDir, 'og-image.png');

  const browser = await launch();
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
    await page.setContent(html, { waitUntil: 'networkidle0' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: outPath, type: 'png', clip: { x: 0, y: 0, width: 1200, height: 630 } });
    fs.writeFileSync(outPath, withOgImageCounts(fs.readFileSync(outPath), counts));
    const kb = Math.round(fs.statSync(outPath).size / 1024);
    console.log(`og-image: wrote ${path.relative(root, outPath)} (1200×630, ${kb} KB: ${counts.entries} entries, ${counts.pages} pages, ${counts.schemas} schemas)`);
    // Vite copies web/public into web/dist before the SSG step creates the
    // sitemap, so refresh the built copy too when dist already exists.
    if (fs.existsSync(distDir)) {
      fs.copyFileSync(outPath, distPath);
      console.log(`og-image: copied to ${path.relative(root, distPath)}`);
    }
  } finally {
    await browser.close();
  }
}

const entrypoint = process.argv[1] ? path.resolve(process.argv[1]) : null;
if (entrypoint && fileURLToPath(import.meta.url) === entrypoint) {
  main().catch((error) => {
    console.error(`og-image: ${error.message}`);
    process.exit(1);
  });
}
