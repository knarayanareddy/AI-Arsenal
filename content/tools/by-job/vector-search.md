---
id: "vector-search"
title: "Vector Search Tools"
entry_type: "guide"
section: "tools"
description: "Curated tools for vector search workflows in AI engineering"
tags:
  - llm
  - data
related_entries: []
added_date: "2026-06-13"
last_reviewed: "2026-06-13"
added_by: "maintainer"
status: "active"
---

## Overview

This guide compares tools for the `vector-search` job. Use it as a routing page, then open the linked canonical project or tool entry for full details.

## Why It's in the Arsenal

Retrieval quality is decided by a chain — chunking, embeddings, index, ranking — and when it is poor the instinct is to blame the vector store, which is usually the wrong link. Grouping by this job makes the shortlist available next to the decision, so the store gets sized for the stage it actually sits in rather than chosen by benchmark.

## Key Features

- Entries are grouped by deployment model first, because that constrains everything else about the choice.
- Hybrid versus pure-vector search is called out, since it is a real architecture decision rather than a tuning knob.
- Every entry states that recall figures are not transferable to your corpus without re-measuring.

## Architecture / How It Works

The shortlist is derived from the vector-search and retrieval facets on each tool entry. The comparison axis is where the index and the embedding model are split, because that boundary determines what a re-embedding or a model swap actually costs you.

## Getting Started

```bash
# Pick one tool from the shortlist and validate it with a small proof of concept.
```

## Tool Shortlist

### Qdrant — 🏠

> **TL;DR:** Qdrant is a candidate for `vector-search` workflows. Full details: [Qdrant](../../projects/data-and-retrieval/qdrant.md).

| Field | Value |
|---|---|
| **Cost** | Check linked entry |
| **Open Source** | Check linked entry |
| **Self-hostable** | Check linked entry |
| **Stack** | Check linked entry |

**Strengths:**
- Good fit when its operational model matches your stack
- Worth comparing against adjacent tools before adoption

**Limitations:**
- Pricing, hosting, and integration details change; verify before production

**Get started:** See [Qdrant](../../projects/data-and-retrieval/qdrant.md)
**Alternatives:** Weaviate, Chroma, Milvus, Pinecone, pgvector, LanceDB

### Weaviate — 🏠

> **TL;DR:** Weaviate is a candidate for `vector-search` workflows. Full details: [Weaviate](../../projects/data-and-retrieval/weaviate.md).

| Field | Value |
|---|---|
| **Cost** | Check linked entry |
| **Open Source** | Check linked entry |
| **Self-hostable** | Check linked entry |
| **Stack** | Check linked entry |

**Strengths:**
- Good fit when its operational model matches your stack
- Worth comparing against adjacent tools before adoption

**Limitations:**
- Pricing, hosting, and integration details change; verify before production

**Get started:** See [Weaviate](../../projects/data-and-retrieval/weaviate.md)
**Alternatives:** Qdrant, Chroma, Milvus, Pinecone, pgvector, LanceDB

### Chroma — 🏠

> **TL;DR:** Chroma is a candidate for `vector-search` workflows. Full details: [Chroma](../../projects/data-and-retrieval/chroma.md).

| Field | Value |
|---|---|
| **Cost** | Check linked entry |
| **Open Source** | Check linked entry |
| **Self-hostable** | Check linked entry |
| **Stack** | Check linked entry |

**Strengths:**
- Good fit when its operational model matches your stack
- Worth comparing against adjacent tools before adoption

**Limitations:**
- Pricing, hosting, and integration details change; verify before production

**Get started:** See [Chroma](../../projects/data-and-retrieval/chroma.md)
**Alternatives:** Qdrant, Weaviate, Milvus, Pinecone, pgvector, LanceDB

### Milvus — 🏠

> **TL;DR:** Milvus is a candidate for `vector-search` workflows. Full details: [Milvus](../../projects/data-and-retrieval/milvus.md).

| Field | Value |
|---|---|
| **Cost** | Check linked entry |
| **Open Source** | Check linked entry |
| **Self-hostable** | Check linked entry |
| **Stack** | Check linked entry |

**Strengths:**
- Good fit when its operational model matches your stack
- Worth comparing against adjacent tools before adoption

**Limitations:**
- Pricing, hosting, and integration details change; verify before production

**Get started:** See [Milvus](../../projects/data-and-retrieval/milvus.md)
**Alternatives:** Qdrant, Weaviate, Chroma, Pinecone, pgvector, LanceDB

### Pinecone — 🔄

> **TL;DR:** Pinecone is a candidate for `vector-search` workflows. Full details: [Pinecone](../data-ingestion/pinecone.md).

| Field | Value |
|---|---|
| **Cost** | Check linked entry |
| **Open Source** | Check linked entry |
| **Self-hostable** | Check linked entry |
| **Stack** | Check linked entry |

**Strengths:**
- Good fit when its operational model matches your stack
- Worth comparing against adjacent tools before adoption

**Limitations:**
- Pricing, hosting, and integration details change; verify before production

**Get started:** See [Pinecone](../data-ingestion/pinecone.md)
**Alternatives:** Qdrant, Weaviate, Chroma, Milvus, pgvector, LanceDB

### pgvector — 🏠

> **TL;DR:** pgvector is a candidate for `vector-search` workflows. Full details: [pgvector](../../projects/data-and-retrieval/pgvector.md).

| Field | Value |
|---|---|
| **Cost** | Check linked entry |
| **Open Source** | Check linked entry |
| **Self-hostable** | Check linked entry |
| **Stack** | Check linked entry |

**Strengths:**
- Good fit when its operational model matches your stack
- Worth comparing against adjacent tools before adoption

**Limitations:**
- Pricing, hosting, and integration details change; verify before production

**Get started:** See [pgvector](../../projects/data-and-retrieval/pgvector.md)
**Alternatives:** Qdrant, Weaviate, Chroma, Milvus, Pinecone, LanceDB

### LanceDB — 🏠

> **TL;DR:** LanceDB is a candidate for `vector-search` workflows. Full details: [LanceDB](../../projects/data-and-retrieval/lancedb.md).

| Field | Value |
|---|---|
| **Cost** | Check linked entry |
| **Open Source** | Check linked entry |
| **Self-hostable** | Check linked entry |
| **Stack** | Check linked entry |

**Strengths:**
- Good fit when its operational model matches your stack
- Worth comparing against adjacent tools before adoption

**Limitations:**
- Pricing, hosting, and integration details change; verify before production

**Get started:** See [LanceDB](../../projects/data-and-retrieval/lancedb.md)
**Alternatives:** Qdrant, Weaviate, Chroma, Milvus, Pinecone, pgvector


<!-- AUTO-GENERATED MATCHING TOOLS BELOW — do not edit -->
This table is exhaustive for tools tagged with job = vector-search.

| Tool | Phase | Cost model | Free tier | Self-hostable | Open source | Stack | Verdict |
|---|---|---|---|---|---|---|---|
| [Cloudflare AI Search](../data-ingestion/cloudflare-ai-search.md) | data ingestion | freemium | Yes | No | No | typescript | solid-choice |
| [DB-GPT](../orchestration/db-gpt.md) | orchestration | open-source | Yes | Yes | Yes | python | recommended |
| [DocsGPT](../orchestration/docsgpt.md) | orchestration | open-source | Yes | Yes | Yes | python, typescript | solid-choice |
| [Dust](../orchestration/dust.md) | orchestration | freemium | Yes | No | No | typescript | solid-choice |
| [Elasticsearch](../data-ingestion/elasticsearch.md) | data ingestion | freemium | Yes | Yes | Yes | java | solid-choice |
| [FAISS](../data-ingestion/faiss.md) | data ingestion | open-source | Yes | Yes | Yes | cpp, python | best-in-class |
| [FastEmbed](../model-layer/fastembed.md) | model layer | open-source | Yes | Yes | Yes | python | recommended |
| [FiftyOne](../data-ingestion/fiftyone.md) | data ingestion | freemium | Yes | Yes | Yes | python | recommended |
| [Infinity Embedding Server](../serving-and-deployment/infinity-embedding-server.md) | serving and deployment | open-source | Yes | Yes | Yes | rust, python | solid-choice |
| [Marqo](../data-ingestion/marqo.md) | data ingestion | freemium | Yes | Yes | Yes | python | solid-choice |
| [Meilisearch](../data-ingestion/meilisearch.md) | data ingestion | freemium | Yes | Yes | Yes | rust | recommended |
| [Mixedbread](../data-ingestion/mixedbread.md) | data ingestion | usage-based | Yes | No | No | python, typescript | solid-choice |
| [OpenSearch](../data-ingestion/opensearch.md) | data ingestion | open-source | Yes | Yes | Yes | java, polyglot | recommended |
| [Pinecone](../data-ingestion/pinecone.md) | data ingestion | freemium | Yes | No | No | python, typescript | recommended |
| [RAGatouille](../data-ingestion/ragatouille.md) | data ingestion | open-source | Yes | Yes | Yes | python | watching |
| [Sentence Transformers](../model-layer/sentence-transformers.md) | model layer | open-source | Yes | Yes | Yes | python | best-in-class |
| [Text Embeddings Inference (TEI)](../serving-and-deployment/text-embeddings-inference.md) | serving and deployment | open-source | Yes | Yes | Yes | rust | recommended |
| [turbovec](../data-ingestion/turbovec.md) | data ingestion | open-source | Yes | Yes | Yes | rust, python | solid-choice |
| [Typesense](../data-ingestion/typesense.md) | data ingestion | freemium | Yes | Yes | Yes | cpp | solid-choice |
| [Vespa](../data-ingestion/vespa.md) | data ingestion | open-source | Yes | Yes | Yes | java, cpp | solid-choice |
<!-- AUTO-GENERATED MATCHING TOOLS ABOVE — do not edit -->

## Use Cases

1. **Scenario**: you need to pick a vector store and want the shortlist narrowed by deployment model before you benchmark anything.
2. **Scenario**: your RAG retrieval quality is poor and you need to know whether the index, the embeddings or the chunking is the actual bottleneck.
3. **Scenario**: you are deciding whether hybrid keyword-plus-vector search is worth the extra index over pure vector search for your corpus.

## Strengths

- Groups candidates by deployment model first, because that decision constrains everything else about the choice.
- Makes the self-hosted versus managed distinction explicit rather than leaving it to the individual entries.
- States plainly that recall figures are not transferable, which removes the most common misuse of the benchmark tables.

## Limitations / When NOT to Use

- Benchmark results here are not transferable: recall depends on your embedding model, dimensionality, chunk size and corpus, so a number from another corpus says little about yours.
- Most entries here are self-hostable, which means "fast" in a benchmark becomes "fast on the instance you can afford".
- This page lists candidates, not a decision. Recall and latency on your own data are the only measurements that settle it.

## Integration Patterns

- Link a store here from a RAG build example so the retrieval leg has a concrete candidate behind it.
- When a build example changes its store, update the recommendation here so the two do not disagree.

## Resources

- [Qdrant](../../projects/data-and-retrieval/qdrant.md)
- [Weaviate](../../projects/data-and-retrieval/weaviate.md)
- [Chroma](../../projects/data-and-retrieval/chroma.md)
- [Milvus](../../projects/data-and-retrieval/milvus.md)
- [Pinecone](../data-ingestion/pinecone.md)
- [pgvector](../../projects/data-and-retrieval/pgvector.md)
- [LanceDB](../../projects/data-and-retrieval/lancedb.md)

## Buzz & Reception

This page is maintained as a curated shortlist, not a popularity ranking.

---
*Last reviewed: 2026-06-13 by @maintainer*
