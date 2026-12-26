---
id: searxng
name: SearXNG
type: tool
job:
  - web-scraping
description: Self-hosted privacy metasearch engine that queries up to 262 search services and exposes a JSON search API
url: https://searxng.org/
cost_model: open-source
pricing_detail: "AGPL-3.0 open-source software; self-hosting is free, and independent public instances set their own access rules."
tags:
  - data
  - retrieval
  - self-hosted
  - security
  - docker
maturity: production
stack:
  - python
free_tier: true
free_tier_limits: "Free to self-host under AGPL-3.0; no vendor usage limits, but public instances rate-limit or restrict API access."
self_hostable: true
open_source: true
source_url: https://github.com/searxng/searxng
docs_url: https://docs.searxng.org/
github_url: https://github.com/searxng/searxng
alternatives:
  - brave-search-api
  - tavily
  - exa
  - linkup
integrates_with:
  - open-webui
  - langchain-tool
  - llama-index
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: recommended
verdict_rationale: "Best route to a private, no-per-query-fee search endpoint; result quality and uptime depend on the upstream engines you enable and the host you run."
status: active
phase: data-ingestion
audience:
  - prototype
  - production
  - research
best_when:
  - "Your retrieval stack needs a search endpoint that keeps queries on infrastructure you control."
  - "You want to avoid per-query API fees and can operate a Docker service plus outbound network access to search engines."
avoid_when:
  - "You need a vendor-backed SLA and an independent web index; SearXNG aggregates upstream engines rather than crawling its own index."
  - "Your queries hit engines that block automated requests; public instances and upstream rate limits can make results intermittent."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against docs.searxng.org and the repo; independent API Serpent self-host test (https://apiserpent.com/blog/searxng-self-hosted-serp-api-tested) confirms the JSON API, rate-limit/CAPTCHA limits and Docker setup. No deployment here."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

SearXNG is a free metasearch engine that forwards a query to configured search services and aggregates the results. Its documentation states that it can draw on up to 262 search services, does not track or profile users, and can run over Tor. It is a Python application designed for self-hosting, with a web interface and a JSON search API that other tools can call.

## Why It's in the Arsenal

Paid search APIs meter every query, and agents often search in loops. A self-hosted SearXNG instance gives a team a local search endpoint with no per-query bill, which is attractive for research agents, RAG prototypes, and internal tools that must keep queries inside their network. It also complements hosted search providers in the catalog: use SearXNG where control matters, and a commercial index where result quality or an SLA matters more.

## Key Features

- Aggregates results from many search services through configurable engines.
- Web interface with search syntax, categories, and per-engine controls.
- JSON search API for programmatic use when JSON output is enabled in settings.
- Docker Compose and manual container deployment, plus install scripts and Ansible tooling.
- No user tracking or profiling; Tor-friendly operation and configurable engine lists.

## Architecture / How It Works

A query arrives at the SearXNG front end or `/search` API. SearXNG fans the request out to the engines enabled in `settings.yml`, normalises the returned results, and merges or ranks them for display. It stores little state; most of the work is concurrent outbound HTTP to search providers. The deployable unit is a web container, with Valkey/Redis used by the documented Compose stack for caching and coordination. Operators choose which engines are active, so result coverage and failure modes depend heavily on configuration.

## Getting Started

The docs provide a Docker Compose template from the repository's `container` directory:

```bash
mkdir searxng && cd searxng
curl -fsSL -O https://raw.githubusercontent.com/searxng/searxng/master/container/docker-compose.yml
curl -fsSL -O https://raw.githubusercontent.com/searxng/searxng/master/container/.env.example
cp .env.example .env
docker compose up -d
```

After the instance starts, enable JSON output in `settings.yml` if you need the API. The Search API documentation lists the `/search` parameters and response format.

## Use Cases

1. **Local research agent**: give an agent a private `/search` endpoint so web lookups do not consume a metered API quota.
2. **RAG prototype**: retrieve fresh result snippets from multiple engines before fetching selected pages with a scraper.
3. **Privacy-sensitive internal search**: run the service inside a private network where external search API calls would expose user queries.

## Strengths

- No per-query licence fee; the only cost is the host and network egress.
- The engine list is configurable, so operators can trade breadth for reliability or policy compliance.
- Container deployment is documented and uses standard images, making it reproducible on a developer laptop or a private cluster.

## Limitations / When NOT to Use

SearXNG does not operate its own web index; it depends on upstream search services, so results vary with which engines are enabled and can break when an engine changes markup or blocks automated requests. Public instances often limit or disable JSON API access, so production use means self-hosting and maintaining the deployment. Engine coverage may miss niche or authenticated sources, and result snippets are not a substitute for reading the page. Running it requires outbound network access and operational ownership of upgrades, settings, and rate limits.

## Integration Patterns

- Put SearXNG behind an internal HTTP adapter that caches frequent queries and applies a per-caller rate limit.
- Use the JSON API for agent tool calls, then fetch top result URLs through a separate scraper so search and extraction failures are handled independently.
- Keep engine configuration in version control and monitor per-engine error rates; disable broken engines rather than retrying them on every request.
- Add authentication at a reverse proxy; the open-source app is not intended to be exposed as an unauthenticated public API by default.

## Resources

- [SearXNG](https://searxng.org/)
- [Documentation](https://docs.searxng.org/)
- [Search API](https://docs.searxng.org/dev/search_api.html)
- [Docker installation](https://docs.searxng.org/admin/installation-docker.html)
- [GitHub repository](https://github.com/searxng/searxng)

## Buzz & Reception

The GitHub repository showed 40,850 stars and a last push on 2026-12-26 via ungh.cc on that date, and its licence is AGPL-3.0. The project docs describe the engine count and privacy properties. No independent comparison or deployment test was verified for this entry.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
