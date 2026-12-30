---
id: "boo-2026-rotus"
title: "Calibrated Refusal Optimization for Multimodal Tool-Use Agents"
phase: "agents-and-reasoning"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Boo, H."
  - "Byeon, Y."
  - "Lee, J."
arxiv_id: "2612.40753"
arxiv_url: "https://arxiv.org/abs/2612.40753"
pdf_url: "https://arxiv.org/pdf/2612.40753"
code_url: null
venue_url: null
practical_applicability: "medium"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "Rotus adds a post-training calibration stage for multimodal tool-use agents that rewards valid refusals naming missing evidence; it reports higher refusal reliability and answer accuracy on five benchmarks, including HARD-X."
key_contribution: "Identifies refusal collapse after agentic fine-tuning and adds calibration, reason, and shortest-success tool-use rewards so multimodal agents learn to refuse when evidence is missing without over-calling tools."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: ["agents", "multimodal", "tool-use", "guardrails", "new-arrival"]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: "draft"
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.40753 abs page (HTTP 200) and arXiv API; posted 2026-12-24. Accepted to AAAI 2027; project page listed in the arXiv comment but no code URL. No numeric results in abstract. Abstract-level review; no reproduction attempted."
---

## Overview

Rotus studies a failure mode the authors call refusal collapse: multimodal tool-use agents that are fine-tuned for agentic tasks can become much worse at recognizing unanswerable questions. The paper proposes a post-training calibration stage that teaches agents when to refuse and why, while also discouraging unnecessary tool calls. It evaluates the approach on existing multimodal agents including CoF, DeepEyesV2, and Metis, and introduces two tool-demanding benchmarks, HARD and HARD-X, for training and evaluating refusal behavior.

## Why it's in the Arsenal

- It names a specific safety regression that can appear after agentic fine-tuning: a model gets better at tool use but stops abstaining on questions it cannot answer.
- The reward design separates three concerns: refusing validly, naming the missing evidence, and avoiding extra tool steps beyond the shortest successful rollout.
- It evaluates refusal behavior alongside answer accuracy on multiple multimodal benchmarks, rather than treating refusal as a standalone classification task.

## Core Contribution

The paper's diagnosis is refusal collapse: agentic fine-tuning can erode an agent's ability to recognize questions that lack sufficient evidence. Its remedy is Rotus, a calibration stage applied after other training. Rotus rewards valid refusals that identify the specific missing evidence, using calibration and reason rewards that assign credit to the refusal and its explanation. A complementary tool-use reward penalizes extra interaction steps relative to the shortest successful tool-using rollout for a query. The authors also contribute HARD and HARD-X, benchmarks designed to require tool use and probe refusal, so the calibration can be trained and measured against unanswerable cases.

## Key Results

The authors report that Rotus lifts refusal reliability and accuracy on answerable questions across HARD-X, MoHoBench, VizWiz, POPE, and MM-SafetyBench in zero-shot settings. The abstract calls the effect surprising but does not provide numeric scores, margins, error bars, or per-agent tables, so the size of the improvement is not available from the arXiv record. It does list three base agents (CoF, DeepEyesV2, and Metis) and five evaluation benchmarks, which shows the calibration is intended to transfer across existing multimodal tool-use systems rather than only a new model. The paper was accepted to AAAI 2027.

## Methodology

Rotus is a post-training calibration stage. Its rewards cover valid refusals with a specific missing-evidence explanation, plus a tool-use penalty when an agent takes more interaction steps than the shortest successful tool-using rollout for that query. Training and evaluation use HARD and HARD-X, which the authors constructed for tool-demanding refusal behavior, plus MoHoBench, VizWiz, POPE, and MM-SafetyBench. Zero-shot evaluation tests the calibrated agents on those benchmarks. The abstract does not give the reward weights, optimization algorithm, training data volume, or whether the benchmarks overlap with HARD-X training; those details are needed to assess leakage and reproducibility.

## Practical Applicability

If you fine-tune a multimodal agent that calls tools, add an unanswerable-question slice to your evaluation before shipping. Refusal collapse means a higher tool-use score can hide a worse abstention rate. Rotus suggests rewarding refusals that name the missing evidence and penalizing detours beyond the shortest successful tool path. That reward structure is worth piloting with your own abstention dataset, but the paper's positive results need independent replication before you assume they transfer. Also verify that the agent is not simply refusing more often on answerable questions; answer accuracy is reported alongside refusal reliability here.

## Limitations & Critiques

The abstract reports no numeric scores, per-ablation results, or confidence intervals, so the scope of the reported improvement is unclear. HARD and HARD-X are new author-built benchmarks; without details on task sources, answerability labeling, and train/test separation, it is hard to rule out benchmark-specific tuning. The paper lists a project page (mmai.ewha.ac.kr/rotus) but no code URL on arXiv, so the calibration implementation was not verified. Five benchmarks cover visual and safety-related questions, but other modalities and long-horizon tool sequences are not shown. A penalty for extra tool steps could suppress useful exploration in some tasks, and the abstract does not analyze that trade-off. No independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

The arXiv page lists a project page but no repository for the Rotus calibration code. As of 2026-12-28, no independent reproduction of its refusal-benchmark results was found.

## Relation to the Arsenal

Rotus sits with multimodal tool-use and guardrail papers in agents-and-reasoning. It complements TRIPWIRE, which decides when an action needs escalation, and Audit Starvation, which examines whether oversight budgets cover every violation type. Rotus focuses on the model's own decision to abstain when evidence is missing.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40753)
- [arXiv](https://arxiv.org/abs/2612.40753) — record and abstract checked 2026-12-28
- [Project page](http://mmai.ewha.ac.kr/rotus) — listed in the arXiv comment; checked 2026-12-29
