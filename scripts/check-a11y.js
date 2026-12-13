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
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';
import axe from 'axe-core';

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
let failures = 0;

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
  const results = await dom.window.axe.run(dom.window.document, {
    runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
    rules: { 'color-contrast': { enabled: false } },
  });
  const relFile = path.relative(path.resolve(here, '..'), file);
  if (results.violations.length === 0) {
    console.log(`PASS  ${relFile} (${pageUrl})`);
    continue;
  }
  failures += results.violations.length;
  console.error(`FAIL  ${relFile} (${pageUrl})`);
  for (const v of results.violations) {
    console.error(`  [${v.impact}] ${v.id}: ${v.help}`);
    for (const node of v.nodes.slice(0, 5)) {
      console.error(`    - ${node.target.join(' ')}`);
    }
    if (v.nodes.length > 5) console.error(`    … ${v.nodes.length - 5} more nodes`);
  }
}

if (failures) {
  console.error(`\ncheck-a11y: ${failures} violation(s) across ${pages.length} page(s).`);
  process.exit(1);
}
console.log(`\ncheck-a11y: ${pages.length} page(s), no WCAG A/AA violations.`);
