---
id: budgeting-agent-memory-selection-and-order
title: "Budgeting Agent Memory Selection and Order"
entry_type: guide
section: skills
description: "Treat memory as a budgeted policy: select distinct examples, test presentation order, and reserve fallback memory as a last attempt with a bounded loss account"
tags:
  - agents
  - memory
  - evaluation
  - inference
  - efficiency
related_entries:
  - context-engineering
  - agent-design
  - evaluation-methodology
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: active
enrichment_status: draft
enrichment_notes: "Draft 2026-12-28. Primary sources: arXiv:2612.38351 (AdaMem; Xiaolong Sun, Liang Chen; posted 2026-12-23) and arXiv:2612.41406 (Memory in the Last Place; Mehmet Iscan; posted 2026-12-24). Both checked at abstract level; no code link identified and no hands-on run."
---

## Overview

Two papers posted on consecutive days make a practical point about agent memory: more retrieved experience is not automatically better. *AdaMem* (2026-12-23) shows that similar memories repeat information and that presentation order affects a frozen model's performance; it trains a pointer policy to select and order distinct examples within a prompt budget. *Memory in the Last Place* (2026-12-24) studies coding agents and finds that an unsuitable memory can make an agent fail a task it would solve alone; its rule gives the model no memory first, then a single record in a clean context only after all attempts fail, with a shared loss budget. Read together, they argue for treating memory as a budgeted policy with explicit fallbacks, not as a default block of retrieved text.

## Why It's in the Arsenal

[Context Engineering](./context-engineering.md) covers what to put in the prompt; this guide covers which memory to put there and when to withhold it. [Agent Design](./agent-design.md) warns about unbounded loops; the last-place rule is a concrete stop condition for memory use. The two papers also give a useful evaluation frame: compare memory against a no-memory baseline and report both gains and harm.

## Key Features

- AdaMem retrieves candidates, then uses a Transformer pointer policy to select and order distinct examples for a frozen LLM. It trains the selector with SV-GRPO, rewarding task success and diversity while giving extra credit to successful sequences the selector was less likely to choose.
- With Qwen3-32B-Instruct, AdaMem reports leading results on seven benchmarks; against Memento it raises ALFWorld success from 53.2% to 54.6% and BREAK SARI from 84.2 to 87.6. Ablations attribute gains to both selection and presentation order.
- Memory in the Last Place runs the LLM without memory first. Only after all attempts fail does it place one record in a clean context for a last attempt, kept only when it passes tests.
- Last attempts share a prepaid loss account. On 274 faulty MBPP+ and 108 HumanEvalFix functions, the last-place rule gained a net 0.461 solved functions per failed one over another retry (95% CI 0.346–0.576), while a budget of 5 held maximum net loss to 4.0 functions against 30.8 without a budget in 400 replayed streams.
- The coding-agent rule never replaces a solution that already passed tests, and a record that only described the fault gave the smaller model no significant gain.

## Architecture / How It Works

A practical memory pipeline has four stages: candidate retrieval, selection, ordering, and a fallback policy. Candidate retrieval should over-fetch so the selector can choose distinct evidence rather than accept the top-k rank. Selection is a policy problem: a learned pointer, a diversity-aware reranker, or a deterministic rule can all fill a fixed token budget, but the policy must know the budget and avoid near-duplicate examples. Ordering is part of the policy too; because later examples can dominate a prompt, test at least two orderings rather than assuming retrieval score order is neutral.

The last-place rule changes the control flow. First run a memory-free baseline. If it succeeds, stop; memory cannot improve a solved task and can only add harm. If it fails every attempt, use one memory record in a clean context and count the attempt against a shared loss budget. The budget makes the worst case explicit: an incorrect record that passes weak tests can consume budget and trigger review. The rule relies on tests or a human catching bad outcomes, so it is not a licence to trust memory without verification.

## Getting Started

1. Measure a no-memory baseline on your task set. Record solved tasks, attempts, and cost before adding any memory.
2. Add retrieval but hold the token budget fixed. Compare top-k retrieval, a diversity-aware selector, and an ordering switch; inspect whether repeated memories crowd out distinct ones.
3. Log which memory IDs were selected, their order, and whether each was necessary. A memory that never changes the answer still consumes context and can be removed.
4. For coding or other test-verifiable tasks, try a last-place policy: no memory first, one record only after failures, keep the attempt only if tests pass, and cap the total loss or extra attempts per batch.
5. Report both the gain over another retry and the harm from bad records. The paper's own comparison shows a small loss against stopping even when the record helps in some cases.
6. Re-check when the model or task distribution changes; selector policies and memory applicability are not static.

## Use Cases

1. **Prompt-budgeted assistants:** choose a small set of distinct past examples when the context window cannot hold the full history.
2. **Coding agents with issue history:** avoid injecting a similar but stale repair until the agent has tried the task without it.
3. **Customer-support agents:** rank past resolutions by diversity and task outcome, and test whether order changes the response.
4. **Evaluation of memory features:** compare against a no-memory baseline and report cost, success, and harmful reuse separately.

## Strengths

The papers provide concrete evidence that selection and order matter, not just retrieval recall. AdaMem's ablations separate those two effects, and the last-place rule offers a simple safety mechanism for memory that can hurt. Both designs are compatible with existing retrieval infrastructure; neither requires retraining the base model.

## Limitations / When NOT to Use

Both entries are abstract-level reviews; no official code link was identified in either arXiv record, and neither result has an independent reproduction in this review. AdaMem requires training a selector and is evaluated with specific models and seven benchmarks; its SARI and ALFWorld gains are modest and may not transfer. The last-place paper evaluates MBPP+ and HumanEvalFix with Qwen models, and its guarantees assume assessments are correct and one issue does not affect another. A last-place fallback adds attempts and latency, so it may be unsuitable for strict real-time systems. If memory is required for compliance or personalisation, a no-memory baseline may not be a viable production mode; use the last-place idea selectively instead.

## Integration Patterns

Use [Context Engineering](./context-engineering.md) to define the overall prompt budget and [Evaluation Methodology](../core-concepts/evaluation-methodology.md) to design the no-memory and memory comparisons. For coding agents, connect this guide with [Verifying Agent Completion with Production Replay](./verifying-agent-completion-with-production-replay.md), because passing local tests does not prove a change survives deployment. For deletion and security concerns, see [Auditing Agent Memory Deletion](./auditing-agent-memory-deletion.md) and [Guarding Memory-Driven Tool Calls](./guarding-memory-driven-tool-calls.md).

## Resources

- [AdaMem: Adaptive Memory Selection and Ordering for LLM Agents via Reinforcement Learning](https://arxiv.org/abs/2612.38351) — arXiv:2612.38351, posted 2026-12-23.
- [Memory in the Last Place: Stored Records for Coding Agents with a Bounded Net Loss](https://arxiv.org/abs/2612.41406) — arXiv:2612.41406, posted 2026-12-24.
- [Context Engineering](./context-engineering.md)
- [Evaluation Methodology](../core-concepts/evaluation-methodology.md)
- [Verifying Agent Completion with Production Replay](./verifying-agent-completion-with-production-replay.md)

## Buzz & Reception

Both papers were posted to arXiv within one day of each other and focus on failure modes of retrieved agent memory. The arXiv metadata did not list official code for either paper when checked on 2026-12-28. No independent reproduction or production report was identified.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
