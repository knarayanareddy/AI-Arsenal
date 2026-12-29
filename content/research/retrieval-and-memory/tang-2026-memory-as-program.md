---
id: tang-2026-memory-as-program
title: "Memory as Program: Should Agents Run Their Experience Instead of Rereading It?"
phase: retrieval-and-memory
venue: arxiv-preprint
year: 2026
authors:
  - "Tang, T."
  - "Li, Y."
  - "Shao, J.-J."
  - "Yin, H."
arxiv_id: "2612.38570"
arxiv_url: https://arxiv.org/abs/2612.38570
pdf_url: https://arxiv.org/pdf/2612.38570
code_url: https://github.com/MemoryAsProgram/MemAP-code
venue_url: null
practical_applicability: medium
reproduction_status: code-available
result_status: current
has_code: true
tldr: "MemAP turns agent memory into executable programs that retrieve experience, compute return-grounded action values and enforce admissibility constraints instead of leaving retrieved memories as advisory prompt context."
key_contribution: "Introduces a programmable symbolic memory interface plus program-state adaptation for LLM agents: program definitions stay fixed while interaction feedback revises where stored experience applies and how it affects action selection."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - memory
  - agents
  - reasoning
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: arXiv:2612.38570 abs page (posted 2026-12-23; comment says ICLR 2027; code URL HTTP 200). Hugging Face Daily Papers 2026-12-24: 15 upvotes. Abstract-level check; no hands-on run."
---

## Overview

Most agent memory systems retrieve past successes and failures and paste them into the next prompt, leaving it to the model to decide whether and how to use them. MemAP instead expresses the agent's control policy through executable programs configured by accumulated experience. The programs expose memory traces through a symbolic interface, compare decision contexts, compute return-grounded action values and enforce admissibility constraints. The paper reports WebArena results and tests whether the same program state transfers to held-out websites.

## Why it's in the Arsenal

- It makes the boundary between memory retrieval and action selection explicit: memories do not merely advise, they configure executable policy state.
- The ablation separates executing experience from rereading it, which is a useful design test for agent-memory builders.
- It reports transfer to unseen sites, a harder question than repeating the same benchmark after adding more stored traces.

## Core Contribution

MemAP introduces a programmable symbolic memory layer and a program-state update rule. Stored experience is exposed through programs that can compare the current decision context with stored contexts and use the associated interaction feedback. During execution, a program retrieves transferable precedents, computes action values grounded in observed returns, enforces admissibility constraints, and uses novelty to guide exploration when return support is insufficient. Interaction feedback then updates the program state, revising the applicability of stored experience without changing the program definitions. This keeps the control logic inspectable while allowing the memory to adapt.

## Key Results

- On WebArena, MemAP reached 61.9% success with GPT-4o, outperforming the evaluated memory-based baselines in overall success, and reached 68.7% with GPT-5, as reported in 2026.
- Ablations showed that executing the same experience outperformed contextual reuse, and that adapting the program state further improved success (2026).
- At the largest tested memory scale, MemAP achieved twice A-MEM's Hit@5 for transferable-precedent retrieval and transferred fixed source-site memory to held-out real-world websites with higher success and shorter successful trajectories than A-MEM (2026).

## Methodology

The framework separates program definitions from program state. Memory traces are exposed through a programmable symbolic interface, so a program can inspect its current decision context, query stored experience and compare return-grounded values. Admissibility constraints are evaluated inside the program rather than left to the language model to infer from prose. When stored returns do not support a decision, novelty drives exploration. After each interaction, feedback updates the program state, adjusting which stored experiences apply and how strongly they influence later action selection. Evaluations compare contextual memory reuse, program execution and state adaptation on WebArena, and test precedent retrieval and cross-site transfer at increasing memory sizes.

## Practical Applicability

If your agent repeatedly retrieves the same advice and then fails to act on it, try encoding the reusable part of that experience as a small executable policy rather than another prose memory. Keep admissibility rules explicit in the program interface, and log which stored precedents drove each action value so you can audit state updates. Compare program execution with contextual reuse on your own task before adopting it, because the paper's advantage is tied to action selection rather than to answer generation.

## Limitations & Critiques

The abstract reports WebArena success rates and retrieval hit rates but omits task counts, run counts and confidence intervals, so the size of the advantage is hard to judge from the summary alone. The approach assumes that experience can be exposed through a symbolic program interface and that feedback can meaningfully update program state; action spaces that are mostly unstructured tool use may be harder to represent. Program definitions remain fixed, which limits how far the control logic itself can adapt when the environment changes. Code is available, but this review did not execute it, and no independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28. The linked MemAP-code repository returned HTTP 200 and is the main path for replication. Follow-up work should test whether program state survives site redesigns, compare symbolic programs with learned policy heads, and report run variance on WebArena and other interactive benchmarks. The transfer result on held-out websites is encouraging but is not yet a long-term maintenance study.

## Relation to the Arsenal

MemAP extends the agent-memory line represented by MemGPT-style paging and newer systems such as AdaMem and CertMem. Where those systems focus on what to store, retrieve or trust, MemAP focuses on how retrieved experience controls action selection. It also connects to tool-use reliability and ReAct-style loops: the program interface is an explicit alternative to asking the model to infer procedural rules from context.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.38570)
- [arXiv](https://arxiv.org/abs/2612.38570)
- [Official Code](https://github.com/MemoryAsProgram/MemAP-code)
- [Hugging Face Papers](https://huggingface.co/papers/2612.38570)
