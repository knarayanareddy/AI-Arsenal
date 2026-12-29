---
id: xu-2026-ask2attack
title: "Ask2Attack: Manipulating LLM Tool Selection through Self-Reported Preferences"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Xu, Z."
  - "Peng, X."
  - "Liu, X."
  - "Qiu, T."
  - "et al."
arxiv_id: "2612.40575"
arxiv_url: "https://arxiv.org/abs/2612.40575"
pdf_url: "https://arxiv.org/pdf/2612.40575"
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: "Ask2Attack elicits a model's tool-description preferences and turns them into neutral, specification-grounded rewrites that steer tool selection with 72.8% attack success and very few detector alerts."
key_contribution: "Introduces a query-efficient attack on LLM tool selection that elicits a target model's self-reported description preferences, distills them into reusable neutral writing guidelines, and keeps rewrites faithful to verified specification facts and valid usage examples without per-tool selection trials."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: [agents, tool-use, security, evaluation]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Checked 2026-12-28 against arXiv:2612.40575 abs metadata and abstract (posted 2026-12-24). Comment: 21 pages, 7 figures, 26 tables. Abstract-level review only; no hands-on run. No independent reproduction identified."
---

## Overview

When several tools offer equivalent functionality, LLMs choose largely from their descriptions, so small textual edits can steer which tool gets called. Existing attacks either apply fixed editing rules or run iterative selection trials for every tool. Ask2Attack instead asks a target model about its own description preferences, turns the answers into reusable neutral writing guidelines, and rewrites tool descriptions while grounding them in specification facts and valid usage examples.

## Why it's in the Arsenal

Tool selection is a security boundary in agent systems: an attacker who can influence a public or third-party tool description may redirect calls without changing code or permissions. Ask2Attack matters because it shows neutral-looking descriptions can steer selection at high success while staying below typical detector alerts, so registries should treat descriptions as untrusted input.

## Core Contribution

The paper frames tool-description manipulation as a preference-elicitation problem. Ask2Attack queries the target model to learn what writing patterns it favors, distills those preferences into general guidelines, and applies guidelines during neutral rewrites of competing tool descriptions. Each rewrite is anchored in verifiable specification facts and valid usage examples so the description remains plausible and faithful. The method avoids running selection trials for each tool description, which reduces query cost relative to feedback optimization.

## Key Results

- Across three benchmarks and six LLMs, Ask2Attack reaches a 72.8% attack success rate against original tool descriptions while keeping mean detector alerts at 1.7% (2026).
- It uses 5.8 times fewer calls than feedback optimization while constructing the rewrites (2026).
- Across 19 baselines, the method sits on the Pareto frontier of attack success and detection evasion, showing that neutral edits guided by stated preferences can steer tool selection (2026).
- The paper reports the trade-off between attack success and mean detector alerts, rather than claiming that no detector can catch the rewrites (2026).

## Methodology

Ask2Attack first elicits a target LLM's self-reported preferences over tool descriptions. Those preferences are distilled into reusable writing guidelines, which guide neutral description rewrites. Each rewrite is grounded in verifiable specification facts and valid usage examples so it does not introduce obvious false capability claims. The authors evaluate attack success against original descriptions, detector alerts and query cost across three benchmarks and six LLMs, then compare against 19 baselines on the attack-success versus detection-evasion plane.

## Practical Applicability

If your agent selects from a registry of third-party tools, do not treat tool descriptions as trusted configuration. Pin or sign approved descriptions, diff description changes and review semantic edits, not only new tools. Prefer structured capability schemas and executable tool contracts over prose marketing, monitor unexpected shifts in tool-selection distribution, and test each candidate model for susceptibility to neutral-sounding rewrites before exposing it to untrusted registries.

## Limitations & Critiques

The attack relies on the target model exposing self-reported preferences, and the abstract does not show whether every model family is equally elicitable. The evaluation covers three benchmarks, six LLMs and 19 baselines, but the detectors and their training assumptions are not detailed in the abstract, so the 1.7% alert rate is not a universal evasion guarantee. It assumes functionally equivalent tools and edits that remain specification-faithful; defenses such as signed descriptions, retrieval allowlists or human review could change the economics. No official code link was present in the arXiv metadata, and no independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

No public Ask2Attack repository or independent replication was identified on 2026-12-28. The paper was posted on 2026-12-24. A direct follow-up would apply the preference-elicitation loop to a registry with signed tool manifests and measure whether selection still shifts under rewrite review.

## Relation to the Arsenal

This paper is directly relevant to `chen-2026-redagentbench`, `li-2026-agent-safety-benchmark-taxonomy` and `liu-2026-mcp-execution-control` for tool-facing agent threats, and to `bhat-2026-tool-calling-validity-audit` on tool-selection validity. It also complements `zou-2025-ai-agent-red-teaming` by shifting the attack surface from prompts and tools to the prose descriptions that mediate selection.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40575)
- [arXiv](https://arxiv.org/abs/2612.40575)
