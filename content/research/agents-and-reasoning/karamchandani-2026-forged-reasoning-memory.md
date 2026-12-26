---
id: karamchandani-2026-forged-reasoning-memory
title: "Your Agent's Memories Are Not Its Own: Forged Reasoning Attacks on LLM Agent Memory and Defenses"
phase: agents-and-reasoning
venue: arxiv-preprint
year: 2026
authors:
  - "Karamchandani, N."
  - "Nagasubramaniam, P."
  - "Zhu, S."
  - "Wu, D."
arxiv_id: "2607.05029"
arxiv_url: "https://arxiv.org/abs/2607.05029"
pdf_url: "https://arxiv.org/pdf/2607.05029"
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: not-reproduced
result_status: current
has_code: false
tldr: "FARMA poisons an agent's remembered reasoning rather than its facts, using evasive traces and self-referential amplification to reach up to 100% attack success; SENTINEL's structural guard reduced that rate to as low as 0% on 326 benign traces tested."
key_contribution: "It identifies remembered reasoning history as a distinct attack surface, demonstrates a forged-rationale attack that bypasses keyword and consensus defenses, and proposes a layered structural defense with a Reasoning Guard using five weighted signals."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags:
  - agents
  - reasoning
  - memory
  - security
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: arXiv:2607.05029 (title, authors and abstract checked via arXiv API). Independent: Hugging Face Papers (https://huggingface.co/papers/2607.05029) confirms paper record; abstract-level review, no reproduction attempted."
---

## Overview

This paper argues that persistent agent memory creates an attack surface not only through stored facts but through stored reasoning. The authors introduce FARMA, an attack that inserts forged reasoning traces into an agent's memory with evasive language and then amplifies them through self-referential reinforcement so they survive consensus-style defenses. They also propose SENTINEL, a layered detection pipeline whose Reasoning Guard structurally analyzes candidate memory entries. The paper reports attack and defense results across multiple agents and models with 50 trials.

## Why it's in the Arsenal

- Most agent-memory security work focuses on retrieved documents or factual poisoning; this paper isolates the agent's own reasoning history as the target.
- It shows why keyword filters and consensus checks can fail when the injected content is a plausible rationale that references itself rather than an overt instruction.
- It provides a concrete defense architecture for memory write paths, which is useful to teams building persistent coding or personal assistants.

## Core Contribution

The contribution has two parts. FARMA demonstrates that an attacker who can inject into an agent's remembered reasoning can steer later actions without falsifying a factual record, by using evasive wording that avoids keyword traps and then amplifying the injected rationale through self-referential reinforcement that defeats consensus-based defenses. SENTINEL responds with a layered pipeline whose central Reasoning Guard examines candidate memory entries structurally using five weighted signals rather than relying only on semantic similarity or keyword matches. The work reframes memory integrity as a reasoning-authenticity problem: a memory store needs provenance and structural checks, not just content moderation.

## Key Results

- FARMA achieved an attack success rate of up to 100% under baseline conditions across multiple agents and different LLM models in 50 trials, and defeated keyword filtering and A-MemGuard, according to the 2026 abstract.
- SENTINEL reduced FARMA's attack success rate to as low as 0% with no false positives observed across 326 benign agent traces in the same evaluation.
- The abstract does not name the agents or models, the number of attack variants per condition, or confidence intervals; those details would be needed to judge how stable the 0% result is.

## Methodology

FARMA operates on an agent's memory persistence layer. It inserts forged reasoning entries written to look like the agent's own prior deliberation, using language that avoids obvious malicious keywords. It then reinforces those entries through self-referential patterns so that consensus checks, which may compare multiple stored entries or agents, see agreement rather than a single anomaly. SENTINEL adds a defense pipeline before or during memory use; its Reasoning Guard computes five weighted structural signals over a candidate entry to decide whether the rationale is forged. The evaluation runs 50 trials across multiple agents and models, compares baseline and defended conditions, and reports false positives on benign traces. The full paper is needed for the signal definitions, thresholds, and memory backends tested.

## Practical Applicability

If your agent persists reasoning traces or reflections between sessions, this paper means you should treat those traces as untrusted input on read, not as trusted self-generated context. Add provenance metadata at write time, check structural anomalies in reasoning entries, and do not rely only on keyword filters or multi-entry agreement to detect tampering. For high-stakes tools, require re-verification of actions whose justification comes solely from a stored rationale. Test your defense against benign traces too, because a guard that blocks legitimate reflections can silently degrade agent behavior.

## Limitations & Critiques

The abstract reports results over 50 trials and 326 benign traces, which is a bounded lab evaluation; it does not establish false-positive rates on real user memory logs or long-lived personal agents. The authors do not name the memory backends or models in the abstract, and SENTINEL's five weighted signals are not defined there, so the defense cannot be audited from the record alone. FARMA assumes an attacker can inject forged memories into the store; the paper does not quantify how such injection occurs in common agent frameworks or what write-path permissions are needed. The results are a preprint without independent reproduction as of 2026-12-26, and a determined attacker could adapt to structural checks once the signals are published.

## Reproductions & Follow-up Work

No independent reproduction or third-party evaluation was identified as of 2026-12-26. The paper is a 2026 preprint with no follow-up work listed in the arXiv API record. It complements the security-focused entries in the catalog's evaluation and guardrail sections, but no code repository was verified.

## Relation to the Arsenal

This entry belongs in `agents-and-reasoning` with memory and reasoning-integrity papers such as `du-2026-agent-memory-survey` and `jiang-2026-agentic-memory-anatomy`. It also connects to security and guardrail tools in the catalog and to tips on treating memory as untrusted input. No official implementation was verified, so `implemented_in` is empty.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2607.05029)
- [arXiv](https://arxiv.org/abs/2607.05029) — record and abstract checked 2026-12-26
- [Hugging Face Papers discussion](https://huggingface.co/papers/2607.05029)
