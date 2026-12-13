#!/usr/bin/env node
/**
 * axe-core accessibility check over the statically rendered pages in
 * web/dist (review recommendation: "Add axe checks to CI").
 *
 * Runs axe inside jsdom, so no browser download is required and the check
 * works in any CI sandbox. Scope: WCAG 2.x A/AA tag rules. The
 * color-contrast rule is disabled because jsdom cannot paint pixels —
 * contrast was audited separately against the design tokens (the a11y pass
 * raised every former <=12px site and fixed the low-contrast grays).
 *
 * Usage:  node scripts/check-a11y.js          (after `cd web && npm run build`)
 */

// --- CI diagnostics FIRST: register handlers before any import can fail ---
const onActionsEarly = process.env.GITHUB_ACTIONS === 'true';
const annotateEarly = (msg) => {
  if (onActionsEarly) console.log(`::error::${String(msg).replace(/\r?\n/g, ' | ')}`);
};
const crash = (kind) => (err) => {
  annotateEarly(`check-a11y ${kind}: ${err && err.stack ? err.stack : String(err)}`);
  console.error(err);
  process.exit(1);
};
process.on('uncaughtException', crash('uncaughtException'));
process.on('unhandledRejection', crash('unhandledRejection'));

// Dynamic imports so a resolution failure lands in the handlers above
// (static imports are hoisted and would crash before they are registered).
const { JSDOM } = await import('jsdom');
const axe = (await import('axe-core')).default;
const fs = await import('node:fs');
const path = await import('node:path');
const { fileURLToPath } = await import('node:url');

const here = path.dirname(fileURLToPath(import.meta.url));

const dist = path.resolve(here, '../web/dist');

if (!fs.existsSync(dist)) {
  console.error('check-a11y: web/dist not found — run `cd web && npm run build` first.');
  process.exit(1);
}

/** Representative pages: SPA shell, a content-rich entry, an alternatives page. */
const pages = [];
const indexHtml = path.join(dist, 'index.html');
if (fs.existsSync(indexHtml)) pages.push(indexHtml);

for (const coll of ['tools', 'projects']) {
  const dir = path.join(dist, coll);
  if (!fs.existsSync(dir) || pages.length > 1) continue;
  for (const id of fs.readdirSync(dir).sort()) {
    const f = path.join(dir, id, 'index.html');
    if (fs.existsSync(f) && fs.readFileSync(f, 'utf8').includes('ssg-entry')) {
      pages.push(f);
      break;
    }
  }
}
const collRoot = path.join(dist, 'tools', 'index.html');
if (fs.existsSync(collRoot)) pages.push(collRoot);

const altDir = path.join(dist, 'alternatives');
if (fs.existsSync(altDir)) {
  const first = fs.readdirSync(altDir).sort()[0];
  if (first) pages.push(path.join(altDir, first, 'index.html'));
}

const SITE = 'https://knarayanareddy.github.io/AI-Arsenal/';
const onActions = process.env.GITHUB_ACTIONS === 'true';
/** Emit a GitHub Actions annotation so violations show up in the check UI
 *  (the raw job log lives on blob storage that is not always fetchable). */
const annotate = (msg) => {
  if (onActions) console.log(`::error::${String(msg).replace(/\r?\n/g, ' | ')}`);
};
// Anything written via console.error is a problem worth annotating.
if (process.env.GITHUB_ACTIONS === 'true') {
  const origError = console.error.bind(console);
  console.error = (...args) => {
    origError(...args);
    console.log(`::error::${args.map((a) => (typeof a === 'string' ? a : a && a.stack ? a.stack : JSON.stringify(a))).join(' ').replace(/\r?\n/g, ' | ')}`);
  };
}
let failures = 0;

if (onActions) {
  console.log(`node ${process.version}; pages under test:`);
}

for (const file of pages) {
  const rel = path.relative(dist, path.dirname(file)).split(path.sep).join('/');
  const pageUrl = rel === '' ? SITE : `${SITE}${rel}/`;
  const html = fs.readFileSync(file, 'utf8');
  const dom = new JSDOM(html, {
    url: pageUrl,
    runScripts: 'outside-only',
    pretendToBeVisual: true,
  });
  dom.window.eval(axe.source);
  let results;
  try {
    results = await dom.window.axe.run(dom.window.document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
      rules: { 'color-contrast': { enabled: false } },
    });
  } catch (err) {
    annotate(`axe crashed on ${pageUrl}: ${err && err.message ? err.message : err}`);
    console.error(`axe crashed on ${pageUrl}:`, err);
    failures++;
    continue;
  }
  const relFile = path.relative(path.resolve(here, '..'), file);
  if (onActions) console.log(`page: ${relFile} (${pageUrl}, ${html.length} bytes)`);
  if (results.violations.length === 0) {
    console.log(`PASS  ${relFile} (${pageUrl})`);
    continue;
  }
  failures += results.violations.length;
  console.error(`FAIL  ${relFile} (${pageUrl})`);
  annotate(`axe FAIL on ${relFile}`);
  for (const v of results.violations) {
    console.error(`  [${v.impact}] ${v.id}: ${v.help}`);
    annotate(
      `axe ${v.id} (${v.impact}) on ${relFile}: ${v.help} — ` +
        v.nodes.slice(0, 5).map((n) => n.target.join(' ')).join(', ')
    );
    for (const node of v.nodes.slice(0, 5)) {
      console.error(`    - ${node.target.join(' ')}`);
    }
    if (v.nodes.length > 5) console.error(`    … ${v.nodes.length - 5} more nodes`);
  }
}

if (failures) {
  console.error(`\ncheck-a11y: ${failures} violation(s) across ${pages.length} page(s).`);
  annotate(`check-a11y: ${failures} violation(s) across ${pages.length} page(s)`);
  process.exit(1);
}
console.log(`\ncheck-a11y: ${pages.length} page(s), no WCAG A/AA violations.`);
