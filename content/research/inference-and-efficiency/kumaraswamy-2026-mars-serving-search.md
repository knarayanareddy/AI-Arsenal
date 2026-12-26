---
id: kumaraswamy-2026-mars-serving-search
title: Surrogate-Guided Measured Search for Cost-Efficient LLM Serving Configurations
phase: inference-and-efficiency
venue: other
year: 2026
authors:
  - Kumaraswamy, V.
  - Saboo, R.
  - Mansoori, F.
  - Bojja, B.
  - et al.
arxiv_id: '2612.40066'
arxiv_url: https://arxiv.org/abs/2612.40066
pdf_url: https://arxiv.org/pdf/2612.40066
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: Searches cloud instance, serving framework, precision, tensor parallelism and engine settings together using a roofline surrogate corrected by small measured batches; it finds configurations within about 3% of the cheapest measured while measuring under 0.3% of candidates.
key_contribution: Shows that the biggest serving-cost levers are stack choices (instance, framework, precision, tensor parallelism), not engine tuning alone, and combines offline roofline ranking with measured correction to search 12,480-66,200 configurations efficiently.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - inference
  - efficiency
  - cloud
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

Deploying an LLM cheaply requires choosing a cloud instance, a serving framework, numerical precision, tensor-parallel degree and many engine settings. Surrogate-Guided Measured Search observes that the first four choices can change cost by up to 4x, while tuning engine settings on a fixed stack usually changes cost by only a few percent. It presents MARS (Model Acceleration and Recommendation Service), which searches those choices together rather than optimizing one engine on a pre-selected stack. The arXiv record notes acceptance to the 5th Deployable AI Workshop (DAI) at AAAI 2027.

## Why it's in the Arsenal

- It makes the stack-selection problem explicit: teams often tune engine flags while leaving a larger instance or precision choice unexamined.
- MARS combines an offline roofline model with a small number of real measurements, a pattern that is useful for any expensive configuration search on cloud GPUs.

## Core Contribution

MARS ranks candidate configurations with a roofline model built from published hardware specifications, benchmarks a small batch on the target hardware each round and corrects the model using those measurements. The search space spans 12,480-66,200 candidate configurations per model and precision setting after removing infeasible combinations. Because it searches instance, framework, precision, tensor parallelism and engine settings jointly, it can find savings that fixed-stack tuners miss.

## Key Results

- Across five LLMs, up to four NVIDIA GPU families and two serving frameworks per model, MARS measured fewer than 0.3% of the candidates and found configurations within about 3% of the cheapest configuration measured by any method.
- Against a written tuning protocol executed by an agent, MARS tied the protocol in five of ten settings and cost 7-55% less in the other five; four of those gains came from selecting a different instance or tensor-parallel degree.
- On eight production workloads at Amazon, MARS recommendations reduced serving cost by a median of 20%.

## Methodology

MARS builds a roofline model from published hardware specifications to rank every candidate configuration. Each round, it benchmarks a small batch on the target hardware and updates the surrogate with measured results. The evaluation covers five LLMs, up to four NVIDIA GPU families, two serving frameworks per model and a comparison against a written tuning protocol executed by an agent; production results come from eight Amazon workloads.

## Practical Applicability

If you are choosing a serving configuration for a model, search instance type, framework, precision and tensor parallelism together before tuning engine knobs. A small measured batch can correct a cheap analytical model enough to narrow tens of thousands of candidates; keep the final decision on your own latency and cost SLOs, because the paper's cost metric may not capture your availability or latency requirements.

## Limitations & Critiques

The abstract reports cost reductions but not the latency SLOs under which configurations were compared, and the Amazon production result comes from the authors' own environment. MARS relies on hardware specifications and a benchmark harness, so it needs repeated calibration when instance types or frameworks change. The arXiv record lists a code link at github.com/amzn/MARS, but that URL returned HTTP 404 on 2026-12-25; no independent reproduction was identified.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The code link listed on the arXiv record returned HTTP 404 when checked on that date, so availability should be confirmed before planning a replication.

## Relation to the Arsenal

MARS sits in inference-and-efficiency and serving-cost work. It complements serving systems such as TokenRouter and deployment-validation pipelines, because it focuses on choosing the hardware and software stack rather than the routing algorithm inside it.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40066)
- [arXiv](https://arxiv.org/abs/2612.40066) — abstract and submission history checked 2026-12-25.
- [alphaXiv](https://www.alphaxiv.org/abs/2612.40066) — third-party paper page; reachable 2026-12-25.
