---
id: webxtract
name: Webxtract
type: tool
job:
  - web-scraping
  - structured-output
description: "99 KB MIT-licensed JavaScript model that extracts article title, authors, date, and body text or Markdown from raw HTML on CPU"
url: "https://webxtract.taekim.dev/"
cost_model: open-source
pricing_detail: "MIT open-source npm package; no hosted API or per-call fee."
tags:
  - data
  - edge
  - self-hosted
  - experimental
  - new-arrival
maturity: experimental
stack:
  - typescript
free_tier: true
free_tier_limits: "Open-source library with no imposed usage limit; input HTML up to 10 MiB; Python support is unreleased."
self_hostable: true
open_source: true
source_url: "https://github.com/taehnkim/webxtract"
docs_url: "https://github.com/taehnkim/webxtract#readme"
github_url: "https://github.com/taehnkim/webxtract"
alternatives:
  - trafilatura
  - firecrawl-tool
  - crawl4ai-tool
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Tiny, zero-dependency HTML extractor with published benchmarks and active releases, but still v0.0.7 and without an independent evaluation."
status: active
phase: data-ingestion
audience:
  - prototype
  - production
best_when:
  - "You already have raw HTML and need article metadata and body text or Markdown at low cost on CPU, in Node or the browser."
  - "You process many news or blog pages and want a 99 KB package with no browser, LLM key, or network fetch."
avoid_when:
  - "Your pages are JavaScript-rendered applications that need a browser or network fetch; Webxtract only consumes an HTML string."
  - "You need guaranteed article detection or stable rich Markdown on every layout; the model is v0.0.7 and rich extraction is marked experimental."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: webxtract.taekim.dev, GitHub README/LICENSE (MIT), release v0.0.7 (2026-12-24), ungh metadata (990 stars, created 2026-12-21), HN item 50994974. Benchmarks are project-reported; no independent run."
corresponding_project_entry: null
buzz_sources:
  - source: hackernews
    url: "https://news.ycombinator.com/item?id=50994974"
    date: "2026-12-21"
    description: "Show HN launch for Webxtract; 9 points and 2 comments on 2026-12-21."
---

## Overview

Webxtract is a small JavaScript library that reads raw HTML and returns an article record: title, authors, publication date, body text, and optionally Markdown or cleaned HTML. It uses a streaming HTML tokenizer and quantized decision trees rather than per-site rules, runs entirely on CPU, and ships with no runtime dependencies. The project appeared on Hacker News on 2026-12-21 and published v0.0.7 on 2026-12-24.

## Why It's in the Arsenal

Article extraction is a common first step in news, feed, and RAG pipelines, but many implementations either ship a large browser stack or send every page to an LLM. Webxtract occupies the lightweight end: pass HTML you already fetched, get a structured article or a non-article signal, and avoid network calls and model keys during extraction. It fits next to Trafilatura, Firecrawl's HTML extractor, and other scrapers in the data-ingestion phase.

## Key Features

- `extract(html, { url, formats })` with text, Markdown, and HTML output modes, plus optional YAML frontmatter for Markdown.
- Article metadata including `title`, `authors`, `publishedAt`, `isArticle`, site, language, and confidence scores.
- Rich fields such as images, embeds, code blocks, equations, charts, footnotes, and schema.org metadata when Markdown or HTML is requested.
- Batch extraction through `extractMany` and a separate Node worker pool for CPU parallelism.
- Node.js 20+ and browser bundles around 99 KB gzipped, with input HTML up to 10 MiB.

## Architecture / How It Works

The HTML is scanned once into text blocks such as headings, paragraphs, and links without building a browser DOM. For each candidate block, Webxtract measures position, length, tag context, and relationships to nearby blocks. Quantized decision trees then score blocks for title, authors, publication date, and article body; selected blocks are stitched into the returned record. Text-only extraction follows a faster path, while requesting Markdown or HTML turns on the richer experimental extraction path, which can select a different region of the page. The model is embedded in the package, so extraction needs neither a network fetch nor an external API key.

## Getting Started

Install the npm package and pass an HTML string:

```bash
npm install webxtract
```

```js
import { extract } from 'webxtract';

const article = await extract(html, { url });
console.log(article.title, article.authors, article.publishedAt);
console.log(article.isArticle, article.bodyText, article.bodyConfidence);
```

For Markdown, pass `{ formats: ['markdown'] }`; add `frontmatter: true` to include a YAML header. Python support is mentioned on the project site but is unreleased on the npm package.

## Use Cases

1. **Feed and archive ingestion**: turn fetched article HTML into title, author, date, and body records before storing or indexing.
2. **Retrieval preprocessing**: create clean Markdown chunks for a RAG corpus without paying an LLM for every page.
3. **Browser-side reader tools**: extract an article in a browser bundle where network calls to an extraction API are undesirable.

## Strengths

The package is small and has no runtime dependencies, so it can sit in a server worker, edge function, or browser bundle without a Chromium process. The `isArticle` flag and confidence scores give callers a way to route product pages away from article indexing. v0.0.7 also reports improvements on image and caption Markdown, YAML frontmatter, and product-page classification. The project publishes its extraction benchmarks and limitations, including the datasets used and the fact that they informed development.

## Limitations / When NOT to Use

Webxtract only reads HTML you supply; it does not fetch pages or execute JavaScript, so a crawler with browser rendering is still required for client-rendered sites. The version is v0.0.7, created on 2026-12-21, and rich Markdown/HTML extraction is explicitly experimental. In the project's own comparison, Webxtract and Firecrawl HTML were timed separately from other extractors, and the authors say small timing differences are inconclusive. The benchmarks are project-run, and no independent evaluation was found. Date extraction can turn a month-only value such as January 2012 into 2012-01-01 while preserving the raw text; callers that need exact dates should check `publishedAtRaw`. Output HTML and Markdown should be sanitized before rendering.

## Integration Patterns

- Pair Webxtract with a crawler such as Trafilatura's fetcher, Firecrawl, or your own HTTP client; keep fetching and extraction as separate stages.
- Check `isArticle` before indexing a page, and keep the raw HTML plus confidence scores so a later model can re-extract without re-fetching.
- Use the worker-pool batch API for offline archives, and the single-document API inside request handlers.
- Treat rich Markdown as a convenience layer: validate and sanitize links, images, and embedded HTML before showing output to users.

## Resources

- [Webxtract live demo and benchmarks](https://webxtract.taekim.dev/)
- [Webxtract GitHub repository](https://github.com/taehnkim/webxtract)
- [Webxtract v0.0.7 release](https://github.com/taehnkim/webxtract/releases/tag/v0.0.7)

## Buzz & Reception

The Show HN post on 2026-12-21 recorded 9 points and 2 comments. The repository had 990 stars on 2026-12-28 and published v0.0.7 on 2026-12-24. The benchmark numbers and latency figures are reported by the project on its own site; no independent benchmark or production case study was found.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
