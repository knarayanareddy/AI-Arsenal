---
id: mouseli-2026-computation-not-memory
title: "Computation, Not Memory: Chain-of-Thought and State Tracking in LLM Agents"
phase: agents-and-reasoning
venue: arxiv-preprint
year: 2026
authors:
  - "Mouseli, P."
  - "Moayedi, M."
arxiv_id: "2610.25760"
arxiv_url: "https://arxiv.org/abs/2610.25760"
pdf_url: "https://arxiv.org/pdf/2610.25760"
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: not-reproduced
result_status: current
has_code: false
tldr: "In a lock-toggling file task, current per-step reasoning prevented most rule violations; retaining earlier reasoning helped less and failed when a later event made the earlier note wrong, so agents should reason at state changes rather than archive rationales."
key_contribution: "The paper separates reasoning as computation performed before an action from reasoning retained as text in the prompt, and shows with controlled counterfactual variants that current computation, not stored rationale, drives reliable tracking of a changing state."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - reasoning
  - memory
  - stateful
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2610.25760 (title, authors, v2 comment and abstract checked via arXiv API). Independent: OpenAlex W7223018586 (https://openalex.org/W7223018586) records 2 citations; paper record matched. Abstract-level review; no reproduction attempted."
---

## Overview

This paper asks a narrow but important question about agent memory: when reasoning helps an agent follow rules under a changing state, is the benefit from computing reasoning at the moment of action or from keeping earlier reasoning in the prompt? The testbed is a file-system task where background events toggle file locks without announcing the new value, so the agent must reconstruct the current lock state from history before moving files. Across Qwen3-8B and Qwen3.5-9B runs, the authors compare current reasoning, retained prior reasoning, both, and neither.

## Why it's in the Arsenal

- It challenges a common assumption behind long-context agent memory: storing prior rationales is not the same as maintaining state, because a note can become wrong after a later event.
- The counterfactual variants are unusually mechanical, including stale notes, filler text, reasoning from another history, and a correct state table, which makes the failure conditions concrete.
- It directly informs designs for agents that act on mutable external state, such as infrastructure, file systems, and workflow tools.

## Core Contribution

The contribution is a separation of two roles that are often conflated in chain-of-thought and memory work. Reasoning written before an action is computation that can update the agent's action in response to the latest event; reasoning retained from earlier turns is memory that can inform later actions only if it remains valid. Using file-lock toggles, the paper shows that most of the reduction in lock-violating commands comes from reasoning produced at the moment of action. Retaining earlier reasoning helps an agent that does not reason at each step and helps in longer episodes, but a retained note becomes hazardous when a later event invalidates it and the agent has no current reasoning to overwrite it.

## Key Results

- With Qwen3-8B and Qwen3.5-9B, most of the reduction in lock-violating commands came from reasoning generated at the moment of action, rather than from retaining earlier reasoning in the prompt (2026).
- Retaining earlier reasoning added little when the agent also reasoned at each step, but it helped an agent that did not reason and helped in longer episodes (2026).
- When a later event made a retained note wrong, an agent without current reasoning responded little, while an agent that reasoned at that step made its action follow the event (2026).
- Filler text, reasoning written for another history, and an accurate table of the state did not reproduce the rule-following benefit; giving the agent reasoning from a history that differed in one lock value made it act on that reasoning even against its own history, including after that value had been toggled for Qwen3-8B.

## Methodology

The environment consists of files whose lock states change when background events announce that a lock has been toggled, without giving the new value. To move files safely, the agent must reconstruct the current lock state from the event history. The authors vary what appears in the prompt: reasoning generated before the current action, earlier reasoning retained in context, or both, alongside controls such as filler text, reasoning from a different history, and an explicit state table. The v2 record adds longer episodes, retention without current reasoning, tests of retained notes and current reasoning after a state change, counterfactual pairs with a toggled lock, and readouts on outdated values. Comparing action errors and state readouts across these variants isolates whether current computation or stored text controls behavior.

## Practical Applicability

If your agent acts on mutable resources such as files, tickets, or cloud permissions, this paper means you should not rely on a stored reasoning note as the source of truth after a state-changing event. Recompute or verify the current state at the turn where the action occurs, and treat earlier rationales as untrusted context that may be stale. For incidents, log current reasoning separately from retained memory so a reviewer can tell whether a bad action came from an outdated note or from a wrong computation on current input.

## Limitations & Critiques

The testbed is a small synthetic file-system task with two Qwen model checkpoints, not production agents or a broad benchmark suite; behavior may differ with tool-use fine-tuning, larger models, or natural-language events that are more ambiguous than explicit lock toggles. The paper measures rule-following and state readouts in a controlled setting, so it does not establish how much current reasoning costs at scale or how long an episode can grow before recomputation becomes too expensive. The authors note that the state answer and the action depend on different parts of the prompt for Qwen3-8B, which complicates using a simple state readout as a proxy for safe action. No independent reproduction was identified as of 2026-12-26; the record is a preprint with a v2 revision.

## Reproductions & Follow-up Work

No independent reproduction or third-party evaluation was identified as of 2026-12-26. This is a recent preprint; OpenAlex lists 2 citing works as of 2026-12-26, but no independent reproduction was verified. The paper should be read alongside the adaptive-reasoning entries in this catalog, which focus on when to generate reasoning for cost reasons, while this work focuses on why current reasoning changes action under state updates.

## Relation to the Arsenal

This entry belongs in `agents-and-reasoning` with the current-vs-retained reasoning cluster, including `cheng-2026-race-adaptive-reasoning`, `yang-2026-ares-adaptive-reasoning`, and `jung-2026-alar-latent-agentic-reasoning`. It also connects to memory-focused entries in `retrieval-and-memory` and to tips about not trusting stale agent notes. No official code was verified, so `implemented_in` is empty.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2610.25760)
- [arXiv](https://arxiv.org/abs/2610.25760) — record, v2 comment, and abstract checked 2026-12-26
- [OpenAlex record](https://openalex.org/W7223018586)
