---
id: xia-2026-remory
title: 'REMORY: Learning Residual Memory for Context Compaction'
phase: retrieval-and-memory
venue: arxiv-preprint
year: 2026
authors:
  - Xia, H.
  - Chen, B.
  - Ge, Y.
  - Deng, N.
  - et al.
arxiv_id: '2610.11287'
arxiv_url: https://arxiv.org/abs/2610.11287
pdf_url: https://arxiv.org/pdf/2610.11287
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: Supplements a textual compaction summary with a bounded sequence of learned soft memory tokens conditioned on the summary; on SummHay it approaches the full-context joint score using only 5.2% of input positions.
key_contribution: Learns a neural residual memory that helps a frozen LLM approximate the continuation it would produce with full history, appended after the summary like a residual connection along the sequence dimension.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - memory
  - reasoning
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

Long-horizon agents compact their history to keep running inside a finite context window, but a text summary alone may not preserve every detail a later decision needs. REMORY introduces a neural memory network that supplements the summary with a bounded sequence of learned soft memory tokens. Given the history and summary, the network generates tokens that help a frozen LLM approximate the continuation it would have produced with the full history.

## Why it's in the Arsenal

- Context compaction is a standard but lossy agent technique; REMORY offers a learned way to recover information the summary omits without expanding the transcript.
- Because the base LLM stays frozen, the approach can be evaluated as an add-on to existing long-horizon agents rather than requiring re-training the answer model.

## Core Contribution

REMORY's memory network produces a bounded sequence of soft memory tokens conditioned on the summary and appends them after it, forming an analogue of a residual connection along the sequence dimension. The tokens are learned so that a frozen LLM approximates the continuation it would generate from the full history. This separates the compaction summary, which remains readable text, from learned residual information that targets decisions where the summary is insufficient.

## Key Results

- On SummHay, REMORY improved source attribution at nearly unchanged insight coverage and approached the full-context joint score using only 5.2% of the input positions.
- Across long-horizon agent benchmarks, Qwen3.8-27B and GLM-5.3-Flash showed consistent gains with residual memory.
- Both models also exhibited substantially fewer repeated tool outputs and tool errors on BrowseComp and Terminal-Bench 2.1, according to the abstract.

## Methodology

Given interaction history and a compaction summary, a neural memory network generates a bounded set of soft tokens conditioned on the summary; they are appended after the summary before the frozen LLM continues. The network is trained to make the frozen model approximate its full-history continuation. Evaluation covers SummHay source attribution and insight coverage, long-horizon agent benchmarks with Qwen3.8-27B and GLM-5.3-Flash, and tool-use metrics on BrowseComp and Terminal-Bench 2.1.

## Practical Applicability

If your long-horizon agent compacts history into summaries, REMORY suggests adding a small learned residual-memory module instead of only tuning the summary prompt. It requires a training loop that pairs full-history and compacted contexts, so it fits teams that already collect long agent traces; measure not only task success but repeated tool calls and tool errors, which the paper reports fell alongside score gains.

## Limitations & Critiques

The abstract does not report absolute scores or the exact number of soft tokens, and the method requires training a memory network for the target model and data distribution. Soft memory tokens are model-specific and harder to inspect than text summaries, which may matter for debugging and governance. No code link was listed in the arXiv metadata checked on 2026-12-25, and no independent reproduction was identified.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The arXiv record lists no code repository; reproducing the residual memory requires the training objective, token budget and full-history pairing procedure from the paper.

## Relation to the Arsenal

REMORY sits in retrieval-and-memory beside MemT-1.0 (internalised memory) and MemPilot (on-demand curation). It is specifically useful for long-horizon agents that already rely on context compaction, such as the tips in agents-and-orchestration on summarising agent state.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2610.11287)
- [arXiv](https://arxiv.org/abs/2610.11287) — abstract and submission history checked 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2610.11287)
