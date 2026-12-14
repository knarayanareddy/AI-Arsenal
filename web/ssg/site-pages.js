// web/ssg/site-pages — extracted from vite.config.ts so the generation logic is
// importable by node --test (plain ESM, no TypeScript). The vite config wires
// these factories into closeBundle exactly as before.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, SSG_ARTICLE_CSS, SITE_PAGE_CSS, escapeHtml, CSP_META } from './shared.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const webRoot = path.resolve(here, '..');

export function sitePage(opts) {
  return `<!doctype html>
<html lang="en">
<head>
  ${CSP_META}
  <meta charset="UTF-8">
  <base href="../../">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <script>try{if(localStorage.getItem('theme')==='dark'){document.documentElement.classList.add('dark')}}catch(e){}</script>
  <title>${escapeHtml(opts.title)}</title>
  <meta name="description" content="${escapeHtml(opts.desc)}">
  <link rel="canonical" href="${opts.canonical}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtml(opts.title)}">
  <meta property="og:description" content="${escapeHtml(opts.desc)}">
  <meta property="og:url" content="${opts.canonical}">
  <meta property="og:image" content="${SITE}/og-image.png">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:image" content="${SITE}/og-image.png">
  <style>${SITE_PAGE_CSS}${opts.extraCss || ''}</style>
</head>
<body>
  <header class="ap-header">
    <a class="ap-home" href="./">AI Arsenal</a>
    <span class="ap-tag">${escapeHtml(opts.pathLabel)}</span>
  </header>
  <main>
${opts.body}
  </main>
  <footer>
    Generated from catalogue frontmatter · <a href="./">AI Arsenal</a> ·
    <a href="./status/">status</a> · <a href="./radar/">radar</a> · <a href="./stack/">stack builder</a>
  </footer>
</body>
</html>
`;
}

export function sitePagesSsg({ collections, distDir = path.resolve(webRoot, 'dist') }) {


  const pairKey = (a, b) => [a, b].sort().join('-vs-');
  const pairFile = (a, b) =>
    [a, b].sort().map(encodeURIComponent).join('-vs-');


  return {
    name: 'site-pages-ssg',
    closeBundle() {
      // distDir comes from the factory param (injectable for tests).
      const readJson = (name) => {
        const f = path.join(distDir, 'data', name);
        return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
      };
      const byId = new Map();
      const allRows = [];
      for (const collection of collections) {
        const json = readJson(`${collection}.json`);
        if (!json) continue;
        const items = Array.isArray(json)
          ? (json)
          : (json.items) || [];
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
            enrichment_status: item.enrichment_status,
            last_reviewed: item.last_reviewed,
            phase: item.phase,
            category: item.category,
            alternatives: Array.isArray(item.alternatives)
              ? (item.alternatives).filter((a) => typeof a === 'string')
              : undefined,
          };
          byId.set(id, row);
          allRows.push(row);
        }
      }

      const cell = (v) => escapeHtml(v == null || v === '' ? '—' : String(v));
      const link = (row) => `${row.collection}/${encodeURIComponent(row.id)}/`;


      const write = (segments, html) => {
        const dir = path.join(distDir, ...segments);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'index.html'), html);
      };

      // ---- Pairwise compare pages -------------------------------------
      const pairs = new Map();
      for (const row of allRows) {
        for (const altId of row.alternatives || []) {
          if (altId === row.id) continue;
          const alt = byId.get(altId);
          if (!alt) continue;
          const key = pairKey(row.id, altId);
          if (!pairs.has(key)) pairs.set(key, [byId.get(row.id), alt]);
        }
      }
      let compareCount = 0;
      for (const [, [a, b]] of pairs) {
        const file = pairFile(a.id, b.id);
        const desc = `Compare ${a.name} and ${b.name}: stars, licence, cost model, maturity and verdict side by side.`;
        const card = (r, other) => `
      <article class="ap-card">
        <h2><a href="${link(r)}">${escapeHtml(r.name)}</a></h2>
        <p>${escapeHtml(r.summary.slice(0, 320))}</p>
        <table class="ap-mini">
          <tbody>
            <tr><th>Stars</th><td>${r.stars != null ? Number(r.stars).toLocaleString('en-US') : '—'}</td></tr>
            <tr><th>License</th><td>${cell(r.license)}</td></tr>
            <tr><th>Cost</th><td>${cell(r.cost_model)}</td></tr>
            <tr><th>Maturity</th><td>${cell(r.maturity)}</td></tr>
            <tr><th>Verdict</th><td>${cell(r.verdict)}</td></tr>
            <tr><th>Phase</th><td>${cell(r.phase || r.category)}</td></tr>
          </tbody>
        </table>
        <p class="ap-card-links">
          <a href="${link(r)}">Full entry →</a>
          <a href="alternatives/${encodeURIComponent(r.id)}/">Alternatives to ${escapeHtml(r.name)} →</a>
        </p>
      </article>`;
        const body = `
    <p class="ap-crumb">Compare</p>
    <h1>${escapeHtml(a.name)} vs ${escapeHtml(b.name)}</h1>
    <p class="ap-lede">${escapeHtml(desc)}</p>
    <p class="ap-self-note">Both columns are catalogue frontmatter — stars and verdicts carry their own
      <a href="./status/">data-freshness stamps</a>.</p>
    <section class="ap-compare-grid">
      ${card(a, b)}
      ${card(b, a)}
    </section>`;
        write(
          ['compare', file],
          sitePage({
            title: `${a.name} vs ${b.name} · AI Arsenal`,
            desc,
            canonical: `https://knarayanareddy.github.io/AI-Arsenal/compare/${file}/`,
            pathLabel: `/compare/${file}/`,
            body,
            extraCss: `
    .ap-compare-grid { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(19rem, 1fr)); margin-top: 1.25rem; }
    .ap-mini { width: 100%; font-size: 13.5px; margin-top: .6rem; }
    .ap-mini th { text-transform: none; letter-spacing: 0; }
    .ap-card-links { display: flex; gap: 1rem; flex-wrap: wrap; font-size: 13px; margin-top: .75rem; }
`,
          })
        );
        compareCount++;
      }

      // ---- Radar (tools verdicts + capped Adopt ring) -------------------
      // Review P1: "radar ring criteria + Adopt cap (167/305 → ≤30,
      // mechanical-only reclassification)". Adopt admission is computed
      // from EXISTING frontmatter only — no editorial re-judgement:
      //   1. verdict ∈ {best-in-class, recommended}
      //   2. content status ∈ {reviewed, verified} (draft content is not
      //      field-proven evidence, whatever its verdict says)
      //   3. ranked verified → best-in-class → most recent review; the top
      //      ADOPT_CAP stay, the rest of the verdict-positive tools move
      //      down to Trial (never double-listed).
      const ADOPT_CAP = 30;
      const STATUS_RANK = { verified: 0, reviewed: 1 };
      const VERDICT_RANK = { 'best-in-class': 0, recommended: 1 };
      const toolRows = allRows.filter((r) => r.verdict && r.collection === 'tools');
      const eligibleForAdopt = toolRows.filter(
        (r) =>
          (r.verdict === 'best-in-class' || r.verdict === 'recommended') &&
          (r.enrichment_status === 'reviewed' || r.enrichment_status === 'verified')
      );
      eligibleForAdopt.sort((x, y) => {
        const sx = STATUS_RANK[x.enrichment_status] ?? 9;
        const sy = STATUS_RANK[y.enrichment_status] ?? 9;
        if (sx !== sy) return sx - sy;
        const vx = VERDICT_RANK[x.verdict] ?? 9;
        const vy = VERDICT_RANK[y.verdict] ?? 9;
        if (vx !== vy) return vx - vy;
        return String(x.last_reviewed || '9999').localeCompare(String(y.last_reviewed || '9999'));
      });
      const adoptSet = new Set(eligibleForAdopt.slice(0, ADOPT_CAP).map((r) => r.id));
      const rings = [
        {
          id: 'adopt',
          name: 'Adopt',
          verdicts: ['best-in-class', 'recommended'],
          note: 'Field-proven picks with the strongest evidence in the catalogue.',
          criteria: `Content status reviewed or verified with a best-in-class/recommended verdict, ranked by verification (verified first), verdict tier, then most recent review. Capped at ${ADOPT_CAP}.`,
          members: () => toolRows.filter((r) => adoptSet.has(r.id)),
        },
        {
          id: 'trial',
          name: 'Trial',
          verdicts: ['solid-choice'],
          note: 'Worth a structured spike on a real project.',
          criteria: 'solid-choice verdicts, plus verdict-positive tools that did not meet the Adopt evidence bar (draft content or beyond the cap).',
          members: () =>
            toolRows.filter(
              (r) => r.verdict === 'solid-choice' || (r.verdict === 'best-in-class' || r.verdict === 'recommended')
            ).filter((r) => !adoptSet.has(r.id)),
        },
        {
          id: 'assess',
          name: 'Assess',
          verdicts: ['watching'],
          note: 'Promising but early — track before committing.',
          criteria: 'watching verdict — promising but early.',
        },
        {
          id: 'hold',
          name: 'Hold',
          verdicts: ['use-with-caution'],
          note: 'Usable with known caveats; read the verdict rationale first.',
          criteria: 'use-with-caution verdict — known caveats; read the rationale first.',
        },
        {
          id: 'removed',
          name: 'Removed',
          verdicts: ['deprecated'],
          note: 'Archived or superseded — kept for reference only.',
          criteria: 'deprecated verdict — superseded or archived, kept for reference only.',
        },
      ];
      const radarBody = `
    <p class="ap-crumb">Radar</p>
    <h1>Technology Radar</h1>
    <p class="ap-lede">Every tool in the catalogue placed on a ring by its editorial verdict — the same
      verdict shown on each entry, with its written rationale. Adopt additionally requires reviewed or
      verified content and is capped at the ${ADOPT_CAP} strongest-evidence tools. Generated from
      frontmatter; no manual placement.</p>
${rings
  .map((ring) => {
    const members = (ring.members
      ? ring.members()
      : toolRows.filter((r) => ring.verdicts.includes(r.verdict))
    ).sort((x, y) => (y.stars || 0) - (x.stars || 0));
    return `    <section class="ap-ring" id="${ring.id}">
      <h2>${ring.name} <span class="ap-badge">${members.length}</span></h2>
      <p class="ap-ring-note">${escapeHtml(ring.note)}</p>
      <p class="ap-ring-criteria"><strong>Criteria.</strong> ${escapeHtml(ring.criteria)}</p>
      <div class="ap-chips">
${members
  .map(
    (r) =>
      `        <a class="ap-chip" href="${link(r)}" title="${escapeHtml(r.verdict || '')} · ★ ${
        r.stars != null ? Number(r.stars).toLocaleString('en-US') : '—'
      }">${escapeHtml(r.name)}</a>`
  )
  .join('\n')}
      </div>
    </section>`;
  })
  .join('\n')}
    <p class="ap-self-note">Ring mapping: Adopt ← best-in-class/recommended <em>plus</em> reviewed/verified
      content (top ${ADOPT_CAP} by verification → verdict tier → review recency;
      ${adoptSet.size} of ${eligibleForAdopt.length} reviewed/verified verdict-positive tools admitted) · Trial ← solid-choice + Adopt overflow ·
      Assess ← watching · Hold ← use-with-caution · Removed ← deprecated. Projects carry maturity instead
      of verdicts and are listed per <a href="./tools/">vertical</a>.</p>`;
      write(
        ['radar'],
        sitePage({
          title: 'Technology Radar · AI Arsenal',
          desc: 'AI Arsenal tools on Adopt/Trial/Assess/Hold/Removed rings by editorial verdict, with published Adopt evidence criteria and a 30-tool cap, generated from frontmatter.',
          canonical: 'https://knarayanareddy.github.io/AI-Arsenal/radar/',
          pathLabel: '/radar/',
          body: radarBody,
          extraCss: `
    .ap-ring { border-top: 1px solid var(--line); padding-top: 1.1rem; margin-top: 1.4rem; }
    .ap-ring h2 { font-size: 1.15rem; margin: 0 0 .2rem; display: flex; align-items: center; gap: .5rem; }
    .ap-ring-note { color: var(--ink-2); font-size: 14px; margin: 0 0 .3rem; }
    .ap-ring-criteria { color: var(--ink-3); font-size: 12.5px; margin: 0 0 .7rem; }
    .ap-ring-criteria strong { color: var(--ink-2); font-weight: 600; }
    .ap-chips { display: flex; flex-wrap: wrap; gap: .45rem; }
    .ap-chip { background: var(--surface); border: 1px solid var(--line); border-radius: 999px;
      padding: .28rem .7rem; font-size: 13px; font-weight: 600; color: var(--ink); text-decoration: none; }
    .ap-chip:hover { border-color: var(--accent); color: var(--accent); }
`,
        })
      );

      // ---- Status page (baked facts) -----------------------------------
      const stats = readJson('stats.json') || {};
      const linkReport = readJson('link-check-report.json');
      const enrichment = readJson('enrichment-report.json');
      const pkgStats = readJson('package-stats.json');
      const baselineFile = path.resolve(webRoot, '../docs/editorial-baseline.json');
      const baselineRows = fs.existsSync(baselineFile)
        ? JSON.parse(fs.readFileSync(baselineFile, 'utf8'))
        : [];
      const entries = (stats.entries || {});
      const generatedAt = String(stats.generated_at || '');
      const linkCheckedAt = linkReport ? String(linkReport.generated_at || '') : '';
      const broken = linkReport && Array.isArray(linkReport.broken_links) ? linkReport.broken_links.length : null;
      const warnings = linkReport && Array.isArray(linkReport.warning_links) ? linkReport.warning_links.length : null;
      const pkgList = pkgStats && pkgStats.packages ? (pkgStats.packages) : {};
      const ninetyDaysAgo = Date.now() - 90 * 24 * 3600 * 1000;
      let freshReleases = 0;
      for (const v of Object.values(pkgList)) {
        const rec = v;
        const d = rec.pypi?.last_release || rec.npm?.last_release;
        if (d && Date.parse(d) >= ninetyDaysAgo) freshReleases++;
      }
      const sha = process.env.GITHUB_SHA ? process.env.GITHUB_SHA.slice(0, 7) : 'local build';
      const countRows = Object.entries(entries)
        .filter(([k, v]) => k !== 'total' && typeof v === 'number')
        .map(([k, v]) => `            <tr><td>${escapeHtml(k.replace(/_/g, ' '))}</td><td>${v}</td></tr>`)
        .join('\n');
      const statusBody = `
    <p class="ap-crumb">Status</p>
    <h1>Catalogue Status</h1>
    <p class="ap-lede">Every number on this page is baked from the generated data layer at build time —
      the same files the site, llms.txt, skill.md and mcp.json read. Build <code>${sha}</code>.</p>

    <section class="ap-ring">
      <h2>Data freshness</h2>
      <table class="ap-mini">
        <tbody>
          <tr><th>Data generated at</th><td>${escapeHtml(generatedAt)}</td></tr>
          <tr><th>Total entries</th><td>${entries.total ?? '—'}</td></tr>
          <tr><th>Editorial baseline (suppressed findings)</th><td>${Array.isArray(baselineRows) ? baselineRows.length : '—'}</td></tr>
        </tbody>
      </table>
      <table class="ap-mini">
        <tbody>
${countRows}
        </tbody>
      </table>
    </section>

    <section class="ap-ring">
      <h2>Link health</h2>
      <table class="ap-mini">
        <tbody>
          <tr><th>Last link check</th><td>${escapeHtml(linkCheckedAt || 'no report committed')}</td></tr>
          <tr><th>Broken links</th><td>${broken ?? '—'}</td></tr>
          <tr><th>Soft warnings (transient / rate-limited)</th><td>${warnings ?? '—'}</td></tr>
        </tbody>
      </table>
      <p class="ap-ring-note">CI re-checks new and modified URLs on every PR with retries; only confirmed
        404/410 responses fail the build.</p>
    </section>

    <section class="ap-ring">
      <h2>Enrichment queue</h2>
      <table class="ap-mini">
        <tbody>
          <tr><th>Report generated at</th><td>${escapeHtml(String(enrichment?.generated_at || '—'))}</td></tr>
          <tr><th>Entries in queue (stale or missing fields)</th><td>${enrichment?.queue ?? '—'}</td></tr>
          <tr><th>Entries done</th><td>${enrichment?.done ?? '—'}</td></tr>
          <tr><th>Stale threshold</th><td>${enrichment?.threshold_days ?? '—'} days</td></tr>
        </tbody>
      </table>
      <p class="ap-ring-note">Refreshed by <code>pnpm run report:enrichment</code>; the monthly workflow
        opens/updates the tracking issue.</p>
    </section>

    <section class="ap-ring">
      <h2>Package release signals</h2>
      <table class="ap-mini">
        <tbody>
          <tr><th>Entries with a discovered npm/PyPI package</th><td>${Object.keys(pkgList).length || '—'}</td></tr>
          <tr><th>Packages released in the last 90 days</th><td>${Object.keys(pkgList).length ? freshReleases : '—'}</td></tr>
          <tr><th>Report generated at</th><td>${escapeHtml(String(pkgStats?.generated_at || 'not yet generated — run pnpm run generate:package-stats'))}</td></tr>
        </tbody>
      </table>
      <p class="ap-ring-note">Package versions and release dates come from registry.npmjs.org and pypi.org;
        download counts are not published by either registry.</p>
    </section>

    <section class="ap-ring">
      <h2>Quality gates</h2>
      <p class="ap-ring-note">Run locally with <code>pnpm run ci</code>. Every PR runs these as separate
        jobs so one failure never masks another:</p>
      <ul class="ap-gates">
        <li>Schema, taxonomy, structure, path, reference, internal-link and editorial validators (8 gates, reported independently)</li>
        <li>Duplicate IDs, published-count sync, tool facet and by-job consistency, migration enforcers</li>
        <li>Unit tests, generated data contract, new/modified link check with retries</li>
        <li>Accessibility: axe WCAG A/AA over a real Chromium (static pages) and jsdom (build output)</li>
      </ul>
      <p class="ap-ring-note">Surfaces: <a href="./llms.txt">llms.txt</a> ·
        <a href="./mcp.json">mcp.json</a> · <a href="./skill.md">skill.md</a> ·
        <a href="./sitemap.xml">sitemap</a> · <a href="./radar/">radar</a> ·
        <a href="./stack/">stack builder</a></p>
    </section>`;
      write(
        ['status'],
        sitePage({
          title: 'Catalogue Status · AI Arsenal',
          desc: 'Data freshness, link health, enrichment queue, package release signals and quality gates for the AI Arsenal catalogue.',
          canonical: 'https://knarayanareddy.github.io/AI-Arsenal/status/',
          pathLabel: '/status/',
          body: statusBody,
          extraCss: `
    .ap-gates { font-size: 14px; color: var(--ink-2); padding-left: 1.2rem; }
    .ap-gates li { margin: .35rem 0; }
`,
        })
      );

      // ---- Consolidated sitemap ----------------------------------------
      const urls = [
        `${SITE}/`,
        `${SITE}/radar/`,
        `${SITE}/status/`,
        `${SITE}/stack/`,
      ];
      for (const collection of collections) urls.push(`${SITE}/${collection}/`);
      for (const row of allRows) urls.push(`${SITE}/${row.collection}/${encodeURIComponent(row.id)}/`);
      for (const dirName of fs.existsSync(path.join(distDir, 'alternatives'))
        ? fs.readdirSync(path.join(distDir, 'alternatives'))
        : []) {
        urls.push(`${SITE}/alternatives/${encodeURIComponent(dirName)}/`);
      }
      for (const dirName of fs.existsSync(path.join(distDir, 'compare'))
        ? fs.readdirSync(path.join(distDir, 'compare'))
        : []) {
        urls.push(`${SITE}/compare/${dirName}/`);
      }
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`;
      fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap);
      console.log(
        `[ssg] generated ${compareCount} compare pages + radar + status + sitemap.xml (${urls.length} urls)`
      );
    },
  };
}
