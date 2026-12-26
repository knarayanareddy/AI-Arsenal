---
id: li-2026-skillsbench
title: 'SkillsBench: Benchmarking How Well Agent Skills Work Across Diverse Tasks'
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - Li, X.
  - Liu, Y.
  - Chen, W.
  - You, B.
  - et al.
arxiv_id: '2602.12670'
arxiv_url: https://arxiv.org/abs/2602.12670
pdf_url: https://arxiv.org/pdf/2602.12670
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: Paired evaluation of agent skills across 87 tasks in 8 domains with deterministic verifiers; curated Skills raised average pass rate from 33.9% to 50.5%, and focused Skills with at most three modules beat larger bundles.
key_contribution: Establishes paired no-Skills versus curated-Skills evaluation for agent skills, with 87 tasks and deterministic verifiers across 18 model-harness configurations, and reports how skill size and model scale interact.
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

Agent Skills are structured packages of procedural knowledge that augment LLM agents at inference time. Despite rapid adoption, SkillsBench argues there is no standard way to measure whether they actually help. It provides a benchmark of 87 tasks across 8 domains paired with curated Skills and deterministic verifiers, and evaluates matched no-Skills and curated-Skills conditions for 18 model-harness configurations.

## Why it's in the Arsenal

- Skill libraries are expanding quickly; paired evaluation gives a causal estimate of whether a skill improves outcomes instead of comparing unrelated runs.
- The finding about focused versus exhaustive bundles is directly actionable for skill authors and for teams deciding how much procedural context to load.

## Core Contribution

SkillsBench establishes paired evaluation as the foundation for measuring Skill efficacy. Each task has a deterministic verifier and is run both without Skills and with curated Skills for a given model-harness configuration. The paper reports aggregate and configuration-level gains, examines how many skill modules are useful and tests whether smaller models with Skills can match larger models without them.

## Key Results

- Curated Skills raised the average pass rate from 33.9% to 50.5% in the latest 2026 aggregate evaluation, a gain of 16.6 percentage points (25.5% normalised gain).
- Configuration-level gains ranged from +4.1 to +25.7 percentage points across 18 model-harness configurations.
- Focused Skills with at most three modules outperformed larger or exhaustive bundles, and smaller models with Skills could match larger models without them.

## Methodology

The inventory contains 87 tasks across 8 domains, each paired with curated Skills and deterministic verifiers. For each of 18 model-harness configurations, the benchmark runs matched no-Skills and curated-Skills conditions and compares pass rates. Additional analyses vary skill module count and compare model sizes with and without Skills.

## Practical Applicability

If you maintain agent skills, evaluate them with paired baseline and skill-enabled runs on deterministic tasks; an aggregate improvement can hide configurations where a skill adds nothing or hurts. Keep skills focused, since bundles of three or fewer modules outperformed exhaustive ones. Also consider whether a smaller model with a good skill can replace a larger model for a narrow workflow.

## Limitations & Critiques

The benchmark's 87 tasks span eight domains and use deterministic verifiers, so open-ended tasks without verifiable success criteria are not covered. The abstract reports aggregate results but not per-domain wins, variance or the cost of additional skill-context tokens. No code link was listed in the arXiv metadata checked on 2026-12-25, and no independent reproduction was identified.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The arXiv record lists no code repository; check the paper for task and skill release details before planning to replicate the paired evaluation.

## Relation to the Arsenal

This evaluation entry connects to agents-and-reasoning work on skills and harnesses, such as Skill-Venus for skill search and Mid-Harness for action verification. It gives skill-based agent systems a concrete evaluation protocol.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2602.12670)
- [arXiv](https://arxiv.org/abs/2602.12670) — abstract and submission history checked 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2602.12670)
