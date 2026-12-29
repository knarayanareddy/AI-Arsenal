---
id: "zhu-2026-authorization-preserving-context"
title: "Authorization-Preserving Context for AI Agents"
phase: "agents-and-reasoning"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Zhu, G."
  - "Wang, C."
arxiv_id: "2612.40743"
arxiv_url: "https://arxiv.org/abs/2612.40743"
pdf_url: "https://arxiv.org/pdf/2612.40743"
code_url: null
venue_url: null
practical_applicability: "low"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "This paper specifies a request-complete authorization protocol for agent context: typed fragments carry authority and revocation epochs, proof-carrying transforms preserve bounds, and sealed request and effect certificates prevent role elevation and cross-scope drift."
key_contribution: "A formal context-lifecycle protocol and reference checker that keep authority, provenance, scope, freshness, and obligations outside lossy natural-language context, with non-amplification and effect-confinement guarantees under complete mediation."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: ["agents", "security", "guardrails", "stateful", "new-arrival"]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: "draft"
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.40743 abs page (HTTP 200) and arXiv API; posted 2026-12-24. 43-page formal paper with provider-free checker and audits; results cover logical/static evidence, not network sends or external effects. No code URL on abs page. Abstract-level review; no reproduction attempted."
---

## Overview

This paper argues that long-horizon agents cannot rely on source authentication alone when they assemble requests from instructions, tool results, summaries, checkpoints, and handoffs. Even authenticated pieces can become incomplete, role-elevated, cross-scope, stale, or disconnected from a later effect. The authors specify a request-complete protocol for authorization-preserving context lifecycles. Typed fragments carry authority and constraints outside lossy text, proof-carrying transformations preserve those bounds, and certificates tie a sealed request to a claim and a committed-state marker. The evaluation is a reference implementation and audits, not a live agent deployment.

## Why it's in the Arsenal

- It separates authorization metadata from prompt text and explains why summarization, checkpointing, and handoffs can silently amplify or detach authority.
- The formal properties named in the paper — non-amplification, obligation preservation, scope-safe mobility, freshness, and effect confinement — give security reviewers a precise vocabulary for context pipelines.
- It tests the protocol against frozen Codex CLI and Gemini CLI adapters, which grounds an otherwise abstract security design in real agent harness surfaces.

## Core Contribution

The contribution is a typed lifecycle model plus a checker for it. Context fragments retain source authority, native-role ceilings, scope, purpose, validity, obligations, lineage, and revocation epochs outside natural-language text. Transformations must be proof-carrying so they preserve the meet of those constraints. A current-state gate seals an exhaustively covered request together with a uniquely claimable outbox entry; a response certificate binds to the claim; and an effect certificate binds a committed-state marker to the request. Under complete-mediation assumptions, the formal semantics establish non-amplification, obligation preservation, scope-safe mobility, freshness, and effect confinement. A reference lifecycle, independent checker, and closed-world adapters for frozen CLI versions make those properties testable.

## Key Results

A source audit verifies 30 hook anchors, 30 unique source blobs, and 23 fail-closed exclusions. The checker accepts two valid 15-event complete-lifecycle traces and one valid 10-event cross-scope migration trace, and rejects 78 traces from 39 mutants. An external audit covers 50 license-eligible public Skills with 914 closure entries, 15 COMPINT units, and a deterministic 256-unit GitSkills sample. All 963 transformations preserve six audited capsule relations, and all 4,815 field-removal controls are rejected. The authors stress the boundary: the unique claim is not a network-send observation, and the committed-state marker is not an external effect. These results come from a static test suite and reference checker for the protocol, not from a live benchmark of network effects.

## Methodology

The paper builds a typed fragment model and a lifecycle protocol, then an evaluation implementation with a reference lifecycle, an independent checker, and adapters for frozen Codex CLI and Gemini CLI versions. It runs a source audit over hook anchors and blobs, feeds valid traces and mutated traces to the checker, and audits public Skills and GitSkills samples for preservation and rejection behavior. The evidence is provider-free and static or logical: it tests whether transformations preserve capsule relations and whether removals are rejected, not whether a real tool call on the network has a side effect. Formal proofs appear in an appendix.

## Practical Applicability

For security architects designing an agent runtime, this paper is a specification to learn from rather than a library to drop in. The practical move is to stop treating summarized or handed-off context as equivalent to the original instruction: attach scope, role ceiling, validity, and revocation state to fragments if the runtime can carry them, and reject transformations that cannot prove they preserve those constraints. The implementation appears substantial and the evaluation is provider-free, so teams should start with a threat model and a small adapter before attempting full mediation. Its main value is naming what a request-complete authorization gate must bind.

## Limitations & Critiques

The guarantees hold under complete-mediation assumptions, which are hard to satisfy in real agent stacks that can call external services directly. The evaluation is provider-free: the unique claim is not a network-send observation and the committed-state marker is not an external effect, so the paper does not demonstrate end-to-end security against a live attacker. Adapters cover frozen versions of two CLIs, and the protocol has many moving parts (fragments, transformations, outbox, certificates, revocation epochs) that would be costly to retrofit. No code URL was linked on the arXiv abs page. The 43-page paper is formal, and this review only checked the abstract and metadata; no independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

No reference implementation or checker source is linked from the arXiv page for this protocol. As of 2026-12-28, no third party had reproduced the trace and mutation audits.

## Relation to the Arsenal

This paper belongs with the authorization and guardrail cluster in agents-and-reasoning, beside Policy Leases and Memory Is Not Permission. Policy Leases addresses time-bounded decisions under stale policy; Memory Is Not Permission addresses authority derived from long-term memory; this paper focuses on keeping authorization constraints intact across summaries, checkpoints, handoffs, and effect certificates.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.40743)
- [arXiv](https://arxiv.org/abs/2612.40743) — record and abstract checked 2026-12-28
