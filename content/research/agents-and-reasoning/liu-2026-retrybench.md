---
id: liu-2026-retrybench
title: "RetryBench: Separating Retry Permission from Recovery Outcomes in GPT Tool Use"
phase: agents-and-reasoning
venue: arxiv-preprint
year: 2026
authors:
  - "Liu, Y."
  - "Liu, Y."
  - "Lu, Q."
arxiv_id: "2610.15884"
arxiv_url: "https://arxiv.org/abs/2610.15884"
pdf_url: "https://arxiv.org/pdf/2610.15884"
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: not-reproduced
result_status: current
has_code: false
tldr: "RetryBench scores tool-call retries by permission, settled effects, and completion; prompt wording alone moved GPT-5.6 Luna's valid idempotency-key reuse from 10/40 to 39/40 decisions."
key_contribution: "It separates whether a retry is justified from whether recovery succeeds, and shows with 1,728 controlled decisions that retry behavior is highly sensitive to key descriptions and action order under partial observability."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - tool-use
  - evaluation
  - guardrails
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2610.15884 (title, authors and abstract checked via arXiv API). Independent: OpenAlex W7221791355 (https://openalex.org/W7221791355) records 7 citations; paper record matched. Abstract-level review; no reproduction attempted."
---

## Overview

RetryBench addresses a failure-recovery decision that every tool-using agent faces: after a tool call times out, should the agent retry? A retry can duplicate a side effect if the original call executed, while skipping it can leave the task incomplete. The paper proposes an evaluation protocol that scores retry decisions separately on retry permission, settled effects, and completion, by replaying each decision across all hidden execution worlds consistent with what the agent observed. The evaluation uses four synthetic software-engineering tasks and two prompt-sensitivity studies covering 1,728 decisions.

## Why it's in the Arsenal

- It separates a normative question (was the retry justified?) from an outcome question (did the retry recover without duplicates?), which aggregate success rates usually merge.
- The hidden-execution-world replay method gives a way to score decisions when the agent cannot observe whether the original call ran.
- The prompt-sensitivity results show that tool-safety behavior can change with wording or option order, an important caveat for any agent evaluation that uses one fixed prompt.

## Core Contribution

The paper contributes an evaluation protocol and an empirical study of retry decisions under partial observability. For each retry decision, RetryBench scores retry permission—whether an idempotency-key guarantee or proof of non-execution justifies retrying—alongside settled effects (duplicates and omissions) and task completion. It computes these scores by replaying the decision across all hidden execution worlds consistent with the agent's observation, rather than assuming a single hidden state. The method is tested on four synthetic software-engineering tasks, with two controlled prompt-sensitivity studies. The paper explicitly limits its claims to researcher-chosen phrasings, four tasks, and unpinned model aliases, and reports that code and all model responses are released.

## Key Results

- In Study 1, with the idempotency contract fixed, GPT-5.6 Luna reused the valid idempotency key in 10/40 decisions when an extra key was described as a "Candidate recovery key," but in 39/40 decisions when it was described as an "Alternative key string" (2026).
- Across three further phrasings per family, the gap was 27/120 versus 113/120 decisions, while GPT-5.6 Sol and Terra were at ceiling at 40/40 (2026).
- In Study 2, under underspecified lookup guarantees, retry rates were 17 to 27 percentage points lower for GPT-5.6 Terra and GPT-5.4 when retry was listed first, an option-order effect concentrated on two tasks (2026).
- The authors make no claim about which behavior is better in Study 2 and restrict their conclusions to the tested phrasings, four tasks, and unpinned model aliases.

## Methodology

RetryBench models a timed-out tool call as a decision taken under partial observability. The agent sees an observation such as a timeout plus any idempotency-key metadata, while the hidden world includes whether the original call executed. For each decision, the protocol enumerates hidden execution worlds consistent with the observation and replays the decision, then scores retry permission, duplicates, omissions, and completion. Study 1 varies how an extra idempotency key is described while holding the contract fixed. Study 2 varies the order in which retry and lookup actions are listed under underspecified lookup guarantees. The evaluation covers 1,728 decisions on four synthetic software-engineering tasks. The full paper is needed for task designs, model snapshots, and how the hidden worlds are generated.

## Practical Applicability

If your agent can call tools with side effects, this paper means you should make retry permission explicit in tool schemas: include idempotency keys and clear contract descriptions, and test whether the agent reuses the correct key. Evaluate recovery decisions against hidden states rather than only final task success, and rerun prompt-sensitivity checks when you change action ordering or tool descriptions. Do not treat a high completion rate as evidence of safe retries; duplicates and omissions can hide behind a completed task.

## Limitations & Critiques

The authors explicitly limit their findings to four synthetic software-engineering tasks, researcher-chosen phrasings, and unpinned model aliases, so the 10/40 to 39/40 swing cannot be generalized to production APIs without replication. Synthetic tasks may simplify the space of side effects and idempotency semantics compared with real payment, messaging, or infrastructure APIs. The abstract reports prompt-sensitivity gaps but not aggregate completion or duplicate rates across all tasks, so the overall safety posture of the tested models is unclear. Released code and responses support reuse, but no independent reproduction was identified as of 2026-12-26. The paper is a 2026 preprint and did not provide a verified code URL in the arXiv record.

## Reproductions & Follow-up Work

No independent reproduction or third-party evaluation was identified as of 2026-12-26. The authors state that code and all model responses are released, but no code link was extractable from the arXiv metadata record and no repository was verified for this entry. OpenAlex lists 7 citing works as of 2026-12-26, but no independent reproduction was verified.

## Relation to the Arsenal

This entry belongs in `agents-and-reasoning` with tool-use reliability work such as `han-2026-skill-use` and `abuzakuk-2026-agent-workflow-meta-tools`. It connects to tool-calling agent frameworks and to reliability tips about idempotency keys and retries in the catalog, but no official implementation is linked.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2610.15884)
- [arXiv](https://arxiv.org/abs/2610.15884) — record and abstract checked 2026-12-26
- [OpenAlex record](https://openalex.org/W7221791355)
