---
id: sun-2026-adamem
title: "AdaMem: Adaptive Memory Selection and Ordering for LLM Agents via Reinforcement Learning"
phase: retrieval-and-memory
venue: arxiv-preprint
year: 2026
authors:
  - "Sun, X."
  - "Chen, L."
arxiv_id: "2612.38351"
arxiv_url: https://arxiv.org/abs/2612.38351
pdf_url: https://arxiv.org/pdf/2612.38351
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: "AdaMem uses a Transformer pointer policy trained with SV-GRPO to pick and order distinct memories for a frozen LLM, instead of filling the prompt with redundant retrieved examples."
key_contribution: "Proposes an outcome-trained memory selector and orderer for frozen LLM agents, using Self-Verification Group Relative Policy Optimization to combine task success, diversity and extra credit for under-selected successful sequences."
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
enrichment_notes: "Verified 2026-12-28: arXiv:2612.38351 abs page (posted 2026-12-23; no code link). Abstract-level check; no hands-on run; no independent reproduction identified."
---

## Overview

LLM agents have limited prompt space for past experience, and retrieved examples often repeat the same information or arrive in an order that changes the model's behaviour. AdaMem retrieves a candidate memory set and uses a Transformer pointer policy to select and order distinct examples for a frozen LLM. The selector is trained from task outcomes rather than labels for the ideal memory sequence, and the paper evaluates it across seven benchmarks with multiple backbones.

## Why it's in the Arsenal

- It treats memory presentation order and redundancy as first-class decisions rather than assuming top-k retrieval is enough.
- The selector is trained on outcomes while the answering LLM stays frozen, which is a lower-cost integration path than fine-tuning the agent model.
- It reports separate ablations for sequential selection and ordering, helping teams decide which part of memory curation is worth implementing.

## Core Contribution

AdaMem adds a learned memory-selection layer between retrieval and generation. A Transformer pointer policy scores candidate memories and chooses an ordered subset for the frozen reader. Training uses Self-Verification Group Relative Policy Optimization (SV-GRPO), which rewards task success and diversity and adds extra credit when the selector assigns low probability to a sequence that nevertheless succeeds. The three signals are normalized separately, and their weights are adjusted using smoothed within-group variation while the sum of weights stays fixed. The policy therefore learns both which experiences to include and how to arrange them under a prompt budget.

## Key Results

- With Qwen3-32B-Instruct as the frozen reader and an SV-GRPO-trained Transformer pointer selector, AdaMem was tested on seven benchmarks against compared memory-selection methods. Against the Memento baseline, it raises ALFWorld success from 53.2% to 54.6% and BREAK SARI from 84.2 to 87.6 (2026).
- On AIME-25, MMLU-Pro and LiveCodeBench v5, the paper reports that the same selector also leads with two additional frozen backbones (2026).
- Ablations indicate that both sequential selection and presentation order contribute to the gain, rather than one mechanism explaining all of it (2026).

## Methodology

The retrieval stage returns candidate memories; the pointer policy then makes sequential choices over candidates, producing an ordered subset for the frozen LLM. SV-GRPO trains the selector from task outcomes without a separate gold ordering. It forms a group-relative advantage from task success, memory diversity and extra credit for successful trajectories the selector was unlikely to choose, normalizes the signals independently, and adapts their weights using within-group variation. The evaluation spans seven benchmarks and three backbones, with ablations that remove sequential selection or ordering to measure their separate contributions.

## Practical Applicability

If your agent's prompt is crowded with near-duplicate memories, try a small selector before changing the base model or retriever. Start with diversity-aware selection and an explicit ordering policy, then test whether outcome-based training of the selector adds enough to justify the training loop. Log which memories the selector dropped, because a gain in benchmark success can still hide useful rare examples that your production traffic needs.

## Limitations & Critiques

The arXiv page provides no code and the abstract gives only selected score deltas, not full per-benchmark tables or variance across training seeds. The policy is trained with an RL loop and depends on successful task rollouts; domains with expensive or unsafe exploration may be poor fits. The selector is evaluated with frozen LLM backbones and three models, while the effect of memory ordering on larger readers or long-context models is not established here. No independent reproduction was identified as of 2026-12-28, and the method has not been tested in a live production agent.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28, and no code link was listed on the arXiv page. A useful replication would publish training curves, seed variance and the distribution of selected memory counts, then test whether the policy transfers to a different retriever without retraining. Comparing SV-GRPO with simpler diversity penalties on the same candidate pool would clarify how much of the gain comes from reward shaping.

## Relation to the Arsenal

AdaMem complements memory-writing and retrieval papers such as CertMem and HandyMem by focusing on what reaches the frozen model's prompt. It is closer to context-selection work than to storage design, and it connects to tips about prompt token budgeting and repeated-example deduplication. Compare it with MemAP, which changes how memory drives action selection rather than only curating the context list.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.38351)
- [arXiv](https://arxiv.org/abs/2612.38351)
