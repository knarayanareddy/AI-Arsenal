#!/usr/bin/env node
/**
 * Accessibility gate for the generated static site.
 *
 * Primary path (browser-level): launches @sparticuz/chromium via
 * puppeteer-core, serves `web/dist` over a local static server, and runs
 * axe-core in the real page — which is the only way to catch
 * `color-contrast` (and other rules that need layout/paint). Also acts as
 * a smoke test: browser console errors / uncaught page errors on any
 * probed page fail the gate.
 *
 * Fallback path (jsdom): used when Chromium can't launch in this
 * environment (missing optional dep, no exec permission, etc.). Runs the
 * same axe-core rule set minus the rules jsdom can't evaluate
 * (color-contrast, target-size).
 *
 * Usage: node scripts/check-a11y.js [distDir] [--quiet]
 * Writes nothing; exits 1 on violations or smoke failures.
 */
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const quiet = process.argv.includes('--quiet');
const distDir = path.resolve(
  root,
  process.argv.find((a, i) => i > 1 && !a.startsWith('--')) || 'web/dist'
);

const failures = [];
const note = (msg) => { if (!quiet) console.log(msg); };

const report = (page, violations) => {
  for (const v of violations) {
    failures.push(
      `${page}: ${v.id} (${v.impact}) — ${v.help} [${v.target}]` +
        (v.html ? ` :: ${v.html}` : '')
    );
  }
};

// ---------------------------------------------------------------------------
// Page probe list: representative SSG + SPA routes across every surface.
// ---------------------------------------------------------------------------
function probePages() {
  const pages = [
    '/',
    '/projects/',
    '/tools/',
    '/papers/',
    '/radar/',
    '/status/',
    '/stack/',
  ];
  const firstExisting = (dir) => {
    const p = path.join(distDir, dir);
    if (!fs.existsSync(p)) return null;
    const entry = fs.readdirSync(p).find((d) =>
      fs.existsSync(path.join(p, d, 'index.html'))
    );
    return entry ? `/${dir}/${entry}/` : null;
  };
  for (const dir of ['tools', 'projects', 'papers', 'alternatives', 'compare']) {
    const p = firstExisting(dir);
    if (p) pages.push(p);
  }
  return pages;
}

// ---------------------------------------------------------------------------
// Static server over dist (no dev-server dependency).
// ---------------------------------------------------------------------------
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
};

function serveDist() {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      try {
        const urlPath = decodeURIComponent(
          new URL(req.url, 'http://localhost').pathname
        );
        let file = path.join(distDir, urlPath);
        if (!file.startsWith(distDir)) {
          res.writeHead(403).end();
          return;
        }
        if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
          file = path.join(file, 'index.html');
        }
        if (!fs.existsSync(file)) {
          res.writeHead(404, { 'content-type': 'text/plain' }).end('not found');
          return;
        }
        const ext = path.extname(file).toLowerCase();
        res
          .writeHead(200, { 'content-type': MIME[ext] || 'application/octet-stream' })
          .end(fs.readFileSync(file));
      } catch (err) {
        res.writeHead(500).end(String(err));
      }
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      resolve({ server, port: server.address().port });
    });
  });
}

// ---------------------------------------------------------------------------
// Chromium bootstrap: @sparticuz/chromium ships an AL2023 tarball of its
// shared libraries (libnss3 etc.) that must be extracted once and put on
// LD_LIBRARY_PATH, otherwise the binary exits 127 on hosts without those
// system packages (this sandbox blocks apt).
// ---------------------------------------------------------------------------
async function ensureChromiumLibs() {
  const entryDir = path.dirname(
    fileURLToPath(import.meta.resolve('@sparticuz/chromium'))
  );
  // walk up from the package entry (build/index.js) to the package root
  let binDir = entryDir;
  for (let i = 0; i < 4 && !fs.existsSync(path.join(binDir, 'bin')); i++) {
    binDir = path.dirname(binDir);
  }
  const br = path.join(binDir, 'bin', 'al2023.tar.br');
  if (!fs.existsSync(br)) return null;

  const zlib = await import('node:zlib');
  const { execFileSync } = await import('node:child_process');
  const os = await import('node:os');
  // Private, unpredictably-named temp dir; the decompressed archive is piped
  // straight into tar's stdin so no world-readable temp file is ever created.
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'al2023-'));
  // The archive contains a top-level `lib/` directory, so extract into the
  // temp dir itself and put `<tmp>/lib` on LD_LIBRARY_PATH.
  execFileSync('tar', ['-xf', '-', '-C', tmp], {
    input: zlib.brotliDecompressSync(fs.readFileSync(br)),
  });
  const libDir = path.join(tmp, 'lib');
  return fs.existsSync(libDir) ? libDir : null;
}

// ---------------------------------------------------------------------------
// Browser path.
// ---------------------------------------------------------------------------
async function runBrowserAxe(pages) {
  const { default: chromium } = await import('@sparticuz/chromium');
  const { default: puppeteer } = await import('puppeteer-core');

  const libPath = await ensureChromiumLibs();
  const executablePath = await chromium.executablePath();
  const browser = await puppeteer.launch({
    executablePath,
    args: [...chromium.args, '--no-sandbox', '--disable-setuid-sandbox'],
    headless: true,
    env: { ...process.env, ...(libPath ? { LD_LIBRARY_PATH: libPath } : {}) },
  });

  const axePath = path.join(
    path.dirname(fileURLToPath(import.meta.resolve('axe-core'))),
    'axe.min.js'
  );

  const { server, port } = await serveDist();
  const base = `http://127.0.0.1:${port}`;

  try {
    for (const p of pages) {
      const page = await browser.newPage();
      const consoleErrors = [];
      page.on('console', (msg) => {
        if (msg.type() !== 'error') return;
        const src = msg.location()?.url || '';
        if (src.endsWith('favicon.ico')) return; // cosmetic 404, not shipped
        consoleErrors.push(msg.text());
      });
      page.on('pageerror', (err) => consoleErrors.push(String(err)));

      try {
        await page.goto(base + p, { waitUntil: 'networkidle2', timeout: 30000 });
        await page.waitForSelector('h1', { timeout: 10000 }).catch(() => {});
        await page.addScriptTag({ path: axePath });
        const violations = await page.evaluate(async () => {
          const res = await window.axe.run(document, { resultTypes: ['violations'] });
          return res.violations.map((v) => ({
            id: v.id,
            impact: v.impact,
            help: v.help,
            target: (v.nodes[0]?.target || []).join(' '),
            html: (v.nodes[0]?.html || '').slice(0, 220),
            nodes: v.nodes.length,
          }));
        });
        report(p, violations);
        if (consoleErrors.length) {
          for (const e of consoleErrors.slice(0, 5)) {
            failures.push(`${p}: console error — ${e}`);
          }
        }
        note(
          `axe[browser] ${p}: ${violations.length} violation groups, ` +
            `${consoleErrors.length} console errors`
        );
      } catch (err) {
        failures.push(`${p}: page probe failed — ${err}`);
      } finally {
        await page.close().catch(() => {});
      }
    }
  } finally {
    await browser.close().catch(() => {});
    server.close();
  }
}

// ---------------------------------------------------------------------------
// jsdom fallback (no layout engine): everything except color-contrast /
// target-size. Also no console smoke (jsdom doesn't run the same pipeline).
// ---------------------------------------------------------------------------
async function runJsdomAxe(pages) {
  const { JSDOM } = await import('jsdom');
  const axePath = path.join(
    path.dirname(fileURLToPath(import.meta.resolve('axe-core'))),
    'axe.min.js'
  );

  for (const p of pages) {
    const file = path.join(
      distDir,
      p.replace(/^\//, ''),
      'index.html'
    );
    if (!fs.existsSync(file)) {
      failures.push(`${p}: file not found at ${path.relative(root, file)}`);
      continue;
    }
    const dom = new JSDOM(fs.readFileSync(file, 'utf8'), {
      url: `http://localhost${p}`,
      runScripts: 'outside-only',
    });
    dom.window.eval(fs.readFileSync(axePath, 'utf8'));
    try {
      const results = await dom.window.axe.run(dom.window.document, {
        resultTypes: ['violations'],
      });
      report(
        p,
        results.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          help: v.help,
          target: (v.nodes[0]?.target || []).join(' '),
        }))
      );
      note(`axe[jsdom-fallback] ${p}: ${results.violations.length} violation groups`);
    } catch (err) {
      failures.push(`${p}: axe.run failed — ${err}`);
    }
  }
  note('note: ran jsdom fallback (color-contrast not covered) — install/launch chromium for full coverage');
}

// ---------------------------------------------------------------------------
const pages = probePages();
if (!pages.length) {
  console.error(`check-a11y: no pages found under ${distDir} — run \`npm run build\` first`);
  process.exit(1);
}

note(`checking ${pages.length} pages via browser axe: ${pages.join(', ')}`);

try {
  await runBrowserAxe(pages);
} catch (err) {
  note(`browser axe unavailable (${err.message}); falling back to jsdom`);
  try {
    await runJsdomAxe(pages);
  } catch (fallbackErr) {
    console.error(`check-a11y: fallback failed — ${fallbackErr}`);
    process.exit(1);
  }
}

if (failures.length) {
  for (const f of failures) console.error(`::error title=axe::${f}`);
  console.error(`\ncheck-a11y: FAILED (${failures.length} issue${failures.length > 1 ? 's' : ''})`);
  process.exit(1);
}
note('check-a11y: PASS');
