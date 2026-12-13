import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { COLLECTIONS } from './src/collections';

const here = path.dirname(fileURLToPath(import.meta.url));
const rootDataDir = path.resolve(here, '../data');

/**
 * Serve the repo's generated data layer (data/*.json) directly.
 *
 * The old setup committed a second, hand-synced copy of the data under
 * web/public/data/ (review finding: 7 MB of generated JSON tracked twice and
 * silently stale — it still advertised 1,254 entries). This plugin makes
 * /data/*.json resolve to the single source of truth in dev, and copies it
 * into dist/data at build time.
 */
function serveRootData() {
  const isJson = (file: string) => file.endsWith('.json');
  return {
    name: 'serve-root-data',
    configureServer(server: {
      middlewares: {
        use: (
          fn: (
            req: { url?: string },
            res: {
              setHeader: (k: string, v: string) => void;
              statusCode: number;
              end: (b: string) => void;
            },
            next: () => void
          ) => void
        ) => void;
      };
    }) {
      server.middlewares.use((req, res, next) => {
        if (!req.url || !req.url.startsWith('/data/')) return next();
        const rel = decodeURIComponent(req.url.slice('/data/'.length).split('?')[0]);
        const file = path.resolve(rootDataDir, rel);
        if (!file.startsWith(rootDataDir + path.sep) || !fs.existsSync(file) || !isJson(file)) {
          return next();
        }
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Cache-Control', 'no-cache');
        fs.createReadStream(file)
          .on('error', () => next())
          .pipe(res as unknown as NodeJS.WritableStream);
      });
    },
    closeBundle() {
      const outDir = path.resolve(here, 'dist/data');
      fs.mkdirSync(outDir, { recursive: true });
      for (const file of fs.readdirSync(rootDataDir)) {
        if (isJson(file)) {
          fs.copyFileSync(path.join(rootDataDir, file), path.join(outDir, file));
        }
      }
    },
  };
}

/**
 * SSG per-entry URLs: emit dist/{collection}/{id}/index.html for every
 * entry (1,354 pages) so each one has a stable, shareable, crawlable URL
 * (/tools/vllm/, /projects/aim/, …) instead of only existing behind the
 * SPA's client-side state.
 *
 * Each page is the app shell with:
 *  - <base href="../../"> so the relative asset URLs (vite base './')
 *    resolve back to the site root from the two-level deep path;
 *  - a per-entry <title> and meta description.
 *
 * Runs after serveRootData's closeBundle (plugin order), which copies
 * data/*.json into dist/data.
 */
/** Canonical deploy URL (GitHub Pages project site). */
const SITE = 'https://knarayanareddy.github.io/AI-Arsenal';

/** Inline styles for the pre-hydration static article on entry pages.
 *  Independent of the Tailwind purge so it always applies, and dark-mode
 *  aware so no-JS crawlers and readers get a finished page. */
const SSG_ARTICLE_CSS = `
  .ssg-entry { max-width: 46rem; margin: 0 auto; padding: 2.5rem 1.25rem 4rem;
    font-family: 'Funnel Sans', Inter, system-ui, sans-serif; color: #111827; line-height: 1.7; font-size: 16px; }
  .ssg-entry h1 { font-family: 'Funnel Display', 'Funnel Sans', system-ui, sans-serif;
    font-size: 2rem; font-weight: 700; line-height: 1.2; margin: 0 0 .5rem; }
  .ssg-entry h2 { font-size: 1.3rem; font-weight: 600; margin: 2rem 0 .6rem; }
  .ssg-entry h3, .ssg-entry h4 { font-size: 1.05rem; font-weight: 600; margin: 1.4rem 0 .4rem; }
  .ssg-entry .ssg-lede { color: #4b5563; font-size: 1.05rem; margin: 0 0 1.5rem; }
  .ssg-entry a { color: #0284c7; }
  .ssg-entry pre { background: #f4f5f7; border: 1px solid rgba(0,0,0,.08); border-radius: 8px;
    padding: .9rem 1rem; overflow-x: auto; font-size: 13px; line-height: 1.6; }
  .ssg-entry code { font-family: 'JetBrains Mono', ui-monospace, monospace; font-size: .9em; }
  .ssg-entry :not(pre) > code { background: #f4f5f7; padding: .1em .35em; border-radius: 4px; }
  .ssg-entry blockquote { border-left: 3px solid #00bbff; margin: 1rem 0; padding: .2rem 0 .2rem 1rem; color: #4b5563; }
  .ssg-entry table { border-collapse: collapse; width: 100%; margin: 1rem 0; font-size: 14px; }
  .ssg-entry th, .ssg-entry td { border: 1px solid rgba(0,0,0,.1); padding: .45rem .6rem; text-align: left; }
  .ssg-entry th { background: #f4f5f7; }
  .ssg-entry img { max-width: 100%; height: auto; }
  .ssg-entry ul, .ssg-entry ol { padding-left: 1.4rem; }
  .ssg-entry li { margin: .3rem 0; }
  .ssg-entry .ssg-list { list-style: none; padding: 0; }
  .ssg-entry .ssg-list li { margin: .55rem 0; font-size: 14.5px; }
  .ssg-entry .ssg-list a { font-weight: 600; text-decoration: none; }
  .ssg-entry .ssg-list a:hover { text-decoration: underline; }
  .dark .ssg-entry { color: #e5e7eb; }
  .dark .ssg-entry .ssg-lede { color: #9ca3af; }
  .dark .ssg-entry a { color: #38bdf8; }
  .dark .ssg-entry pre, .dark .ssg-entry :not(pre) > code { background: #15161d; border-color: rgba(255,255,255,.08); }
  .dark .ssg-entry th { background: #15161d; }
  .dark .ssg-entry th, .dark .ssg-entry td { border-color: rgba(255,255,255,.12); }
  .dark .ssg-entry blockquote { color: #9ca3af; }
  @media (prefers-color-scheme: dark) {
    html:not(.light) .ssg-entry { color: #e5e7eb; }
    html:not(.light) .ssg-entry .ssg-lede { color: #9ca3af; }
  }
`;

function entryPageSsg() {
  const escapeHtml = (s: string) =>
    s
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  return {
    name: 'entry-page-ssg',
    closeBundle() {
      const distDir = path.resolve(here, 'dist');
      const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
      let count = 0;
      for (const collection of COLLECTIONS) {
        const dataFile = path.join(distDir, 'data', `${collection}.json`);
        if (!fs.existsSync(dataFile)) {
          console.warn(`[ssg] missing data file for collection "${collection}"`);
          continue;
        }
        const json = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
        const items: Array<Record<string, unknown>> = Array.isArray(json)
          ? json
          : json.items || [];
        for (const item of items) {
          const id = item.id as string | undefined;
          if (!id) continue;
          const title = escapeHtml(
            String(item.name || item.title || id).replace(/\s+/g, ' ').trim()
          );
          const desc = escapeHtml(
            String(item.summary || item.description || '')
              .replace(/\s+/g, ' ')
              .trim()
          ).slice(0, 200);
          let html = indexHtml
            .replace('<head>', '<head>\n    <base href="../../">')
            .replace(/<title>[^<]*<\/title>/, `<title>${title} · AI Arsenal</title>`);
          if (desc) {
            html = html.replace(
              /(<meta name="description" content=")[^"]*(")/,
              `$1${desc}$2`
            );
          }
          // Shareability + crawlability (review finding: no per-entry OG
          // images/meta, no readable content in the shell): canonical URL,
          // Open Graph/Twitter cards, JSON-LD, and the entry body rendered
          // statically inside #root so the page has real content before (and
          // without) JavaScript. React replaces it on mount; the SPA route
          // then shows the same entry.
          const canonical = `${SITE}/${collection}/${encodeURIComponent(id)}/`;
          const jsonLd = JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: `${title} · AI Arsenal`,
            description: desc,
            url: canonical,
          }).replace(/</g, '\\u003c');
          const bodyHtml = String(item.body_html || '');
          const staticArticle = bodyHtml
            ? `<article class="ssg-entry"><h1>${title}</h1>${
                desc ? `<p class="ssg-lede">${desc}</p>` : ''
              }<div class="ssg-body">${bodyHtml}</div></article>`
            : '';
          const headBlock = `
    <link rel="canonical" href="${canonical}">
    <meta property="og:type" content="article">
    <meta property="og:title" content="${title} · AI Arsenal">
    <meta property="og:description" content="${desc}">
    <meta property="og:url" content="${canonical}">
    <meta property="og:site_name" content="AI Arsenal">
    <meta name="twitter:card" content="summary">
    <meta name="twitter:title" content="${title} · AI Arsenal">
    <meta name="twitter:description" content="${desc}">
    <style>${SSG_ARTICLE_CSS}</style>
    <script type="application/ld+json">${jsonLd}</script>
  </head>`;
          html = html.replace('</head>', headBlock);
          if (staticArticle) {
            html = html.replace('<div id="root"></div>', `<div id="root">${staticArticle}</div>`);
          }
          const dir = path.join(distDir, collection, id);
          fs.mkdirSync(dir, { recursive: true });
          fs.writeFileSync(path.join(dir, 'index.html'), html);
          count++;
        }
      }
      // Collection root pages (dist/{collection}/index.html): without these
      // a direct visit to /tools/ 404s. Static entry list for crawlers and
      // no-JS readers; the SPA takes over the same vertical on mount.
      let roots = 0;
      for (const collection of COLLECTIONS) {
        const dataFile = path.join(distDir, 'data', `${collection}.json`);
        if (!fs.existsSync(dataFile)) continue;
        const json = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
        const items: Array<Record<string, unknown>> = Array.isArray(json)
          ? json
          : json.items || [];
        const label = collection
          .split('-')
          .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
          .join(' ');
        const lis = items
          .map((item) => {
            const id = String(item.id ?? '');
            const name = escapeHtml(
              String(item.name || item.title || id).replace(/\s+/g, ' ').trim()
            );
            const summary = escapeHtml(
              String(item.summary || item.description || '')
                .replace(/\s+/g, ' ')
                .trim()
                .slice(0, 160)
            );
            return `<li><a href="${encodeURIComponent(id)}/">${name}</a>${
              summary ? ` — ${summary}` : ''
            }</li>`;
          })
          .join('\n');
        const canonical = `${SITE}/${collection}/`;
        const desc = escapeHtml(
          `${items.length} ${label} entries in the AI Arsenal catalogue.`
        );
        let html = indexHtml
          .replace('<head>', '<head>\n    <base href="../">')
          .replace(/<title>[^<]*<\/title>/, `<title>${label} · AI Arsenal</title>`);
        html = html.replace(
          /(<meta name="description" content=")[^"]*(")/,
          `$1${desc}$2`
        );
        const headBlock = `
    <link rel="canonical" href="${canonical}">
    <meta property="og:type" content="website">
    <meta property="og:title" content="${label} · AI Arsenal">
    <meta property="og:description" content="${desc}">
    <meta property="og:url" content="${canonical}">
    <meta name="twitter:card" content="summary">
    <style>${SSG_ARTICLE_CSS}</style>
  </head>`;
        html = html.replace('</head>', headBlock);
        const listHtml = `<article class="ssg-entry"><h1>${escapeHtml(label)}</h1><p class="ssg-lede">${desc}</p><ul class="ssg-list">${lis}</ul></article>`;
        html = html.replace('<div id="root"></div>', `<div id="root">${listHtml}</div>`);
        const dir = path.join(distDir, collection);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'index.html'), html);
        roots++;
      }
      console.log(`[ssg] generated ${count} entry pages + ${roots} collection roots under dist/`);
    },
  };
}

/**
 * /alternatives/{id}/ pages + sitemap.xml (review roadmap: "Auto-generate
 * /alternatives/{id} ... highest-intent search pages" and "sitemap").
 * Standalone, dependency-free HTML: a comparison table of the entry against
 * every alternatives id that resolves in the data layer, plus per-alternative
 * summaries. Runs after entryPageSsg so dist/data is present.
 */
function alternativesSsg() {
  const escapeHtml = (s: string) =>
    s
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  return {
    name: 'alternatives-ssg',
    closeBundle() {
      const distDir = path.resolve(here, 'dist');
      type Row = {
        id: string;
        collection: string;
        name: string;
        summary: string;
        stars?: number;
        license?: string;
        cost_model?: string;
        maturity?: string;
        verdict?: string;
        entry_type?: string;
        alternatives?: string[];
      };
      const byId = new Map<string, Row>();
      const allRows: Row[] = [];
      for (const collection of COLLECTIONS) {
        const dataFile = path.join(distDir, 'data', `${collection}.json`);
        if (!fs.existsSync(dataFile)) continue;
        const json = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
        const items: Array<Record<string, unknown>> = Array.isArray(json)
          ? json
          : json.items || [];
        for (const item of items) {
          const id = item.id as string | undefined;
          if (!id) continue;
          const row: Row = {
            id,
            collection,
            name: String(item.name || item.title || id),
            summary: String(item.summary || item.description || ''),
            stars: item.github_stars as number | undefined,
            license: item.license as string | undefined,
            cost_model: item.cost_model as string | undefined,
            maturity: item.maturity as string | undefined,
            verdict: item.verdict as string | undefined,
            entry_type: item.entry_type as string | undefined,
            alternatives: Array.isArray(item.alternatives)
              ? (item.alternatives as unknown[]).filter((a): a is string => typeof a === 'string')
              : undefined,
          };
          byId.set(id, row);
          allRows.push(row);
        }
      }

      const cell = (v: unknown) => escapeHtml(v == null || v === '' ? '—' : String(v));
      const link = (row: Row) =>
        `${row.collection}/${encodeURIComponent(row.id)}/`;

      let count = 0;
      for (const row of allRows) {
        const altIds = row.alternatives || [];
        const alts = altIds
          .map((a) => byId.get(a))
          .filter((a): a is Row => !!a && a.id !== row.id);
        if (alts.length === 0) continue;

        const title = `Alternatives to ${escapeHtml(row.name)} · AI Arsenal`;
        const desc = escapeHtml(
          `Compare ${row.name} with ${alts.map((a) => a.name).join(', ')} — stars, licence, cost model, maturity and verdict side by side.`
            .replace(/\s+/g, ' ')
            .slice(0, 200)
        );
        const canonical = `${SITE}/alternatives/${encodeURIComponent(row.id)}/`;
        const tr = (r: Row, self: boolean) =>
          `<tr${self ? ' class="ap-self"' : ''}><td><a href="${link(r)}">${escapeHtml(r.name)}${
            self ? ' <span class="ap-badge">this entry</span>' : ''
          }</a></td><td>${r.stars != null ? Number(r.stars).toLocaleString('en-US') : '—'}</td><td>${cell(
            r.license
          )}</td><td>${cell(r.cost_model)}</td><td>${cell(r.maturity)}</td><td>${cell(r.verdict)}</td></tr>`;
        const cards = alts
          .map(
            (a) =>
              `<article class="ap-card"><h2><a href="${link(a)}">${escapeHtml(a.name)}</a></h2><p>${escapeHtml(
                a.summary.slice(0, 300)
              )}</p></article>`
          )
          .join('\n');

        const html = `<!doctype html>
<html lang="en">
<head>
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
  <meta name="twitter:card" content="summary">
  <style>
    :root { --page:#ffffff; --surface:#ffffff; --field:#f4f5f7; --line:rgba(0,0,0,.08);
      --ink:#111827; --ink-2:#4b5563; --ink-3:#71717a; --accent:#0284c7; --accent-solid:#00bbff; }
    .dark { --page:#08080a; --surface:#0e0f14; --field:#15161d; --line:rgba(255,255,255,.1);
      --ink:#e5e7eb; --ink-2:#9ca3af; --ink-3:#8b98ae; --accent:#38bdf8; }
    @media (prefers-color-scheme: dark) {
      html:not(.light) { --page:#08080a; --surface:#0e0f14; --field:#15161d; --line:rgba(255,255,255,.1);
        --ink:#e5e7eb; --ink-2:#9ca3af; --ink-3:#8b98ae; --accent:#38bdf8; }
    }
    * { box-sizing: border-box; }
    body { margin:0; background:var(--page); color:var(--ink);
      font-family:'Funnel Sans',Inter,system-ui,sans-serif; font-size:15px; line-height:1.65; }
    .ap-header { border-bottom:1px solid var(--line); padding:.8rem 1.25rem;
      display:flex; align-items:center; gap:.75rem; background:var(--surface); }
    .ap-home { font-weight:700; font-family:'Funnel Display','Funnel Sans',sans-serif;
      color:var(--ink); text-decoration:none; letter-spacing:-.01em; }
    .ap-home:hover { color:var(--accent); }
    .ap-header .ap-tag { font-size:12px; font-family:'JetBrains Mono',ui-monospace,monospace;
      color:var(--ink-3); }
    main { max-width:56rem; margin:0 auto; padding:2rem 1.25rem 4rem; }
    .ap-crumb { font-family:'JetBrains Mono',ui-monospace,monospace; font-size:12px;
      text-transform:uppercase; letter-spacing:.08em; color:var(--ink-3); margin:0 0 .4rem; }
    h1 { font-family:'Funnel Display','Funnel Sans',sans-serif; font-size:1.9rem;
      font-weight:700; line-height:1.2; margin:0 0 .6rem; }
    .ap-lede { color:var(--ink-2); margin:0 0 .6rem; max-width:44rem; }
    .ap-self-note { font-size:13px; color:var(--ink-3); margin:0 0 1.5rem; }
    .ap-self-note a { color:var(--accent); }
    table { border-collapse:collapse; width:100%; font-size:14px; background:var(--surface);
      border:1px solid var(--line); border-radius:10px; overflow:hidden; }
    th, td { border-bottom:1px solid var(--line); padding:.55rem .75rem; text-align:left; }
    th { background:var(--field); font-size:12px; text-transform:uppercase;
      letter-spacing:.05em; color:var(--ink-3); font-family:'JetBrains Mono',ui-monospace,monospace; }
    tr.ap-self td { background:color-mix(in srgb, var(--accent-solid) 8%, transparent); }
    td a, .ap-card a { color:var(--accent); text-decoration:none; font-weight:600; }
    td a:hover, .ap-card a:hover { text-decoration:underline; }
    .ap-badge { font-size:11px; font-family:'JetBrains Mono',ui-monospace,monospace;
      background:var(--field); color:var(--ink-3); border:1px solid var(--line);
      border-radius:99px; padding:.1rem .45rem; font-weight:400; margin-left:.35rem; }
    .ap-cards { display:grid; gap:1rem; margin-top:2rem; }
    .ap-card { background:var(--surface); border:1px solid var(--line); border-radius:12px; padding:1rem 1.15rem; }
    .ap-card h2 { font-size:1rem; margin:0 0 .35rem; font-family:'Funnel Sans',sans-serif; }
    .ap-card p { margin:0; color:var(--ink-2); font-size:14px; }
    footer { max-width:56rem; margin:0 auto; padding:0 1.25rem 2.5rem; color:var(--ink-3);
      font-size:12px; font-family:'JetBrains Mono',ui-monospace,monospace; }
    footer a { color:var(--ink-3); }
    table { display:block; overflow-x:auto; }
  </style>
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

      // sitemap.xml: home, collection roots, entries, alternatives pages
      const urls: string[] = [`${SITE}/`];
      for (const collection of COLLECTIONS) urls.push(`${SITE}/${collection}/`);
      for (const row of allRows) urls.push(`${SITE}/${row.collection}/${encodeURIComponent(row.id)}/`);
      for (const id of fs.existsSync(path.join(distDir, 'alternatives'))
        ? fs.readdirSync(path.join(distDir, 'alternatives'))
        : []) {
        urls.push(`${SITE}/alternatives/${encodeURIComponent(id)}/`);
      }
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`;
      fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap);
      console.log(`[ssg] generated ${count} alternatives pages + sitemap.xml (${urls.length} urls)`);
    },
  };
}

export default defineConfig({
  plugins: [react(), serveRootData(), entryPageSsg(), alternativesSsg()],
  base: './',
  server: {
    port: 3005,
    host: true,
    // Arena previews reach the dev server through a sandbox host alias;
    // allow it (Vite 5.4+ blocks unknown Host headers by default).
    allowedHosts: true,
    fs: {
      // Allow importing ../../data/stats.json at build time (single source
      // of truth for every count rendered by the app).
      allow: [here, rootDataDir],
    },
  },
});
