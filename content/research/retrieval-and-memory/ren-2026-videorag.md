---
id: ren-2026-videorag
title: 'VideoRAG: Retrieval-Augmented Generation with Extreme Long-Context Videos'
phase: retrieval-and-memory
venue: other
year: 2026
authors:
  - 'Ren, X.'
  - 'Xu, L.'
  - 'Xia, L.'
  - 'Wang, S.'
  - 'et al.'
arxiv_id: '2502.01549'
arxiv_url: https://arxiv.org/abs/2502.01549
pdf_url: https://arxiv.org/pdf/2502.01549
code_url: https://github.com/HKUDS/VideoRAG
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: 'VideoRAG combines graph-based textual knowledge grounding with multimodal context encoding to answer questions over extremely long and multi-video corpora, evaluated on a 160-video, 134-hour benchmark.'
key_contribution: 'Builds a dual-channel retrieval-augmented generation framework that couples cross-video graph-based textual knowledge with multimodal visual encoding, plus the LongerVideos benchmark spanning 160+ videos and 134+ hours.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - rag
  - retrieval
  - multimodal
  - graphs
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: https://arxiv.org/abs/2502.01549 record (title, authors, abstract). Independent: OpenAlex citation record https://openalex.org/W4407176006 (145 citations; KDD 2026). Code https://github.com/HKUDS/VideoRAG resolved. Abstract/metadata check; no reproduction.'
---

## Overview

VideoRAG extends retrieval-augmented generation from text to very long, multi-video collections. Its dual-channel design builds graph-based textual knowledge for cross-video semantic relations while a separate multimodal channel preserves visual features, allowing retrieval across footage that would not fit into a model context. The authors introduce LongerVideos, a benchmark of more than 160 videos totaling over 134 hours across lectures, documentaries and entertainment.

## Why it's in the Arsenal

- It treats long-video RAG as both a graph-structuring and a multimodal-encoding problem, a useful alternative to transcript-only retrieval over videos.
- The public benchmark and code give teams a way to compare long-video understanding and retrieval designs without assembling a private corpus first.
- Its separation of textual knowledge grounding from visual context encoding clarifies where each retrieval channel contributes and where a video system needs both.

## Core Contribution

VideoRAG's contribution is architectural and evaluative. Architecturally, it creates textual knowledge graphs that link concepts across videos, then pairs graph retrieval with multimodal embeddings or encodings that retain visual context. Evaluatively, LongerVideos supplies long, multi-domain video collections with questions that require locating and combining evidence across hours of content, which the paper uses to compare VideoRAG with existing RAG and long-video methods.

## Key Results

- VideoRAG combines graph-based textual knowledge grounding, which captures cross-video semantic relationships, with multimodal context encoding that preserves visual features for retrieval (2026).
- The authors release LongerVideos, a benchmark of more than 160 videos totaling over 134 hours across lecture, documentary and entertainment categories, and report substantial gains over RAG alternatives and long-video understanding methods on it (2026).
- The implementation and benchmark dataset are openly available in the HKUDS/VideoRAG repository linked from the paper (2026).

## Methodology

For the textual channel, the system extracts structured knowledge and builds graphs spanning videos so that related entities and events can be retrieved across sources. For the visual channel, it encodes video content into multimodal representations so that visual details are not lost when transcripts are incomplete. At query time the retriever draws on these channels and passes the selected context to the generator, allowing the system to handle corpora larger than any single prompt while retaining temporal and cross-video links.

## Practical Applicability

If you are building QA over recorded lectures, long meetings, investigations or media archives, separate transcript-graph retrieval from visual-context retrieval instead of relying on ASR text alone. Use longer multi-video queries as your acceptance tests, because single-clip QA can hide failures in cross-video linking. Start with the published LongerVideos benchmark to reproduce the pipeline, then measure retrieval and generation separately on your own domain; a graph that helps lectures may not transfer to fast-cut sports or screen recordings.

## Limitations & Critiques

The abstract reports substantial gains but no numeric scores, backbone models, latency or indexing cost. LongerVideos was constructed by the authors and covers three broad categories, so domain transfer and question realism still need external validation. Graph construction and multimodal indexing for 134 hours of video are expensive, and the abstract does not quantify those costs or update costs when new footage arrives. No independent reproduction was identified as of 2026-12-26; the linked repository was reachable but not run, and the KDD 2026 venue comes from OpenAlex.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26. The arXiv page links the HKUDS/VideoRAG GitHub repository, which resolved on 2026-12-26; code and dataset were not executed for this entry. Follow-up work may address streaming video ingestion and cheaper visual indexing; none is claimed here.

## Relation to the Arsenal

VideoRAG complements text-focused RAG entries such as GraphRAG and the multimodal RAG benchmark ViDoRe V3. It belongs beside multimodal projects and retrieval tools for video and document understanding, and it informs architecture decisions about combining graph retrieval with multimodal embeddings.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2502.01549)
- [arXiv](https://arxiv.org/abs/2502.01549)
- [Official Code and Dataset](https://github.com/HKUDS/VideoRAG)
