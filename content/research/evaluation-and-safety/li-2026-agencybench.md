---
id: li-2026-agencybench
title: 'AgencyBench: Benchmarking the Frontiers of Autonomous Agents in 1M-Token Real-World Contexts'
phase: evaluation-and-safety
venue: acl
year: 2026
authors:
  - Li, K.
  - Shi, J.
  - Xiao, Y.
  - Jiang, M.
  - et al.
arxiv_id: '2601.11044'
arxiv_url: https://arxiv.org/abs/2601.11044
pdf_url: https://arxiv.org/pdf/2601.11044
code_url: https://github.com/GAIR-NLP/AgencyBench
venue_url: https://aclanthology.org/2026.acl-long.337
practical_applicability: high
reproduction_status: code-available
result_status: current
has_code: true
tldr: Long-horizon agent benchmark with 138 tasks across 32 real-world scenarios and 6 capabilities, requiring an average of 90 tool calls and 1M tokens; closed-source models scored 48.4% versus 32.1% for open-source models.
key_contribution: Builds an automatically evaluated long-horizon benchmark from daily AI-usage scenarios, with user-simulation feedback and Docker-sandboxed visual and functional rubric assessment, and analyses how agent scaffolds interact with model choice.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - evaluation
  - benchmark
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

AgencyBench targets a gap in agent evaluation: most benchmarks focus on a single agentic capability and rely on human-in-the-loop feedback, which does not scale to long-horizon, realistic tasks. The benchmark is derived from daily AI usage and evaluates six core agentic capabilities across 32 real-world scenarios, with 138 tasks that include specific queries, deliverables and rubrics. Tasks require an average of about 90 tool calls, 1 million tokens and hours of execution time.

## Why it's in the Arsenal

- It evaluates long-horizon, deliverable-producing work rather than short question-answering, which matches how autonomous agents are used in practice.
- Automated feedback through a user-simulation agent and a Docker sandbox makes large-scale rollout collection and rubric assessment possible without a human in every loop.

## Core Contribution

AgencyBench supplies tasks, rubrics and an automated evaluation setup for long-horizon agents. A user simulation agent provides iterative feedback, and a Docker sandbox supports visual and functional rubric-based assessment. The paper evaluates multiple models and investigates agentic scaffolds, observing that proprietary models perform best inside their native ecosystems while open-source models show distinct performance peaks under particular execution frameworks.

## Key Results

- Closed-source models significantly outperformed open-source models in the 2026 evaluation, scoring 48.4% versus 32.1%.
- The benchmark covers 6 capabilities, 32 scenarios and 138 tasks, with tasks averaging about 90 tool calls, 1 million tokens and hours of execution.
- Analysis found significant disparities across models in resource efficiency, feedback-driven self-correction and tool-use preferences, and showed that scaffolds can shift performance depending on model and framework pairing.

## Methodology

Tasks were derived from daily AI usage and paired with queries, deliverables and rubrics. During evaluation, a user simulation agent gives iterative feedback and a Docker sandbox runs visual and functional rubric assessments. The authors compare model families and agentic scaffolds, and analyse efficiency, self-correction and tool-use patterns from the evaluation runs.

## Practical Applicability

If you are choosing a model and harness for long-horizon agents, evaluate them as a pair rather than separately: AgencyBench found scaffold effects that varied by model ecosystem. Budget for the token and tool-call cost implied by about 90 calls and 1M tokens per task, and use its user-simulation and sandbox pattern as a template for automated rubric evaluation.

## Limitations & Critiques

A user-simulation agent is itself a model and can introduce biases into feedback and rubric scoring; the abstract does not report judge validation. The benchmark scenarios are derived from a particular set of daily AI usage patterns, which may not cover specialised enterprise or regulated workflows. No independent reproduction was identified as of 2026-12-25; the GitHub repository returned HTTP 200 on that date.

## Reproductions & Follow-up Work

The benchmark and evaluation toolkit are released; the arXiv metadata links the GitHub repository GAIR-NLP/AgencyBench, which was reachable on 2026-12-25. No third-party reproduction was identified as of that date.

## Relation to the Arsenal

AgencyBench is an evaluation-and-safety entry that pairs with Gaia2 and Terminal-Bench for long-horizon agent evaluation. It also connects to agents-and-reasoning work on scaffolds and harnesses, since its scaffold findings show the model and environment should be evaluated together.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2601.11044)
- [arXiv](https://arxiv.org/abs/2601.11044) — abstract and submission history checked 2026-12-25.
- [Official Code](https://github.com/GAIR-NLP/AgencyBench) — linked from the arXiv record; repository reachable on 2026-12-25.
- [Venue Proceedings](https://aclanthology.org/2026.acl-long.337)
- [Hugging Face Papers discussion](https://huggingface.co/papers/2601.11044)
