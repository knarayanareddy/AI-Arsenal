---
id: fan-2026-minirag
title: 'MiniRAG: Towards Extremely Simple Retrieval-Augmented Generation'
phase: retrieval-and-memory
venue: acl
year: 2026
authors:
  - 'Fan, T.'
  - 'Wang, J.'
  - 'Ren, X.'
  - 'Huang, C.'
arxiv_id: '2501.06713'
arxiv_url: https://arxiv.org/abs/2501.06713
pdf_url: https://arxiv.org/pdf/2501.06713
code_url: https://github.com/HKUDS/MiniRAG
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: 'MiniRAG pairs a heterogeneous graph of text chunks and named entities with lightweight topology-enhanced retrieval so small language models can approach LLM-based RAG while using about 25% of the storage.'
key_contribution: 'Introduces a semantic-aware heterogeneous graph index over chunks and entities plus topology-enhanced retrieval for small language models, and contributes a benchmark for on-device RAG with complex queries.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - rag
  - retrieval
  - graphs
  - efficiency
  - llm
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2501.06713 abs/HTML, ACL 2026 record https://doi.org/10.18653/v1/2026.acl-long.1721 code https://github.com/HKUDS/MiniRAG Independent: OpenAlex https://openalex.org/W7166806268 (88 citations) confirms indexing (record carries an earlier title variant). Abstract-level review; no hands-on run."
---

## Overview

MiniRAG targets RAG on small language models and resource-constrained devices. Standard RAG assumes a strong model can parse chunks and judge relevance, an assumption that breaks when the generator has limited semantic and text-processing ability. MiniRAG instead builds a heterogeneous graph that links text chunks with named entities, and uses a lightweight topology-enhanced retrieval method to find evidence without relying on the small model to perform complex reasoning during search.

## Why it's in the Arsenal

- It offers a design for on-device or edge RAG where a small language model must do retrieval and answering without a frontier model in the loop.
- The combined chunk-and-entity graph reduces storage requirements and gives small models graph paths to follow instead of only embedding similarity.
- The authors release a benchmark aimed at realistic on-device queries with complex structure, giving an evaluation path for other lightweight RAG systems.

## Core Contribution

MiniRAG contributes both an indexing and retrieval design and an evaluation dataset. The index unifies text chunks and named entities in a heterogeneous graph, making entity relationships first-class retrieval signals even when the model's semantic understanding is weak. Retrieval then leverages graph topology for knowledge discovery, keeping the language-model side simple. The paper also releases a benchmark for lightweight RAG on complex on-device scenarios and reports storage and quality comparisons.

## Key Results

- MiniRAG's semantic-aware heterogeneous graph indexing combines text chunks and named entities in one structure, reducing the system's reliance on advanced semantic understanding (2026).
- Its topology-enhanced retrieval uses graph structure for knowledge discovery; experiments report performance comparable to LLM-based RAG methods even when using small language models, with only about 25% of the storage space (2026).
- The authors contribute a benchmark dataset for lightweight RAG in realistic on-device scenarios with complex queries, and open-source the implementation and datasets (2026).

## Methodology

During indexing, MiniRAG extracts named entities from chunks and connects them with the text in a heterogeneous graph rather than storing only independent embedding vectors. At query time it uses lightweight entity and chunk matching together with graph topology to expand from seed nodes to related evidence. Because retrieval does not depend on a large model's reasoning over many candidate passages, the method aims to keep quality stable when the generator is small. Experiments compare MiniRAG against LLM-based RAG methods on the authors' on-device benchmark and report storage use alongside answer quality.

## Practical Applicability

If you deploy RAG on a laptop, phone, local appliance or low-memory server, test an entity-linked graph index before assuming you need a larger embedding model or a frontier reranker. Keep extraction lightweight and two-stage: identify entities, build graph links, then use topology to expand candidates for the small generator. Measure quality and storage together on your own query set, since the 25% storage figure is relative to the authors' baselines and hardware profile, not a universal guarantee.

## Limitations & Critiques

The abstract reports relative storage use and comparable quality but not the exact baselines, embedding dimensions, dataset sizes or absolute answer scores. The evaluation benchmark was built by the authors, so its on-device scenarios may favour the proposed retrieval structure. Entity extraction remains a source of error, especially on noisy or multilingual text, and the paper's approach still depends on some language-model calls whose latency is not quantified in the abstract. No independent reproduction was identified as of 2026-12-26; the repository was reachable but not run, and the ACL 2026 venue comes from OpenAlex.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26. The arXiv page links the HKUDS/MiniRAG repository, which resolved on 2026-12-26; code and benchmark were not executed for this entry. Later work may test the graph design with newer small models or on non-English corpora; no such results are claimed.

## Relation to the Arsenal

MiniRAG is a lightweight counterpart to GraphRAG and vector-based RAG. It connects to embeddings and retrieval research, and to tools and projects for local or on-device inference where memory and compute are constrained.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2501.06713)
- [arXiv](https://arxiv.org/abs/2501.06713)
- [Official Code](https://github.com/HKUDS/MiniRAG)
