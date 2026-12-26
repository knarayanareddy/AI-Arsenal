---
id: zheng-2026-massys
title: 'The Evaluation Substrate Matters: Benchmarking Multi-Agent Serving Substrates'
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - Zheng, H.
  - Li, D.
  - Ye, H.
  - Wang, Q.
  - et al.
arxiv_id: '2611.28671'
arxiv_url: https://arxiv.org/abs/2611.28671
pdf_url: https://arxiv.org/pdf/2611.28671
code_url: https://github.com/MAS-Sys-Bench/MAS-Sys
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: 'Shows multi-agent workflow rankings depend on the serving substrate: the same models, prompts and tasks produced different latency rankings under KV-cache pressure, with Star falling from first to fourth and Chain rising from fourth to first.'
key_contribution: Introduces MASSys, a benchmark that executes the same candidate-task pairs across serving substrates and load regimes, recording task quality alongside delivery, latency, cost, resource pressure and failure evidence.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - evaluation
  - inference
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

Multi-agent systems coordinate heterogeneous models and tools, making evaluation harder than scoring a single model. The Evaluation Substrate Matters observes that a workflow that is fastest in one serving environment can lose that advantage in another even when models, prompts and tasks remain fixed. MASSys is a benchmark for measuring this dependence across serving substrates and load regimes, using five workload families: software repair, research synthesis, financial analysis, interactive control and diagram generation.

## Why it's in the Arsenal

- It shows that benchmarking an agent graph without specifying the serving substrate can produce misleading rankings.
- The recorded metrics go beyond answer quality to delivery, latency, cost, resource pressure and failure evidence, which matches how production teams evaluate agent systems.

## Core Contribution

MASSys executes identical candidate-task pairs across different serving substrates and load regimes. Rather than reporting a single score, it records task quality and operational outcomes including delivery, latency, cost, resource pressure and failure evidence. The experiments show that both model serving and non-model execution components shape outcomes, and that workload load induces long runtime tails and timeout pressure.

## Key Results

- In a controlled motivation diagnostic, the Star workflow fell from first to fourth in mean-latency rank under KV-cache pressure, while Chain rose from fourth to first, with models, prompts and tasks fixed.
- Substrate sweeps showed that increasing load creates long runtime tails and timeout pressure across the five workload families.
- In several task families, quality among evaluated outputs changed less than effective quality over submitted jobs: the system delivered fewer usable results even when surviving outputs stayed competitive.

## Methodology

The benchmark runs candidate-task pairs through multi-agent workflows on multiple serving substrates and load regimes. Workloads span software repair, research synthesis, financial analysis, interactive control and diagram generation. For each run it records task quality plus delivery, latency, cost, resource pressure and failure evidence, and uses tool and runtime traces to separate model-serving effects from non-model execution effects.

## Practical Applicability

If you benchmark or deploy multi-agent workflows, report the serving stack, concurrency and load regime alongside quality, and include delivered-job rate as well as the quality of completed outputs. Re-test candidate workflows under your production substrate and KV-cache pressure: a graph that wins in a low-load test may lose under load. Use runtime traces to see whether timeouts come from model calls or orchestration and tools.

## Limitations & Critiques

The abstract does not report which serving substrates, model sizes or load levels were swept, so the size of the substrate effect in other setups is uncertain. Five workload families cover useful ground but not every agent application. No independent reproduction was identified as of 2026-12-25; the GitHub repository returned HTTP 200 on that date.

## Reproductions & Follow-up Work

Code is linked from the arXiv record at MAS-Sys-Bench/MAS-Sys, which was reachable on 2026-12-25, and the record also links a Hugging Face trace dataset. No third-party reproduction was identified as of that date.

## Relation to the Arsenal

MASSys is an evaluation entry that strongly connects to inference-and-efficiency and serving work such as TokenRouter and MARS. It also belongs with multi-agent orchestration material, because it treats workflow and serving substrate as one evaluated system.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2611.28671)
- [arXiv](https://arxiv.org/abs/2611.28671) — abstract and submission history checked 2026-12-25.
- [Official Code](https://github.com/MAS-Sys-Bench/MAS-Sys) — linked from the arXiv record; repository reachable on 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2611.28671)
