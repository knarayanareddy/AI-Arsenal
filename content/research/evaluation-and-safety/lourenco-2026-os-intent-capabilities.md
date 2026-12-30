---
id: lourenco-2026-os-intent-capabilities
title: "Securing Agentic AI with OS-Level Intent-Driven Capabilities"
phase: evaluation-and-safety
venue: arxiv-preprint
year: 2026
authors:
  - "Lourenço, M."
  - "Neugschwandtner, M."
  - "Santos, N."
  - "Bruno, R."
arxiv_id: "2612.38895"
arxiv_url: "https://arxiv.org/abs/2612.38895"
pdf_url: "https://arxiv.org/pdf/2612.38895"
code_url: null
venue_url: null
practical_applicability: low
reproduction_status: no-code
result_status: current
has_code: false
tldr: "Agent authorization should be derived from the user's task intent at the OS boundary, with dynamic, task-scoped capabilities instead of static identity permissions that cannot track what an agent needs."
key_contribution: "Proposes intent-driven capabilities as an OS-level authorization abstraction that derives task-specific resource bounds from the user prompt and enforces least-privilege access for agentic AI sandboxes."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: [agents, security, orchestration, guardrails]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: draft
enrichment_notes: "Checked 2026-12-28 against arXiv:2612.38895 abs metadata and abstract (posted 2026-12-23). Comment: Vision paper at The 2nd Workshop on Operating Systems Design for AI Agents (AgenticOS). Abstract-level review only; no hands-on run. No independent reproduction identified."
---

## Overview

This vision paper argues that AI agents break system-level security models built around static, identity-based authorization. An agent's resource needs vary with the task and external environment, and that mismatch enables indirect prompt injection and poisoned agent skills to trigger unauthorized actions such as data exfiltration or remote code execution. The authors propose intent-driven capabilities, an operating-system authorization abstraction that derives task-specific resource bounds from the user's prompt and enforces least privilege.

## Why it's in the Arsenal

Most agent sandboxes inherit permission models designed for human users or static services. This position paper puts the authorization question at the OS boundary and offers a design direction for runtime builders: derive capabilities from what the task actually needs, then constrain the sandbox to that scope. It is a research agenda rather than an evaluated mechanism.

## Core Contribution

The proposed abstraction derives task-specific resource bounds from the user's intent, expressed in the prompt, and enforces those bounds as capabilities in the operating system. Unlike an identity-based allowlist that persists across tasks, the capability scope is meant to follow each task and constrain which files, network destinations, tools and credentials the agent can reach. The paper positions this as a foundation for agentic sandboxes and lists prompt injection and poisoned skills as motivating threats.

## Key Results

- The paper is a vision contribution and reports no prototype, benchmark or quantitative evaluation in the abstract (2026).
- It identifies a mismatch between static identity-based authorization and agents whose resource needs change by task and external environment (2026).
- It names indirect prompt injection and poisoned agent skills as threat classes that can produce unauthorized data exfiltration or remote code execution under existing models (2026).
- It proposes intent-driven capabilities as an OS-level authorization abstraction that dynamically derives task-specific resource bounds from the user prompt and enforces least privilege (2026).

## Methodology

The work is conceptual. The authors analyze why identity-based authorization is poorly suited to agentic systems, describe attack paths from indirect prompt injection and poisoned skills, and propose an authorization abstraction that maps user intent to task-specific resource bounds. No implementation, formal model, user study or empirical evaluation is described in the abstract; validation is left to future work on agentic sandboxes.

## Practical Applicability

If you design an agent runtime or sandbox, use the paper as a checklist for authorization review: scope filesystem, network and credential access to the current task, revoke capabilities when the task ends, and separate the user's intent from content the agent reads. Do not deploy intent-derived capabilities without a reliable parser, an ambiguous-intent fallback and an audit log, because deriving correct bounds from natural language remains an open problem.

## Limitations & Critiques

As a vision paper, it provides no implementation, threat evaluation, false-positive analysis or latency measurements. Deriving task-specific resource bounds from a natural-language prompt is itself vulnerable to ambiguous or adversarial intent, and the paper does not explain how a policy engine should resolve conflicting instructions or prompt injection in the intent source. Operating-system support, application compatibility and revocation semantics are also left open. No code or prototype is linked, and no independent reproduction exists as of 2026-12-28; the abstract is the only source verified for this entry. The paper also does not specify how a policy translator would handle ambiguous user requests or conflicts with application-level permissions, and it offers no revocation protocol for capabilities that have already been granted to a running process; those design details would need to be settled before the abstraction could be evaluated in a sandbox.

## Reproductions & Follow-up Work

No prototype or code repository is linked in the arXiv abstract checked on 2026-12-28, and no independent replication was identified. The paper was posted on 2026-12-23 and is described as a vision paper at the AgenticOS workshop. A follow-up would need to implement a policy translator and measure both unauthorized actions and false denials on a real agent workload.

## Relation to the Arsenal

This paper is a research-direction complement to `agent-tool-authorization`, `yang-2026-agentboundary` and `liu-2026-mcp-execution-control`, which address authorization at the tool or protocol layer. It also relates to `li-2026-adr-agentic-security` and `zou-2025-ai-agent-red-teaming` on agent attack surfaces, but it explicitly moves the enforcement point down to the operating system.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.38895)
- [arXiv](https://arxiv.org/abs/2612.38895)
