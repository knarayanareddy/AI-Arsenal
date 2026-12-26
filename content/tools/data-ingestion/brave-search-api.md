---
id: "brave-search-api"
name: "Brave Search API"
type: "tool"
job: ["web-scraping"]
description: "Independent web search API with an LLM Context endpoint and no dependency on Google or Bing"
url: "https://brave.com/search/api/"
cost_model: "usage-based"
pricing_detail: "Prepaid credits with no subscription: Search API $5 per 1,000 requests; the page lists free monthly credits and up to $20 in free calls per month."
tags: ["rag","security","cloud"]
maturity: "production"
stack: ["polyglot"]
free_tier: true
free_tier_limits: "Prepaid credits with no subscription; the product page lists $5 in free credits each month and up to $20 in free calls per month."
self_hostable: false
open_source: false
source_url: null
docs_url: "https://api-dashboard.search.brave.com/app/documentation"
github_url: null
alternatives: ["exa","tavily","linkup","octen"]
integrates_with: ["openai-agents-python","langchain-tool","litellm"]
added_date: "2026-12-25"
last_reviewed: "2026-12-25"
added_by: "repo-maintainer"
reviewed_by: null
verdict: "recommended"
verdict_rationale: "Strong independent-index option for agents that need simple per-request pricing and no reliance on Google or Bing; test coverage on niche queries."
status: "active"
phase: "data-ingestion"
audience: ["production","prototype"]
best_when: ["You want web search results from an independent index without a scraping layer or dependency on Google or Bing.","You need a simple prepaid per-request API with free monthly credits and an LLM Context endpoint for compact grounded results."]
avoid_when: ["Your queries depend on exact Google-style ranking or coverage, because Brave uses its own independent index and results will differ.","You need to interact with pages, log in or extract full application state, since this is a search API rather than browser automation."]
version_tracked: null
enrichment_status: "draft"
enrichment_notes: "Verified against brave.com/search/api and the independent Openbenchmarks web-search test (Brave Web Search F1 28.0; https://openbenchmarks.com/web-search/best-web-search-api-for-ai-agents-for-deep-research, 2026). Search API $5/1k requests; free credits up to $20 calls; independent index. No hands-on test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Brave Search API exposes Brave's independent web index to applications and AI agents. It includes a conventional Search API for web, news and image results and an LLM Context endpoint that returns ranked, extracted content in a compact form for model grounding. Pricing uses prepaid credits with no monthly subscription.

## Why It's in the Arsenal

Search vendors for AI are consolidating and several legacy APIs have restricted access. Brave operates its own index and serves results without falling back to Google or Bing, which gives teams an independent search dependency with straightforward per-request pricing.

## Key Features

- Independent web index with no Google or Bing fallback.
- Search API for web, news and image results.
- LLM Context API that returns compact extracted content for grounding.
- Prepaid credits with no subscription and free monthly credits.
- Published zero-data-retention and query privacy posture.

## Architecture / How It Works

Requests go to Brave's Search API with an API key and query parameters. Brave queries its own crawler-backed index and returns ranked results with snippets or, through LLM Context, extracted content sized for an LLM prompt. Credits are drawn from a prepaid balance and the dashboard tracks usage. Because there is no secondary fallback to another search engine, requests do not silently change providers when the long tail is hit.

## Getting Started

Create a Brave Search API account and key, then send a few queries to the Search API and the LLM Context endpoint to compare output shape and token size. Add source URLs from responses to your agent citations. Monitor credit usage in the dashboard and cache frequent queries if your agent repeats similar searches.

## Use Cases

- Grounding a chat assistant with web and news results from an independent index.
- Returning compact context passages to an agent instead of raw HTML.
- Reducing scraping work for simple fact-finding and current-events questions.

## Strengths

- Independent index removes direct dependence on Google or Bing terms and availability.
- Two endpoints cover both ranked results and compact LLM context.
- Simple prepaid pricing avoids subscription commitments.
- Explicit privacy and data-retention posture is available for review.

## Limitations / When NOT to Use

Results come from Brave's own index, so ranking and long-tail coverage differ from Google; teams with search-quality requirements should benchmark real queries. The API returns search results and extracted context, not a full browser or authenticated app automation. Per-request pricing adds up for agent loops that search repeatedly, so caching and call budgets are important. Brave publishes some comparative accuracy and cost claims on its page; those were not independently reproduced in this review, and enterprise terms still govern commercial use.

## Integration Patterns

- Use LLM Context for grounded answers and Search API when you need a list of links and snippets.
- Include returned URLs and titles in agent citations and verify sensitive facts against primary sources.
- Cache common queries and monitor credit burn per feature.
- Run a fixed query benchmark against Exa or Tavily before selecting a default provider.

## Resources

- [Brave Search API](https://brave.com/search/api/)
- [API documentation](https://api-dashboard.search.brave.com/app/documentation)
- [Brave Search](https://search.brave.com)

## Buzz & Reception


Openbenchmarks' 2026 comparison of web-search APIs for agents scored Brave Web Search at 28.0 F1, below several rivals on that benchmark; Brave's own page documents an independent index and $5 per 1,000 requests. Vendor comparison claims were not used as facts, and no hands-on test was run for this entry.

