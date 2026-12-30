---
id: "huang-2026-rank-preserving-pruning-slos"
title: "Rank-Preserving Pruning and the Limits of Aggregate SLOs in Deadline-Constrained Multi-Evidence Retrieval"
phase: "retrieval-and-memory"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Huang, L."
  - "Tan, Y."
  - "Li, W."
  - "Zeng, L."
  - "et al."
arxiv_id: "2612.36494"
arxiv_url: "https://arxiv.org/abs/2612.36494"
pdf_url: "https://arxiv.org/pdf/2612.36494"
code_url: null
venue_url: null
practical_applicability: "medium"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "Under a 500 ms client deadline, pruning redundant candidate transfers raised timely complete evidence by 8.25–8.53 per second in HTTP replays, but aggregate SLOs can hide cohorts that receive no complete evidence."
key_contribution: "Proves rank-preservation conditions for candidate-transfer pruning and cross-model evidence support, derives timely-delivery bounds implied by aggregate SLOs, and evaluates a deadline-aware controller on paired HTTP replays of 1,200 automotive questions."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - retrieval
  - evaluation
  - efficiency
  - new-arrival
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.36494 abs page (HTTP 200); posted 2026-12-22. Abstract-level review; no code URL listed and no independent reproduction identified. Replay results are author-reported; no hands-on test."
---

## Overview

A retrieval service can meet its average latency and rejection targets while still failing requests that arrive with very little time left before a 500 ms client deadline. This paper studies that gap in deadline-constrained, multi-evidence retrieval. It introduces rank-preserving pruning of redundant candidate transfers and bounds the support that cross-model evidence can contribute to a two-stage ranking. It then derives what aggregate service objectives imply for timely complete delivery and tests a deadline-aware controller in HTTP replays.

## Why it's in the Arsenal

- It separates average service-level objectives from the fraction of requests that receive complete evidence before their deadline.
- It supplies proofs for when candidate pruning and evidence-support bounds preserve ranking order, rather than treating pruning as a heuristic.
- It shows that simple deadline scheduling with adaptive capacity can match a more elaborate controller, which is useful when deciding how much machinery to add.

## Core Contribution

The paper models a retrieval service with a 500 ms client deadline and a two-stage ranking pipeline that combines evidence from multiple models. It proves conditions under which removing redundant candidate transfers and bounding cross-model evidence support preserve the ordered output. It then derives sharp bounds on timely complete delivery for a cohort from aggregate service objectives and audits completed windows with client receipts. Finally, it proposes a deadline-aware controller that checks whether displaced requests can still finish under a local service forecast, and compares that controller with simpler deadline scheduling.

## Key Results

- Using a two-stage ranking baseline and a dataset of 1,200 historical automotive questions in paired HTTP replays, the pruning method increased timely complete deliveries by 8.25 and 8.53 per second in two controlled experiments (2026).
- Under a controlled delay affecting four percent of offers, the deadline-aware controller raised timely evidence delivery in that cohort from 37.51% to 95.36% relative to a remaining-time gate (2026).
- A follow-up comparison found no significant incremental benefit from the controller over simpler deadline scheduling with adaptive capacity (2026).
- A two-hour run showed how aligned monitoring windows can conceal tail violations even when aggregate metrics look acceptable (2026).

## Methodology

The analysis starts from a two-stage ranking pipeline under a 500 ms deadline and defines rank-preserving candidate pruning plus a bound on cross-model evidence support. Proofs establish when these operations preserve the ordered output. The authors derive bounds on timely complete evidence from aggregate service objectives for a cohort, then audit completed windows using client receipts. The deadline-aware controller forecasts local service capacity and tests whether displaced requests can still finish. Evaluation uses paired HTTP replays of 1,200 historical automotive questions, controlled delay injection affecting four percent of offers, a follow-up scheduling comparison, and a two-hour monitoring run.

## Practical Applicability

If your retrieval SLO is an average latency or rejection rate, add a separate metric for the fraction of requests that receive complete evidence before their deadline, grouped by how much time the request had left. Audit with client-side receipts and keep monitoring windows aligned with the client deadline. Prune redundant candidate transfers when you can prove rank preservation, and test a simple deadline-aware scheduler with adaptive capacity before building a more complex forecast controller.

## Limitations & Critiques

The replay evaluation uses 1,200 historical automotive questions and simulated HTTP conditions, so it does not prove behaviour under live production traffic or other domains. The controller's incremental benefit over simpler deadline scheduling was not statistically significant in the follow-up comparison, which limits the case for the more elaborate design. The two-hour run demonstrates hidden tail violations but is too short to support long-term reliability claims. The abstract gives no code link, no absolute latency distributions and no details of the two ranking models; no independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

No code or replay harness is linked on the arXiv record, and no third-party replication was reported by 2026-12-28. A useful replication would publish the replay traces and client receipts, test multiple domains and concurrency levels, and compare the controller with standard admission control. Reporting complete-evidence delivery at several deadline cohorts would let practitioners reproduce the tail finding.

## Relation to the Arsenal

This paper adds a serving-reliability perspective to retrieval research. It connects to `vinodh-2026-e-longrag`, which lowers RAG prompt length and latency by filtering retrieved chunks, and to `butt-2026-hidden-cost-rag-own-answer`, which shows that a retrieval-time defence can also lower accuracy. It is closest to serving-pattern decisions about timeouts, admission and multi-provider fallback, but focuses on evidence completion rather than model uptime.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.36494)
- [arXiv](https://arxiv.org/abs/2612.36494) — record and abstract checked 2026-12-28
