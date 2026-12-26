#!/usr/bin/env node
/**
 * RSS feed for the catalogue → `web/public/feed.xml` (copied verbatim into
 * dist by vite, linked from index.html as rel=alternate).
 *
 * Feed items, newest first (cap 20):
 *   1. Monthly digest entries (content/digests, published_date)
 *   2. The latest "This Week" trending snapshot (as_of)
 *   3. Catalogue additions from the last 30 days (added_date, cap 12)
 *   4. Released CHANGELOG versions (## [x.y.z] - date, cap 3; none until
 *      the first tag is cut)
 *
 * Usage: node scripts/generate-rss.js [--out <path>]
 */
import fs from 'node:fs';
import path from 'node:path';
import { COLLECTION_BY_TYPE } from './utils/collections.js';

const SITE = 'https://knarayanareddy.github.io/AI-Arsenal';
const DAY = 86_400_000;

export const xmlEscape = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const readJson = (name) => {
  const f = path.join('data', name);
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
};

const itemsOf = (json) => (Array.isArray(json) ? json : json?.items) || [];

/** Collect feed entries from the generated data layer. Pure-ish (reads data/). */
export function collectFeedItems(now = Date.now()) {
  const items = [];
  const seen = new Set();
  const push = (entry) => {
    if (!entry?.link || seen.has(entry.link)) return;
    seen.add(entry.link);
    items.push(entry);
  };

  // 1. Monthly digests.
  for (const d of itemsOf(readJson('digests.json'))) {
    const collection = COLLECTION_BY_TYPE.get('digest')?.key ?? 'digests';
    push({
      title: d.title || `Digest ${d.id}`,
      link: `${SITE}/${collection}/${encodeURIComponent(d.id)}/`,
      pubDate: d.published_date,
      description: d.summary,
      source: 'digest',
    });
  }

  // 2. Latest weekly trending snapshot.
  const weekly = itemsOf(readJson('trending.json'))
    .filter((t) => t.kind === 'weekly-snapshot')
    .sort((a, b) => String(b.as_of).localeCompare(String(a.as_of)))[0];
  if (weekly) {
    const collection = COLLECTION_BY_TYPE.get('trend')?.key ?? 'trending';
    push({
      title: weekly.title || 'This Week in AI Arsenal',
      link: `${SITE}/${collection}/${encodeURIComponent(weekly.id)}/`,
      pubDate: weekly.as_of,
      description: weekly.summary || 'Weekly trending snapshot from the catalogue.',
      source: 'trending',
    });
  }

  // 3. Recent catalogue additions across every collection.
  const cutoff = new Date(now - 30 * DAY).toISOString().slice(0, 10);
  const recent = [];
  for (const file of fs.readdirSync('data')) {
    if (!file.endsWith('.json') || file === 'stats.json') continue;
    for (const item of itemsOf(readJson(file))) {
      if (!item?.id || !item.added_date || item.added_date < cutoff) continue;
      const collection = item.entry_type
        ? COLLECTION_BY_TYPE.get(item.entry_type)?.key
        : file.replace(/\.json$/, '');
      if (!collection) continue;
      recent.push({
        title: item.name || item.title || item.id,
        link: `${SITE}/${collection}/${encodeURIComponent(item.id)}/`,
        pubDate: item.added_date,
        description: item.summary || item.description || '',
        source: 'new',
      });
    }
  }
  recent
    .sort((a, b) => String(b.pubDate).localeCompare(String(a.pubDate)))
    .slice(0, 12)
    .forEach(push);

  // 4. Released versions from CHANGELOG.md (Keep-a-Changelog headings).
  if (fs.existsSync('CHANGELOG.md')) {
    const changelog = fs.readFileSync('CHANGELOG.md', 'utf8');
    const releases = [...changelog.matchAll(/^## \[?([^\]\s]+)\]? - (\d{4}-\d{2}-\d{2})$/gm)]
      .slice(0, 3)
      .map((m) => ({
        title: `Release ${m[1]}`,
        link: `${SITE}/`,
        pubDate: m[2],
        description: `AI Arsenal release ${m[1]}.`,
        source: 'release',
      }));
    releases.forEach(push);
  }

  return items.sort((a, b) => String(b.pubDate).localeCompare(String(a.pubDate))).slice(0, 20);
}

/** Render the RSS 2.0 document. */
export function buildRssFeed(items, { site = SITE, lastBuildDate = new Date() } = {}) {
  const feedUrl = `${site}/feed.xml`;
  const itemsXml = items
    .map((item) => {
      const pubDate = new Date(`${item.pubDate}T00:00:00Z`).toUTCString();
      return `    <item>
      <title>${xmlEscape(item.title)}</title>
      <link>${xmlEscape(item.link)}</link>
      <guid isPermaLink="true">${xmlEscape(item.link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${xmlEscape(item.description)}</description>
    </item>`;
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>AI Arsenal</title>
    <link>${xmlEscape(site)}</link>
    <description>Curated AI tools, projects, papers and architectures — new entries, digests and weekly trends.</description>
    <language>en</language>
    <lastBuildDate>${new Date(lastBuildDate).toUTCString()}</lastBuildDate>
    <atom:link href="${xmlEscape(feedUrl)}" rel="self" type="application/rss+xml"/>
${itemsXml}
  </channel>
</rss>
`;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
if (isMain) {
  const outIdx = process.argv.indexOf('--out');
  const out = outIdx > -1 ? process.argv[outIdx + 1] : path.join('web', 'public', 'feed.xml');
  // `--now` pins the 30-day "recent additions" window and lastBuildDate, so
  // the freshness check can regenerate the feed as of its last build date.
  const nowIdx = process.argv.indexOf('--now');
  const nowArg = nowIdx > -1 ? process.argv[nowIdx + 1] : process.env.GENERATE_RSS_NOW;
  const parsedNow = nowArg ? new Date(nowArg) : new Date();
  const now = Number.isNaN(parsedNow.getTime()) ? new Date() : parsedNow;
  const items = collectFeedItems(now.getTime());
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, buildRssFeed(items, { lastBuildDate: now }));
  console.log(`[rss] wrote ${out} (${items.length} items)`);
}
