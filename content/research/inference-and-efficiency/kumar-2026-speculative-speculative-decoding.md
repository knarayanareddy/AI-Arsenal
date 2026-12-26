---
id: kumar-2026-speculative-speculative-decoding
title: 'Speculative Speculative Decoding'
phase: inference-and-efficiency
venue: iclr
year: 2026
authors:
  - Kumar, T.
  - Dao, T.
  - May, A.
arxiv_id: '2603.03251'
arxiv_url: https://arxiv.org/abs/2603.03251
pdf_url: https://arxiv.org/pdf/2603.03251
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'Parallelizes drafting with verification: while the target checks draft tokens, the drafter prepares speculations for likely verification outcomes; Saguaro is reported 30% faster than optimized speculative decoding.'
key_contribution: 'Introduces speculative speculative decoding (SSD), which pre-computes draft trees for predicted verification outcomes and returns a ready speculation when the outcome matches, plus the Saguaro implementation.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - inference
  - efficiency
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2603.03251 abs/HTML, ICLR 2026 record. Independent: OpenAlex https://openalex.org/W7133563540 (24 citations); Hugging Face Papers (https://huggingface.co/papers/2603.03251). Abstract-level review; no hands-on run."
---

## Overview

Speculative speculative decoding (SSD) targets the sequential dependency inside speculative decoding. Ordinary speculative decoding uses a fast draft model to predict tokens, then verifies them with the target model in parallel. But the draft step and verification step remain sequential. SSD lets the draft model prepare speculations for likely verification outcomes while verification is still running. If the actual verification matches a predicted outcome, a draft is ready immediately. The paper presents Saguaro, an optimized SSD algorithm.

## Why it's in the Arsenal

- It attacks the next bottleneck after standard speculative decoding: the idle drafting time between verification passes.
- The three named challenges and the Saguaro implementation make it an algorithmic reference for draft-tree scheduling, not only a speedup claim.
- It complements classical speculative decoding (`leviathan-2022-speculative-decoding`) and the "speculative" verification used by cache systems such as `yao-2026-vericache`.

## Core Contribution

SSD changes the scheduling of speculative decoding. While the target model verifies a batch of draft tokens, the draft model predicts likely verification outcomes and pre-computes speculative drafts for those outcomes. If the actual verification result is among the predicted set, the system can immediately return a speculation for the next round, eliminating drafting overhead for that step. The paper identifies three challenges in realizing SSD and proposes methods for each. Saguaro is the resulting optimized algorithm; the paper reports speedups over speculative-decoding baselines and autoregressive decoding.

## Key Results

- Saguaro, the optimized SSD algorithm, is reported to be on average 30% faster than optimized speculative decoding baselines.
- It is reported up to 5x faster than autoregressive decoding with open-source inference engines.
- SSD eliminates drafting overhead when the actual verification outcome matches a pre-computed speculation prepared during the previous verification.
- The abstract does not name the draft and target models, dataset, batch size, hardware, or baseline implementations; the 30% and 5x figures are headline averages and upper bounds from the authors' evaluation.

## Methodology

Speculative decoding alternates drafting and verification, leaving the draft model idle or underutilized during target verification. SSD predicts a small set of likely verification outcomes before the verification completes. For each predicted outcome, it prepares the next draft speculation, so that if verification lands on that outcome, a ready draft is available immediately. The paper frames three systems and algorithmic challenges for this speculative-of-speculation process (such as predicting outcomes and managing draft branches), then builds the Saguaro implementation. It compares latency against optimized speculative-decoding baselines and full autoregressive decoding using open-source inference engines.

## Practical Applicability

If you already run speculative decoding and the draft model has spare throughput during verification, SSD is a plausible next optimization for latency-sensitive serving. It is most attractive when acceptance rates are high and the predicted verification outcomes are likely to include the actual result, because missed predictions waste prepared work. Evaluate with your own draft/target pair, batch size, and acceptance distribution; the 30% average gain over optimized baselines depends on the prediction mechanism and might be lower for low-acceptance workloads. It requires engine-level integration of verification and drafting; it is not a model-side change.

## Limitations & Critiques

The abstract reports average 30% and up-to-5x speedups without naming models, hardware, batch sizes, datasets, or baseline implementations, so the result is hard to compare across serving stacks. No code repository is linked in the metadata, and no independent reproduction was identified as of 2026-12-26; the arXiv comment lists ICLR 2026 acceptance, but no venue proceedings page was fetched. SSD depends on predicting verification outcomes; when predictions are wrong, extra drafting compute is spent on branches that are discarded, and the abstract does not report the prediction accuracy or the overhead in that case. Quality is expected to match speculative decoding when verification is exact, but this is not explicitly tested in the summary. The gain may also diminish under high batch sizes or when the draft model is already compute-bound, because overlapping drafting with verification requires spare draft capacity.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26, and the arXiv record lists no code repository. Related catalog work includes `leviathan-2022-speculative-decoding` for the classical draft-and-verify scheme, `cai-2024-medusa` for multi-head decoding alternatives, and `yao-2026-vericache`, which uses a similar verify-against-full-cache idea for compressed KV caches. Follow-up work could integrate SSD into production inference engines and test it with different drafters and batch sizes.

## Relation to the Arsenal

Kumar et al. sits in inference-and-efficiency beside `leviathan-2022-speculative-decoding` and `cai-2024-medusa`. Its distinguishing idea is to overlap drafting with verification, whereas standard speculative decoding leaves drafting sequential. It also relates to `sandler-2025-disparate-speculative-decoding`, which studies how speculative-decoding speedups vary across tasks; together they show that average speedup claims depend on both scheduling and workload distribution. For verification-style wrappers in cache systems, compare `yao-2026-vericache`.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2603.03251)
- [arXiv](https://arxiv.org/abs/2603.03251) — abstract and metadata checked 2026-12-26.
