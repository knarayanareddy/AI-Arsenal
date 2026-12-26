---
id: kuo-2026-muffin-shared-memory
title: "Muffin - A Shared Memory Buffer for Asynchronous AI Agents"
phase: agents-and-reasoning
venue: arxiv-preprint
year: 2026
authors:
  - "Kuo, P."
  - "Navaratnarajah, S."
  - "Frey, C."
  - "Shala, G."
  - "et al."
arxiv_id: "2610.31355"
arxiv_url: "https://arxiv.org/abs/2610.31355"
pdf_url: "https://arxiv.org/pdf/2610.31355"
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: not-reproduced
result_status: current
has_code: false
tldr: "Muffin replaces synchronous multi-agent debate with an asynchronous shared memory buffer and an orchestrator that routes only demanding queries to multiple agents, gaining 19.2 accuracy points while using 77.4% fewer tokens in the reported comparison."
key_contribution: "It introduces an inter-agent protocol where agents exchange intermediate findings through a shared buffer while keeping private reasoning local, and routes queries by reasoning demand so single-agent paths remain the default for simple requests."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - reasoning
  - orchestration
  - memory
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2610.31355 (title, authors and abstract checked via arXiv API). Independent: OpenAlex W7223310535 (https://openalex.org/W7223310535) records the paper with 0 citations; paper record matched. Abstract-level review; no reproduction attempted."
---

## Overview

Muffin addresses a coordination problem in multi-agent reasoning. The paper observes that single- and multi-agent systems are often on par on target-driven tasks, and that failures frequently come from ineffective exchange of critical information rather than from a lack of agents. Its alternative to synchronous multi-agent debate is an asynchronous protocol built around a shared memory buffer: an orchestrator routes queries by reasoning demand, demanding queries go to multiple agents, and those agents exchange intermediate findings through the buffer while their private reasoning stays local. The paper reports accuracy and cost results across 20 benchmark settings.

## Why it's in the Arsenal

- It removes the lockstep turn-taking of debate and replaces full-trace sharing with selective intermediate findings, which is a practical design for latency and context control.
- The orchestrator routes only demanding queries to multi-agent execution, so simple requests do not pay multi-agent overhead.
- The reported comparison against multi-agent debate includes both accuracy and token cost, which is more useful than accuracy alone for serving decisions.

## Core Contribution

The core contribution is an inter-agent protocol called Muffin, short for shared Memory bUFFer INference, used inside an asynchronous agent framework. An orchestrator first evaluates a query's reasoning demands and either handles it with a single agent or delegates it to a multi-agent setting. In the multi-agent path, agents read and write intermediate findings in a shared memory buffer asynchronously, while their private chain-of-thought remains local. This differs from debate paradigms that require synchronized turns and share full traces between agents. The buffer is a coordination substrate rather than a shared scratchpad for every token: agents publish findings and consume what they need, which reduces token exchange and lets work proceed without waiting for round boundaries.

## Key Results

- Muffin achieved the best accuracy in 17 of 20 benchmark settings in the 2026 evaluation, according to the abstract.
- Against multi-agent debate, the abstract reports an improvement of 19.2 accuracy points while using 77.4% fewer tokens, without requiring full-trace sharing.
- The abstract does not name the benchmarks, base models, or baseline configurations, and the 17-of-20 count does not state the margins or variance.

## Methodology

Muffin has two layers. The orchestration layer routes a query based on its estimated reasoning demand: simple queries stay on a single-agent path, while demanding queries are delegated to multiple agents. The coordination layer is a shared memory buffer that supports asynchronous exchange of intermediate findings. Each agent keeps its private reasoning local and publishes selected findings to the buffer; other agents can read those findings without receiving the full reasoning trace. This is intended to avoid the synchronization cost and context bloat of full-trace debate while still letting agents correct or build on one another's partial results. The paper compares this setup with established competitors across 20 benchmark settings. The full paper is needed for routing heuristics, buffer access semantics, and how conflicting findings are resolved.

## Practical Applicability

If you have a multi-agent debate prototype that is expensive because every agent reads every trace, this paper suggests a smaller coordination surface: route simple queries to one agent, and for hard queries exchange only intermediate findings through an asynchronous buffer. Keep private reasoning local unless a finding needs review, and log buffer writes with agent and timestamp so failures can be traced to stale or conflicting entries. Measure accuracy and total tokens against a single-agent baseline; the paper's claim is a better quality-cost trade-off than debate, not that multi-agent always beats a strong single agent.

## Limitations & Critiques

The abstract does not identify the 20 benchmark settings, base models, or routing thresholds, so the reported 19.2-point and 77.4% figures cannot be reproduced from the record alone. An orchestrator that decides which queries are demanding adds a classification step whose errors can send hard tasks to a single agent or easy tasks to an expensive multi-agent path. Shared buffers can hold stale or conflicting findings, and the abstract does not describe conflict resolution, provenance, or write permissions. Keeping private reasoning local may limit auditability when an action depends on an unpublished rationale. No code repository or independent reproduction was identified as of 2026-12-26.

## Reproductions & Follow-up Work

No independent reproduction or third-party evaluation was identified as of 2026-12-26. The paper is a 2026 preprint. It is related to other collective-agent work in this catalog, such as AgentFugue and ReM-MoA, but uses an asynchronous buffer rather than a shared reasoning hub or rated trace memory.

## Relation to the Arsenal

This entry belongs in `agents-and-reasoning` with `hu-2026-agentfugue` and `ping-2026-rem-moa` on shared reasoning and memory in multi-agent systems. It also relates to asynchronous orchestration patterns and workflow tools in the catalog. No verified implementation is named.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2610.31355)
- [arXiv](https://arxiv.org/abs/2610.31355) — record and abstract checked 2026-12-26
- [OpenAlex record](https://openalex.org/W7223310535)
