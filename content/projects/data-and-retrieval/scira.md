---
id: scira
name: Scira
version_tracked: null
artifact_type: platform
category: rag
subcategory: platforms
description: "Agentic research and answer engine that plans, retrieves and cites sources across 17 search modes and 28 tools"
github_url: "https://github.com/zaidmukaddam/scira"
license: AGPL-3.0
primary_language: TypeScript
org_or_maintainer: zaidmukaddam
tags: [agents, rag, retrieval, research, streaming]
maturity: beta
cost_model: open-source
github_stars: 11995
github_stars_last_30d: 1
trending_score: 30
last_commit: "2026-08-12"
docs_url: null
demo_url: "https://scira.ai"
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [language, reasoning]
relation_to_stack: [deploy-as-is, fork-and-adapt]
health_signals: [community-driven, actively-maintained]
ecosystem_role:
  - "Agentic answer engine that routes questions across specialised search modes, tools and model providers"
best_for:
  - "You want an agentic research interface that selects among specialised modes such as web, academic, GitHub, Reddit, stocks or code"
  - "You want cited answers, parallel multi-query search and an extreme deep-research mode with planning and code execution"
  - "You can self-host a Next.js application and supply the third-party search and model API keys it orchestrates"
avoid_if:
  - "You need a permissively licensed closed-source-friendly product; Scira is AGPL-3.0 and network use has copyleft obligations"
  - "You cannot manage many provider API keys, rate limits and billing relationships"
  - "You need an enterprise RAG platform with connector governance and support; Scira is a research answer interface"
upstream_dependencies: []
downstream_consumers: []
alternatives: [open-webui]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26 against official README/site and DeepQA hosted run (https://deepqa.app/r/external/scira.ai/runs/1), which passed 11 of 12 UI/search checks and blocked model-selector login tests. Repo metadata: 11,994 stars, AGPL-3.0, push 2026-08-12; tool counts from README.'
added_date: "2026-12-26"
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Scira is an agentic research and answer engine that plans retrieval, calls external APIs and cites sources. The README organizes the product around 17 search modes and 28 tools, covering web search, chat, academic papers, GitHub, Reddit, YouTube, stocks, crypto, prediction markets, code and deep research. It is available as a hosted service at scira.ai and as an AGPL-3.0 self-hosted Next.js application.

## Why it's in the Arsenal

Scira is a broad example of routing a user question to the right retrieval sources and tools instead of treating all queries as one web search. Its mode taxonomy maps directly to common research jobs, and its extreme-search path adds multi-step planning and code execution. It is useful for comparing tool-heavy answer engines with simpler RAG interfaces and for understanding the provider orchestration behind them.

## Architecture

According to the README, Scira uses the Vercel AI SDK for model integration and streaming, Exa for web search and content retrieval, and Upstash for serverless Redis and rate limiting. The request path begins with a question, uploaded PDF, pasted URL or selected mode; the engine plans a retrieval strategy, runs parallel multi-query searches with deduplication, and generates a grounded answer with inline citations. An extreme search mode uses an LLM-driven research agent with multi-step planning, code execution and R2 artifact storage.

The mode list includes Web, Chat, X, Stocks, Code, Academic, Extreme, Reddit, GitHub, Crypto, Prediction, YouTube and Spotify, plus Pro modes for connectors, memory, voice and XQL. The tool inventory groups search and retrieval tools (web, extreme, academic, Reddit, X, YouTube, GitHub, Spotify, URL retrieval), financial and market data tools (stock charts, currency conversion, crypto lookups) and other utilities. The README also lists Lookouts for scheduled recurring research agents that email updates, and a Pro tier in addition to the self-hosted open-source app. The repository provides Docker Compose setup and environment configuration for the many providers.

## Ecosystem Position

Scira competes with Vane, Morphic and Open WebUI, and overlaps with research agents. Compared with Vane, Scira has many more specialised modes and uses a wider set of third-party APIs, while Vane emphasizes SearxNG privacy and local models. Compared with Morphic, Scira is a larger application with a mode taxonomy and scheduled Lookouts; Morphic focuses on generative-UI answer presentation and pluggable search providers. Compared with a general agent framework, Scira ships a finished research UX and provider integrations rather than orchestration primitives. It is not an enterprise knowledge platform and its Pro features sit outside the self-hosted core.

## Getting Started

Try the hosted service at scira.ai to evaluate modes before self-hosting. For local deployment, the README provides Docker Compose and environment setup; expect to configure a model provider plus search and tool providers such as Exa, Firecrawl, Parallel or Tavily depending on enabled modes. Review the AGPL-3.0 obligations before modifying and exposing the application as a network service.

```bash
git clone https://github.com/zaidmukaddam/scira.git
cd scira
# Fill in provider keys and configuration, then:
docker compose up
```

## Key Use Cases

1. **Multi-source research**: run one question through web, academic, GitHub and Reddit modes and compare cited findings.
2. **Deep research**: use Extreme mode to plan a multi-step investigation and execute code during retrieval.
3. **Scheduled monitoring**: configure a Lookout to run recurring research on a topic and email updates.

## Strengths

- Specialised modes and a broad tool catalog route questions to more relevant sources than a single web search.
- Parallel multi-query search with deduplication and inline citations supports source checking.
- Scheduled Lookouts and extreme deep-research mode extend it beyond a one-shot answer box.
- Self-hostable with Docker Compose and an active hosted service for evaluation.

## Limitations

- Many third-party API keys, rate limits and costs are required; a self-hosted deployment can be fragile if one provider changes terms or schema.
- AGPL-3.0 imposes network-use source disclosure obligations; teams must review this with legal counsel before offering a modified service.
- The repository's latest push was 2026-08-12, so maintenance is less recent than several peers checked on 2026-12-26.
- Breadth across 17 modes increases the test surface; mode-specific outputs are not validated by a single independent benchmark.
- The README distinguishes Pro features such as connectors, memory and voice; do not assume every hosted capability is in the open-source build.

## Relation to the Arsenal

Scira belongs in data-and-retrieval near Vane, Morphic and Open WebUI. It is a tool-heavy answer engine rather than a reusable retrieval framework. Pair it with search APIs and observability entries when tracking provider usage, and with evaluation entries when measuring citation quality across modes.

## Resources

- [Hosted demo](https://scira.ai)
- [GitHub repository](https://github.com/zaidmukaddam/scira)
- [License](https://github.com/zaidmukaddam/scira/blob/main/LICENSE)
