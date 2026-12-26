---
id: jung-2026-alar-latent-agentic-reasoning
title: "Adaptive Latent Agentic Reasoning"
phase: agents-and-reasoning
venue: arxiv-preprint
year: 2026
authors:
  - "Jung, D."
  - "Shi, P."
  - "Zhang, Y."
  - "Zhang, J."
  - "et al."
arxiv_id: "2606.02871"
arxiv_url: "https://arxiv.org/abs/2606.02871"
pdf_url: "https://arxiv.org/pdf/2606.02871"
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: not-reproduced
result_status: current
has_code: false
tldr: "ALAR uses compact latent reasoning on routine agent turns and escalates to explicit chain-of-thought only when needed, cutting generated tokens by up to 43.6% on search and 84.6% on tool use while preserving or improving accuracy."
key_contribution: "It introduces a dual-mode agent reasoning framework that learns latent reasoning with agent actions as supervision anchors and optimizes the choice between latent and explicit reasoning per turn, instead of imposing one textual reasoning mode across a trajectory."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - reasoning
  - efficiency
  - tool-use
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2606.02871 (title, authors and abstract checked via arXiv API). Independent: ArXivSignals summary (https://arxivsignals.io/papers/2606.02871) confirms paper record; abstract-level review, no reproduction attempted."
---

## Overview

ALAR targets the mismatch between how thinking models are trained and how agents use them. Agents often emit verbose textual chain-of-thought before every action and spend reasoning effort nearly uniformly across turns, even when a turn is routine. The paper proposes two modes inside one agent: compact latent reasoning for simple turns and explicit chain-of-thought when deeper deliberation is required. It reports token savings on agentic search and tool-use benchmarks while keeping accuracy comparable or better.

## Why it's in the Arsenal

- It separates the form of reasoning from the amount of reasoning: routine steps use latent computation rather than trying to shorten textual CoT.
- Agent actions provide supervision anchors for learning latent reasoning, which is a concrete training alternative to hand-written reasoning traces.
- The reported token reductions are large on tool use (up to 84.6%) and search (up to 43.6%), making it relevant to teams paying per generated token in multi-turn agent loops.

## Core Contribution

ALAR's contribution is a dual-mode decoder policy for agents, not just a compression step applied to existing traces. The model learns a latent reasoning mode in which internal computation is not emitted as text, using the agent's chosen actions as anchors for what that latent state should support. It then learns a selection policy that keeps latent mode when it is sufficient for task success and switches to explicit chain-of-thought on harder decisions. The engineering effect is that explicit reasoning becomes a reserved resource for turns where deliberation changes the action, while the rest of the trajectory avoids textual reasoning tokens.

## Key Results

- On agentic search and tool-use benchmarks, the 2026 ALAR framework maintained comparable or better task accuracy while reducing generated tokens by up to 43.6% on search and up to 84.6% on tool use, according to the abstract.
- The paper frames the baseline as agents that generate verbose textual reasoning at every decision step and allocate effort nearly uniformly across turns.
- The abstract does not name the specific benchmarks or base models, and it reports upper-bound token reductions rather than mean per-task savings or a cost table.

## Methodology

ALAR trains two behaviors. First, it learns compact latent reasoning by using the agent's actions as supervision anchors, so the hidden computation is optimized to support the observed next action without requiring a textual rationale. Second, it optimizes the routing decision between latent reasoning and explicit chain-of-thought, rewarding latent mode when the task still succeeds and reserving explicit CoT for turns where the latent path is insufficient. During inference, the agent executes its normal tool-call loop; the difference is that easy turns update an internal latent state instead of emitting a long rationale, while hard turns produce visible chain-of-thought that can be inspected or retained in context. The approach depends on training data with successful trajectories and on a model architecture that supports a latent reasoning mode.

## Practical Applicability

If you serve agents with thinking models and want lower reasoning-token cost without setting one low-effort preset for the whole run, this paper suggests training a per-turn choice between latent computation and explicit chain-of-thought, using actions as weak supervision for the latent mode. Prototype the mode selection on traces where you can label which turns required deliberate search or planning. Keep explicit reasoning enabled for turns that change plan or handle conflicting tool output, and measure end-to-end success rather than token reduction alone.

## Limitations & Critiques

The abstract does not provide the benchmark names, model sizes, baseline definitions, or absolute accuracy numbers, so it is not possible to tell from the record whether the savings hold on tasks with long tool outputs or strict output formats. Learning latent reasoning with action anchors can hide errors: if an action is wrong but confident, the latent state receives no textual trace that a reviewer can inspect, which complicates debugging and auditing. The method requires training, not prompt-level configuration, so teams using closed-weight APIs cannot apply it directly without provider support. No independent reproduction or code repository was identified as of 2026-12-26; the reported token reductions are single-paper results.

## Reproductions & Follow-up Work

No independent reproduction or third-party evaluation was identified as of 2026-12-26. Other 2026 adaptive-reasoning work, including Ares and RACE, reduces reasoning cost with routing or supervision signals rather than latent modes. The abstracts do not share a benchmark matrix, so this entry does not claim superiority over those methods.

## Relation to the Arsenal

This entry sits in `agents-and-reasoning` with `yang-2026-ares-adaptive-reasoning` and `cheng-2026-race-adaptive-reasoning` as adaptive-cost methods, and with `mouseli-2026-computation-not-memory` on the function of per-step reasoning. It relates to the catalog's tool-use and agent-serving tools, but no official implementation was verified for `implemented_in`.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2606.02871)
- [arXiv](https://arxiv.org/abs/2606.02871) — record and abstract checked 2026-12-26
- [Hugging Face Papers discussion](https://huggingface.co/papers/2606.02871)
