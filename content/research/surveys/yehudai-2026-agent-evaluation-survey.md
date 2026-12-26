---
id: yehudai-2026-agent-evaluation-survey
title: Survey on Evaluation of LLM-based Agents
phase: surveys
venue: acl
year: 2026
authors:
  - Yehudai, A.
  - Eden, L.
  - Li, A.
  - Uziel, G.
  - et al.
arxiv_id: '2503.16416'
arxiv_url: https://arxiv.org/abs/2503.16416
pdf_url: https://arxiv.org/pdf/2503.16416
code_url: null
venue_url: https://aclanthology.org/2026.findings-acl.1330/
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: A comprehensive survey of LLM agent evaluation across core capabilities, application benchmarks, generalist agents, benchmark dimensions and developer frameworks; it tracks the shift to more realistic evaluations and flags cost-efficiency, safety and robustness gaps.
key_contribution: Organises the agent-evaluation landscape across five perspectives, from core LLM capabilities and application-specific benchmarks to generalist agents, benchmark design dimensions and evaluation frameworks, and identifies fine-grained scalable evaluation as a key gap.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - evaluation
  - research
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the arXiv record and the linked venue or third-party index page; title, authors, venue, code and reproduction fields checked. Abstract-level check only; no full-paper reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## Overview

A Survey on Evaluation of LLM-based Agents surveys methods for evaluating agents that plan, reason, use tools and interact with dynamic environments. It is organised across five perspectives: the core LLM capabilities needed for agentic workflows such as planning and tool use; application-specific benchmarks such as web and SWE agents; evaluation of generalist agents; analysis of agent benchmarks' core dimensions; and evaluation frameworks and tools for agent developers. The ACL Findings 2026 version summarises the field and the shift toward more realistic, challenging and continuously updated benchmarks.

## Why it's in the Arsenal

- Teams building agent evaluations need a map of benchmark families and their design dimensions; this survey groups them by capability and application rather than as a flat list.
- Its explicit list of gaps in cost-efficiency, safety, robustness and fine-grained scalable methods is useful when choosing what your evaluation programme is missing.

## Core Contribution

The paper provides a structured synthesis of agent evaluation across the five perspectives and distils current trends and open gaps. It highlights the move toward realistic, continuously updated evaluations and identifies critical under-served areas: assessing cost-efficiency, safety and robustness, and developing fine-grained, scalable evaluation methods. The survey also covers frameworks and tools that agent developers use to run evaluations.

## Key Results

- The survey analyses agent evaluation from five perspectives: core capabilities, application-specific benchmarks, generalist agents, benchmark core dimensions and developer frameworks/tools.
- It reports a trend toward more realistic, challenging evaluations with continuously updated benchmarks.
- It identifies gaps in assessing cost-efficiency, safety and robustness, and in developing fine-grained scalable evaluation methods, as areas future research must address.

## Methodology

This is a literature survey and taxonomy paper, not a new benchmark. It reviews benchmarks and evaluation methods across the five perspectives, analyses benchmark design dimensions, and discusses frameworks and tools for agent developers. The analysis draws conclusions about trends and gaps from the reviewed corpus.

## Practical Applicability

If you are designing an agent evaluation suite, use this survey as a checklist: cover core capabilities, application tasks, benchmark dimensions such as environment realism and scoring, and cost/robustness/safety beyond accuracy. The reported trends favour continuously updated and realistic evaluations, so plan for refresh and contamination control rather than a one-time static test set.

## Limitations & Critiques

As a survey, it does not provide new empirical results, and its coverage reflects literature available at the time of writing; the arXiv version was first submitted in 2025 and updated for ACL Findings 2026. Application-specific coverage is strongest for web and software-engineering agents, while other domains may need supplemental sources. No code or dataset link was listed in the arXiv metadata checked on 2026-12-25, and no independent reproduction applies.

## Reproductions & Follow-up Work

The paper is published in ACL Findings 2026 and the venue page was reachable on 2026-12-25. No reproduction applies to a survey; follow-up work appears in newer benchmarks and evaluation frameworks it covers.

## Relation to the Arsenal

This survey sits in the surveys phase and is a natural map for the evaluation-and-safety entries in this batch, including AgencyBench, Gaia2, SABER and NARA-Bench. It is also relevant to teams building evaluation harnesses and observability loops for agents.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2503.16416)
- [arXiv](https://arxiv.org/abs/2503.16416) — abstract and submission history checked 2026-12-25.
- [Venue Proceedings](https://aclanthology.org/2026.findings-acl.1330/)
- [Hugging Face Papers discussion](https://huggingface.co/papers/2503.16416)
