---
id: ping-2026-rem-moa
title: "ReM-MoA: Reasoning Memory Sustains Mixture-of-Agents Scaling"
phase: agents-and-reasoning
venue: arxiv-preprint
year: 2026
authors:
  - "Ping, H."
  - "Bhattacharjee, A."
  - "Zhang, P."
  - "Li, S."
  - "et al."
arxiv_id: "2606.24437"
arxiv_url: "https://arxiv.org/abs/2606.24437"
pdf_url: "https://arxiv.org/pdf/2606.24437"
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: not-reproduced
result_status: current
has_code: false
tldr: "ReM-MoA adds a ranked reasoning memory and diversified routing to mixture-of-agents pipelines, keeping accuracy gains as depth increases instead of plateauing or degrading."
key_contribution: "The paper identifies missing cross-layer reasoning memory as a limit on mixture-of-agents scaling and proposes a Reviewer Agent that ranks stored reasoning traces plus a routing scheme that shows different agents distinct mixes of successful and failed traces."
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
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2606.24437 (title, authors and abstract checked via arXiv API). Independent: ArXivSignals summary (https://arxivsignals.io/papers/2606.24437) confirms paper record; abstract-level review, no reproduction attempted."
---

## Overview

Mixture-of-Agents (MoA) systems improve inference-time reasoning by passing a query through layers of LLM agents, but the paper observes that existing variants degrade, plateau, or saturate as depth increases. ReM-MoA proposes two mechanisms to sustain scaling: a ranked reasoning memory that stores and orders traces from all layers, and a routing scheme that gives each agent a different combination of successful and failed traces so exploration stays diverse. The method is evaluated on five reasoning benchmarks spanning math, formal logic, code, knowledge, and commonsense.

## Why it's in the Arsenal

- It targets a concrete scaling failure in a widely used inference-time pattern: adding more MoA layers eventually stops helping or hurts.
- The memory keeps failed traces as well as successful ones and routes them diversely, which addresses a common cause of homogenized agent outputs.
- It reports results across five reasoning domains and across both depth and width scaling, not only a single benchmark.

## Core Contribution

The paper's first mechanism is a Ranked Reasoning Memory. A comparative Reviewer Agent stores reasoning traces from all layers and assigns them relative ranks, so later agents can draw on curated prior reasoning rather than the immediately preceding layer alone. The second mechanism, Curated Diversified Memory Routing, exposes different agents to distinct combinations of successful and failed traces, preserving exploration while still propagating high-quality reasoning. The authors also describe an optional multi-domain Reviewer distillation pipeline that uses frontier-model supervision to improve ranking quality. The claim is that structured cross-layer reasoning memory is a missing mechanism for scalable multi-agent inference, not that any larger base model is required.

## Key Results

- Across five 2026 reasoning benchmarks covering math, formal logic, code, knowledge, and commonsense, ReM-MoA outperformed prior MoA variants across both depth and width scaling, according to the abstract.
- The paper reports that its advantage over prior MoA variants widens with depth, which is the central evidence for sustained scaling rather than a flat gain at shallow pipelines.
- The abstract does not provide benchmark names, model backbones, layer counts, or numeric scores, so the magnitude of the gain and the compute cost are not available from the arXiv record alone.

## Methodology

ReM-MoA augments a layered MoA pipeline with persistent reasoning memory. After agents produce traces at a layer, a Reviewer Agent compares and ranks those traces; the ranked store persists across layers. A routing component then selects distinct subsets or combinations of successful and failed traces for different agents at the next layer, so each agent sees a different context instead of the same synthesized answer. An optional distillation pipeline trains a smaller Reviewer on multi-domain supervision from a frontier model. During inference, memory grows with pipeline depth, and the routing mechanism is responsible for converting that growing store into useful context without collapsing all agents onto the same reasoning path.

## Practical Applicability

If you run a mixture-of-agents or multi-round LLM pipeline and see gains flatten after two or three layers, this paper suggests two concrete levers: persist ranked traces across layers and vary which traces each agent sees. Keep failed traces in the memory with their outcomes so later agents can avoid repeating mistakes, and test depth scaling on your own tasks rather than assuming more layers help. Budget for a Reviewer Agent call and for storing traces, because the approach trades extra memory and review inference for better use of deeper pipelines.

## Limitations & Critiques

The abstract does not name the five benchmarks or the base models, and it reports no numeric gains, so the claim of wider advantage with depth cannot be sized from the record. A Reviewer Agent that ranks traces introduces another model call and another source of bias; if the Reviewer systematically prefers fluent but wrong reasoning, later layers may amplify that preference. Storing traces from all layers increases memory and context costs, and the abstract does not report latency or token usage for the reported settings. Failed traces can also leak task-specific dead ends into later examples that would benefit from a fresh approach. No code repository or independent reproduction was identified as of 2026-12-26.

## Reproductions & Follow-up Work

No independent reproduction or third-party evaluation was identified as of 2026-12-26. The paper is a 2026 preprint. It is related to other multi-agent work in this catalog, including AgentFugue and ReActNet, but each uses a different coordination mechanism and benchmark set, so no cross-paper ranking is claimed here.

## Relation to the Arsenal

This entry belongs in `agents-and-reasoning` with the mixture-of-agents and collective-reasoning cluster, including `hu-2026-agentfugue` and `tieu-2026-reactnet-workflow-graphs`. It relates to memory and orchestration entries elsewhere in the catalog, but no verified implementation is named.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2606.24437)
- [arXiv](https://arxiv.org/abs/2606.24437) — record and abstract checked 2026-12-26
- [Hugging Face Papers discussion](https://huggingface.co/papers/2606.24437)
