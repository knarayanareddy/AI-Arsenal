---
id: fang-2026-lightmem
title: 'LightMem: Lightweight and Efficient Memory-Augmented Generation'
phase: retrieval-and-memory
venue: iclr
year: 2026
authors:
  - 'Fang, J.'
  - 'Deng, X.'
  - 'Xu, H.'
  - 'Jiang, Z.'
  - 'et al.'
arxiv_id: '2510.18866'
arxiv_url: https://arxiv.org/abs/2510.18866
pdf_url: https://arxiv.org/pdf/2510.18866
code_url: https://github.com/zjunlp/LightMem
venue_url: null
practical_applicability: high
reproduction_status: code-available
result_status: current
has_code: true
tldr: 'LightMem splits agent memory into sensory filtering, topic-aware short-term consolidation and offline sleep-time long-term updates, reporting up to 7.7%/29.3% accuracy gains and large token and API-call cuts on LongMemEval and LoCoMo.'
key_contribution: 'Introduces a three-stage memory system inspired by the Atkinson-Shiffrin model: compressed topic-grouped sensory input, consolidated short-term memory, and offline sleep-time long-term updates that remove consolidation from the online inference path.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - memory
  - rag
  - retrieval
  - efficiency
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2510.18866 abs/HTML, ICLR 2026 record, code https://github.com/zjunlp/LightMem. Independent: OpenAlex https://openalex.org/W4416057654 (329 citations) confirms indexing. Abstract-level review; no hands-on run."
---

## Overview

LightMem addresses a practical weakness of LLM memory systems: keeping long-term context useful without paying a large token and API-call cost on every turn. Inspired by the Atkinson-Shiffrin model of human memory, it uses a fast sensory filter to discard irrelevant input, a topic-aware short-term layer to group and summarize what remains, and an offline sleep-time process that moves consolidated information into long-term storage. The paper evaluates the system on LongMemEval and LoCoMo with GPT and Qwen backbones.

## Why it's in the Arsenal

- It treats memory efficiency as a first-class design problem, reporting both accuracy gains and large reductions in token usage and API calls rather than accuracy alone.
- Decoupling consolidation from online inference is directly useful for chat and agent systems that must answer quickly while still updating long-term memory.
- The three-stage decomposition gives engineers a concrete structure to compare against flat vector stores and MemGPT-style page management.

## Core Contribution

LightMem separates memory into stages with different latency budgets. A cognition-inspired sensory stage compresses incoming interaction data and groups it by topic; a short-term stage consolidates those groups into structured summaries; and a long-term stage performs sleep-time updates offline. This architecture lets the expensive organization of memory happen outside the user-facing request path, while the online path filters and retrieves from a smaller consolidated store.

## Key Results

- On LongMemEval and LoCoMo with GPT and Qwen backbones, LightMem reports QA accuracy improvements of up to 7.7% and 29.3% over strong baselines, respectively, alongside steep reductions in memory-system cost (2026).
- The paper reports total token usage reductions of up to 38x and 20.9x and API-call reductions of up to 30x and 55.5x across the two benchmark settings (2026).
- When only online test-time cost is counted, the reported savings rise to as much as 106x and 117x fewer tokens and 159x and 310x fewer API calls (2026).

## Methodology

The sensory memory stage compresses input cheaply and groups it by topic before any expensive model calls. Topic-aware short-term memory consolidates those groups by organizing and summarizing their content for structured access. The long-term stage runs a sleep-time update that performs consolidation offline, decoupling memory maintenance from online inference. At query time the system retrieves from the consolidated store rather than replaying the raw interaction history, which explains why both online cost and total cost can fall.

## Practical Applicability

If you run a long-horizon assistant with a memory store, separate ingestion from consolidation: filter and topic-group cheaply, then run summarization and indexing in an offline job instead of on every turn. Measure online latency and total token spend separately, as LightMem does, because architecture choices that look expensive online may be cheap when scheduled in the background. Validate the multi-stage design on your own conversation lengths; a shorter workload may not repay the added pipeline.

## Limitations & Critiques

The abstract reports relative gains and reductions but not absolute accuracy, baseline names, conversation counts, or the wall-clock cost of the sleep-time stage. Results cover two memory benchmarks and two model families, so transfer to other languages, tool traces or very large stores is untested here. The offline update introduces schedule and freshness questions that are not quantified in the abstract, and no independent reproduction was identified as of 2026-12-26. The code repository was reachable but was not run for this entry.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26. The arXiv page links the official repository at zjunlp/LightMem, which resolved on 2026-12-26; repository contents and reproduction scripts were not exercised. Later work may compare sleep-time consolidation schedules and test the architecture beyond LongMemEval and LoCoMo.

## Relation to the Arsenal

LightMem sits with MemGPT, RAPTOR, MemT-1.0 and the memory-agent entries in retrieval-and-memory, and its concern with token cost connects to the cost-and-performance tips. Use it when a memory system works on quality but exceeds the latency or budget envelope.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2510.18866)
- [arXiv](https://arxiv.org/abs/2510.18866)
- [Official Code](https://github.com/zjunlp/LightMem)
