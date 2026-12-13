#!/usr/bin/env node
/**
 * Adoption signals from package registries (review roadmap: "Adoption
 * signals (PyPI/npm downloads)").
 *
 * Neither registry publishes download counts through its public API, so the
 * honest, fetchable signals are: which package an entry ships as, its
 * current version, and when that version was last released. Package names
 * are discovered from install commands in each entry's own code blocks
 * (first `pip install` / `npm install` target), then resolved against
 * pypi.org and registry.npmjs.org.
 *
 * Output: data/package-stats.json (committed; refreshed by the weekly
 * workflow). Failures are per-package and non-fatal — the file records what
 * could be verified, never guesses.
 *
 * Usage: node scripts/generate-package-stats.js [--dry-run]
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');

const SKIP = new Set([
  '.', '..', 'package.json', 'express-generator', 'create-react-app',
  'create-next-app', 'npm', 'yarn', 'pnpm', 'npx',
]);

/**
 * Extract install-command package targets from an entry's code blocks, then
 * keep only candidates whose normalized form is contained in (or contains)
 * the entry's own id/name. That filter drops dependency installs
 * (`pip install datasets` inside a `frames` entry) and files
 * (`requirements.txt`) while keeping renames (`alpacaeval` -> `alpaca-eval`,
 * `continue` -> `@continuedev/cli`). Returns { pypi?, npm? }.
 */
export function extractPackages(markdown, { id = '', name = '' } = {}) {
  const blocks = [...markdown.matchAll(/```[\s\S]*?```/g)].map((m) => m[0]);
  const scan = blocks.length ? blocks.join('\n') : markdown;

  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const keys = [id, name].map(norm).filter(Boolean);

  const matches = (cand) => {
    const n = norm(cand);
    if (!n) return false;
    return keys.some((k) => k.includes(n) || n.includes(k));
  };

  const pipCandidates = [];
  const pipRe = /(?:pip3?|uv pip|python -m pip)\s+install\s+((?:-[a-zA-Z][\w-]*\s+)*)([A-Za-z0-9][A-Za-z0-9._-]*)/g;
  let m;
  while ((m = pipRe.exec(scan))) {
    const pkg = m[2];
    if (SKIP.has(pkg) || pkg.includes('://') || /\.(txt|toml|cfg|in|py|yml|yaml)$/.test(pkg)) continue;
    pipCandidates.push(pkg);
  }

  const npmCandidates = [];
  const npmRe = /npm\s+(?:install|i|add)\s+((?:-[a-zA-Z][\w-]*\s+)*)([^\s`'"]+)/g;
  while ((m = npmRe.exec(scan))) {
    const pkg = m[2].replace(/[),.;]+$/, '');
    if (pkg.startsWith('-')) continue;
    if (!/^(?:@[A-Za-z0-9][\w.-]*\/)?[A-Za-z0-9][\w.-]*$/.test(pkg)) continue;
    if (SKIP.has(pkg) || pkg.includes('://') || pkg === 'package.json') continue;
    npmCandidates.push(pkg);
  }

  const out = {};
  const pypi = pipCandidates.find(matches);
  if (pypi) out.pypi = pypi;
  const npm = npmCandidates.find(matches);
  if (npm) out.npm = npm;
  return out;
}

async function fetchJson(url, timeoutMs = 10000) {
  const res = await fetch(url, {
    headers: { 'user-agent': 'AI-Arsenal-package-stats (+https://github.com/knarayanareddy/AI-Arsenal)' },
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (res.status === 404) return { notFound: true };
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return { data: await res.json() };
}

async function pypiInfo(pkg) {
  const variants = [...new Set([pkg, pkg.toLowerCase(), pkg.toLowerCase().replace(/_/g, '-')])];
  for (const v of variants) {
    try {
      const r = await fetchJson(`https://pypi.org/pypi/${encodeURIComponent(v)}/json`);
      if (r.notFound) continue;
      const info = r.data.info || {};
      const version = info.version;
      const releases = (r.data.releases || {})[version] || [];
      let last = releases.length ? releases[releases.length - 1].upload_time : null;
      if (!last) {
        // fall back: newest upload_time anywhere
        for (const arr of Object.values(r.data.releases || {})) {
          for (const f of arr) {
            if (f.upload_time && (!last || f.upload_time > last)) last = f.upload_time;
          }
        }
      }
      return { name: info.name || v, version, last_release: last ? last.slice(0, 10) : null };
    } catch {
      /* try next variant */
    }
  }
  return null;
}

async function npmInfo(pkg) {
  try {
    const url = pkg.startsWith('@')
      ? `https://registry.npmjs.org/${pkg.replaceAll('/', '%2f')}`
      : `https://registry.npmjs.org/${encodeURIComponent(pkg)}`;
    const r = await fetchJson(url);
    if (r.notFound) return null;
    const latest = (r.data['dist-tags'] || {}).latest;
    if (!latest) return null;
    const t = (r.data.time || {})[latest];
    return { name: pkg, version: latest, last_release: t ? t.slice(0, 10) : null };
  } catch {
    return null;
  }
}

async function pool(items, concurrency, worker) {
  const results = new Array(items.length);
  let i = 0;
  async function run() {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await worker(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, () => run()));
  return results;
}

async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const contentDir = path.join(root, 'content');
  const files = [];
  const { readdirSync } = await import('node:fs');
  const walkSync = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walkSync(p);
      else if (e.name.endsWith('.md') && !e.name.startsWith('_')) files.push(p);
    }
  };
  walkSync(contentDir);

  const discovered = [];
  for (const file of files) {
    const raw = await fs.readFile(file, 'utf8');
    const fm = raw.startsWith('---') ? raw.split('---')[1] : '';
    const idMatch = fm.match(/^id:\s*([A-Za-z0-9._-]+)/m);
    if (!idMatch) continue;
    const nameMatch = fm.match(/^name:\s*"?([^"\n]+)"?/m);
    const pkgs = extractPackages(raw, {
      id: idMatch[1],
      name: nameMatch ? nameMatch[1].trim() : '',
    });
    if (pkgs.pypi || pkgs.npm) discovered.push({ id: idMatch[1], file: path.relative(root, file), ...pkgs });
  }

  console.log(`package-stats: scanned ${files.length} entries, ${discovered.length} with install commands`);
  if (dryRun) {
    for (const d of discovered.slice(0, 20)) console.log('  ', d.id, d.pypi || '', d.npm || '');
    console.log(`  … ${discovered.length} total (dry run, no network)`);
    return;
  }

  const packages = {};
  let ok = 0;
  let miss = 0;
  await pool(discovered, 8, async (d) => {
    const rec = {};
    if (d.pypi) {
      const info = await pypiInfo(d.pypi);
      if (info) rec.pypi = info;
    }
    if (d.npm) {
      const info = await npmInfo(d.npm);
      if (info) rec.npm = info;
    }
    if (rec.pypi || rec.npm) {
      packages[d.id] = rec;
      ok++;
    } else if (d.pypi || d.npm) {
      miss++;
    }
  });

  const out = {
    generated_at: new Date().toISOString(),
    source: 'pypi.org/pypi/{name}/json + registry.npmjs.org/{name} (versions and release dates; neither registry publishes download counts)',
    scanned_entries: files.length,
    discovered: discovered.length,
    resolved: ok,
    unresolved: miss,
    packages,
  };
  const outFile = path.join(root, 'data', 'package-stats.json');
  await fs.writeFile(outFile, `${JSON.stringify(out, null, 2)}\n`);
  console.log(
    `package-stats: resolved ${ok} entries (${miss} install commands found no package), wrote data/package-stats.json`
  );
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  main().catch((err) => {
    console.error('generate-package-stats failed:', err);
    process.exit(1);
  });
}
