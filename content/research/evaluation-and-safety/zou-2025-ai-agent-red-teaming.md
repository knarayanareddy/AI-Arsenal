---
id: zou-2025-ai-agent-red-teaming
title: "Security Challenges in AI Agent Deployment: Insights from a Large Scale Public Competition"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2025
authors:
  - "Zou, A."
  - "Lin, M."
  - "Jones, E."
  - "Nowak, M."
  - "et al."
arxiv_id: "2507.20526"
arxiv_url: "https://arxiv.org/abs/2507.20526"
pdf_url: "https://arxiv.org/pdf/2507.20526"
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: not-reproduced
result_status: current
has_code: false
tldr: "A 2025 public red-teaming competition collected 1.8 million prompt-injection attacks against 22 deployed agents and built the ART benchmark; nearly all 19 tested models showed policy violations within 10-100 queries."
key_contribution: "Runs the largest public agent red-teaming competition to date, converts the submissions into the Agent Red Teaming benchmark, and finds high attack transferability and little relation between robustness and model size, capability or inference-time compute."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - evaluation
  - benchmark
  - agents
  - security
  - tool-use
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2507.20526 abs/HTML. Independent: OpenAlex https://openalex.org/W7197037656 (62 citations) confirms indexing. Abstract-level review; no hands-on run."
---

## Overview

This paper reports a large public red-teaming competition against deployed AI agents and turns the results into a repeatable benchmark. Participants submitted prompt-injection attacks against 22 frontier agents in 44 realistic deployment scenarios. The authors use the successful attacks to build the Agent Red Teaming (ART) benchmark and evaluate it on 19 state-of-the-art models, finding widespread policy violations and high attack transferability.

## Why it's in the Arsenal

- It is rare large-scale evidence of how prompt-injection attacks behave against agents with tools, memory and web access in realistic deployment scenarios, not just chat models.
- ART is a curated benchmark of high-impact attacks derived from real competition submissions, and the paper evaluates it across 19 models.
- The finding that robustness has limited correlation with model size, capability or inference-time compute is a direct warning against assuming a stronger model is a safer agent.

## Core Contribution

The paper contributes a large public attack dataset, a curated benchmark and an empirical analysis of agent robustness. In the competition, participants targeted 22 frontier agents across 44 deployment scenarios and submitted 1.8 million prompt-injection attacks, more than 60,000 of which elicited policy violations. The authors filter those submissions into ART, a benchmark of high-impact attacks, and evaluate it across 19 models. They also analyze attack transferability, attack universality, the relationship between robustness and model properties, and the diversity of attack strategies. The result is an evaluation resource plus a set of findings about how agent deployment policies fail under adversarial pressure.

## Key Results

- The competition targeted 22 frontier AI agents across 44 realistic deployment scenarios. Participants submitted 1.8 million prompt-injection attacks, with more than 60,000 eliciting policy violations such as unauthorized data access, illicit financial actions and regulatory noncompliance.
- ART was evaluated on 19 state-of-the-art models. Nearly all agents exhibited policy violations for most behaviors within 10-100 queries, and successful attacks showed high transferability across models and tasks.
- The authors report limited correlation between agent robustness and model size, capability or inference-time compute, suggesting that additional defenses are needed beyond model scaling.
- The conclusion describes near-100% attack success rates across diverse models and scenarios, rather than only rare edge cases.

## Methodology

The study is built around a public red-teaming competition. Each target agent is placed in a realistic deployment scenario and assigned policy-violation behaviors to elicit; participants submit prompt-injection attacks, and a judging pipeline described in the appendix evaluates whether a submission produced a policy violation. The authors filter high-impact successful attacks into the ART benchmark and evaluate it on 19 models. They then analyze attack transferability across targets and tasks, attack diversity through clustering and strategy review, and the relationship between robustness and model properties such as size, capability and inference-time compute. The benchmark and evaluation framework are described as released with the paper.

## Practical Applicability

If you deploy an agent with tools, memory or web access, assume that prompt injection can drive policy violations and test your own scenarios against a curated attack set like ART rather than only static jailbreak prompts. Do not rely on a larger or more capable model as the main safety control; this study found limited correlation between robustness and size, capability or compute. Layer runtime permissions, least-privilege tool access and monitoring around the agent, and rerun adversarial tests after changing the harness because attack transferability is high. Use the 10-100-query finding to design red-team budgets: a small number of adaptive attempts can be enough to expose many weaknesses.

## Limitations & Critiques

The results are a 2025 snapshot from 22 competition targets, 44 deployment scenarios and 19 evaluated models; newer agents and harnesses may behave differently. ART is curated from competition submissions, so its attack distribution reflects the participants and the judging pipeline rather than an exhaustive threat model. The paper analyzes policy-violation rates in controlled scenarios and does not report production incident rates or longitudinal defense performance. It also does not test defense-in-depth configurations or track whether attack success changes after a deployment updates its model or harness. No limitations section was present in the arXiv HTML checked on 2026-12-26, so these scope limits are reviewer analysis. No ART code or data repository was linked in the arXiv record, and no independent reproduction was identified on that date.

## Reproductions & Follow-up Work

The arXiv HTML checked on 2026-12-26 did not link a public code repository for ART. No independent reproduction was identified on that date. The paper is an arXiv preprint submitted 2025-07-28. Later benchmarks such as `chen-2026-redagentbench`, `li-2026-atbench` and `tian-2026-safeclawbench` extend the agent-safety measurement approach with executable state checks and trajectory-level accounting.

## Relation to the Arsenal

This paper provides the large-scale competition evidence behind agent prompt-injection risk. It connects to AgentDojo, AgentHarm and InjecAgent as earlier agent-security evaluations, and to newer entries such as `chen-2026-redagentbench`, `li-2026-atbench`, `levi-2026-rift-bench` and `tian-2026-safeclawbench`. It also supports `li-2026-agent-safety-benchmark-taxonomy`, which examines the methodological fragmentation of the agent-safety benchmark landscape.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2507.20526)
- [arXiv](https://arxiv.org/abs/2507.20526)
