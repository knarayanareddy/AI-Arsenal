---
id: gretz-2026-validation-driven-deployment
title: Validation-driven Deployment of LLM Inference Platforms for Agentic Workloads
phase: inference-and-efficiency
venue: arxiv-preprint
year: 2026
authors:
  - Gretz, S.
  - Halfon, A.
  - Katz, Y.
  - Dankin, L.
  - et al.
arxiv_id: '2611.25905'
arxiv_url: https://arxiv.org/abs/2611.25905
pdf_url: https://arxiv.org/pdf/2611.25905
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: Replaying captured agent traces reproduces per-session token load (95th percentile within 1.18x of recorded input tokens vs 4.98x for live re-runs), and a case study on llm-d shows models reached about half optimal concurrency on captured workloads.
key_contribution: Presents an end-to-end validation pipeline for agentic LLM serving, showing that trace replay, live re-runs and synthetic workloads cover complementary serving paths and that public traces can mis-size private agent workloads.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - inference
  - evaluation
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

Enterprises are moving agentic workloads from closed APIs to their own open-weight model deployments, making lifecycle-wide validation from small-scale testing to production sizing important. Such rollouts are often evaluated with ad hoc tools whose accuracy is rarely checked. This paper presents an end-to-end evaluation pipeline for agentic LLM serving and empirically grounds the design choices that connect its stages.

## Why it's in the Arsenal

- It gives serving teams a concrete validation method for agent workloads: replay captured traces instead of relying only on public benchmarks or synthetic queries.
- The finding that live re-runs and trace replay cover complementary vLLM code paths is an important warning about what each test actually measures.

## Core Contribution

The paper contributes an evaluation pipeline and evidence for how to connect its stages. Replaying captured traces reproduces the per-session load of original agent sessions, while live re-runs amplify token load; code-coverage analysis shows live, replayed and synthetic workloads exercise complementary Python serving paths. A rollout case study on llm-d then shows how the choice of workload changes concurrency and throughput conclusions.

## Key Results

- At the 95th percentile, trace replay stayed within 1.18x of recorded input tokens, while live re-runs reached 4.98x, so a small set of recorded sessions gave a repeatable per-session token load.
- Code-coverage analysis of vLLM found that live, replayed and synthetic workloads each exercised serving paths not reached by the others.
- In a case study rolling out four large MoE models on llm-d, target models reached about half the optimal concurrency and about 60% of the throughput on captured workloads compared with public traces; the authors open-source relevant tools and release a trace dataset.

## Methodology

The pipeline captures agent sessions and replays them against a serving stack, comparing replay token load with live re-runs at the 95th percentile. It uses vLLM code coverage to check which serving paths each workload type reaches. The case study deploys four large MoE models on llm-d and compares concurrency and throughput on captured workloads versus public traces.

## Practical Applicability

If you are sizing an open-weight deployment for an agent product, capture and replay a sample of real sessions instead of using only synthetic prompts or a public trace. Measure how replay token load compares with live traffic, and check whether your test mix covers the serving paths your production requests hit. The result also suggests re-checking capacity assumptions when switching from public traces to your own workload.

## Limitations & Critiques

The evidence comes from a specific vLLM and llm-d configuration and four MoE models; the abstract does not report workload sizes, trace counts or whether replay preserves tool-call timing and concurrency bursts. Replay reproduces token load, not every dynamic of live agents, and the abstract notes coverage differs across workload types. No code link was listed in the arXiv metadata checked on 2026-12-25, although the authors state that tools and a trace dataset are open-sourced.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The arXiv record lists no release URL in its metadata; look for the linked tools and trace dataset in the full paper before attempting a replication.

## Relation to the Arsenal

This inference-and-efficiency entry also fits evaluation practice for production systems. It pairs with serving work such as MARS and TokenRouter, and with observability entries on capturing realistic traces for load testing.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2611.25905)
- [arXiv](https://arxiv.org/abs/2611.25905) — abstract and submission history checked 2026-12-25.
- [alphaXiv](https://www.alphaxiv.org/abs/2611.25905) — third-party paper page; reachable 2026-12-25.
