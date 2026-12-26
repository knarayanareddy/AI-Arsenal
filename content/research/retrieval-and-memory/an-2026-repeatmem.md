---
id: an-2026-repeatmem
title: 'RepeatMem: Scope-Aware Retrieval for Scope-Complete Queries in Long-Horizon Agent Memory'
phase: retrieval-and-memory
venue: arxiv-preprint
year: 2026
authors:
  - 'An, S.'
  - 'Kim, M.'
arxiv_id: '2612.34253'
arxiv_url: https://arxiv.org/abs/2612.34253
pdf_url: https://arxiv.org/pdf/2612.34253
code_url: https://github.com/asmath472/RepeatMem
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: 'RepeatMem precomputes query-independent key-to-session access paths for agent memory, then compiles each query into a Boolean selection program to improve scope-complete retrieval without full-scan cost.'
key_contribution: 'Introduces an attachable scope-aware memory retrieval module that materializes reusable key-to-session posting paths, derives query scope conditions, and fuses a scope-aware ranking with the native memory retriever.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - memory
  - agents
  - retrieval
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2612.34253 abs/HTML, code (https://github.com/asmath472/RepeatMem). Independent: OpenAlex https://openalex.org/W7253938177 (0 citations); Hugging Face Papers (https://huggingface.co/papers/2612.34253). Abstract-level review; no hands-on run."
---

## Overview

Long-horizon agents increasingly keep external memory, and some queries require every item matching a scope, such as all decisions in a session or all mentions of a project. Full-scan retrieval avoids missing evidence but is expensive; cascading retrieval saves work but can permanently drop relevant records. RepeatMem is an attachable retrieval module that precomputes reusable key-to-session access paths as interactions arrive, then translates each query into a Boolean selection program to collect and rank candidates within the requested scope.

## Why it's in the Arsenal

- It targets scope-complete queries, where a retriever must not silently omit relevant history just because iterative search failed to notice it was missing evidence.
- The module attaches to an existing agent memory system instead of replacing the memory store, which lowers integration risk.
- It offers a different cost-coverage trade-off from full scans and cascading retrieval, with experiments across three benchmarks and three memory systems.

## Core Contribution

RepeatMem changes how scope is handled at query time. As sessions arrive, it builds query-independent posting lists mapping keys to sessions, materializing the access paths once. For a new query, it generates a Boolean selection program, derives the scope conditions, expands candidate sessions from constituent posting lists, and ranks them by logical distance and key specificity. That scope-aware ranking is then fused with the native retriever's result, so the host memory system keeps its existing ranking while gaining explicit scope coverage.

## Key Results

- RepeatMem improves retrieval accuracy, evidence coverage and downstream answer quality across experiments on three long-term memory benchmarks with three agent memory systems, as reported in the paper (2026).
- The module remains more efficient than full-scan retrieval while avoiding the irreversible exclusion risk of cascading retrieval, according to the reported comparison (2026).
- Its access paths are materialized as sessions arrive and are query-independent; at inference, the query becomes a Boolean selection program that derives scope conditions and expands candidates from posting lists (2026).

## Methodology

The system maintains posting structures that link keys and entities to the sessions in which they occur. For each query, a Boolean selection program expresses the required keys, optional keys and constraints. The module evaluates that program over the posting lists to gather all candidate sessions inside the query scope, ranks candidates using logical distance and key specificity, and fuses the ranked list with the host memory retriever's output. Evaluations attach RepeatMem to three existing memory systems and compare retrieval accuracy, evidence coverage and answer quality on three long-horizon memory benchmarks.

## Practical Applicability

If your agent memory loses evidence on queries like "list every X in session Y" or "what changed in project Z", add an explicit scope layer instead of raising top-k or scanning the whole history on every request. Materialize key-to-session indexes during ingestion only if your query mix includes such set-complete questions; otherwise the extra index adds write cost for little benefit. Always evaluate coverage as well as answer accuracy, because a system that returns fewer missing facts can look good on answer quality while still omitting required evidence.

## Limitations & Critiques

The arXiv record marks the work as under review, and the abstract reports relative improvements without numeric scores, benchmark names, session counts or latency measurements. RepeatMem assumes the query's scope can be expressed through keys and selection rules; vague or open-ended questions may not compile into a meaningful Boolean program. Maintaining posting lists adds write-time cost and consistency work when records are updated or deleted, which the abstract does not quantify. No independent reproduction was identified as of 2026-12-26; the linked repository was reachable but not run.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26. The arXiv page links the asmath472/RepeatMem repository, which resolved on 2026-12-26; code and benchmarks were not exercised for this entry. Follow-up work may test scope compilation on noisier query sets or measure index maintenance cost; no such results are claimed here.

## Relation to the Arsenal

RepeatMem complements MemGPT, RAPTOR, MAGMA and other agent-memory entries by focusing on retrieval completeness within a scope. Pair it with MemoryAgentBench to test coverage-oriented queries alongside recall, learning and forgetting.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.34253)
- [arXiv](https://arxiv.org/abs/2612.34253)
- [Official Code](https://github.com/asmath472/RepeatMem)
