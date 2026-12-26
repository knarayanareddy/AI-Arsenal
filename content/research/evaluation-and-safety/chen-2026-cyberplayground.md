---
id: chen-2026-cyberplayground
title: 'CyberPlayground: A Controllable Benchmark for Repository-Level Agentic Vulnerability Discovery'
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - Chen, Y.
  - Chen, L.
  - Li, J.
  - Wang, Z.
  - et al.
arxiv_id: '2612.18102'
arxiv_url: https://arxiv.org/abs/2612.18102
pdf_url: https://arxiv.org/pdf/2612.18102
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: Repository-level vulnerability discovery benchmark with 178 audit tasks and 501 synthesized vulnerabilities across 90 open-source projects; across nine frontier models even the strongest scored only 61.7% verified recall.
key_contribution: Synthesises novel, verified vulnerabilities rather than transplanting known CVEs, creating a controllable multi-dimensional benchmark that analyses how vulnerability structure shapes agentic auditing behaviour.
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - security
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

LLM agents are increasingly used to audit software repositories, but benchmarking agentic vulnerability discovery is limited by data sources: known CVEs risk pre-training contamination, and synthetic corpora often lack realism. CyberPlayground is a controllable benchmark for repository-level agentic vulnerability discovery with 178 audit tasks and 501 synthesised vulnerabilities across 90 real-world open-source projects. Instead of transplanting known CVEs, it generates novel vulnerabilities from local flaws to project-level flaws that require connecting clues across a codebase.

## Why it's in the Arsenal

- It addresses contamination and realism limits in security-agent evaluation, and it evaluates why agents miss vulnerabilities rather than only counting findings.
- The multi-dimensional task design lets teams test how vulnerability location, pattern and coexistence affect auditing performance.

## Core Contribution

CyberPlayground synthesises vulnerabilities and systematically verifies their realism, offering flexibility in where they reside, what patterns they exhibit and how coexisting ones interact. This makes it possible to curate a multi-dimensional benchmark and analyse how these factors shape agentic auditing behaviour. The benchmark includes outcome evaluation plus analysis of exploration scaling, vulnerability identification and audit exhaustiveness.

## Key Results

- CyberPlayground contains 178 audit tasks and 501 synthesised vulnerabilities across 90 real-world open-source projects, according to the 2026 paper.
- In the 2026 evaluation, nine frontier models showed the benchmark remains unsaturated: even the strongest model scored only 61.7% verified recall.
- Multi-dimensional analysis exposed structural bottlenecks across exploration scaling, vulnerability identification and audit exhaustiveness, revealing that current agentic auditing paradigms leave capability untapped.

## Methodology

The authors synthesise novel vulnerabilities, from local flaws to project-level flaws requiring clues scattered across a repository, and systematically verify their realism. They build 178 tasks across 90 open-source projects with controlled variation in location, pattern and co-occurring vulnerabilities. Evaluation runs nine frontier models and analyses verified recall plus exploration and audit behaviour along multiple dimensions.

## Practical Applicability

If you deploy or build security-auditing agents, CyberPlayground offers a contaminated-free-style testbed with varied vulnerability structures and a focus on verified recall. Use its finding that exploration scaling and audit exhaustiveness are bottlenecks: improving how an agent allocates audit effort across a repository may matter more than adding more prompting. Always confirm findings with independent verification, since the benchmark's recall metric relies on the paper's synthesis and verification process.

## Limitations & Critiques

Synthesised vulnerabilities may differ from naturally occurring bugs despite realism checks, and verification of recall depends on the benchmark's construction. The abstract reports 61.7% for the strongest model but not per-model recall, false-positive rates or how much audit compute each run used. No code link was listed in the arXiv metadata checked on 2026-12-25, and no independent reproduction was identified.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-25. The arXiv record lists no code repository; check the paper for benchmark release details before planning to use CyberPlayground for model comparisons.

## Relation to the Arsenal

CyberPlayground is an evaluation-and-safety entry that pairs with SABER on coding-agent safety and with security tooling entries. It is relevant to teams using agents for code review and repository auditing, where found vulnerability quality must be separated from raw recall.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.18102)
- [arXiv](https://arxiv.org/abs/2612.18102) — abstract and submission history checked 2026-12-25.
- [Hugging Face Papers discussion](https://huggingface.co/papers/2612.18102)
