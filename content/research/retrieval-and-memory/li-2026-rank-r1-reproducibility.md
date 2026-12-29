---
id: li-2026-rank-r1-reproducibility
title: "Does Reinforcement-Learned Reasoning Make LLM Rerankers Generalise? A Reproducibility Study of Rank-R1"
phase: retrieval-and-memory
venue: arxiv-preprint
year: 2026
authors:
  - "Li, A."
  - "Wei, W."
  - "Li, W."
arxiv_id: "2612.36112"
arxiv_url: https://arxiv.org/abs/2612.36112
pdf_url: https://arxiv.org/pdf/2612.36112
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: partially-reproduced
result_status: current
has_code: false
tldr: "A reproducibility study of Rank-R1 reproduces its GRPO-versus-SFT comparisons but finds the 7B in-domain winner changes with shuffle seed and no GRPO advantage on new temporal or conversational domains."
key_contribution: "Replicates Rank-R1 with released code and checkpoints on one 24 GB GPU, documents unreported sources of variation, and tests the generalisation claim on TEMPO and RECOR, isolating where RL reasoning helps and where it does not."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - retrieval
  - evaluation
  - reasoning
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: arXiv:2612.36112 abs page (posted 2026-12-22; comment says accepted at ECIR 2027 reproducibility track; no code link on page). Abstract-level check; no hands-on run."
---

## Overview

Rank-R1 trained setwise LLM rerankers with Group Relative Policy Optimization so the model reasons before selecting a relevant document. Its authors reported that GRPO matches supervised fine-tuning in-domain with less training data and generalises better to reasoning-intensive retrieval. This paper is an independent reproducibility study: it reruns the released code and checkpoints on a single 24 GB consumer GPU, examines unreported sources of variation, and tests whether the conclusions hold on two newer benchmarks, TEMPO and RECOR.

## Why it's in the Arsenal

- It shows how fragile small reranking benchmark conclusions can be when query counts are low and document order is shuffled.
- It separates in-domain replication from generalisation claims, which is the distinction practitioners need before buying a reasoning reranker.
- It records operational details, such as code revisions, inference-server defaults and first-stage settings, that change reproducibility in retrieval experiments.

## Core Contribution

The study checks two claims in Rank-R1: that GRPO matches SFT in-domain with less data, and that it generalises better to reasoning-intensive retrieval. It reproduces the experiments on released checkpoints, varies document order inside comparisons, checks code revisions and inference-server defaults, and reruns first-stage retrieval settings. It then evaluates the same models on TEMPO for temporal reasoning and RECOR for conversational reasoning, two benchmarks released after the original work. The contribution is a boundary map of which claims survive replication and under which evaluation conditions.

## Key Results

- The in-domain GRPO and SFT checkpoints are within 0.03 nDCG@10 of each other, and on BRIGHT the 14B GRPO model improves on SFT by 0.040, compared with the originally reported 0.038 (2026).
- The original paper's own zero-shot results attribute only about one third of the BRIGHT gap to RL training, according to this reproducibility study (2026).
- At 7B, the in-domain winner changes with the shuffle seed and between the two published versions of the paper; with 43 and 54 test queries, those differences remain unresolved even across ten seeds (2026).
- On the newer benchmarks, GRPO shows no advantage over SFT on temporal queries or on RECOR's new conversational domains; its advantage is confined to RECOR's BRIGHT-derived domains, where SFT falls below BM25 and often returns the first-shown document (2026).

## Methodology

The replication uses the released Rank-R1 code and checkpoints on a single 24 GB consumer GPU. It reruns the GRPO and SFT comparisons on the original benchmarks and then on TEMPO and RECOR. The analysis varies document order within compared sets, tracks code revisions and inference-server defaults, and tests first-stage retrieval settings that the original study does not report. Multiple random seeds are used to estimate how often the 7B winner changes, and the study examines whether SFT failures on BRIGHT-derived RECOR domains reflect a position bias toward the first-shown document.

## Practical Applicability

If you evaluate a reasoning reranker on a small test set, report shuffle seeds, document order and first-stage retrieval settings before declaring a winner. Do not assume a GRPO gain on BRIGHT-style reasoning queries transfers to temporal or conversational search; test those domains separately. When SFT underperforms BM25 on a shifted domain, inspect whether it is simply selecting the first-shown document before investing in RL training.

## Limitations & Critiques

The study reruns released checkpoints and code rather than retraining Rank-R1 from scratch, so it cannot rule out differences that would appear under a fresh training run. Its new-benchmark evidence rests on 43 and 54 test queries for the 7B comparison, which the authors themselves describe as too small to resolve small differences even over ten seeds. The arXiv page links no code repository for the replication harness, and no third party has independently reproduced this reproducibility study as of 2026-12-28. Results may also depend on the 24 GB GPU inference stack and the two published paper versions examined.

## Reproductions & Follow-up Work

This paper is itself a third-party reproduction of Rank-R1, so the original GRPO-SFT comparisons are now partially reproduced. Its own harness was not linked on the arXiv page and was not rerun for this entry. Follow-up work should release the replication code, test larger query sets on TEMPO and RECOR, and examine whether the first-shown-document fallback is a position bias that can be fixed with prompt or ordering changes.

## Relation to the Arsenal

This study belongs with reranking and evaluation-methodology research. It is a useful caution beside OVHead and Quantize, Repair, Check, which propose new reranking or compression methods but also use small retrieval test sets. It also connects to tips about seed variance, shuffle controls and reporting per-dataset results instead of a single average.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.36112)
- [arXiv](https://arxiv.org/abs/2612.36112)
