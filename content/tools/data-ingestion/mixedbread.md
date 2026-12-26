---
id: mixedbread
name: Mixedbread
type: tool
job:
  - vector-search
  - memory-management
description: Managed retrieval stack that indexes files and serves evidence to agents through search, grep, and reranking tools
url: https://www.mixedbread.com/
cost_model: usage-based
pricing_detail: "Starter: $5 one-time credits; Scale $20/mo with $20 monthly credits; indexing $0.25–$0.50 per 1M content tokens and semantic search $4 per 1k queries."
tags:
  - rag
  - retrieval
  - embeddings
  - agents
  - cloud
  - mcp
maturity: production
stack:
  - python
  - typescript
free_tier: true
free_tier_limits: "Free Starter: $5 one-time credits, 3 workspace users, 3 stores, 100 queries/min, 6,000 uploads/min; no card required."
self_hostable: false
open_source: false
source_url: null
docs_url: https://www.mixedbread.com/docs
github_url: null
alternatives:
  - exa
  - pinecone
  - meilisearch
  - elasticsearch
integrates_with:
  - langchain-tool
  - llama-index
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Fits teams that want managed parsing, embeddings, reranking, and an agent search loop in one product; closed stack and token-metered costs limit portability."
status: active
phase: data-ingestion
audience:
  - prototype
  - production
best_when:
  - "Your agent needs to search files, Slack, Drive, PDFs, audio, or video without you assembling a parser, embedder, reranker, and vector store."
  - "You want semantic search, exact grep, reranking, and an agentic search loop exposed through SDKs, MCP, or a CLI."
avoid_when:
  - "You must keep all content in your own database and models; only Enterprise offers BYOB or BYOC arrangements."
  - "You want to embed the provider's latest embedding model into your own vector store; Wholembed V3 depends on Mixedbread's Silo engine."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against mixedbread.com/docs and pricing; independent APIRank review (https://apirank.vip/tutorials/mixedbread-ai-search-api-review-2026) confirms the managed retrieval stack, content-token pricing and Modern ColBERT positioning. Vendor benchmark claims left as vendor-reported; no hands-on test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Mixedbread is a managed retrieval stack for agents. Teams upload or connect content such as PDFs, decks, video, audio, code, Slack, and Drive; Mixedbread parses, OCRs, transcribes, chunks, embeds, and indexes it, then returns evidence with file, page, and passage information. The platform combines its own Wholembed V3 embeddings, a listwise reranker, the Toast 1 search agent, and a multi-vector store called Silo behind one API.

## Why It's in the Arsenal

RAG stacks fail in the seams between parser, embedder, reranker, and vector store. Mixedbread owns all four layers and exposes them as search and agent tools, which is attractive for teams that want agent-ready retrieval without tuning a pipeline. The product is also a clear example of the move from single-shot RAG to multi-step agentic search, where evidence and audit traces matter as much as top-k similarity.

## Key Features

- Managed ingest of text, images, PDFs, video, and audio in 100+ languages, with OCR and transcription.
- Search modes for semantic retrieval, exact grep, reranking, and agentic search through Toast 1.
- Evidence output that includes the source file, page, and passage.
- Python and TypeScript SDKs, MCP server, CLI, skills, and coding-agent integrations.
- Search analytics, audit traces, metadata inspection, and team workspaces.

## Architecture / How It Works

Content is uploaded to a store, where Mixedbread converts different media types into content tokens, enriches them, embeds them with Wholembed V3 into Silo, and indexes metadata. A query calls the search stack: the system can run semantic search, grep, or agentic loops that call search, grep, and inspect tools, then rerank candidates and return evidence passages. Plans differ in credits, seats, stores, rate limits, and support, while the per-unit rates are the same across plans; Toast 1 is available on Scale and Enterprise.

## Getting Started

The homepage shows the Python SDK flow:

```python
from mixedbread import Mixedbread
from pathlib import Path

client = Mixedbread()

client.stores.files.upload(
    store_identifier="my-store",
    file=Path("employee_handbook.pdf"),
)

results = client.stores.search(
    store_identifiers=["my-store"],
    query="What's the policy on remote work?",
    search_options={"agentic": True, "rerank": True},
)
```

The Python and TypeScript SDKs, MCP server, and CLI are listed on the docs site.

## Use Cases

1. **Internal knowledge agent**: index handbooks and Drive documents, then answer policy questions with page-level evidence.
2. **Code and document search**: combine grep for exact strings with semantic search for concepts inside one store.
3. **Multimodal archive**: ingest recorded meetings or video, then retrieve the passage and timestamp where a topic was discussed.

## Strengths

- Parsing, embedding, reranking, storage, and an agent loop are integrated rather than left to the customer.
- Returns page and passage evidence, which makes citations and review possible without building a separate provenance layer.
- Several agent entry points (MCP, SDK, CLI, skills) reduce integration work for coding assistants.

## Limitations / When NOT to Use

Mixedbread is a closed managed platform, so content leaves your environment unless an Enterprise BYOB or BYOC agreement is in place. The latest Wholembed V3 model is not sold as a standalone embedding API; using it means using Silo and the Mixedbread stack. Its benchmark comparisons with Voyage, Cohere, and GPT-based rerankers are vendor-published and were not independently reproduced here. Pricing combines content-token indexing, storage, and per-query search charges, so heavy agent loops can cost more than a simple vector database. Starter credits are one-time, not monthly.

## Integration Patterns

- Start with one store per source or team so metadata filters and access boundaries are explicit.
- Use grep for identifiers, error codes, and exact names; use semantic or agentic search for conceptual questions.
- Keep search results and the evidence fields in your response payload so downstream agents can cite the source.
- Evaluate retrieval quality on a labelled question set before moving production traffic, and compare against a self-managed stack if data residency is a requirement.

## Resources

- [Mixedbread](https://www.mixedbread.com/)
- [Pricing](https://www.mixedbread.com/pricing)
- [Documentation](https://www.mixedbread.com/docs)

## Buzz & Reception

The homepage and pricing page describe customer-style retrieval benchmarks, but those are vendor-reported and were not independently verified in this pass. The pricing page confirms the Starter credit and paid usage rates listed above. No hands-on retrieval test was run for this entry.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
