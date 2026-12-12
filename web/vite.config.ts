import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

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

export default defineConfig({
  plugins: [react(), serveRootData()],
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
