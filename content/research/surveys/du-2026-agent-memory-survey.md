---
id: du-2026-agent-memory-survey
title: "Memory for Autonomous LLM Agents: Mechanisms, Evaluation, and Emerging Frontiers"
phase: surveys
venue: arxiv-preprint
year: 2026
authors:
  - "Du, P."
arxiv_id: "2603.07670"
arxiv_url: "https://arxiv.org/abs/2603.07670"
pdf_url: "https://arxiv.org/pdf/2603.07670"
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: "This survey formalizes agent memory as a write-manage-read loop and reviews five mechanism families, the shift to multi-session agentic memory tests, and engineering concerns such as write-path filtering, contradiction handling, latency, and privacy."
key_contribution: "It provides a three-dimensional taxonomy of agent memory across temporal scope, representational substrate, and control policy, and connects five mechanism families to evaluation gaps and practical write-path, latency, and governance constraints."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - memory
  - research
  - stateful
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26: https://arxiv.org/abs/2603.07670 record (title, authors, abstract). Independent: OpenAlex citation record https://openalex.org/W7134857392 (176 citations; arXiv preprint). Abstract/metadata check; no reproduction.'
---

## Overview

This survey covers memory for autonomous LLM agents from 2022 through early 2026. It starts from the problem that a single context window cannot capture what happened, what was learned, and what should not be repeated, and formalizes agent memory as a write-manage-read loop coupled with perception and action. It then organizes the design space and reviews mechanisms, evaluation practice, applications, and the engineering constraints that determine whether memory helps in production. The paper is single-authored and presents a structured synthesis rather than an experimental benchmark.

## Why it's in the Arsenal

- It gives a complete lifecycle vocabulary for agent memory: write, manage, and read, rather than only retrieval at query time.
- The five mechanism families span context-resident compression, retrieval-augmented stores, reflective self-improvement, hierarchical virtual context, and policy-learned management, which helps map products and papers to their actual approach.
- It addresses practical write-path concerns including filtering, contradictions, latency, and privacy, which are often missing from memory papers that focus on recall accuracy.

## Core Contribution

The survey's main contribution is a three-dimensional taxonomy spanning temporal scope, representational substrate, and control policy, paired with a write-manage-read formalization of agent memory. It examines five mechanism families in depth: context-resident compression, retrieval-augmented stores, reflective self-improvement, hierarchical virtual context, and policy-learned management. On evaluation, it traces a shift from static recall benchmarks to multi-session agentic tests that interleave memory with decision-making, and analyses four recent benchmarks that expose persistent gaps. It also reviews applications where memory is the differentiator, including personal assistants, coding agents, open-world games, scientific reasoning, and multi-agent teamwork, and discusses write-path filtering, contradiction handling, latency budgets, and privacy governance as engineering realities.

## Key Results

- The survey formalizes agent memory as a write-manage-read loop and proposes a taxonomy across temporal scope, representational substrate, and control policy (2026).
- It identifies five mechanism families and analyses four recent benchmarks that move evaluation from static recall to multi-session agentic tests, according to the abstract.
- The paper closes with open challenges: continual consolidation, causally grounded retrieval, trustworthy reflection, learned forgetting, and multimodal embodied memory; it reports no experimental scores of its own.

## Methodology

The author synthesizes memory research from 2022 through early 2026 around the write-manage-read loop. The analysis classifies existing systems along temporal scope, representation substrate, and control policy, then examines five mechanism families and their trade-offs. Evaluation is reviewed historically: early static recall tests give way to multi-session agentic benchmarks that require memory to support decisions, and four recent benchmarks are analysed for remaining gaps. The survey then connects mechanisms to application domains and to engineering concerns such as contradiction handling, write-path filtering, latency budgets, and privacy governance. As a survey, the paper relies on literature synthesis rather than a systematic meta-analysis; the abstract does not specify search venues, inclusion criteria, or counts of reviewed systems.

## Practical Applicability

If you are designing memory for an agent, this survey means you should specify the full write-manage-read loop before choosing a store: what gets written, who filters or resolves contradictions, how memory is retrieved, and when entries expire or are forgotten. Use the five mechanism families to classify candidate approaches and to avoid treating vector retrieval as the only option. Include multi-session tasks in evaluation, and budget for the latency of memory maintenance as well as read time, because an accurate store that adds seconds per turn can still make a product unusable.

## Limitations & Critiques

As a survey, it does not provide controlled comparisons or measured effect sizes for the five mechanism families, so claims about which memory design works best must be checked in the primary papers. The coverage runs from 2022 to early 2026; memory is a rapidly moving area, so newer architectures after the cutoff are not covered. The abstract does not list the four benchmarks it analyses or explain how they were selected, making it hard to judge whether they represent personal assistants, coding agents, and enterprise use equally. No code repository or independent reproduction was identified as of 2026-12-26; no third-party critique was identified in the arXiv record.

## Reproductions & Follow-up Work

No empirical result is reproduced because this is a survey. It has no companion code repository or linked implementation in the arXiv record. The related entry `jiang-2026-agentic-memory-anatomy` focuses specifically on evaluation and system limitations of agentic memory and complements this survey's mechanism taxonomy.

## Relation to the Arsenal

This entry belongs in `surveys` and connects to agent-memory research in `agents-and-reasoning` and `retrieval-and-memory`, including `jiang-2026-agentic-memory-anatomy`, `karamchandani-2026-forged-reasoning-memory`, and `mouseli-2026-computation-not-memory`. It is a reference map for memory mechanisms, not an implementation.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2603.07670)
- [arXiv](https://arxiv.org/abs/2603.07670) — record and abstract checked 2026-12-26
- [Hugging Face Papers discussion](https://huggingface.co/papers/2603.07670)
