---
id: "memory-retrieval-token-budget"
title: "Conversational Memory Retrieval: Full Hybrid Ranking vs Budgeted Rerank Pool vs Procedural Store"
category: "data-strategy"
decision_type: "spectrum"
decision_summary: "Retrieve agent memory under a real token budget: compare full hybrid ranking, cross-encoder reranking of a bounded candidate pool, and scoped experience or procedural memory that retrieves past actions rather than prose."
approaches:
  - name: "Full Hybrid Ranking"
    description: "Score the whole memory pool with dense plus sparse retrieval and send the highest-ranked evidence, without sizing the candidate list or delivered context to a fixed token budget."
    when_to_use:
      - "The memory pool is small enough that every query can scan or rank all candidates cheaply."
      - "You are prototyping and do not yet know which evidence types matter."
    when_not_to_use:
      - "Delivered evidence must fit a tight context budget or answer latency is dominated by prompt length."
      - "A hybrid ranker favours candidates that are available but not actually sufficient to answer."
    tradeoffs:
      cost: "Low retrieval logic; token cost rises because ranking is not tied to delivered budget."
      latency: "Ranking may be fast, but larger delivered context increases generation latency."
      accuracy: "Koneru reports that at a 512-token budget, full hybrid ranking underperformed cross-encoder reranking of a top-50 pool by 22.6 points on LongMemEval and 11.0 on LoCoMo."
      complexity: "Low: one dense-plus-sparse index and a merge rule."
      flexibility: "High: no fixed candidate count to tune when the memory pool grows."
  - name: "Budgeted Candidate Pool With Cross-Encoder Reranking"
    description: "Build a bounded hybrid candidate pool, then rerank it with a cross-encoder and pack delivered evidence to the exact token budget. The budget becomes an explicit input to retrieval rather than an afterthought."
    when_to_use:
      - "Memory retrieval has a fixed context budget and must choose a small set of evidence items."
      - "You can run a cross-encoder over a bounded pool and measure delivered evidence separately from candidate recall."
    when_not_to_use:
      - "The candidate pool is so small that reranking cannot change the outcome."
      - "A fine-tuned reranker is unavailable and a zero-shot cross-encoder has not been checked on your domain."
    tradeoffs:
      cost: "Medium: a reranking pass over the top-50 pool and budget-aware packing."
      latency: "Reranking adds a pass over candidates, but smaller delivered context can offset generation cost."
      accuracy: "In the reported study, zero-shot reranking matched fine-tuned reranking and produced large gains over full hybrid ranking at 512 tokens."
      complexity: "Medium: tune pool size, budget, and packing separately from the first-stage retriever."
      data-requirements: "Needs memory items with timestamps and provenance so the budget is spent on the right evidence."
  - name: "Scoped Procedural or Mutation Memory"
    description: "Store executable procedures or structured records of past agent actions in hierarchical scopes rather than a flat prose store. The agent retrieves applicability and retention decisions, not only the most similar text."
    when_to_use:
      - "The agent repeats workflows and benefits from reusing what was tried, edited, and observed."
      - "Memory needs scope boundaries, such as per-session skills or mutation outcomes."
    when_not_to_use:
      - "The task is pure question answering over conversational history with no reusable procedure."
      - "You cannot define scope, promotion, or retirement rules for stored procedures."
    tradeoffs:
      cost: "Medium to high: structured records, scoped retrieval, and lifecycle operations."
      latency: "Scoped lookup can be faster than scanning all prose, but scope evaluation adds logic."
      accuracy: "Lambda Meta Genesis reports 88.5% on 757 LoCoMo questions and 91.2% on all 500 LongMemEval-S questions; MEM-GEPA reports 86.67% vs 82.78% for GEPA in one interactive tool-use study."
      complexity: "High: needs a schema for parent/child edits, scope, and promotion."
      flexibility: "Lower than a flat store across tasks; requires a policy for what crosses scopes."
key_factors:
  - "The delivered token budget, not only the size of the memory store."
  - "Candidate pool size and whether a cross-encoder reranker is available."
  - "Whether memory is conversational evidence, mutation history, or executable procedure."
  - "Whether scope and retention decisions must survive across sessions."
  - "How candidate availability is separated from delivered evidence in evaluation."
has_decision_framework: true
decision_tree: |
  flowchart TD
      Start["Agent must retrieve from long-term memory"] --> Budget{"Is a fixed token budget smaller than the full memory pool?"}
      Budget -->|"No, pool fits in context"| Full["Full hybrid ranking, with provenance fields"]
      Budget -->|"Yes"| Procedural{"Does the agent repeat workflows or reuse learned procedures?"}
      Procedural -->|"Yes"| Scoped["Scoped procedural or mutation memory"]
      Procedural -->|"No, conversational evidence"| Pool["Hybrid candidate pool plus cross-encoder reranking"]
      Pool --> Pack["Pack delivered evidence to budget and measure recall separately"]
      Scoped --> Budget2["Retrieve by scope and applicability, then pack to budget"]
      Full --> Audit["Check whether available candidates are actually delivered"]
      Pack --> Audit
      Budget2 --> Audit
confidence: "evolving"
tradeoffs_as_of: "2026-12-28"
related_decisions:
  - "choose-memory-solution"
  - "choose-reranking-strategy"
  - "choose-retrieval-strategy"
  - "choose-context-window-management-strategy"
common_mistakes:
  - "Evaluating retrieval by candidate recall while never measuring which evidence reaches the final prompt under the token budget."
  - "Assuming a fine-tuned reranker is required; the token-budget study reports zero-shot reranking matched fine-tuned reranking."
  - "Sizing the first-stage candidate pool without accounting for the delivery budget."
  - "Using one flat store for conversational facts and executable procedures when scope and retention rules differ."
  - "Treating memory retrieval as unrelated to deletion; the Remnant audit shows summaries and lineage can carry deleted facts forward."
tags: [agents, memory, retrieval, rag]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: "active"
enrichment_status: "draft"
---

## Overview

Memory retrieval is usually discussed as a recall problem, but the model only sees what fits in the delivered prompt. Three arXiv papers posted on 2026-12-23 and 2026-12-24 separate the layers: a token-budget study compares full hybrid ranking with reranked candidate pools for conversational memory, MEM-GEPA stores mutation experiences so an optimizer reuses what was tried, and Lambda Meta Genesis stores executable skills in hierarchical scopes with explicit applicability and retention. The shared lesson is that the retrieval contract must name the budget, the evidence type, and the scope, not just the index.

## The Decision

Use full hybrid ranking only when the memory pool comfortably fits the context or the system is still a prototype. When a fixed token budget is smaller than the pool, add a bounded candidate stage and a cross-encoder reranker, then pack delivered evidence to the budget. If the agent repeats procedures or optimization steps, choose a scoped procedural or mutation store instead of treating everything as prose. This choice is independent of the storage engine: a vector database can serve all three, but the data model and retrieval objective differ.

## Decision Framework

First compare the budget to the pool. If the pool fits, ranking simplicity wins. If it does not, define three separate metrics: whether the right candidate was in the pool, which evidence was delivered, and how many tokens were actually used. The token-budget study shows that these can diverge sharply; reranking a bounded hybrid pool mattered more than full-pool ranking under a 512-token budget. Next classify the memory: conversational facts need evidence packing, while repeated actions need mutation or procedure records with scope. Finally check deletion and provenance: a retrieval layer that surfaces summaries and entity links also needs a deletion policy.

## Approach Deep-Dives

**Full hybrid ranking.** Full hybrid ranking is a strong baseline for small memories and a useful candidate generator for larger ones. The token-budget paper reports that at 512 tokens, cross-encoder reranking of a hybrid top-50 pool beat full hybrid ranking by 22.6 points on LongMemEval and 11.0 points on LoCoMo. That does not make full ranking useless; it means ranking without a delivery budget optimises the wrong target. If you keep full ranking, measure delivered evidence and prompt length separately.

**Budgeted candidate pool with cross-encoder reranking.** Separate candidate availability from delivered evidence. Build a hybrid pool (50 candidates in the reported setup), rerank with a cross-encoder, and pack the highest-value items into the token budget. Zero-shot reranking matched fine-tuned reranking in the paper, which lowers the barrier for teams without labelled data. The open variables are pool size, how packed items are ordered, and whether timestamps or provenance outrank pure relevance. Track whether reranking improves the answer, not only whether it improves a ranking metric.

**Scoped procedural or mutation memory.** MEM-GEPA records each prompt mutation's parent instruction, motivating reflection, edit, outcome, and objective deltas, then retrieves relevant past mutations during later reflection. In its interactive tool-use experiment in NVIDIA NeMo Gym, it reports a best-checkpoint mean validation score of 86.67% versus 82.78% for GEPA across three runs. Lambda Meta Genesis goes further by storing executable skills in hierarchical scopes and separating immediate applicability from long-term retention; it reports 88.5% on 757 LoCoMo questions and 91.2% on all 500 LongMemEval-S questions. These stores are not just a different chunking scheme: they require schemas for parent-child edits, scope, and promotion, and they only pay off when the agent actually reuses procedures.

## Common Mistakes

- **Optimising recall without delivery.** A candidate that never fits the budget cannot help the answer; report candidate availability, delivered evidence, and realised token use separately.
- **Paying for fine-tuning before testing a zero-shot reranker.** The budget study found zero-shot reranking matched fine-tuned reranking in its setting.
- **Storing everything as flat text.** Mutation history and executable procedures need structure and scope; prose memory loses what was changed and why.
- **Ignoring deletion residue.** Summaries and lineage can retain a deleted fact even when the raw entry is gone; connect retrieval to the memory deletion policy.
- **Assuming token savings equal quality.** A smaller prompt can hide an important caveat; measure answer accuracy alongside token use.

## When This Guidance Might Be Outdated

This page is marked evolving because all three supporting papers are recent and limited in scope. The token-budget results use LongMemEval and LoCoMo at a specific 512-token budget; other budgets or domains may change the crossover. MEM-GEPA's abstract reports one interactive agent result and does not provide per-benchmark numeric tables, while Lambda Meta Genesis reports accuracy on two memory benchmarks rather than broad agent tasks. New rerankers or model-native memory could shift the boundary, so re-run the budget and pool-size sweep on your own traces.

## Related Decisions

- [Choosing an Agent Memory Architecture](../system-design/choose-memory-solution.md) decides the memory layers; this page decides retrieval and delivery under a budget.
- [Choosing a Reranking Strategy](./choose-reranking-strategy.md) covers dense-only versus cross-encoder versus LLM rerankers.
- [Dense vs Sparse vs Hybrid Retrieval](./choose-retrieval-strategy.md) covers the first-stage retriever.
- [Managing a Growing Context Window](../system-design/choose-context-window-management-strategy.md) covers truncation, summarisation, and offload.

## Resources

- [What Matters Under a Token Budget? An Empirical Study of Conversational Memory Retrieval](https://arxiv.org/abs/2612.40094) — arXiv:2612.40094, posted 2026-12-24; budgeted memory retrieval and reranking.
- [MEM-GEPA: Experience-Driven Evolution of LLM-Based Agents through Mutation Memory](https://arxiv.org/abs/2612.40020) — arXiv:2612.40020, posted 2026-12-23; mutation experience memory.
- [Lambda Meta Genesis: A Self-Programming Agent Framework with Scoped Procedural Memory](https://arxiv.org/abs/2612.40671) — arXiv:2612.40671, posted 2026-12-24; scoped procedural memory.
- [Decomposing the Residue of Deletion Requests in Agent Memory](https://arxiv.org/abs/2612.41075) — arXiv:2612.41075, posted 2026-12-24; deletion residue in memory stores.
- [Choosing an Agent Memory Architecture](../system-design/choose-memory-solution.md)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
