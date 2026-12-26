---
id: "octen"
name: "Octen"
type: "tool"
job: ["web-scraping"]
description: "AI search API offering web, image and video search with optional full-content extraction"
url: "https://octen.ai"
cost_model: "freemium"
pricing_detail: "Free $5 balance and 10 QPS (20 with credits); Standard $20/mo; web or broad search $1 per 1K calls, image $2/1K, video $5/1K; full content $0.50 per 1K results."
tags: ["rag","agents","cloud","retrieval"]
maturity: "production"
stack: ["polyglot"]
free_tier: true
free_tier_limits: "New accounts get $5 free balance and 10 QPS (20 after adding credits); Standard plan is $20/mo with unlimited web search and 1,000 image searches/mo."
self_hostable: false
open_source: false
source_url: null
docs_url: "https://docs.octen.ai"
github_url: null
alternatives: ["exa","tavily","brave-search-api","firecrawl-tool"]
integrates_with: ["openai-agents-python","langchain-tool"]
added_date: "2026-12-25"
last_reviewed: "2026-12-25"
added_by: "repo-maintainer"
reviewed_by: null
verdict: "solid-choice"
verdict_rationale: "Broad search endpoints at low per-call prices, but request queuing on subscription tiers and a newer vendor make it a secondary provider to benchmark."
status: "active"
phase: "data-ingestion"
audience: ["prototype","production"]
best_when: ["You want a low-cost search API that includes web, image and video search plus full-content retrieval behind one key.","Your app can tolerate occasional queuing on unlimited search plans and you want a small free balance to benchmark result quality."]
avoid_when: ["You need guaranteed throughput without queueing at peak times, because the unlimited Search Plans explicitly say requests may queue; QPS plans start at much higher prices.","You require self-hosting or an independently audited index, since Octen is a hosted proprietary search provider."]
version_tracked: null
enrichment_status: "draft"
enrichment_notes: "Verified against docs.octen.ai/pricing and independent Artificial Analysis Search Index (Octen premier 86; https://artificialanalysis.ai/agents/search-api/octen, checked 2026-12-25). Free $5/10 QPS; Standard $20/mo; Plus $100/mo; Premier leads index but costs more. No hands-on query benchmark."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Octen is a hosted search API built for AI agents. It offers Web Search, Broad Search, image and video search, a Pulse Search mode and optional full-content extraction. New accounts start with a small free balance, while paid plans combine monthly search subscriptions with pay-as-you-go API rates.

## Why It's in the Arsenal

Agents often need several search modes and recent page content, not only a list of links. Octen exposes those modes with published per-1,000-call pricing, giving teams a second source to compare against Exa, Tavily or other search APIs.

## Key Features

- Web, Broad, Pulse, image and video search endpoints.
- Optional full-content results billed per 1,000 results.
- Free account balance and a $20/month Standard search plan.
- Add-on image search and higher-throughput QPS plans.
- Simple per-call API pricing for volume beyond plan quotas.

## Architecture / How It Works

Client requests hit Octen's search API and are routed to its web index and query pipeline. Each call returns ranked results and metadata; when full content is requested, Octen fetches and returns page text for additional per-result fees. Search Plans bundle unlimited web search with quotas for image search, but requests may wait in a queue during busy periods. QPS plans and API pricing provide dedicated throughput and pay-as-you-go billing.

## Getting Started

Sign up to receive the free balance, generate an API key and compare a dozen representative queries against your current search provider. Enable full content on only the calls that need page text. For production, choose between a search subscription and pay-as-you-go based on query shape, and add retry with backoff for queue responses.

## Use Cases

- Giving a research agent ranked web and news results with optional page text.
- A media assistant that needs image or video search alongside text queries.
- A low-volume prototype that wants to test search quality using the free balance.

## Strengths

- Multiple search modalities in one API reduce vendor count.
- Published per-call pricing is easy to model for low and medium volumes.
- Free balance and $20/month plan make initial testing inexpensive.
- Full-content option avoids a separate scraping step for simple pages.

## Limitations / When NOT to Use

The unlimited Search Plans state that requests may queue at busy times and unserved requests are not charged, so latency-sensitive products need QPS plans or retries. QPS plans are dramatically more expensive than search subscriptions. Full content and extra image searches bill separately, and full content is only free for the first result per search. Octen is a newer hosted provider with no self-hosted option, and result quality or index coverage should be benchmarked against your own query set.

## Integration Patterns

- Start with standard search endpoints and enable full content only when the agent actually reads the page.
- Add retry with jitter for queued responses and monitor time-to-first-result per query type.
- Compare a fixed question set across Octen and your primary search provider before routing traffic by task.
- Keep source URLs and timestamps in agent output for citation and fresh-result checks.

## Resources

- [Octen pricing](https://docs.octen.ai/overview/pricing)
- [Octen documentation](https://docs.octen.ai)
- [Octen home](https://octen.ai)

## Buzz & Reception


Artificial Analysis' Search Index ranked Octen Premier first with a score of 86 in its latest snapshot, with Octen Fast scoring 82 at much lower cost. Octen's pricing and docs remain the official source; no hands-on query benchmark was run for this entry.

