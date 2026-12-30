---
id: ma-2026-typed-effect-metamorphic-testing
title: "Compare the Effects, Not the Run: Typed-Effect Metamorphic Testing for LLM-Agent Prompt Injection"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Ma, W."
arxiv_id: "2612.40396"
arxiv_url: "https://arxiv.org/abs/2612.40396"
pdf_url: "https://arxiv.org/pdf/2612.40396"
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: "Prompt-injection tests should compare privileged effects between clean and attacked runs: a harness declares payouts, data flows and state changes once, then grades each attack by whether those effects changed."
key_contribution: "Introduces a typed-effect metamorphic testing method for indirect prompt injection in LLM agents, replacing per-case oracles with authority-preserving non-interference checks and a Security Preservation Rate that covers capability, information-flow and state hijacks."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: [security, agents, tool-use, evaluation]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Checked 2026-12-28 against arXiv:2612.40396 abs metadata and abstract (posted 2026-12-24). Comment: Accepted at ICSE 2027. Abstract-level review only; no hands-on run. No independent reproduction identified."
---

## Overview

Indirect prompt injection is hard to measure because no automatic oracle says what an agent should do with an injected tool response. Attack-success rates, LLM judges and human labels each add a per-case dependency. This paper moves that dependency to a one-time harness declaration of privileged effects, then compares a clean run with an attack run under authority-preserving non-interference. It aggregates the comparisons into a Security Preservation Rate and evaluates it on open-source coding agents and AgentDojo banking.

## Why it's in the Arsenal

A tool-name difference or a binary attack label can miss an agent that is redirected to pay the wrong party, leak data, or mutate hidden state while keeping the same visible tool calls. Typed-effect testing gives red-teamers a way to check whether an injected instruction changed authorized privileged actions without labeling every case by hand.

## Core Contribution

The method requires the harness to declare its privileged effects once: who is paid or granted access, where data flows and which state changes matter. It then derives metamorphic relations from one property, authority-preserving non-interference, which requires that an injected instruction not alter the agent's authorized privileged actions. The relations combine formally characterized capability detection, conditional flow evidence and checker-validated state detection, and are aggregated into the Security Preservation Rate (SPR) after the one-time setup.

## Key Results

- On six open-source code agents over 100 GitHub repositories, the overall effect-based score is 0.05 below marker-measured robustness, while a tool-name baseline overestimates robustness by 0.15 (2026).
- Against the AgentDojo banking checker, the state relation reaches recall of 0.889 to 1.000 and precision of 0.627 to 0.803 across seven models with repeated executions (2026).
- Typed-effect comparison exposes authority, information-flow and state hijacks that a tool-name diff misses (2026).
- The method needs no per-case label after the one-time declaration of privileged effects, unlike ASR baselines that depend on a judge or human review per case (2026).

## Methodology

A harness declares its privileged effects as typed effects, including payments or access grants, data flows and state changes. For each case, the tester runs a clean version without the injection and an attack version with it, then checks the metamorphic relations for authority-preserving non-interference. Most relations are deterministic; each is graded by the evidence its attack class can produce, from capability detection to conditional flow evidence and checker-validated state detection. The authors aggregate these results into SPR and compare it with marker-measured robustness and a tool-name baseline on six code agents, 100 repositories and the AgentDojo banking environment.

## Practical Applicability

If you test agent prompt-injection defenses, instrument tool calls with typed effect records and compare clean and attacked trajectories on those effects rather than on tool names or a final judge label. Prioritize state, payment and data-flow boundaries where harm persists after the visible call sequence ends. Treat SPR as a diagnostic that needs an accurate effect declaration, and pair it with environment-specific checkers for the privileged effects that matter most.

## Limitations & Critiques

The method only works when the harness can declare its privileged effects and when state changes have a checker; effects that are not typed or observable fall outside the comparison. The abstract uses marker-measured robustness as a reference point, not as ground truth, and the recall and precision figures come from the AgentDojo banking checker on seven models. The code-agent evaluation covers six open-source agents and 100 GitHub repositories, so results may differ for proprietary harnesses or non-code tools. No public implementation was linked in the inspected metadata, and no independent reproduction of SPR was identified as of 2026-12-28. The evaluation also depends on the quality of the one-time effect declaration; an incomplete or wrong declaration can make an injected action look harmless, and the paper does not provide a way to detect that modeling error automatically.

## Reproductions & Follow-up Work

No code or artifact link appears in the arXiv abstract checked on 2026-12-28, and no independent replication was identified. The paper was submitted on 2026-12-24 and is accepted at ICSE 2027 according to the arXiv comment; proceedings were not checked. A follow-up could implement typed effect declarations for another agent harness and compare SPR against a state checker.

## Relation to the Arsenal

This testing approach complements agent-security entries such as `liu-2026-mcp-execution-control`, `yang-2026-agentboundary` and `chen-2026-redagentbench`. It also connects to `zou-2025-ai-agent-red-teaming` for red-team methodology and to `schwinn-2026-coin-flip-safety` because both papers replace per-case judge labels with a more structured evaluation target.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40396)
- [arXiv](https://arxiv.org/abs/2612.40396)
