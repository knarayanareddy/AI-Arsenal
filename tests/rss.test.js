import test from 'node:test';
import assert from 'node:assert/strict';
import { xmlEscape, buildRssFeed, collectFeedItems } from '../scripts/generate-rss.js';

test('xmlEscape neutralises markup-significant characters', () => {
  assert.equal(xmlEscape('A & B <c> "d"'), 'A &amp; B &lt;c&gt; &quot;d&quot;');
});

test('buildRssFeed renders a valid RSS 2.0 skeleton with self link', () => {
  const xml = buildRssFeed([], { lastBuildDate: new Date('2026-12-13T00:00:00Z') });
  assert.match(xml, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
  assert.match(xml, /<rss version="2\.0" xmlns:atom=/);
  assert.match(xml, /<atom:link href="https:\/\/knarayanareddy\.github\.io\/AI-Arsenal\/feed\.xml" rel="self"/);
  assert.match(xml, /<lastBuildDate>Sun, 13 Dec 2026 00:00:00 GMT<\/lastBuildDate>/);
  assert.ok(!xml.includes('<item>'));
});

test('items render with title, link, guid, RFC822 pubDate and escaped description', () => {
  const xml = buildRssFeed([
    {
      title: 'Tools & <friends>',
      link: 'https://example.com/x/',
      pubDate: '2026-12-01',
      description: '5 < 6 & "quoted"',
    },
  ]);
  assert.match(xml, /<title>Tools &amp; &lt;friends&gt;<\/title>/);
  assert.match(xml, /<guid isPermaLink="true">https:\/\/example\.com\/x\/<\/guid>/);
  assert.match(xml, /<pubDate>Tue, 01 Dec 2026 00:00:00 GMT<\/pubDate>/);
  assert.match(xml, /<description>5 &lt; 6 &amp; &quot;quoted&quot;<\/description>/);
});

test('collectFeedItems returns dated, deduped, newest-first items', () => {
  const items = collectFeedItems();
  assert.ok(items.length >= 3, `expected at least digest + trending + additions, got ${items.length}`);
  const links = items.map((i) => i.link);
  assert.equal(new Set(links).size, links.length, 'links must be unique');
  for (let i = 1; i < items.length; i++) {
    assert.ok(
      String(items[i - 1].pubDate) >= String(items[i].pubDate),
      `out of order: ${items[i - 1].pubDate} before ${items[i].pubDate}`
    );
  }
  // The monthly digest and the weekly snapshot are always in the feed.
  assert.ok(items.some((i) => i.source === 'digest'), 'digest item present');
  assert.ok(items.some((i) => i.source === 'trending'), 'trending snapshot present');
  // Every link is on the canonical site.
  for (const i of items) assert.ok(i.link.startsWith('https://knarayanareddy.github.io/AI-Arsenal/'), i.link);
});
