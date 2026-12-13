// web/ssg/entry-page — extracted from vite.config.ts so the generation logic is
// importable by node --test (plain ESM, no TypeScript). The vite config wires
// these factories into closeBundle exactly as before.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, SSG_ARTICLE_CSS, SITE_PAGE_CSS, escapeHtml } from './shared.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const webRoot = path.resolve(here, '..');

export function entryPageSsg({ collections, distDir = path.resolve(webRoot, 'dist') }) {


  return {
    name: 'entry-page-ssg',
    closeBundle() {
      // distDir comes from the factory param (injectable for tests).
      const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
      let count = 0;
      for (const collection of collections) {
        const dataFile = path.join(distDir, 'data', `${collection}.json`);
        if (!fs.existsSync(dataFile)) {
          console.warn(`[ssg] missing data file for collection "${collection}"`);
          continue;
        }
        const json = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
        const items = Array.isArray(json)
          ? json
          : json.items || [];
        for (const item of items) {
          const id = item.id;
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
      for (const collection of collections) {
        const dataFile = path.join(distDir, 'data', `${collection}.json`);
        if (!fs.existsSync(dataFile)) continue;
        const json = JSON.parse(fs.readFileSync(dataFile, 'utf8'));
        const items = Array.isArray(json)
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
