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

  // Review P0: list payloads must not ship per-entry bodies. The SPA never
  // renders body_html/body_text (entry bodies are SSG'd into their own
  // pages), so /data/list/<collection>.json serves the same rows with the
  // body fields stripped — ~5x smaller than the full files the SSG reads.
  const SLIM_FIELDS = ['body_html', 'body_text', 'headings', 'word_count', 'reading_time_minutes'];
  const slimJson = (raw: string): string | null => {
    let data: unknown;
    try {
      data = JSON.parse(raw);
    } catch {
      return null;
    }
    const items = Array.isArray(data)
      ? data
      : (data as { items?: unknown[] })?.items;
    if (!Array.isArray(items)) return null;
    for (const item of items as Record<string, unknown>[]) {
      for (const field of SLIM_FIELDS) delete item[field];
    }
    return JSON.stringify(data);
  };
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
        // Slim list variant: /data/list/<collection>.json
        if (rel.startsWith('list/')) {
          const base = rel.slice('list/'.length);
          const full = path.resolve(rootDataDir, base);
          if (!full.startsWith(rootDataDir + path.sep) || !fs.existsSync(full) || !isJson(full)) {
            return next();
          }
          const slim = slimJson(fs.readFileSync(full, 'utf8'));
          if (slim === null) return next();
          res.setHeader('Content-Type', 'application/json');
          res.setHeader('Cache-Control', 'no-cache');
          res.end(slim);
          return;
        }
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
      // Slim list payloads for the SPA (full copies above stay for the SSG
      // entry pages, which render the bodies at build time).
      const listDir = path.join(outDir, 'list');
      fs.mkdirSync(listDir, { recursive: true });
      for (const collection of COLLECTIONS) {
        const src = path.join(rootDataDir, `${collection}.json`);
        if (!fs.existsSync(src)) continue;
        const slim = slimJson(fs.readFileSync(src, 'utf8'));
        if (slim !== null) {
          fs.writeFileSync(path.join(listDir, `${collection}.json`), slim);
        }
      }
    },
  };
}

/**
 * SSG per-entry URLs: emit dist/{collection}/{id}/index.html for every
 * entry so each one has a stable, shareable, crawlable URL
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
  .ssg-entry a { color: #0369a1; }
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
    <meta property="og:image" content="${SITE}/og-image.png">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:image" content="${SITE}/og-image.png">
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
    <meta property="og:image" content="${SITE}/og-image.png">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:image" content="${SITE}/og-image.png">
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

/** Shared page styles for generated comparison / radar / status pages. */
const SITE_PAGE_CSS = `
    :root { --page:#ffffff; --surface:#ffffff; --field:#f4f5f7; --line:rgba(0,0,0,.08);
      --ink:#111827; --ink-2:#4b5563; --ink-3:#71717a; --accent:#0369a1; --accent-solid:#00bbff; }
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
      letter-spacing:.05em; color:var(--ink-2); font-family:'JetBrains Mono',ui-monospace,monospace; }
    tr.ap-self td { background:color-mix(in srgb, var(--accent-solid) 8%, transparent); }
    td a, .ap-card a { color:var(--accent); text-decoration:none; font-weight:600; }
    td a:hover, .ap-card a:hover { text-decoration:underline; }
    .ap-badge { font-size:11px; font-family:'JetBrains Mono',ui-monospace,monospace;
      background:var(--field); color:var(--ink-2); border:1px solid var(--line);
      border-radius:99px; padding:.1rem .45rem; font-weight:600; margin-left:.35rem; }
    .ap-cards { display:grid; gap:1rem; margin-top:2rem; }
    .ap-card { background:var(--surface); border:1px solid var(--line); border-radius:12px; padding:1rem 1.15rem; }
    .ap-card h2 { font-size:1rem; margin:0 0 .35rem; font-family:'Funnel Sans',sans-serif; }
    .ap-card p { margin:0; color:var(--ink-2); font-size:14px; }
    footer { max-width:56rem; margin:0 auto; padding:0 1.25rem 2.5rem; color:var(--ink-3);
      font-size:12px; font-family:'JetBrains Mono',ui-monospace,monospace; }
    footer a { color:var(--ink-3); }
    table { display:block; overflow-x:auto; }
`;

/**
 * /alternatives/{id}/ pages (review roadmap: "Auto-generate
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
function sitePagesSsg() {
  const escapeHtml = (s: string) =>
    s
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const pairKey = (a: string, b: string) => [a, b].sort().join('-vs-');
  const pairFile = (a: string, b: string) =>
    [a, b].sort().map(encodeURIComponent).join('-vs-');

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
    phase?: string;
    category?: string;
    alternatives?: string[];
  };

  return {
    name: 'site-pages-ssg',
    closeBundle() {
      const distDir = path.resolve(here, 'dist');
      const readJson = (name: string): Record<string, unknown> | null => {
        const f = path.join(distDir, 'data', name);
        return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
      };
      const byId = new Map<string, Row>();
      const allRows: Row[] = [];
      for (const collection of COLLECTIONS) {
        const json = readJson(`${collection}.json`);
        if (!json) continue;
        const items: Array<Record<string, unknown>> = Array.isArray(json)
          ? (json as unknown as Array<Record<string, unknown>>)
          : (json.items as Array<Record<string, unknown>>) || [];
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
            phase: item.phase as string | undefined,
            category: item.category as string | undefined,
            alternatives: Array.isArray(item.alternatives)
              ? (item.alternatives as unknown[]).filter((a): a is string => typeof a === 'string')
              : undefined,
          };
          byId.set(id, row);
          allRows.push(row);
        }
      }

      const cell = (v: unknown) => escapeHtml(v == null || v === '' ? '—' : String(v));
      const link = (row: Row) => `${row.collection}/${encodeURIComponent(row.id)}/`;

      const page = (opts: {
        title: string;
        desc: string;
        canonical: string;
        pathLabel: string;
        body: string;
        extraCss?: string;
      }) => `<!doctype html>
<html lang="en">
<head>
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
    <a href="./status/">status</a> · <a href="./radar/">radar</a>
  </footer>
</body>
</html>
`;

      const write = (segments: string[], html: string) => {
        const dir = path.join(distDir, ...segments);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'index.html'), html);
      };

      // ---- Pairwise compare pages -------------------------------------
      const pairs = new Map<string, [Row, Row]>();
      for (const row of allRows) {
        for (const altId of row.alternatives || []) {
          if (altId === row.id) continue;
          const alt = byId.get(altId);
          if (!alt) continue;
          const key = pairKey(row.id, altId);
          if (!pairs.has(key)) pairs.set(key, [byId.get(row.id)!, alt]);
        }
      }
      let compareCount = 0;
      for (const [, [a, b]] of pairs) {
        const file = pairFile(a.id, b.id);
        const desc = `Compare ${a.name} and ${b.name}: stars, licence, cost model, maturity and verdict side by side.`;
        const card = (r: Row, other: Row) => `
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
          page({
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

      // ---- Radar (tools verdicts) --------------------------------------
      const rings = [
        { id: 'adopt', name: 'Adopt', verdicts: ['best-in-class', 'recommended'], note: 'Field-proven picks with the strongest evidence in the catalogue.' },
        { id: 'trial', name: 'Trial', verdicts: ['solid-choice'], note: 'Worth a structured spike on a real project.' },
        { id: 'assess', name: 'Assess', verdicts: ['watching'], note: 'Promising but early — track before committing.' },
        { id: 'hold', name: 'Hold', verdicts: ['use-with-caution'], note: 'Usable with known caveats; read the verdict rationale first.' },
        { id: 'removed', name: 'Removed', verdicts: ['deprecated'], note: 'Archived or superseded — kept for reference only.' },
      ];
      const toolRows = allRows.filter((r) => r.verdict && r.collection === 'tools');
      const radarBody = `
    <p class="ap-crumb">Radar</p>
    <h1>Technology Radar</h1>
    <p class="ap-lede">Every tool in the catalogue placed on a ring by its editorial verdict — the same
      verdict shown on each entry, with its written rationale. Generated from frontmatter; no manual placement.</p>
${rings
  .map((ring) => {
    const members = toolRows.filter((r) => ring.verdicts.includes(r.verdict!))
      .sort((x, y) => (y.stars || 0) - (x.stars || 0));
    return `    <section class="ap-ring" id="${ring.id}">
      <h2>${ring.name} <span class="ap-badge">${members.length}</span></h2>
      <p class="ap-ring-note">${escapeHtml(ring.note)}</p>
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
    <p class="ap-self-note">Ring mapping: Adopt ← best-in-class, recommended · Trial ← solid-choice ·
      Assess ← watching · Hold ← use-with-caution · Removed ← deprecated. Projects carry maturity instead
      of verdicts and are listed per <a href="./tools/">vertical</a>.</p>`;
      write(
        ['radar'],
        page({
          title: 'Technology Radar · AI Arsenal',
          desc: 'AI Arsenal tools arranged on Adopt/Trial/Assess/Hold/Removed rings by editorial verdict, generated from frontmatter.',
          canonical: 'https://knarayanareddy.github.io/AI-Arsenal/radar/',
          pathLabel: '/radar/',
          body: radarBody,
          extraCss: `
    .ap-ring { border-top: 1px solid var(--line); padding-top: 1.1rem; margin-top: 1.4rem; }
    .ap-ring h2 { font-size: 1.15rem; margin: 0 0 .2rem; display: flex; align-items: center; gap: .5rem; }
    .ap-ring-note { color: var(--ink-2); font-size: 14px; margin: 0 0 .7rem; }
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
      const baselineFile = path.resolve(here, '../docs/editorial-baseline.json');
      const baselineRows = fs.existsSync(baselineFile)
        ? JSON.parse(fs.readFileSync(baselineFile, 'utf8'))
        : [];
      const entries = (stats.entries || {}) as Record<string, number>;
      const generatedAt = String(stats.generated_at || '');
      const linkCheckedAt = linkReport ? String(linkReport.generated_at || '') : '';
      const broken = linkReport && Array.isArray(linkReport.broken_links) ? linkReport.broken_links.length : null;
      const warnings = linkReport && Array.isArray(linkReport.warning_links) ? linkReport.warning_links.length : null;
      const pkgList = pkgStats && pkgStats.packages ? (pkgStats.packages as Record<string, unknown>) : {};
      const ninetyDaysAgo = Date.now() - 90 * 24 * 3600 * 1000;
      let freshReleases = 0;
      for (const v of Object.values(pkgList)) {
        const rec = v as { pypi?: { last_release?: string }; npm?: { last_release?: string } };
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
        <a href="./sitemap.xml">sitemap</a> · <a href="./radar/">radar</a></p>
    </section>`;
      write(
        ['status'],
        page({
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
      const urls: string[] = [
        `${SITE}/`,
        `${SITE}/radar/`,
        `${SITE}/status/`,
      ];
      for (const collection of COLLECTIONS) urls.push(`${SITE}/${collection}/`);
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

export default defineConfig({
  plugins: [react(), serveRootData(), entryPageSsg(), alternativesSsg(), sitePagesSsg()],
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
