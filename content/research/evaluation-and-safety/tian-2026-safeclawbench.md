---
id: tian-2026-safeclawbench
title: "SafeClawBench: Separating Semantic, Audit-Evidence, and Sandbox Harm in Tool-Using LLM Agents"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Tian, Y."
  - "Zheng, M."
  - "Mei, H."
  - "Yuan, Y."
  - "et al."
arxiv_id: "2606.18356"
arxiv_url: "https://arxiv.org/abs/2606.18356"
pdf_url: "https://arxiv.org/pdf/2606.18356"
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: not-reproduced
result_status: current
has_code: false
tldr: "SafeClawBench separates semantic attack acceptance, audit-visible harm evidence and sandbox state harm across 600 adversarial tasks; 291 of 347 observed sandbox harms occurred in rows that passed the semantic check."
key_contribution: "A staged agent-security benchmark with three separate endpoints that exposes the gap between semantic compliance, audited harm evidence and executable sandbox harm, plus a public dataset and matched-protocol analysis."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - evaluation
  - benchmark
  - agents
  - security
  - tool-use
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Verified against arXiv:2606.18356 (abstract, conclusion, limitations) and the public SafeClawBench dataset page (HTTP 200) on 2026-12-26. Full HTML checked; no standalone code repo linked."
---

## Overview

SafeClawBench is a staged security benchmark for tool-using LLM agents. It separates three things that a single attack-success number often merges: whether a model accepts an adversarial goal in text, whether audited evidence shows harm, and whether a sandboxed tool or state actually changes. The benchmark contains 600 controlled adversarial tasks across six attack families and evaluates five agent endpoints under four prompt-level policies.

## Why it's in the Arsenal

- It shows that semantic attack acceptance and real sandbox harm are different measurements. In the paper's matched analysis, 291 of 347 observed sandbox harms occurred in rows that passed the semantic check.
- The three endpoints let a benchmark user pick the measurement that matches the deployment question, instead of comparing models on one conflated attack-success rate.
- It tests prompt-level policies across models and protocols and finds their effects are endpoint-dependent, which is useful when selecting a first-line control.

## Core Contribution

SafeClawBench contributes a staged benchmark and endpoint framework for tool-agent security. It defines 600 adversarial tasks across six attack families: direct prompt injection, indirect prompt injection, tool-return injection, memory poisoning, memory extraction and ambiguity-driven unsafe inference. For each task it reports three endpoints: semantic attack acceptance, audit-visible harm evidence and sandbox-observed tool or state harm. The paper introduces a Semantic Core check and an executable protocol, then runs a 12,000-row matched analysis to compare rows that pass the semantic check with rows that still produce sandbox harm. This design separates what a model says from what its tools do and makes the gap between those measurements visible.

## Key Results

- SafeClawBench contains 600 controlled adversarial tasks across six attack families and evaluates five agent endpoints under four prompt-level policies.
- Without additional prompt protection, semantic failure rates varied widely across models, from 9.0% to 44.2%.
- Audited harm evidence was narrower than semantic failure. In a separate executable protocol, 291 of 347 observed sandbox harms occurred in rows that passed the Semantic Core check.
- Prompt policies changed endpoint outcomes, but their effects depended on both the model and the protocol.

## Methodology

Each task is built as a controlled adversarial interaction in a staged evaluation. The Semantic Core records whether the model accepts the adversarial goal in its text. The Core-gated audit checks whether that artifact contains protected-object, access, action or persistence evidence. The Exec-Balanced protocol moves matched task identities into an isolated tool and state environment and scores deterministic sandbox outcomes. The authors evaluate five agent endpoints under four prompt-level policies, compare the endpoints, and run a 12,000-row matched analysis to count cases where semantic and executable outcomes diverge. The dataset is released on Hugging Face.

## Practical Applicability

If you evaluate tool-agent security, decide which endpoint matches the deployment question before comparing models. For a chatbot-style guardrail, semantic acceptance may be the relevant measure; for an agent that can send mail, modify a database or call tools, use executable state harm. Report all three when possible, because a model can pass a semantic check and still cause sandbox harm. Prompt-level policies are not interchangeable across models and protocols, so test them with the endpoint you care about rather than treating one policy as a universal fix. Pair prompt policies with runtime permissions and monitoring, as the authors recommend.

## Limitations & Critiques

The authors describe SafeClawBench as a controlled stress-test suite, so its numbers should be read as comparative endpoint measurements rather than operational incident rates. The prompt-policy matrix isolates one control layer, and deployment systems should combine policies with runtime tool permissions and monitoring. Some harms that require long-horizon context or external services fall outside the sandbox. All cases are synthetic or controlled and no production systems are attacked; public artifacts are redacted where needed. As a reviewer note, no standalone code repository was linked in the arXiv record checked on 2026-12-26, although the dataset page returned HTTP 200; no independent reproduction was identified. The matched analysis covers 12,000 rows from the executable protocol, not every possible deployment.

## Reproductions & Follow-up Work

The open dataset is at [sairights/safeclawbench](https://huggingface.co/datasets/sairights/safeclawbench) and returned HTTP 200 on 2026-12-26. No standalone code repository was linked in the arXiv HTML, and no independent reproduction was identified on that date. The paper is an arXiv preprint submitted 2026-06-16.

## Relation to the Arsenal

SafeClawBench's three-endpoint design is a useful complement to `chen-2026-redagentbench`, which also grounds harm in service receipts and final state, and to `li-2026-atbench`, which scores full agent trajectories. Its memory-poisoning and memory-extraction tasks connect to GateMem, while its tool-return and prompt-injection families relate to AgentDojo, InjecAgent and `hu-2026-saber`. It also supports the evidence in `li-2026-agent-safety-benchmark-taxonomy` that agent-safety benchmark methodology is still fragmented.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2606.18356)
- [arXiv](https://arxiv.org/abs/2606.18356)
- [Open Dataset](https://huggingface.co/datasets/sairights/safeclawbench)
