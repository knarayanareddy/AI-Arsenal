---
id: vane
name: Vane
version_tracked: null
artifact_type: platform
category: rag
subcategory: platforms
description: "Self-hosted AI answering engine that combines SearxNG web search, cited answers, local or hosted LLMs and document uploads"
github_url: "https://github.com/ItzCrazyKns/Vane"
license: MIT
primary_language: TypeScript
org_or_maintainer: ItzCrazyKns
tags: [rag, retrieval, local, self-hosted]
maturity: beta
cost_model: open-source
github_stars: 38705
github_stars_last_30d: 29
trending_score: 32
last_commit: "2026-12-01"
docs_url: "https://github.com/ItzCrazyKns/Vane/tree/master/docs"
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain: [language]
relation_to_stack: [deploy-as-is, fork-and-adapt]
health_signals: [community-driven, actively-maintained]
ecosystem_role:
  - "Privacy-focused answer engine that orchestrates SearxNG and LLM providers over cited web and document sources"
best_for:
  - "You want a self-hosted answer engine that keeps searches private through SearxNG while using local or hosted models"
  - "You need cited answers across web, discussion and academic sources with selectable speed, balanced and quality modes"
  - "You want to upload PDFs, text files or images and ask questions over them alongside web search"
avoid_if:
  - "You need an enterprise RAG platform with access control, connectors and audit features; Vane is a self-hosted answering interface"
  - "You cannot run SearxNG, a Next.js application and an LLM provider alongside each other"
  - "You require a stable long-term API or vendor support; the project is community maintained and renamed from Perplexica"
upstream_dependencies: []
downstream_consumers: []
alternatives: [open-webui]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26 against official README/docs and independent Fireplexity test (https://fireplexity.org/vane-review), confirming self-hosted cited search, former Perplexica name, and a broken default search fixed by one config line. Repo metadata: 38,676 stars, MIT, push 2026-12-01.'
added_date: "2026-12-26"
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Vane is a privacy-focused AI answering engine that runs on your own hardware. It combines web and document sources with local models through Ollama or hosted providers such as OpenAI, Anthropic Claude, Google Gemini and Groq, and returns answers with cited sources. The project was formerly named Perplexica; the canonical repository is now ItzCrazyKns/Vane.

## Why it's in the Arsenal

Vane is a widely adopted example of the self-hosted answer-engine pattern: metasearch through SearxNG, retrieval over selected sources and an LLM synthesis layer with citations. It shows how a small team can assemble web research without sending queries to a single search monopoly or requiring a proprietary assistant. It also sits at the boundary between RAG applications and personal AI search tools, which makes it useful for comparisons with Morphic and Open WebUI.

## Architecture

The application is a TypeScript/Next.js stack with a Docker image and Railway template. SearxNG supplies metasearch across multiple engines, keeping the user's identity out of the upstream search requests. Users choose Speed, Balanced or Quality mode depending on how much retrieval and reasoning work to spend, and can restrict results to the web, discussions or academic sources. The README also lists image and video search, domain-scoped search, smart query suggestions and Discover content.

Model access is provider-agnostic: Ollama handles local models, while cloud providers are configured with their own keys. File uploads add local documents and images to the question context, and widgets render quick lookups such as weather, calculations or stock prices when relevant. Architecture notes live under `docs/architecture` in the repository. The README marks Tavily and Exa search integrations as coming soon, so today SearxNG is the documented web-search backend.

## Ecosystem Position

Vane competes with Open WebUI and general answer engines such as Morphic and Scira. Compared with Open WebUI, which is a broader local chat and workspace interface, Vane is specifically an answer engine built around search modes and SearxNG-backed retrieval. Compared with Scira, which offers many specialised search modes and tools largely through hosted APIs, Vane emphasizes self-hosting and privacy through local metasearch and local models. Compared with Morphic, Vane has fewer generative-UI components but a stronger privacy-first search posture. It is not an enterprise RAG platform or a coding agent.

## Getting Started

The README provides a Docker image and a Railway deployment template. For a local deployment, run the container or build from source, configure at least one model provider (for example an Ollama endpoint or a hosted API key), and connect a SearxNG instance for web search. Check the architecture docs and the application settings for provider and search-source configuration.

```bash
docker run -d -p 3000:3000 --name vane itzcrazykns1337/vane
# Configure an LLM provider and SearxNG endpoint in the app settings.
```

## Key Use Cases

1. **Private web research**: search the web through SearxNG and produce a cited answer with a local or hosted model.
2. **Document questions**: upload PDFs, text files or images and ask grounded follow-up questions alongside web results.
3. **Focused domain search**: restrict retrieval to specific sites when researching documentation or a known corpus.

## Strengths

- SearxNG-based metasearch and local-model support give users a privacy-preserving path for everyday research.
- Three search modes and source filters let users trade speed against depth without changing applications.
- File upload, image search and widgets cover questions beyond plain web results.
- MIT-licensed, self-hostable and widely adopted in the self-hosting community.

## Limitations

- Web search depends on SearxNG and upstream engines; result quality and rate limits can change independently of Vane.
- The project is community maintained and has no vendor SLA; the rename from Perplexica may leave stale tutorials and package references.
- Hosted providers receive queries and uploaded content unless a local model is used, so privacy depends on provider choice.
- The README says Tavily and Exa support is coming soon; teams that need those search backends must wait or use another tool.
- No independent retrieval or answer-quality benchmark was verified for this entry.

## Relation to the Arsenal

Vane belongs in data-and-retrieval near Open WebUI, Morphic and Scira. It is a self-hosted answer engine rather than a full enterprise RAG platform. Pair it with SearxNG, embedding and local inference tools from the tools catalog, and compare it with document-focused RAG systems when the main need is public web research rather than private corpora.

## Resources

- [GitHub repository](https://github.com/ItzCrazyKns/Vane)
- [Architecture documentation](https://github.com/ItzCrazyKns/Vane/tree/master/docs/architecture/README.md)
- [License](https://github.com/ItzCrazyKns/Vane/blob/master/LICENSE)
