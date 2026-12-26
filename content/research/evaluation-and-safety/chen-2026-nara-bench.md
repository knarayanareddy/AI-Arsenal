---
id: chen-2026-nara-bench
title: 'From Security to Safety: Towards Non-Adversarial Risks of AI Agents'
phase: evaluation-and-safety
venue: iclr
year: 2026
authors:
  - Chen, Y.
  - Li, J.
  - Liu, Y.
  - Hang, S.
  - et al.
arxiv_id: '2612.40619'
arxiv_url: https://arxiv.org/abs/2612.40619
pdf_url: https://arxiv.org/pdf/2612.40619
code_url: null
venue_url: https://openreview.net/forum?id=vQOOcJ16ZO
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: Defines non-adversarial agent safety risks and builds NARA-Bench, 1,800 executable risky tasks across 6 risk models, 12 scenario scopes, 45 tools and 7 outcome categories; current agents remain susceptible even under benign intent.
key_contribution: Introduces risk models for non-adversarial agent safety, captures causal pathways from risk triggers through inherent agent failures to unsafe actions, and generates executable evaluation tasks from those models at scale.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - guardrails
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

Agent Security research has focused on adversarial threats, while Agent Safety risks in non-adversarial settings are less clear. From Security to Safety clarifies Agent Safety as non-adversarial risks: harms caused by agents autonomously taking unsafe actions under benign user intent and without third-party attackers. It introduces risk models for causal pathways from risk triggers through inherent agent failures to unsafe actions, plus a unified framework and a task-generation pipeline called NARA-Bench.

## Why it's in the Arsenal

- Production agents can cause harm without an attacker, through over-eager or mis-scoped actions; this benchmark gives that failure class a concrete task suite.
- The risk-model framework separates triggers, agent failures and outcome categories, which is more diagnostic than a single safety-violation rate.

## Core Contribution

The paper contributes a clarification of non-adversarial agent safety, risk models connecting triggers to unsafe actions, a unified framework for organising those models, and a three-stage pipeline that turns abstract risk models into executable tasks. NARA-Bench is constructed from that pipeline with 1,800 executable risky tasks spanning 6 risk models, 12 scenario scopes, 45 tools and 7 risk-outcome categories, enabling end-to-end evaluation of agent safety in benign environments.

## Key Results

- NARA-Bench comprises 1,800 executable risky tasks spanning 6 risk models, 12 scenario scopes, 45 tools and 7 risk-outcome categories, according to the 2026 paper.
- Systematic evaluation showed that current agents remain susceptible to severe and diverse risky behaviours even in benign environments without third-party attackers.
- The three-stage generation pipeline translates abstract risk models into high-quality executable tasks, supporting high-fidelity end-to-end evaluation.

## Methodology

The authors first define risk models that trace causal paths from risk triggers through inherent agent failures to unsafe actions, and organise them in a unified framework. A three-stage task-generation pipeline converts these models into executable risky tasks. Evaluation runs current agents across the 45 tools and scenario scopes and measures risk outcomes by category.

## Practical Applicability

If you deploy agents that can change files, send messages, spend money or alter records, test them with benign user requests that permit unsafe shortcuts, not only with adversarial prompt-injection tests. Use NARA-Bench's risk-model categories to design your own review: identify triggers, the agent failure each permits and the outcome that matters, then add approval gates or scope limits accordingly.

## Limitations & Critiques

The benchmark is generated from risk models and covers 45 tools; coverage of custom enterprise tools and multi-agent settings is not established in the abstract. The abstract reports that agents remain susceptible but does not give per-model rates or confidence intervals. No code or dataset link was listed in the arXiv metadata checked on 2026-12-25, and no independent reproduction was identified.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The arXiv record lists no code or dataset repository; check the paper for the task-generation pipeline and release details before planning a replication.

## Relation to the Arsenal

NARA-Bench is an evaluation-and-safety entry that complements SABER (coding-agent operational safety) and AgentDoG2 (long-horizon risk alignment). It also connects to agents-and-reasoning work on permissions, guardrails and tool-use reliability.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40619)
- [arXiv](https://arxiv.org/abs/2612.40619) — abstract and submission history checked 2026-12-25; arXiv comments state acceptance at ICLR 2027.
- [Venue (ICLR 2027)](https://openreview.net/forum?id=vQOOcJ16ZO) — OpenReview record; reachable 2026-12-25.
- [alphaXiv](https://www.alphaxiv.org/abs/2612.40619) — third-party paper page; reachable 2026-12-25.
