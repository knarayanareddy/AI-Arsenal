---
id: "kurni-2026-policy-leases"
title: "When Can a Disconnected Agent Act? Budgeted Policy Leases and Safe Abstention Under Stale State"
phase: "agents-and-reasoning"
venue: "arxiv-preprint"
year: 2026
authors:
  - "Kurni, M."
  - "Krishnamaneni, R."
arxiv_id: "2612.41317"
arxiv_url: "https://arxiv.org/abs/2612.41317"
pdf_url: "https://arxiv.org/pdf/2612.41317"
code_url: null
venue_url: null
practical_applicability: "low"
reproduction_status: "no-code"
result_status: "current"
has_code: false
tldr: "Policy leases replace cached authorization verdicts with time-bounded, authority-enforced predicate commitments for offline agents; experiments show zero false authorizations but no LLM or real tool evaluation."
key_contribution: "Formalizes authorization under stale policy as budgeted lease selection over time-bounded commitments, with exact inference for tree-shaped policy modules and certificates for allow/deny decisions and safe abstention."
superseded_by: null
builds_on: []
implemented_in: []
corresponding_project_entry: null
tags: ["agents", "guardrails", "security", "planning", "new-arrival"]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
enrichment_status: "draft"
enrichment_notes: "Fetched 2026-12-28: arXiv:2612.41317 abs page (HTTP 200) and arXiv API; posted 2026-12-24. Formal and synthetic evaluation only: nine configurations, 108 timed runs, and a scripted-tool simulation; no LLM, production agent, real tool execution, or device is evaluated. Abstract-level review; no reproduction attempted."
---

## Overview

This paper studies an offline agent that has a plan but may have lost current authority to execute it. Instead of trusting cached allow or deny verdicts, the authors define time-bounded policy leases: predicate commitments with an authority scope and an expiry. The system selects leases under a budget while aiming to certify allow and deny decisions, and it can abstain when no sound decision is available. The paper combines formal analysis, exact solvers, and a scripted-tool simulation.

## Why it's in the Arsenal

- It names a failure mode that longer-running and on-device agents create: plans outlive the policy state they were built under, so cached authorization can become stale.
- The paper distinguishes certifying a decision from continuing an action, which is a useful separation for anyone designing tool-approval or offline-agent gates.
- It is candid about scope: the evaluation uses synthetic configurations and scripted proposals, not a live LLM or real tool execution, which makes the boundary of the claim easy to see.

## Core Contribution

The formal contribution is a commitment model for authorization under stale state. A policy lease is time-bounded and authority-enforced, and the paper formulates lease selection as maximizing weighted certifiable ALLOW and DENY decisions under a flexibility floor. For independent policy modules with tree-shaped task interactions, adaptive channel-factored inference (ACFI) computes exact messages while preserving feasible signature correlations. The authors also characterize exactness, structural complexity, and certificate-language boundaries. This is a decision-certification framework, not a claim that agents themselves become safe.

## Key Results

Across nine synthetic configurations and 108 timed runs, four exact solvers agree on the root exact budget tables in each configuration. In one dense binary case, semantic ACFI takes 50.25 ms versus 477.39 ms for an explicit direct interface quotient (a 9.50-fold difference), while a matched factored kernel takes 30.84 ms. In a scripted-tool-proposal simulation with 720 proposals across three episodes, budgeted leases certify 92 ALLOW and 183 DENY decisions with zero false authorizations under enforced commitments. Stale-cache authorization returns 136 false allows under paired attempted updates, and blanket fail-closed admits none. Leases block 13 of 78 attempted policy updates.

## Methodology

The model treats policy leases as predicate commitments with explicit time bounds and authority, and defines a selection objective over weighted certifiable ALLOW and DENY decisions with a flexibility floor. For tree-shaped task interactions over independent policy modules, ACFI computes exact messages by factoring channels while retaining feasible signature correlations. The evaluators compare four exact solvers on synthetic configurations and run a scripted simulation of tool proposals. The study measures agreement among exact solvers, runtime on a dense binary case, and certifiable decisions under stale caches versus leases. No LLM, production runtime, or physical tool is in the evaluation loop.

## Practical Applicability

The design idea is relevant to offline or on-device assistants that keep plans across policy changes: issue explicit, expiring authorization commitments instead of trusting an old verdict, and make abstention a first-class outcome. That said, this paper is a conditional authorization gate, not an end-to-end safety recipe. A team adopting it would need to map its policy language into the lease formalism, prove that its modules meet the independence and tree assumptions, and then evaluate on real tools before relying on the zero-false-authorization simulation result.

## Limitations & Critiques

The authors explicitly limit the result: no LLM, production agent, real tool execution, or physical device is evaluated. The empirical sections use nine synthetic configurations, a dense binary timing case, and a scripted-tool simulation, so runtime and certificate behavior on messy production policies are unknown. The exact inference result assumes independent policy modules with tree-shaped interactions; cycles, shared mutable state, and correlated policy modules fall outside that guarantee. Enforced commitments and the complete-mediation assumption are also prerequisites rather than solved problems. The paper does not link code on its arXiv page, and the zero-false-authorization figure applies only to the scripted simulation with enforced leases. No independent reproduction was identified as of 2026-12-28.

## Reproductions & Follow-up Work

The formal lease model has no companion repository on the arXiv page. No independent implementation or rerun of the synthetic solver and scripted-tool results was identified as of 2026-12-28.

## Relation to the Arsenal

This paper fits the guardrail and authorization side of agents-and-reasoning, beside Authorization-Preserving Context and Memory Is Not Permission. Those papers focus on context lifecycles and memory-derived tool authority; Policy Leases focuses on time-bounded offline authorization decisions and abstention when policy state is stale.

## Resources

- [Paper (PDF)](https://arxiv.org/pdf/2612.41317)
- [arXiv](https://arxiv.org/abs/2612.41317) — record and abstract checked 2026-12-28
