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
          const dir = path.join(distDir, collection, id);
          fs.mkdirSync(dir, { recursive: true });
          fs.writeFileSync(path.join(dir, 'index.html'), html);
          count++;
        }
      }
      console.log(`[ssg] generated ${count} entry pages under dist/`);
    },
  };
}

export default defineConfig({
  plugins: [react(), serveRootData(), entryPageSsg()],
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
