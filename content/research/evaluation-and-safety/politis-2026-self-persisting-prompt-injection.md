---
id: politis-2026-self-persisting-prompt-injection
title: "Self-Persisting Prompt Injection and Suffix-Cache Staleness in Context Language Models"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Politis, G."
  - "Pappas, E."
arxiv_id: "2612.36131"
arxiv_url: "https://arxiv.org/abs/2612.36131"
pdf_url: "https://arxiv.org/pdf/2612.36131"
code_url: null
venue_url: null
practical_applicability: high
reproduction_status: no-code
result_status: current
has_code: false
tldr: "Deleting malicious text from an agent's context does not erase its influence when suffix cache reuse keeps hidden KV memory; cache ghosts defeat text guards and can redirect tools."
key_contribution: "Shows that suffix-cache reuse in context language models lets deleted prompt text persist in GPU key-value memory, demonstrates high-success cache attacks and expert rerouting across seven open-weight models, and tests hidden-state monitoring and selective cache rebuild defenses."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: [security, agents, caching, guardrails]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Checked 2026-12-28 against arXiv:2612.36131 abs metadata and abstract (posted 2026-12-22). Abstract-level review only; no hands-on run. No independent reproduction identified."
---

## Overview

AI agents save compute by editing or deleting parts of their own prompt mid-task. Context language models pair those live edits with suffix cache reuse, which keeps GPU key-value memory for surviving text and shifts positions backward instead of recomputing from scratch. This paper shows that deleting malicious text does not erase its influence: hidden commands can survive inside shortened working notes or linger in the reused GPU cache behind clean text. Both survival paths are tested in 31 GPU experiments across seven open-weight models in a local sandbox.

## Why it's in the Arsenal

Context editing and suffix-cache reuse are presented as efficiency features, but they change the trust boundary between prompt text and cached model state. This paper matters for agent-runtime and inference-engine teams because text guards can see clean text while the cache still carries an injected instruction, and because standard tool allowlists miss subtle redirects.

## Core Contribution

The authors demonstrate two survival paths for prompt injection: malicious instructions compressed into shortened working notes, and hidden commands left in reused GPU cache behind clean text. They measure cache attacks, expert rerouting and tool-guard failures, then test defenses: checking internal hidden states across three layers, selective cache rebuilds and comparing a lightweight linear probe with a dual-attractor JEPA monitor. The abstract recommends pairing deterministic tool rules with calibrated linear monitoring and retuning when prompt templates change.

## Key Results

- On compressed models, deleted-text cache attacks still succeeded 95.8% of the time and rerouted 12.5% of active experts across 31 GPU experiments, seven open-weight models, 7,572 tool calls and 85,632 white-box attacks (2026).
- Text guards and GPU InjecGuard missed the cache ghosts completely because clean and poisoned runs shared identical text (2026).
- Rule-based tool blockers stopped illegal tools yet missed 50% to 100% of subtle decoy redirects and left attacked agents unable to finish valid tasks (2026).
- Checking internal hidden states across three layers fixed both gaps at under 0.32% runtime overhead up to 16,384 tokens; selective cache rebuilds cut full recomputation to 50% to 58.3% on 7B to 8B models and restored 100% real unit-test passes (2026).

## Methodology

The study runs a local sandbox with seven open-weight models and 31 GPU experiments. It compares clean prompts, prompts with deleted malicious text, and prompts whose suffix cache was reused after an injection, measuring attack success, expert rerouting and task completion. It evaluates text guards, GPU InjecGuard, rule-based tool blockers, hidden-state checks across three layers, selective cache rebuilds and a Fisher LDA versus dual-attractor JEPA monitor. The paper reports runtime overhead up to 16,384 tokens and unit-test pass restoration for rebuilt caches.

## Practical Applicability

If your agent edits its context or reuses suffix KV caches, invalidate or rebuild cached state when untrusted content is deleted or when the trust boundary changes. Do not rely on text-only guards to detect an injection that is no longer in the visible prompt. Pair deterministic tool allowlists with internal-state monitoring, and retune probe thresholds whenever prompt templates or model checkpoints change. Validate the defense on real tasks, because tool blockers that stop redirects can also leave the agent unable to complete legitimate work.

## Limitations & Critiques

The experiments run in a local sandbox on seven open-weight models, so results may differ for proprietary inference stacks or other cache implementations. The hidden-state defense needs access to model internals and may not transfer to API-only deployments. Thresholds for the linear and JEPA monitors require retuning when templates change, and the paper does not establish robustness against an adaptive attacker who knows the monitor. No code repository was linked in the arXiv metadata, and no independent reproduction was identified on 2026-12-28. The defense figures are measured overheads under the tested sandbox rather than production guarantees. The cache-ghost demonstration also uses a local sandbox and a specific set of compressed models and prompt edits; the hidden-state check may not expose every cache reuse path, and the paper does not report false-positive rates for the monitor on benign long-running tasks or an adaptive attacker who probes the monitor.

## Reproductions & Follow-up Work

No public code or independent replication was identified in the arXiv record on 2026-12-28. The paper was posted on 2026-12-22. A concrete follow-up would reproduce the cache-ghost attack on a different serving engine and compare selective rebuild against full invalidation under concurrent traffic.

## Relation to the Arsenal

This work extends prompt-injection and agent-boundary entries such as `liu-2026-mcp-execution-control`, `yang-2026-agentboundary` and `li-2026-adr-agentic-security`. It also connects to `agent-state-handoff` and `zou-2025-ai-agent-red-teaming` because cache reuse and context editing are state-management features that can carry attacker-controlled state across steps.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.36131)
- [arXiv](https://arxiv.org/abs/2612.36131)
