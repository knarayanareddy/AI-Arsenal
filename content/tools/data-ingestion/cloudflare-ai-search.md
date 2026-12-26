---
id: "cloudflare-ai-search"
name: "Cloudflare AI Search"
type: "tool"
job: ["vector-search","web-scraping"]
description: "Managed search and retrieval service that ingests websites and D1 data for AI agents and apps"
url: "https://developers.cloudflare.com/ai-search/"
cost_model: "freemium"
pricing_detail: "Included monthly: 5M ingestion tokens, 10 GB-month storage, 1,000 semantic and 1,000 full-text queries; overage $0.75/M tokens, $2/GB-month, $0.75/1k semantic, $0.10/1k full-text."
tags: ["rag","retrieval","edge"]
maturity: "production"
stack: ["typescript"]
free_tier: true
free_tier_limits: "Workers Free includes 100 AI Search instances and a 500-pages-per-day crawl limit; every account gets 5M ingestion tokens, 10 GB-month storage and 1,000 each of semantic and full-text queries monthly."
self_hostable: false
open_source: false
source_url: null
docs_url: "https://developers.cloudflare.com/ai-search/"
github_url: null
alternatives: ["meilisearch","elasticsearch","pinecone","qdrant"]
integrates_with: ["cloudflare-workers-ai","cloudflare-ai-gateway"]
added_date: "2026-12-25"
last_reviewed: "2026-12-25"
added_by: "repo-maintainer"
reviewed_by: null
verdict: "solid-choice"
verdict_rationale: "Convenient managed retrieval when content and apps already live on Cloudflare; page limits, billing and provider coupling make it a focused edge tool."
status: "active"
phase: "data-ingestion"
audience: ["production","prototype"]
best_when: ["You need to crawl a documentation site or index D1 data and expose semantic, full-text or hybrid search to a Workers-based assistant.","Your team wants managed ingestion, storage and query billing without running a vector database or search cluster."]
avoid_when: ["Your retrieval needs require a self-hosted vector database, custom ranking pipelines or data sources beyond the supported connectors, because AI Search is a Cloudflare-managed product.","You expect a large free crawl allowance, since Workers Free limits crawling to 500 pages per day and instances have their own limits."]
version_tracked: null
enrichment_status: "draft"
enrichment_notes: "Verified against developers.cloudflare.com/ai-search limits/pricing and independent hands-on tests by Flavio Copes (https://flaviocopes.com/cloudflare-search-for-agents, 2026-11-27). Billing began 2026-12-01; included 5M ingestion tokens, 10 GB-month storage, 1k semantic and 1k full-text queries. No indexing test here."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Cloudflare AI Search is a managed retrieval service for AI applications. It ingests content from website crawls and D1 databases, indexes it for semantic, full-text and hybrid search, and returns results to Workers or API clients. It sits inside Cloudflare's developer platform alongside Workers AI and AI Gateway.

## Why It's in the Arsenal

RAG prototypes often stall on crawler scheduling, chunk storage and vector index operations. AI Search packages those pieces for teams already deploying on Cloudflare, with search queries and ingestion billed through one account.

## Key Features

- Managed ingestion from website crawls and D1 data sources.
- Semantic, vector, hybrid and full-text query modes.
- Per-account AI Search instances with Workers Free and Paid limits.
- Usage-based pricing for ingestion tokens, storage and queries.
- Native fit with Cloudflare Workers, Workers AI and AI Gateway.

## Architecture / How It Works

A configured AI Search instance crawls allowed pages or reads D1 rows and converts them into indexed chunks with embeddings. Queries from a Worker or API are routed to semantic, full-text or hybrid retrieval and returned with source metadata. Cloudflare manages crawlers, storage and index updates. Billing counts ingestion tokens, stored GB-months and query counts, and each source has page or file limits that cap how much content can be indexed.

## Getting Started

Create an AI Search instance in the Cloudflare dashboard, connect a website or D1 source and wait for ingestion to complete. Query it from a Worker binding with a few representative questions and inspect the retrieved chunks. Review the included monthly usage and crawler limits before pointing it at a large site; billing started on 2026-12-01, so check current pricing on your account.

## Use Cases

- A documentation assistant on a Workers site that searches product pages and returns source links.
- An internal tool that indexes structured D1 records alongside static help content.
- Adding hybrid retrieval to an edge chat app without hosting a vector database.

## Strengths

- Removes crawler, chunking and index operations from the application team.
- Full-text and semantic modes can be combined without separate search infrastructure.
- Billing is transparently split into included monthly usage and published overage rates.
- Deployment is natural for applications already on Cloudflare Workers.

## Limitations / When NOT to Use

Teams give up control of the indexing lifecycle: Cloudflare schedules crawls, chooses chunking and embeddings, and owns the index, so a bad parse or stale page is fixed by changing source configuration rather than editing stored vectors. Query and data paths stay inside one cloud account, which is a hard constraint for regulated workloads. The unit economics turn on ingestion and query volume; above the included monthly amounts, token, storage and semantic-query charges accumulate, and the free Workers plan has a daily crawl ceiling that documentation sites hit quickly. The service is aimed at site and D1 content; teams that need graphs, joins across many stores, or fully local development need separate retrieval infrastructure.

## Integration Patterns

- Bind AI Search to a Worker that calls Workers AI or AI Gateway for the generation step, keeping retrieval and inference at the edge.
- Schedule recrawls for documentation and store source URLs in answers so users can verify results.
- Monitor ingestion token and semantic query usage per instance to catch overage early.
- Combine full-text search for exact identifiers with semantic search for natural-language queries.

## Resources

- [Cloudflare AI Search documentation](https://developers.cloudflare.com/ai-search/)
- [Limits and pricing](https://developers.cloudflare.com/ai-search/platform/limits-pricing)
- [Cloudflare Workers AI](https://developers.cloudflare.com/workers-ai/)

## Buzz & Reception


Flavio Copes ran live GET and QUERY tests against Cloudflare Search for Agents on 2026-11-27 and documented the Free-plan limits and quirks. Cloudflare's limits and pricing pages remain the official source for billing; this entry adds the third-party test and no hands-on indexing test was run here.

