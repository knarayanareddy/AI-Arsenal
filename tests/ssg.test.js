import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { escapeHtml, SITE } from '../web/ssg/shared.js';
import { entryPageSsg } from '../web/ssg/entry-page.js';
import { alternativesSsg } from '../web/ssg/alternatives.js';
import { sitePagesSsg } from '../web/ssg/site-pages.js';
import { stackPageSsg } from '../web/ssg/stack-page.js';

// The SSG layer was extracted from web/vite.config.ts so these behaviours are
// testable without a full vite build. Each test runs the real closeBundle
// against a tiny fixture dist directory and asserts on the generated HTML.

const SHELL = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <base href="./">
  <title>AI Arsenal</title>
  <meta name="description" content="shell description">
</head>
<body>
  <div id="root"></div>
</body>
</html>
`;

function makeFixture() {
  const distDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ssg-fixture-'));
  fs.mkdirSync(path.join(distDir, 'data'), { recursive: true });
  fs.writeFileSync(path.join(distDir, 'index.html'), SHELL);
  fs.writeFileSync(
    path.join(distDir, 'data', 'tools.json'),
    JSON.stringify({
      items: [
        {
          id: 'alpha',
          name: 'Alpha Tool',
          summary: 'First fixture tool',
          body_html: '<p>Static body for no-JS readers.</p>',
          github_stars: 1200,
          license: 'MIT',
          cost_model: 'open-source',
          maturity: 'production',
          verdict: 'recommended',
          enrichment_status: 'reviewed',
          last_reviewed: '2026-01-01',
          alternatives: ['beta', 'ghost-id', 'alpha'],
        },
        {
          id: 'gamma',
          name: 'Gamma Tool',
          summary: 'Draft-status tool with a positive verdict',
          github_stars: 9000,
          license: 'MIT',
          cost_model: 'open-source',
          maturity: 'production',
          verdict: 'recommended',
          enrichment_status: 'draft',
          alternatives: ['alpha'],
        },
        {
          id: 'beta',
          name: 'Beta Tool',
          summary: 'Second fixture tool',
          github_stars: 300,
          license: 'Apache-2.0',
          cost_model: 'freemium',
          maturity: 'beta',
          verdict: 'solid-choice',
          alternatives: ['alpha'],
        },
      ],
    })
  );
  fs.writeFileSync(
    path.join(distDir, 'data', 'stats.json'),
    JSON.stringify({ generated_at: '2026-01-02T00:00:00.000Z', entries: { total: 2, tools: 2 } })
  );
  return distDir;
}

test('escapeHtml escapes markup-significant characters', () => {
  assert.equal(escapeHtml('a & b <c> "d"'), 'a &amp; b &lt;c&gt; &quot;d&quot;');
});

test('SITE is the canonical GitHub Pages deploy URL', () => {
  assert.equal(SITE, 'https://knarayanareddy.github.io/AI-Arsenal');
});

test('factories expose the vite plugin shape', () => {
  for (const plugin of [entryPageSsg({ collections: [] }), alternativesSsg({ collections: [] }), sitePagesSsg({ collections: [] })]) {
    assert.equal(typeof plugin.closeBundle, 'function');
    assert.equal(typeof plugin.name, 'string');
  }
});

test('entry pages: canonical, OG tags, static article, base href', () => {
  const distDir = makeFixture();
  entryPageSsg({ collections: ['tools'], distDir }).closeBundle();

  const html = fs.readFileSync(path.join(distDir, 'tools', 'alpha', 'index.html'), 'utf8');
  assert.match(html, /<base href="\.\.\/\.\.\/">/);
  assert.ok(html.includes(`<link rel="canonical" href="${SITE}/tools/alpha/">`), "canonical present");
  assert.match(html, /<meta property="og:title" content="Alpha Tool · AI Arsenal">/);
  assert.match(html, /<meta property="og:image" content="https:\/\/knarayanareddy\.github\.io\/AI-Arsenal\/og-image\.png">/);
  assert.match(html, /<meta name="twitter:card" content="summary_large_image">/);
  // Pre-hydration content for crawlers / no-JS readers.
  assert.match(html, /<article class="ssg-entry"><h1>Alpha Tool<\/h1>/);
  assert.match(html, /Static body for no-JS readers\./);
  assert.match(html, /<title>Alpha Tool · AI Arsenal<\/title>/);

  // Collection root page exists too.
  assert.ok(fs.existsSync(path.join(distDir, 'tools', 'index.html')));
  // Missing data files are skipped without throwing.
  assert.ok(!fs.existsSync(path.join(distDir, 'projects')));
});

test('alternatives pages: resolved pairs, self/missing excluded, sorted compare file', () => {
  const distDir = makeFixture();
  alternativesSsg({ collections: ['tools'], distDir }).closeBundle();

  const html = fs.readFileSync(path.join(distDir, 'alternatives', 'alpha', 'index.html'), 'utf8');
  assert.ok(html.includes(`<link rel="canonical" href="${SITE}/alternatives/alpha/">`), "canonical present");
  assert.match(html, /<title>Alternatives to Alpha Tool · AI Arsenal<\/title>/);
  // ghost-id does not resolve; alpha must not list itself as an alternative.
  assert.ok(!html.includes('ghost-id'));
  assert.equal(html.split('this entry').length - 1, 1, 'self row tagged exactly once');
  assert.ok(!/<h2><a href="tools\/alpha\/">/.test(html), 'no self-referential alternative card');
  assert.match(html, /<h2><a href="tools\/beta\/">Beta Tool<\/a><\/h2>/);
  assert.match(html, /href="compare\/alpha-vs-beta\/"/);
  // Side-by-side table carries fixture facts.
  assert.match(html, /1,200/);
  assert.match(html, /Apache-2\.0/);
  assert.ok(!fs.existsSync(path.join(distDir, 'alternatives', 'ghost-id')));
});

test('site pages: compare pair, radar rings, status, sitemap URL assembly', () => {
  const distDir = makeFixture();
  // Real plugin order: alternatives pages must exist for the sitemap scan.
  alternativesSsg({ collections: ['tools'], distDir }).closeBundle();
  sitePagesSsg({ collections: ['tools'], distDir }).closeBundle();

  const compare = fs.readFileSync(path.join(distDir, 'compare', 'alpha-vs-beta', 'index.html'), 'utf8');
  assert.ok(compare.includes(`<link rel="canonical" href="${SITE}/compare/alpha-vs-beta/">`), "canonical present");
  assert.match(compare, /Alpha Tool vs Beta Tool/);

  const radar = fs.readFileSync(path.join(distDir, 'radar', 'index.html'), 'utf8');
  assert.match(radar, /id="adopt"/); // reviewed + recommended → Adopt
  assert.match(radar, /id="trial"/); // solid-choice → Trial
  assert.match(radar, />Alpha Tool</);
  // Adopt ring criteria are published and enforced mechanically:
  const adoptHtml = radar.split('id="adopt"')[1].split('id="trial"')[0];
  assert.match(adoptHtml, /Criteria\./);
  assert.match(adoptHtml, /Capped at 30/);
  assert.match(adoptHtml, />Alpha Tool</); // reviewed content stays
  assert.ok(!adoptHtml.includes('Gamma Tool'), 'draft-status content is not Adopt');
  const trialHtml = radar.split('id="trial"')[1].split('id="assess"')[0];
  assert.match(trialHtml, />Gamma Tool</, 'Adopt overflow lands in Trial');
  assert.match(trialHtml, />Beta Tool</, 'solid-choice stays in Trial');

  const status = fs.readFileSync(path.join(distDir, 'status', 'index.html'), 'utf8');
  assert.match(status, /Catalogue Status/);
  assert.match(status, /2026-01-02/); // stats.generated_at baked in

  const sitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
  for (const url of [
    `${SITE}/`,
    `${SITE}/radar/`,
    `${SITE}/status/`,
    `${SITE}/tools/`,
    `${SITE}/tools/alpha/`,
    `${SITE}/tools/beta/`,
    `${SITE}/alternatives/alpha/`,
    `${SITE}/alternatives/beta/`,
    `${SITE}/compare/alpha-vs-beta/`,
  ]) {
    assert.ok(sitemap.includes(`<url><loc>${url}</loc></url>`), `sitemap missing ${url}`);
  }
  assert.ok(!sitemap.includes('ghost-id'));
});

test('stack builder page: inline data, controls, match-reason markup, canonical', () => {
  const distDir = makeFixture();
  stackPageSsg({ collections: ['tools'], distDir }).closeBundle();

  const html = fs.readFileSync(path.join(distDir, 'stack', 'index.html'), 'utf8');
  assert.ok(html.includes(`<link rel="canonical" href="${SITE}/stack/">`), "canonical present");
  assert.match(html, /<title>Stack Builder · AI Arsenal<\/title>/);
  assert.match(html, /id="st-category"/);
  assert.match(html, /id="st-tags"/);
  assert.match(html, /Matched:/);

  // The inlined data payload parses and carries the fixture catalogue.
  const m = html.match(/<script type="application\/json" id="st-data">([\s\S]*?)<\/script>/);
  assert.ok(m, 'st-data script present');
  const data = JSON.parse(m[1]);
  assert.equal(data.tools.length, 3);
  assert.equal(data.architectures.length, 0); // fixture has no architectures.json
  assert.deepEqual(data.tools.map((t) => t.id).sort(), ['alpha', 'beta', 'gamma']);
  assert.ok(data.tools.every((t) => Array.isArray(t.tags) || t.tags === undefined));

  // The scoring script is present (vanilla, no external deps).
  assert.match(html, /var D = JSON\.parse\(document\.getElementById\('st-data'\)\.textContent\)/);
  assert.ok(!html.includes('src="http'), 'no external script dependencies');
});
