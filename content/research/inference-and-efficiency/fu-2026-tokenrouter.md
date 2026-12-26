---
id: fu-2026-tokenrouter
title: 'TokenRouter: Efficient Serving System for Token-Level LLM Routing'
phase: inference-and-efficiency
venue: neurips
year: 2026
authors:
  - Fu, T.
  - Liu, T.
  - Wang, R.
  - Dong, Y.
  - et al.
arxiv_id: '2610.12242'
arxiv_url: https://arxiv.org/abs/2610.12242
pdf_url: https://arxiv.org/pdf/2610.12242
code_url: https://github.com/thu-nics/TokenRouter
venue_url: null
practical_applicability: high
reproduction_status: code-available
result_status: current
has_code: true
tldr: 'Serving system for token-level LLM routing: request-centric programming with a subserver per model and delayed batching; across routing algorithms and model pairs it reports 2.01-64.15x higher decoding throughput than existing systems.'
key_contribution: Demonstrates a request-centric programming, model-centric execution architecture for token-level routing, with per-model subservers, asynchronous dispatch, delayed batching and a throughput model for choosing scheduler hyperparameters.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - inference
  - routing
  - efficiency
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

LLM routing distributes inference work across models to improve the cost-quality trade-off. Coarse-grained session- or query-level routing is common in production, and recent algorithmic work argues that token-level routing can give larger gains. Serving token-level routed inference is hard for existing systems built around a single model: they suffer step desynchronisation and frequent batch admission delays. TokenRouter is a serving system designed around token-level routed inference.

## Why it's in the Arsenal

- It addresses the systems gap behind token-level routing research: routing algorithms cannot deliver gains if the serving layer stalls on synchronization and admission delays.
- The request-centric programming model and delayed-batching scheduler are concrete designs for teams building multi-model inference gateways.

## Core Contribution

TokenRouter follows a request-centric programming, model-centric execution principle: developers describe routing logic from the perspective of a single request, while the runtime launches a subserver for each LLM and dispatches requests asynchronously. Each subserver uses a delayed-batching scheduler whose optimal hyperparameters are derived from a mathematical throughput model of the system. This separates routing policy from serving implementation and reduces the complexity that token-level routing previously pushed onto developers.

## Key Results

- Across diverse routing algorithms, workloads and model pairs, TokenRouter achieved 2.01-64.15x higher decoding throughput than existing systems, according to the abstract.
- It targets two single-LLM serving assumptions that break under token-level routing: step desynchronisation and frequent batch admission delays.
- The scheduler's delayed-batching hyperparameters are derived from a mathematical throughput model, and the code is linked from the arXiv record at thu-nics/TokenRouter.

## Methodology

The design maps routing logic to a per-request program and executes it on per-model subservers, dispatching requests asynchronously. Each subserver batch scheduler delays admissions and picks hyperparameters from a throughput model. Evaluation sweeps routing algorithms, workloads and model pairs and compares decoding throughput against existing systems.

## Practical Applicability

If you serve multiple models and want to try token-level or fine-grained routing, this paper suggests separating routing logic from model execution and giving each model its own async subserver with delayed batching. The reported throughput ratio spans a wide range, so benchmark on your own model pairs and routing policy; the architecture is most relevant when step desynchronisation or admission delays are limiting mixed-model serving.

## Limitations & Critiques

The abstract reports relative throughput gains across tested algorithms and model pairs but not absolute latency, quality deltas or memory overhead, and the 2.01-64.15x range depends strongly on the comparison system and workload. Token-level routing also adds per-token scheduling complexity and may complicate observability and billing. No independent reproduction was identified as of 2026-12-25; the GitHub repository returned HTTP 200 on that date.

## Reproductions & Follow-up Work

Code is linked from the arXiv record at thu-nics/TokenRouter, which was reachable on 2026-12-25. No third-party reproduction was identified as of that date.

## Relation to the Arsenal

TokenRouter belongs in inference-and-efficiency and serving-system work. It complements model-level routing tools and the serving-configuration search in MARS by tackling the runtime side of routing decisions.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2610.12242)
- [arXiv](https://arxiv.org/abs/2610.12242) — abstract and submission history checked 2026-12-25.
- [Official Code](https://github.com/thu-nics/TokenRouter) — linked from the arXiv record; repository reachable on 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2610.12242)
