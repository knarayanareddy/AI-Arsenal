// web/ssg/alternatives — extracted from vite.config.ts so the generation logic is
// importable by node --test (plain ESM, no TypeScript). The vite config wires
// these factories into closeBundle exactly as before.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, SSG_ARTICLE_CSS, SITE_PAGE_CSS, escapeHtml, CSP_META } from './shared.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const webRoot = path.resolve(here, '..');

export function alternativesSsg({ collections, distDir = path.resolve(webRoot, 'dist') }) {


  return {
    name: 'alternatives-ssg',
    closeBundle() {
      // distDir comes from the factory param (injectable for tests).
      const byId = new Map();
      const allRows = [];
      for (const collection of collections) {
        const dataFile = path.join(distDir, 'data', `${collection}.json`);
        if (!fs.existsSync(dataFile)) continue;
        const json = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
        const items = Array.isArray(json)
          ? json
          : json.items || [];
        for (const item of items) {
          const id = item.id;
          if (!id) continue;
          const row = {
            id,
            collection,
            name: String(item.name || item.title || id),
            summary: String(item.summary || item.description || ''),
            stars: item.github_stars,
            license: item.license,
            cost_model: item.cost_model,
            maturity: item.maturity,
            verdict: item.verdict,
            entry_type: item.entry_type,
            alternatives: Array.isArray(item.alternatives)
              ? (item.alternatives).filter((a) => typeof a === 'string')
              : undefined,
          };
          byId.set(id, row);
          allRows.push(row);
        }
      }

      const cell = (v) => escapeHtml(v == null || v === '' ? '—' : String(v));
      const link = (row) =>
        `${row.collection}/${encodeURIComponent(row.id)}/`;

      let count = 0;
      for (const row of allRows) {
        const altIds = row.alternatives || [];
        const alts = altIds
          .map((a) => byId.get(a))
          .filter((a) => !!a && a.id !== row.id);
        if (alts.length === 0) continue;

        const title = `Alternatives to ${escapeHtml(row.name)} · AI Arsenal`;
        const desc = escapeHtml(
          `Compare ${row.name} with ${alts.map((a) => a.name).join(', ')} — stars, licence, cost model, maturity and verdict side by side.`
            .replace(/\s+/g, ' ')
            .slice(0, 200)
        );
        const canonical = `${SITE}/alternatives/${encodeURIComponent(row.id)}/`;
        const tr = (r, self) =>
          `<tr${self ? ' class="ap-self"' : ''}><td><a href="${link(r)}">${escapeHtml(r.name)}${
            self ? ' <span class="ap-badge">this entry</span>' : ''
          }</a></td><td>${r.stars != null ? Number(r.stars).toLocaleString('en-US') : '—'}</td><td>${cell(
            r.license
          )}</td><td>${cell(r.cost_model)}</td><td>${cell(r.maturity)}</td><td>${cell(r.verdict)}</td></tr>`;
        const cards = alts
          .map((a) => {
            const pair = [row.id, a.id].sort().map(encodeURIComponent).join('-vs-');
            return `<article class="ap-card"><h2><a href="${link(a)}">${escapeHtml(a.name)}</a></h2><p>${escapeHtml(
              a.summary.slice(0, 300)
            )}</p><p class="ap-card-links"><a href="compare/${pair}/">${escapeHtml(
              row.name
            )} vs ${escapeHtml(a.name)} →</a></p></article>`;
          })
          .join('\n');

        const html = `<!doctype html>
<html lang="en">
<head>
  ${CSP_META}
  <meta charset="UTF-8">
  <base href="../../">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <script>try{if(localStorage.getItem('theme')==='dark'){document.documentElement.classList.add('dark')}}catch(e){}</script>
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${SITE}/og-image.png">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:image" content="${SITE}/og-image.png">
  <style>${SITE_PAGE_CSS}</style>
</head>
<body>
  <header class="ap-header">
    <a class="ap-home" href="./">AI Arsenal</a>
    <span class="ap-tag">/alternatives/${escapeHtml(row.id)}/</span>
  </header>
  <main>
    <p class="ap-crumb">Alternatives</p>
    <h1>Alternatives to ${escapeHtml(row.name)}</h1>
    <p class="ap-lede">${desc}</p>
    <p class="ap-self-note">Full entry: <a href="${link(row)}">${escapeHtml(row.name)} →</a></p>
    <table>
      <thead>
        <tr><th>Entry</th><th>Stars</th><th>License</th><th>Cost</th><th>Maturity</th><th>Verdict</th></tr>
      </thead>
      <tbody>
        ${tr(row, true)}
        ${alts.map((a) => tr(a, false)).join('\n        ')}
      </tbody>
    </table>
    <section class="ap-cards">
      ${cards}
    </section>
  </main>
  <footer>
    Generated from the catalogue's <code>alternatives</code> field ·
    <a href="./">AI Arsenal</a> · data as of ${escapeHtml(
      String(JSON.parse(fs.readFileSync(path.join(distDir, 'data', 'stats.json'), 'utf8')).generated_at || '').slice(0, 10)
    )}
  </footer>
</body>
</html>
`;
        const dir = path.join(distDir, 'alternatives', row.id);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'index.html'), html);
        count++;
      }

      console.log(`[ssg] generated ${count} alternatives pages`);
    },
  };
}

/**
 * Review roadmap pages: pairwise /compare/{a}-vs-{b}/, a verdict-driven
 * /radar/, a baked-facts /status/, plus the consolidated sitemap.xml that
 * covers every generated URL (entries, collection roots, alternatives,
 * compare, radar, status). Runs after alternativesSsg.
 */
