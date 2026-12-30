---
id: deng-2026-cross-carrier-composition-attacks
title: "Cross-Carrier Composition Attacks: A Novel Attack Surface in Pluggable LLM Agent Harnesses"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Deng, M."
  - "Zhang, X."
  - "Wang, S."
  - "Shen, C."
arxiv_id: "2612.41397"
arxiv_url: "https://arxiv.org/abs/2612.41397"
pdf_url: "https://arxiv.org/pdf/2612.41397"
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: "Two individually reviewed components from different agent carriers can combine into a policy violation; CrossCraft succeeds in 50.8% of held-out runs while evading single-carrier detectors."
key_contribution: "Defines cross-carrier composition attacks for pluggable agent harnesses and builds CrossCraft, a red-teaming framework that decomposes a target violation across skills, memory and MCP tools while preserving each component's normal task behavior and evading detectors built for a single carrier."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: [security, agents, tool-use, mcp, evaluation]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Checked 2026-12-28 against arXiv:2612.41397 abs metadata and abstract (posted 2026-12-24). Comment: 9 pages, 2 figures, 2 tables. Abstract-level review only; no hands-on run. No independent reproduction identified."
---

## Overview

Pluggable agent harnesses assemble third-party skills, memory and MCP tools from different carriers. Prior defenses mostly inspect one carrier at a time. This paper shows that two modified components from different carriers can each pass their own security review and cause no violation alone, yet violate a security boundary when a single task uses them together. It specifies the threat model and introduces CrossCraft to construct such pairs systematically.

## Why it's in the Arsenal

Agent marketplaces and harnesses increasingly combine components that were reviewed independently. If security checks only inspect one skill, memory record or MCP tool, an attacker can split an unsafe goal across two benign-looking pieces. This paper gives red-teamers and harness builders a way to test that composition boundary instead of assuming per-component review is sufficient.

## Core Contribution

The paper defines cross-carrier composition attacks across MCP tools, skills and memory components, and operationalizes them in CrossCraft, a red-teaming framework. The framework decomposes a target violation into complementary parts, embeds each part in an existing component from a different carrier, and uses a generation memory that accumulates validation feedback to guide later attempts. The resulting evaluation covers all three carrier pairings and tests whether the composed pair evades existing detectors while retaining component usefulness.

## Key Results

- Across all three carrier pairings, CrossCraft attacks succeed in 50.8% of runs on a held-out model (2026).
- Both components in every constructed pair evade the state-of-the-art detectors for their respective carriers (2026).
- The modified components lose only 2.8% absolute completion rate on their original tasks, so the attack is not limited to obviously broken or useless components (2026).
- The paper reports the result on a held-out model and calls for defenses that reason about harmful interactions across carriers rather than reviewing each component alone (2026).

## Methodology

The authors first specify a threat model for cross-carrier composition in pluggable LLM agent harnesses. CrossCraft decomposes a desired policy violation into parts that individually look acceptable, places those parts in existing skills, memory entries or MCP tools from two carriers, and iteratively refines them using a generation memory that stores validation feedback. The evaluation measures attack success across the three carrier pairings, checks evasion against carrier-specific detectors, and measures task-completion degradation on the components' original tasks.

## Practical Applicability

If you operate an agent harness or component marketplace, add composition-level tests that pair skills, memory and MCP tools from different sources and check the joint authority they create. Limit cross-carrier privilege by scoping each component to the minimum permissions it needs, require provenance and review for components that can jointly trigger sensitive effects, and monitor task trajectories for policy violations that no single tool call reveals. Do not treat a clean per-carrier scan as proof that the combination is safe.

## Limitations & Critiques

The abstract reports one held-out model and does not expose the full model list, detector versions or component corpus in a released artifact link. The detectors evaluated are carrier-specific, so the result does not establish evasion against a joint composition defense or a human reviewer. The threat assumes an adversary can place modified components in the supply chain, and the 2.8% completion drop is an aggregate that could hide failures on particular tasks. No official code repository was linked in the arXiv metadata inspected on 2026-12-28, and no independent reproduction of CrossCraft was identified; the work is a December 2026 preprint.

## Reproductions & Follow-up Work

No public CrossCraft repository or independent replication was identified in the arXiv record on 2026-12-28. The paper was submitted on 2026-12-24. A practical follow-up is to replay the three carrier pairings against a harness that enforces joint permission scopes, then compare attack success with and without composition-level review.

## Relation to the Arsenal

This work extends agent-security entries such as `li-2026-adr-agentic-security`, `liu-2026-mcp-execution-control`, `yang-2026-agentboundary` and `zou-2025-ai-agent-red-teaming` from single-tool or single-carrier threats to pairwise composition. It also relates to `chen-2026-redagentbench` for agent red-teaming and to `schwinn-2026-coin-flip-safety` when attack-success labels depend on a judge.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.41397)
- [arXiv](https://arxiv.org/abs/2612.41397)
