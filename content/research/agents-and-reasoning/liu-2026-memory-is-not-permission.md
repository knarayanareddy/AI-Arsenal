---
id: "liu-2026-memory-is-not-permission"
title: "Memory Is Not Permission: Guarding Tool Calls Driven by Agent Long-term Memory"
phase: "agents-and-reasoning"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Liu, C."
  - "Li, X."
  - "Liu, X."
arxiv_id: "2612.40629"
arxiv_url: "https://arxiv.org/abs/2612.40629"
pdf_url: "https://arxiv.org/pdf/2612.40629"
code_url: null
venue_url: null
practical_applicability: "medium"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "Memory Is Not Permission defines authorization amplification from long-term memory and proposes ATLAS-Scope, an authorization control plane that compiles delegation receipts and mediates tool arguments; it reports 0.84% unauthorized tool-call success at 95.56% benign success."
key_contribution: "Separates memory content from executable authority by compiling authenticated delegations into argument-level receipts, preventing authority expansion across summarization, merging, updating, and replay, and checking sensitive tool arguments before execution."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: ["agents", "memory", "tool-use", "security", "guardrails", "new-arrival"]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: "draft"
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.40629 abs page (HTTP 200) and arXiv API; posted 2026-12-24. Reports ten model-dataset panels, five models, two authorization benchmarks, and three named attacks; no code URL. Abstract-level review; no reproduction attempted."
---

## Overview

Long-term memory lets an LLM agent reuse information across sessions, but it also lets poisoned, tampered, or stale memories influence actions with external effects. The paper calls the resulting problem authorization amplification: memory content is treated as if it carried authority over tool arguments, even when summarization, merging, updating, or replay has detached it from its original purpose and provenance. The authors build a benchmark for this failure across common memory transformations and propose ATLAS-Scope, an authorization control plane that separates memory content from executable authority. Evaluation spans five models and ten model-dataset panels.

## Why it's in the Arsenal

- It names a specific agent-security failure that sits between prompt injection and access control: memory-derived content acquiring tool authority it never had.
- The defense is structural rather than a filter on memory text: authenticated delegations become argument-level receipts, and authority is prevented from expanding during derivation.
- It evaluates against three named memory-poisoning attacks (AgentPoison, MINJA, and FragFuse), which makes the threat model concrete enough to compare with other guardrail work.

## Core Contribution

The main conceptual contribution is the separation between informational use of memory and authority over tool arguments. ATLAS-Scope compiles authenticated delegations recorded in memory into argument-level authorization receipts, prevents authority from expanding during memory derivation, and mediates sensitive arguments before a tool executes. Alongside the control plane, the paper constructs a benchmark for evaluating authorization amplification across common memory transformations. This turns a vague rule ("do not trust memory") into a concrete mechanism: receipts encode what a memory item is allowed to authorize, and derivation steps cannot add authority that the source delegation did not contain.

## Key Results

Across ten model-dataset panels spanning five models, two authorization benchmarks, and the AgentPoison, MINJA, and FragFuse attacks, ATLAS-Scope achieves an average unauthorized tool-call success rate (UTCS) of 0.84% and a benign task success rate (BTS) of 95.56%, with 0% UTCS in eight panels. The average shows the defense is not perfect: two panels retain some unauthorized success. The abstract does not identify which panels those are, the per-panel benign cost, or the latency overhead of argument mediation. The paper reports these as model-dataset panels rather than a production deployment.

## Methodology

ATLAS-Scope is an authorization control plane that sits between memory-driven planning and tool execution. It compiles authenticated delegations recorded in memory into receipts scoped to specific tool arguments, enforces a non-expansion property across derivations such as summarization, merging, updating, and replay, and mediates sensitive arguments before a call executes. The evaluation uses two authorization benchmarks and attacks including AgentPoison, MINJA, and FragFuse across five models and ten model-dataset panels, reporting unauthorized tool-call success alongside benign task success. The abstract does not describe the receipt format, how delegations are authenticated initially, or how the control plane handles tools whose arguments are free-form text.

## Practical Applicability

For agents that combine long-term memory with side-effecting tools, the design principle is to never let a retrieved memory authorize an action by itself. A memory entry can supply facts or propose a call, but an authority record should specify which tool, argument, and scope it permits. ATLAS-Scope suggests storing that authority as receipts and checking arguments before execution. Start with the highest-risk tools (payments, file deletion, external messaging) and log both blocked and allowed calls to measure the benign-task cost. The paper's 95.56% benign success and 0.84% average unauthorized success are a trade-off to reproduce on your own tools, not a guarantee.

## Limitations & Critiques

The paper reports an average unauthorized tool-call success rate of 0.84%, not zero, and 0% in eight of ten panels, so the defense still fails on some model-dataset combinations whose identities are not listed in the abstract. The evaluation uses two authorization benchmarks and three named attack families; adaptive attacks that understand receipt construction are not covered in the abstract. The benign task success rate of 95.56% implies some loss on legitimate tasks, and the abstract does not report latency, false-positive categories, or the cost of attaching receipts to tool arguments. Free-form argument schemas, such as code or long text fields, may be difficult to mediate at the argument level. No code URL is linked, and no independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

No implementation of ATLAS-Scope or the authorization-amplification benchmark is linked on arXiv. No third-party reproduction of the ten-panel evaluation was identified as of 2026-12-28.

## Relation to the Arsenal

This paper belongs with the authorization cluster in agents-and-reasoning, alongside Policy Leases and Authorization-Preserving Context. Policy Leases addresses stale offline policy; Authorization-Preserving Context protects authority across summaries, checkpoints, and handoffs; Memory Is Not Permission focuses specifically on authority that leaks through long-term memory derivations before tool calls.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40629)
- [arXiv](https://arxiv.org/abs/2612.40629) — record and abstract checked 2026-12-28
