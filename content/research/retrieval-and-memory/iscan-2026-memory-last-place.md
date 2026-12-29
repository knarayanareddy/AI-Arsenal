---
id: iscan-2026-memory-last-place
title: "Memory in the Last Place: Stored Records for Coding Agents with a Bounded Net Loss"
phase: retrieval-and-memory
venue: arxiv-preprint
year: 2026
authors:
  - "Iscan, M."
arxiv_id: "2612.41406"
arxiv_url: https://arxiv.org/abs/2612.41406
pdf_url: https://arxiv.org/pdf/2612.41406
code_url: null
venue_url: null
practical_applicability: medium
reproduction_status: no-code
result_status: current
has_code: false
tldr: "A last-place memory rule runs the coding agent without memory first, tries one stored record only after failure, and charges a shared prepaid loss budget to cap the harm of bad records while adding solutions."
key_contribution: "Defines a last-place record policy with a shared prepaid loss account, proves per-run bounded net loss under stated assessment and independence assumptions, and tests the policy offline on MBPP+ and HumanEvalFix function repair."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - memory
  - agents
  - code-gen
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: arXiv:2612.41406 abs page (posted 2026-12-24; 37 pages, offline evaluation, no code link). Abstract-level check; no hands-on run; no independent reproduction identified."
---

## Overview

Coding agents often retrieve records of earlier issues as memory, but a stored record can push an agent into a failure it would avoid without memory. Iscan develops a last-place rule that gives the model a clean attempt first and admits one record only after all attempts fail the tests. The paper evaluates that rule offline on generated outputs from two Qwen models and adds a shared budget intended to cap the net harm of both wrong and useful records.

## Why it's in the Arsenal

- It treats retrieved memory as an intervention with a cost and a possible loss, not as context that is always safe to add.
- The policy is easy to gate in a coding-agent harness: keep the normal attempt, then make one memory-assisted attempt under a bounded budget.
- It gives an explicit accounting rule for records that help on one task and hurt on another, which most memory write and retrieval heuristics do not provide.

## Core Contribution

The core proposal is a last-place memory rule coupled to a prepaid loss account. The LLM first works without memory. If every attempt fails the tests, the system places exactly one retrieved record in a clean context for a final attempt, and keeps a solution only when it passes. The loss account is shared across last attempts and is meant to cover the cost and worst-case harm of each record until a person or hidden tests judge it. The paper also proves three properties under stated assumptions about assessments, cost bounds and issue independence, including a per-run bound on the net loss of last attempts.

## Key Results

- On 274 faulty MBPP+ functions and 108 HumanEvalFix functions using outputs from Qwen3.5-4B and Qwen2.5-1.5B, the last attempt gained a net 0.461 solved functions per failed function over another retry (95% CI 0.346 to 0.576), as reported in 2026.
- When the larger model received incorrect patches that tests mostly rejected, any loss against stopping was below 0.05 functions, while the loss against another retry was 0.082 (2026).
- Across 400 streams replayed from 16 HumanEvalFix functions with incorrect patches that pass the tests, a budget of 5 limited the larger model's maximum net loss to 4.0 functions, compared with 30.8 without a budget (2026).

## Methodology

The evaluated protocol separates the first clean attempt from the single last-place attempt. The model attempts the task without any retrieved record; only a complete failure opens the last place. One record is then inserted into a clean context, and its output is retained only if it passes. The account is charged across last attempts, and the analysis studies both constructive records that contain a repair and harmful records with incorrect patches. Three proofs address what happens for an arbitrary record when assessments are accurate, cost and harm are bounded, and one issue cannot affect another; a solution that passed the tests is never overwritten.

## Practical Applicability

If you ship a coding agent with an issue or repair memory, do not inject a remembered record into the first attempt by default. Keep an unassisted baseline attempt, expose at most one record after test failure, and cap the total added cost and expected harm per task or team. Measure the policy against both a plain retry and a no-memory stop, because the paper shows those two baselines have different loss profiles.

## Limitations & Critiques

The evaluation is offline and uses outputs from two relatively small Qwen models, so the reported gain does not establish behaviour for frontier coding agents or live repositories. The positive MBPP+ gain came from constructed records that included the repair, while fault-description-only records gave the smaller model no significant gain; real issue memory may contain neither a clean repair nor a verified description. The formal bounds depend on accurate assessments, bounded cost and harm, and independence between issues, conditions that a noisy test suite or cross-cutting dependency can violate. Tests can also accept incorrect patches, which the paper models as a separate harm case. No independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

No independent reproduction was identified as of 2026-12-28, and the arXiv record lists no code repository. The author notes that the paper addresses the same question as three earlier preprints with a different method and evaluation, so the literature already contains competing memory-gating proposals. A useful follow-up would test the budget on real issue histories, multiple test reruns and frontier coding agents, and report how often the single record actually changes the outcome.

## Relation to the Arsenal

This paper belongs with the agent-memory and coding-agent reliability entries rather than with retrieval-quality papers. It complements MemGPT-style memory management by adding an admission rule after diagnosis, and it gives a counterweight to memory systems such as AdaMem that assume retrieved experience should be presented more often. The budget idea is closest to evaluation-gated release practices: a memory feature must show gain against both no-memory and retry baselines.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.41406)
- [arXiv](https://arxiv.org/abs/2612.41406)
