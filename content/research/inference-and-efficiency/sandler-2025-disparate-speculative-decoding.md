---
id: sandler-2025-disparate-speculative-decoding
title: 'The Disparate Impacts of Speculative Decoding'
phase: inference-and-efficiency
venue: arxiv-preprint
year: 2025
authors:
  - Sandler, J.
  - Üstün, A.
  - Romanelli, M.
  - Hooker, S.
  - Fioretto, F.
arxiv_id: '2510.02128'
arxiv_url: https://arxiv.org/abs/2510.02128
pdf_url: https://arxiv.org/pdf/2510.02128
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: 'Speculative-decoding speedups are not uniform across tasks: they shrink for under-fit and underrepresented tasks; the authors quantify this disparity and report a mitigation that improves their fairness metric by 12% on average.'
key_contribution: 'Shows that speculative decoding introduces disparate latency benefits across tasks, derives a measure of the disparity, and proposes a mitigation validated across several draft-target model pairs.'
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - llm
  - inference
  - efficiency
  - evaluation
added_date: '2026-12-26'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: 'Checked 2026-12-26: arXiv:2510.02128 metadata/abstract via arXiv API; abs page HTTP 200. Abstract-level check only; no latency or fairness reproduction. No code repository linked in arXiv metadata.'
---

## Overview

This paper examines speculative decoding through the lens of fairness across tasks. Speculative decoding uses a smaller drafter model and parallel verification to reduce decoding time. The authors show that the resulting speedups are not evenly distributed: tasks for which the model is under-fit or underrepresented consistently get smaller gains. They derive an analysis to quantify this disparity, identify factors that cause it, and propose a mitigation strategy evaluated across several model pairs.

## Why it's in the Arsenal

- It adds a distributional evaluation dimension that average tokens-per-second benchmarks hide: the same serving optimization can speed up some users or tasks much less than others.
- It gives a measurable definition of speed-up disparity, which is useful when setting service-level objectives for inference latency.
- It balances the optimistic average-speedup claims of speculative-decoding papers such as `leviathan-2022-speculative-decoding` and `kumar-2026-speculative-speculative-decoding` with workload-aware evidence.

## Core Contribution

The paper's first contribution is empirical: speculative decoding's speedup varies across tasks, with consistently lower gains on under-fit and underrepresented tasks. Second, it derives an analysis that quantifies this "unfairness" and identifies factors motivating the disparity, connecting acceptance behavior to task and model-pair properties. Third, it proposes a mitigation strategy designed to reduce the variance in speedup and validates it across several model pairs, reporting an average 12% improvement in the authors' fairness metric.

## Key Results

- Speculative decoding speedups are not uniformly distributed across tasks; they consistently diminish for under-fit and often underrepresented tasks.
- The authors derive an analysis to quantify the disparity and identify factors that motivate it.
- Their mitigation strategy improves their fairness metric by an average of 12% across several model pairs.
- The paper reports no specific target model names, drafter models, benchmark datasets, absolute latency numbers, or accept-length ranges in the abstract; the 12% gain is relative to the authors' own fairness measure.

## Methodology

Speculative decoding drafts tokens with a smaller model and verifies them in parallel, so its speedup depends on how often the drafter's predictions are accepted by the target. When the target model or task distribution differs from the drafter's training distribution, acceptance can fall and the expected speedup shrinks. The authors formalize the disparity across tasks, derive factors that drive it, and propose a mitigation that adjusts the decoding scheme to reduce the spread of speedups across tasks. Evaluation uses several model pairs and reports the fairness metric improvement. The abstract does not describe the mitigation mechanism itself, which requires the full paper.

## Practical Applicability

If you deploy speculative decoding as a shared service for multiple tasks or user groups, measure latency by task slice, not only overall average throughput. This paper warns that under-fit or underrepresented tasks may see much smaller gains, so a single service-level target can hide degraded performance for specific workloads. Use the idea of a fairness metric to audit your own deployments and consider task-aware drafter selection or routing. If your service only handles one narrow task, the disparity concern is smaller, but still check acceptance length on that task.

## Limitations & Critiques

The abstract reports a 12% average improvement in the authors' fairness metric, but the metric's definition, baseline values, and variance are not in the summary; a relative gain on a custom metric does not directly translate to equal latency across tasks. No code repository is linked in the metadata, and no independent reproduction was identified as of 2026-12-26. The evaluation spans several model pairs, but model families, sizes, datasets, and hardware are not named, so external validity is uncertain. The mitigation may trade some average throughput for fairness, but the abstract does not quantify that tradeoff. The analysis focuses on batch-one or small-batch decoding behavior; interactions with large-batch continuous batching and production scheduling could change the disparity.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-26, and the arXiv record lists no code repository. Related catalog work includes `leviathan-2022-speculative-decoding` for the method and `kumar-2026-speculative-speculative-decoding` for parallelizing drafting and verification; neither studies the distributional fairness question. Follow-up work could combine fairness-aware speculative decoding with the SSD scheduler and test it under production batching. Replication requires implementing the fairness metric and mitigation from the full paper.

## Relation to the Arsenal

This entry sits in inference-and-efficiency beside `leviathan-2022-speculative-decoding` and `kumar-2026-speculative-speculative-decoding`, adding an evaluation lens rather than a speedup mechanism. It also connects to workload evaluation in `content/benchmarks/` and to `yao-2026-vericache`, whose throughput claims likewise depend on how often the compressed cache agrees with full-cache verification. Use it as a caution when reporting speculative-decoding latency improvements in production: average speedup is not the same as uniform speedup.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2510.02128)
- [arXiv](https://arxiv.org/abs/2510.02128) — abstract and metadata checked 2026-12-26.
