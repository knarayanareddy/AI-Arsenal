---
id: "yao-2026-lambda-meta-genesis"
title: "Lambda Meta Genesis: A Self-Programming Agent Framework with Scoped Procedural Memory"
phase: "agents-and-reasoning"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Yao, T."
  - "Hou, X."
  - "Liang, J."
  - "Guo, H."
  - "et al."
arxiv_id: "2612.40671"
arxiv_url: "https://arxiv.org/abs/2612.40671"
pdf_url: "https://arxiv.org/pdf/2612.40671"
code_url: null
venue_url: null
practical_applicability: "medium"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "Lambda Meta Genesis stores executable skills in hierarchical scopes and separates immediate applicability from long-term retention; it reports 88.5% on 757 LoCoMo questions and 91.2% on all 500 LongMemEval-S questions."
key_contribution: "Separates whether a learned procedure applies now from whether it should be retained or promoted across sessions, storing executable skills and workflows in hierarchical scopes so agents can reuse experience without parameter updates."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: ["agents", "memory", "planning", "stateful", "new-arrival"]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: "draft"
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.40671 abs page (HTTP 200) and arXiv API; posted 2026-12-24. Reports LoCoMo and LongMemEval-S accuracy only; no code URL or baseline table in abstract. Abstract-level review; no reproduction attempted."
---

## Overview

Lambda Meta Genesis (LMG) is a self-programming agent framework for long-horizon tasks. The authors argue that text-based memory forces an agent to reconstruct executable procedures, while skill libraries can retain procedures whose required context is missing in a new session. LMG introduces Memory Continuation (MC), which organizes experience in hierarchical scopes and separates two decisions: whether a procedure is immediately applicable, and whether it should be kept or promoted across sessions. The paper evaluates historical information retrieval and use on two long-term memory benchmarks.

## Why it's in the Arsenal

- It distinguishes applicability from retention: a skill may work in the current context without being safe to promote to every future session.
- It treats experience as executable procedures stored in scoped memory rather than as plain text or as model weights, which is a useful middle path for agents that cannot be fine-tuned continuously.
- It reports results on two widely used conversational-memory benchmarks, making the memory behavior comparable with other agent-memory work in this catalog.

## Core Contribution

The core contribution is Memory Continuation, a layered memory organization for executable experience. MC places skills and workflows in hierarchical scopes and evaluates immediate applicability separately from long-term retention and cross-session promotion. This avoids two failure modes the authors identify: retaining procedures that depend on context no longer present, and keeping only textual memories that leave the agent to rebuild executable steps. LMG operates without updating model parameters. The paper reports accuracy on historical-information retrieval and utilization, with a stated focus on long-horizon tasks where accumulated experience should improve later sessions.

## Key Results

With Memory Continuation, the agent achieves 88.5% accuracy on 757 questions drawn from four LoCoMo conversations and 91.2% on all 500 LongMemEval-S questions. Those are the two accuracy figures reported in the abstract; the abstract does not list the baselines, the base model, retrieval budgets, or how many questions are answerable versus unanswerable. The paper positions these as evidence for historical information retrieval and utilization, not as a broad agent-task benchmark. No code repository is linked on the arXiv abs page.

## Methodology

LMG organizes experience within hierarchical scopes. Its Memory Continuation module separates the assessment of immediate applicability from decisions about long-term retention and cross-session promotion, allowing an agent to reuse executable skills and workflows without updating model parameters. Evaluation measures historical information retrieval and utilization on two long-term memory benchmarks: LoCoMo and LongMemEval-S. The abstract does not describe the scope hierarchy, how executable skills are represented or validated, or the promotion policy beyond the high-level separation. Those details are needed to reproduce the reported accuracy.

## Practical Applicability

For long-running assistants that accumulate procedures, LMG suggests splitting memory into two questions: can this procedure be applied in the current session, and should it be promoted to longer-term reuse? That separation is useful even if you do not adopt the full framework, because it prevents a one-off workaround from becoming a permanent skill. Store procedures with explicit scope and preconditions, log when they are promoted or rejected, and test with held-out conversations. The benchmark numbers are memory-retrieval accuracy, so do not read them as proof that the agent will execute those procedures correctly in new tasks.

## Limitations & Critiques

The evaluation covers two memory benchmarks, LoCoMo and LongMemEval-S, and reports accuracy without baseline scores or confidence intervals in the abstract, so the size of the improvement over alternative memory designs is unclear. The abstract does not name the base LLM or evaluate end-to-end task execution after retrieving a stored skill; it measures historical information retrieval and utilization. Executable procedural memory raises security and correctness questions that the abstract does not address: how self-written skills are validated, how stale or malicious procedures are revoked, and whether a skill promoted from one user context can leak into another. Hierarchical scopes may reduce that risk, but the promotion policy is not detailed here. No code URL is linked, and no independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

No LMG source code or LoCoMo/LongMemEval evaluation scripts appear on the paper page. As of 2026-12-28, no independent reproduction of its memory accuracy scores was identified.

## Relation to the Arsenal

LMG belongs with memory and planning papers in agents-and-reasoning, beside SkillWeave and Remnant. SkillWeave learns facts, skills, and applicability from conversational feedback; LMG emphasizes hierarchical scopes and promotion decisions for executable skills; Remnant studies what remains after a memory item is deleted. Together they cover learning, retaining, and deleting agent experience.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40671)
- [arXiv](https://arxiv.org/abs/2612.40671) — record and abstract checked 2026-12-28
