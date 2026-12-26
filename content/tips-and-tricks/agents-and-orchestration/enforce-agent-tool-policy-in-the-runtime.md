---
id: enforce-agent-tool-policy-in-the-runtime
title: Enforce Agent Tool Policy in the Runtime, Not the Prompt
category: security-best-practices
tags:
  - agents
  - security
  - tool-use
  - guardrails
difficulty: advanced
impact: high
time_to_implement: 1 day
phase: agents-and-orchestration
effort: day
estimated_time: ~1 day
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - coding-agents
  - agent-harnesses
  - tool-use
gotchas:
  - Pattern-based allowlists for shell commands are bypassed by reordering, quoting, or obfuscating a command
  - A classifier that blocks too many benign calls creates approval fatigue and trains users to click through prompts
  - A new tool added after the policy was written receives default access unless the policy fail-closes on unknown tools
source_url: https://blog.scottlogic.com/2026/07/15/choosing-the-right-tool-safety-approach-for-coding-agents.html
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Telling an agent "do not delete files" in the system prompt is a request, not a boundary. A pre-execution check in the runtime decides whether a proposed tool call runs. Scott Logic's 2026 review of agent safety approaches groups these guardrails into configurable allow/deny/ask rules, model-based classifiers, and programmatic pre-tool hooks. Each has a different failure mode: pattern rules miss obfuscated shell commands, classifiers make mistakes, and human approval suffers from permission fatigue.

## Before / After

**Before:** The system prompt says "never remove project files" and every tool is available. A shell tool can still run a deletion command, and the only evidence is the model's summary.

**After:** A pre-tool hook blocks delete and move operations on protected paths, denies outbound network calls from the code tool, and logs each decision with a reason code. Read-only calls proceed without a prompt; writes ask only when they touch protected resources.

## Implementation

Enforce policy at the tool boundary, before arguments reach the shell or API. Start with explicit deny rules for secret paths and destructive commands, then add allow rules for the common safe cases so users are not asked to approve every read. Wrap risky tools in a sandbox with limited filesystem and network access. Validate structured arguments against a schema, and fail closed when a tool has no policy entry.

## Gotchas

- Pattern rules can be circumvented by creative shell syntax; pair them with sandboxing and argument validation.
- A blocked call needs a stable reason code so operators can distinguish policy from tool failure.
- The model's account of a denial is not proof; log the decision at the enforcement point.

## When NOT to Apply

- A purely read-only task over a public dataset where no tool can cause side effects.
- A disposable local sandbox with no credentials and no valuable files; runtime controls still help, but the risk is lower.

## Verification

Run a red-team suite with obfuscated delete commands, denied paths, network egress attempts, and a newly added tool. Confirm each is blocked before execution and appears in audit logs with the rule that fired. Count how many approval prompts a normal task triggers and tune allow rules against that number.
Source: https://blog.scottlogic.com/2026/07/15/choosing-the-right-tool-safety-approach-for-coding-agents.html
