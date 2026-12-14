import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { COLLECTIONS } from './src/collections';
import { entryPageSsg } from './ssg/entry-page.js';
import { alternativesSsg } from './ssg/alternatives.js';
import { sitePagesSsg } from './ssg/site-pages.js';
import { stackPageSsg } from './ssg/stack-page.js';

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
  const SLIM_FIELDS = [
    'body_html', 'body_text', 'headings', 'word_count', 'reading_time_minutes',
    // Fields no web/ component reads (audited) — they only bloat the list
    // payload (projects −18%, tools −10% vs. the previous slim set).
    'enrichment_notes', 'buzz_sources', 'upstream_dependencies', 'downstream_consumers',
    'section_path', 'corresponding_tool_entry', 'org_or_maintainer',
  ];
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

/**
 * Build-only Content-Security-Policy meta (review P1: "CSP meta").
 * Injected only for `vite build` so the dev server keeps its HMR
 * websocket (connect-src 'self' would block ws:// in dev). Entry pages
 * inherit the meta because the SSG shells are cut from dist/index.html;
 * sitePage()/alternatives templates carry the same meta via CSP_META.
 */
const CSP_CONTENT =
  "default-src 'self'; script-src 'self' 'unsafe-inline'; " +
  "style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; " +
  "font-src 'self' data:; connect-src 'self'; form-action 'self'; " +
  "base-uri 'self'; object-src 'none'; frame-src 'none'; manifest-src 'self'";
function cspBuildOnly() {
  return {
    name: 'csp-build-only',
    transformIndexHtml(html: string, ctx: { server?: unknown }) {
      if (ctx.server) return html; // dev: no CSP (HMR websocket needs ws:)
      const meta = `<meta http-equiv="Content-Security-Policy" content="${CSP_CONTENT}" />`;
      return html.replace('<head>', `<head>\n    ${meta}`);
    },
  };
}

export default defineConfig({
  plugins: [react(), cspBuildOnly(), serveRootData(), entryPageSsg({ collections: COLLECTIONS }), alternativesSsg({ collections: COLLECTIONS }), stackPageSsg({ collections: COLLECTIONS }), sitePagesSsg({ collections: COLLECTIONS })],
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
      allow: [here, rootDataDir, path.resolve(here, '../schemas')],
    },
  },
});
