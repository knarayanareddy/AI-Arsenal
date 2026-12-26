---
id: froger-2026-gaia2
title: 'Gaia2: Benchmarking LLM Agents on Dynamic and Asynchronous Environments'
phase: evaluation-and-safety
venue: iclr
year: 2026
authors:
  - Froger, R.
  - Andrews, P.
  - Bettini, M.
  - Budhiraja, A.
  - et al.
arxiv_id: '2602.11964'
arxiv_url: https://arxiv.org/abs/2602.11964
pdf_url: https://arxiv.org/pdf/2602.11964
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: Gaia2 evaluates LLM agents in dynamic, asynchronous environments with scenarios that evolve independently of agent actions; GPT-5 high led overall at 42% pass@1, with no model dominating across capabilities.
key_contribution: Introduces an asynchronous agent benchmark with write-action verifiers for fine-grained action-level evaluation, building on a consumer environment and the open-source Agents Research Environments platform, and exposes trade-offs between reasoning, efficiency and robustness.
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

Gaia2 is a benchmark for evaluating LLM agents in realistic, asynchronous environments. Unlike static or synchronous evaluations, its scenarios evolve independently of agent actions, requiring agents to respect temporal constraints, adapt to noisy dynamic events, resolve ambiguity and collaborate with other agents. Each scenario is paired with a write-action verifier so evaluation can be fine-grained at the action level and directly usable for reinforcement learning from verifiable rewards.

## Why it's in the Arsenal

- Most agent benchmarks freeze the environment between turns; Gaia2 tests the asynchronous, event-driven conditions that production agents actually face.
- Action-level write verifiers make it usable for both evaluation and RL training, and the open ARE platform supports extending scenarios.

## Core Contribution

Gaia2 contributes scenarios with independent environment dynamics, write-action verifiers and an evaluation on top of a consumer environment built with the open-source Agents Research Environments platform. Its results show that no model dominates across capabilities: top models differ on accuracy, time-sensitive task handling, speed and cost, and the paper highlights a persistent simulation-to-real gap.

## Key Results

- In the 2026 evaluation, GPT-5 (high) reached the strongest overall score at 42% pass@1 but failed on time-sensitive tasks; Claude-4 Sonnet traded accuracy and speed for cost; Kimi-K2 led open-source models with 21% pass@1.
- Gaia2 scenarios include independent environmental evolution, temporal constraints, noisy events, ambiguity resolution and multi-agent collaboration, each paired with a write-action verifier.
- The benchmark is built on a consumer environment with the open-source Agents Research Environments platform and is designed to be easy to extend.

## Methodology

Scenarios are constructed so the environment changes asynchronously and agents must act under time pressure and uncertainty. A write-action verifier checks state-changing actions, giving action-level scores and supporting RL from verifiable rewards. The authors evaluate proprietary and open-source state-of-the-art models and report overall and capability-specific trade-offs.

## Practical Applicability

If your agent operates against live, changing systems such as calendars, messages or web services, Gaia2 is a more realistic stress test than static task suites. Use its action-level verifier idea to check state changes directly, and pay attention to the reported weakness on time-sensitive tasks: an agent that scores well on reasoning may still miss deadlines or handle concurrent events poorly.

## Limitations & Critiques

Scores in the low tens of percent show the benchmark is hard, but the abstract does not report per-capability sample sizes, variance or judge/verifier reliability. The consumer-environment setting may not cover enterprise systems with stricter permissions and audit requirements. No code link was listed in the arXiv metadata checked on 2026-12-25, although the paper states that Gaia2 and the ARE framework are released; no independent reproduction was identified.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The arXiv record lists no code repository in its metadata; look for the linked Gaia2 and ARE release in the paper before attempting a replication.

## Relation to the Arsenal

Gaia2 sits in evaluation-and-safety with AgencyBench, Terminal-Bench and WebsiteBench, covering complementary agent environments. It is also relevant to training teams using reinforcement learning from verifiable rewards and to agents-and-reasoning work on long-horizon planning.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2602.11964)
- [arXiv](https://arxiv.org/abs/2602.11964) — abstract and submission history checked 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2602.11964)
