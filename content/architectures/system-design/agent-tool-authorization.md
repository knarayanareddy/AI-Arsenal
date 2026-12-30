---
id: "agent-tool-authorization"
title: "Where to Enforce Agent Tool Permissions: Prompt Rules vs Runtime Control vs Time-Bounded Leases"
category: "system-design"
decision_type: "spectrum"
decision_summary: "Enforce tool permissions outside the prompt: compare prompt-level rules, argument-level authorization receipts, time-bounded policy leases for disconnected agents, and risk-calibrated escalation to human review."
approaches:
  - name: "Prompt Rules and Tool Allowlists"
    description: "Instruct the model which tools and arguments are allowed, optionally filtering the tool list offered at each turn. Useful for usability and least-privilege defaults, but not a security boundary when memory, injected content, or stale context can influence the call."
    when_to_use:
      - "The agent is a prototype with read-only or easily reversible tools."
      - "You need a cheap first layer that reduces accidental tool use before hard controls exist."
    when_not_to_use:
      - "Tools change external state, spend money, or access another tenant's data."
      - "Long-term memory or retrieved content can influence arguments without a fresh authorization check."
    tradeoffs:
      cost: "Low: a prompt or tool-schema filter and no additional service."
      latency: "Negligible: no extra enforcement round trip."
      accuracy: "Weak as a boundary; the model may ignore the rule or be steered by untrusted context."
      reliability: "Not a reliable control on its own; prompt injection and memory poisoning can bypass text instructions."
      complexity: "Low, which is why it is often mistaken for a complete permission model."
  - name: "Runtime Authorization Control Plane"
    description: "Mediate tool calls at execution with argument-level receipts or typed authorization context. Memory, summaries, and handoffs carry provenance and constraints, and sensitive arguments are checked before the call runs."
    when_to_use:
      - "Tool calls act on user data, infrastructure, or money and need a fail-closed check."
      - "The agent reuses memory, summaries, or other agents' outputs that can detach a request from its original authority."
    when_not_to_use:
      - "You cannot express the required delegation and constraints in a machine-checkable policy."
      - "The runtime has no single mediation point between planning and tool execution."
    tradeoffs:
      cost: "Medium to high: receipt storage, policy evaluation, and argument mediation on the execution path."
      latency: "Adds a policy check and receipt lookup before each sensitive tool call."
      accuracy: "Stronger than prompt rules when the control plane covers every side-effecting tool, but coverage gaps remain."
      complexity: "High: delegation, summarization, merging, replay, and cross-scope migration all need explicit rules."
      reliability: "Fails closed only if bypass paths such as direct SDK calls or background jobs are closed."
  - name: "Time-Bounded Policy Leases With Safe Abstention"
    description: "Replace cached allow or deny verdicts with leases that bind an authority scope and an expiry. The agent may act only while a valid lease covers the predicate; otherwise it abstains or asks for fresh approval."
    when_to_use:
      - "Agents operate offline or with intermittent connectivity while policy changes."
      - "Stale cached verdicts are a known risk and an explicit abstain state is acceptable."
    when_not_to_use:
      - "Every action must succeed without interruption and the domain cannot tolerate abstention."
      - "The policy cannot be represented as time-bounded predicates with clear authority scopes."
    tradeoffs:
      cost: "Medium: lease selection and certificate checks, plus a path for refresh when connectivity returns."
      latency: "Lease validation is local and fast; refresh or approval adds delay when a lease is expired."
      accuracy: "The formal simulation reports zero false authorizations for budgeted leases, but the paper did not test an LLM or real tools."
      reliability: "Safe abstention protects against stale authority at the cost of denied actions when no sound lease exists."
      complexity: "High: lease selection under a budget is a constrained optimisation problem."
  - name: "Risk-Calibrated Escalation"
    description: "Route a proposed action by estimated commitment risk, combining failure likelihood, irreversibility, and severity cost, and escalate to a human or a stronger checker when risk exceeds a budget."
    when_to_use:
      - "Actions vary widely in reversibility and severity, such as read-only queries beside destructive writes."
      - "You have a way to estimate application-specific severity and fallback risk."
    when_not_to_use:
      - "The action set is uniform and cheap to check deterministically."
      - "There is no reliable severity signal or human escalation path."
    tradeoffs:
      cost: "Medium: scoring every action and maintaining an escalation queue."
      latency: "Low for autonomous allow decisions; high for escalated actions waiting on a reviewer."
      accuracy: "TRIPWIRE reports lower realized irreversible harm than uncertainty-only routing at matched escalation budgets, but the abstract omits numeric harm rates."
      reliability: "Depends on failure recognition, which the paper identifies as the main bottleneck."
      complexity: "Medium to high: requires failure, irreversibility, severity, and fallback models."
key_factors:
  - "Severity and reversibility of the tool action, not only the model's confidence in its choice."
  - "Whether authorization can be checked at a single mediation point that every side-effecting call must pass."
  - "Freshness of policy and whether the agent can operate while disconnected."
  - "Tolerance for safe abstention versus demand for uninterrupted task completion."
  - "Ability to represent delegation, scope, and argument constraints in machine-checkable form."
has_decision_framework: true
decision_tree: |
  flowchart TD
      Start["Agent proposes a tool call"] --> Effects{"Can the tool change external state, spend money, or cross a tenant?"}
      Effects -->|"No, read-only and low risk"| Allowlist["Tool allowlist plus lightweight audit"]
      Effects -->|"Yes"| Mediate{"Is there a single mediation point for execution?"}
      Mediate -->|"No"| CloseGap["Add a gateway before choosing lease or receipt design"]
      Mediate -->|"Yes"| Offline{"Can policy change while the agent is disconnected?"}
      Offline -->|"Yes"| Lease["Time-bounded policy lease with safe abstention"]
      Offline -->|"No"| Risk{"Do actions vary widely in irreversibility and severity?"}
      Risk -->|"Yes"| Escalate["Risk-calibrated escalation with a harm budget"]
      Risk -->|"No"| Receipts["Argument-level authorization receipts"]
confidence: "evolving"
tradeoffs_as_of: "2026-12-28"
related_decisions:
  - "choose-guardrails-strategy"
  - "enterprise-scale"
  - "choose-agent-framework"
common_mistakes:
  - "Treating a system prompt or tool allowlist as a security boundary; memory and retrieved text can still steer arguments."
  - "Caching an allow verdict without expiry and reusing it after policy or scope changes; stale-cache authorization produced 136 false allows in the policy-lease simulation."
  - "Storing long-term memory and authority in the same record, which lets a merged or replayed memory expand tool permissions."
  - "Choosing blanket fail-closed behavior without an abstain workflow, which blocks even actions that a valid lease or receipt could certify."
  - "Scoring only predictive uncertainty when deciding escalation; TRIPWIRE distinguishes failure likelihood from the consequence of executing the action."
tags: [agents, tool-use, security, guardrails]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: "active"
enrichment_status: "draft"
---

## Overview

Prompt rules describe intended tool use; they do not enforce it. Four papers posted on arXiv between 2026-12-21 and 2026-12-24 attack different parts of the gap: Memory Is Not Permission shows how long-term memory can amplify tool authority, Budgeted Policy Leases formalizes action under stale policy, Authorization-Preserving Context keeps authority outside lossy text, and TRIPWIRE routes actions by the consequence of being wrong. This page decides where the enforcement boundary should sit.

## The Decision

Place enforcement where an action can still be stopped. The main fork is not which model checks the call, but whether the permission is carried as text the model can ignore or as a runtime constraint checked before execution. Within runtime enforcement, choose between argument-level receipts for online, connected agents, time-bounded leases for disconnected or stale-policy situations, and risk-calibrated escalation when actions differ sharply in irreversibility. Prompt rules and allowlists remain useful as a first usability layer, but they do not replace mediation.

## Decision Framework

Start with consequences: read-only calls that cannot leak another tenant's data can stay under a tool allowlist with audit logs. Side-effecting calls need a mediation point. If every execution path cannot pass that point, fix the gateway before selecting a policy model. For connected agents with explicit delegation history, use receipts and argument checks. For disconnected agents whose authority can expire, require leases and a safe abstain path. When the main risk is that some actions are irreversible and others are not, add risk-calibrated escalation on top of the receipt or lease check.

The papers do not provide a single benchmark that compares all four approaches. Read their numbers as evidence for specific failure modes: ATLAS-Scope reports 0.84% unauthorized tool-call success and 95.56% benign task success across ten model-dataset panels; budgeted leases report zero false authorizations in a scripted 720-proposal simulation but no LLM test; TRIPWIRE reports relative harm reduction without numeric rates in its abstract.

## Approach Deep-Dives

**Prompt rules and tool allowlists.** Model-side restrictions are cheap and improve the default behavior. They fail when the call is influenced by poisoned or stale memory, when a user prompt asks the model to ignore the rule, or when a subagent has a different tool list. Keep this layer for least-privilege defaults and clear tool descriptions, but never let it be the only check on a write, payment, or cross-tenant action.

**Runtime authorization control plane.** ATLAS-Scope compiles authenticated delegations into receipts scoped to tool arguments and checks sensitive arguments before execution. Its reported 0.84% unauthorized success and 95.56% benign success show that the approach can sharply reduce abuse, but two of ten panels still retained some unauthorized success. Authorization-Preserving Context adds a formal lifecycle: typed fragments carry authority and revocation epochs outside the text, proof-carrying transforms preserve bounds, and sealed request and effect certificates connect a claim to committed state. Its checker rejected 78 mutated traces and all 4,815 field-removal controls in the reported evaluation, though the paper is explicit that the marker is not an external network-send observation. Use this style when you can make every side-effecting tool pass the mediator and can record delegation provenance.

**Time-bounded policy leases with safe abstention.** Cached allow/deny answers go stale. Budgeted Policy Leases formulates permission as a time-bounded predicate commitment with an authority scope and expiry, selects leases under a budget, and can abstain when no sound decision is available. In the scripted-tool simulation with 720 proposals, budgeted leases certified 92 ALLOW and 183 DENY decisions with zero false authorizations; stale-cache authorization returned 136 false allows, and blanket fail-closed admitted none. The tradeoff is that disconnected autonomy becomes conditional on lease coverage. Use leases when an agent may run offline while policy can change, and pair them with a refresh or approval path.

**Risk-calibrated escalation.** TRIPWIRE separates predictive uncertainty from commitment risk: failure likelihood, irreversibility, severity cost, and expected fallback failure risk produce an avoidable-risk score. It calibrates escalation to a target residual irreversible-harm level and reports lower realized harm than uncertainty-based routing at matched escalation budgets. The abstract does not report numeric harm rates, backbone names, or environments, and it identifies failure recognition as the main bottleneck. Use it when a uniform approval threshold either floods reviewers or approves destructive actions; do not treat it as a replacement for a lease or receipt, because it estimates risk rather than proving authority.

## Common Mistakes

- **Putting permission logic only in the prompt.** Text instructions are advisory; a memory or retrieval layer can change the arguments before the model sees the tool schema.
- **Trusting a cached authorization verdict.** The policy-lease simulation's stale-cache baseline produced false allows under attempted updates; if you cache allow decisions, bind them to a scope and expiry.
- **Using an LLM judge as the mediator without an enforcement point.** A judge can add signal, but the call must still be blocked if the judge or policy check fails.
- **Ignoring the unexecuted path.** A type checker alone misses behavior on paths a test does not run; use both static and runtime evidence where the action code is generated.
- **Leaving an escape hatch.** A background job, direct SDK call, or child agent that skips the mediator turns the control plane into a suggestion.

## When This Guidance Might Be Outdated

This page is evolving because agent authorization is moving from prompt conventions toward typed context, receipts, and lease protocols. If MCP deployments standardize resource-bound tokens and auditable delegation, some custom receipt plumbing may become unnecessary. Conversely, new memory-persistence and multi-agent handoff patterns may create authority paths that the current papers do not test. The policy-lease results come from synthetic configurations and a scripted simulation, so production latency and false-deny rates still need measurement.

## Related Decisions

- [Layering LLM Guardrails](./choose-guardrails-strategy.md) covers content and output guardrails; this page covers the permission boundary around tool execution.
- [Enterprise-Scale AI Stack vs Production RAG Stack](../reference-stacks/enterprise-scale.md) makes identity, gateway, and audit first-class layers; this decision is the tool-level implementation of that stance.
- [Choosing an Agent Framework](../model-selection/choose-agent-framework.md) determines whether tool execution has a natural interception point.

## Resources

- [Memory Is Not Permission: Guarding Tool Calls Driven by Agent Long-term Memory](https://arxiv.org/abs/2612.40629) — arXiv:2612.40629, posted 2026-12-24; ATLAS-Scope receipts and argument mediation.
- [When Can a Disconnected Agent Act? Budgeted Policy Leases and Safe Abstention Under Stale State](https://arxiv.org/abs/2612.41317) — arXiv:2612.41317, posted 2026-12-24; time-bounded leases and safe abstention.
- [Authorization-Preserving Context for AI Agents](https://arxiv.org/abs/2612.40743) — arXiv:2612.40743, posted 2026-12-24; typed context, revocation epochs, and certificates.
- [TRIPWIRE: Risk-Calibrated Commitment for Tool-Using Agents](https://arxiv.org/abs/2612.33776) — arXiv:2612.33776, posted 2026-12-21; risk-calibrated escalation.
- [Layering LLM Guardrails](./choose-guardrails-strategy.md)
- [Enterprise-Scale AI Stack vs Production RAG Stack](../reference-stacks/enterprise-scale.md)

---
*Last reviewed: 2026-12-28 by repo-maintainer*
