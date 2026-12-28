---
id: loopx
name: LoopX
version_tracked: null
artifact_type: platform
category: agents
subcategory: platforms
description: "Control plane for long-running agents that keeps goals, todos, leases, evidence and stop conditions across harnesses"
github_url: "https://github.com/loopx-project/loopx"
license: Apache-2.0
primary_language: Python
org_or_maintainer: loopx-project
tags: [agents, orchestration, planning, stateful]
maturity: beta
cost_model: open-source
github_stars: 6910
github_stars_last_30d: 10
trending_score: 31
last_commit: "2026-12-28"
docs_url: "https://loopx-project.github.io/loopx/docs/"
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain: [general-purpose]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [community-driven, actively-maintained]
ecosystem_role:
  - "Harness-independent control plane that tracks long-horizon goals, ownership, gates and evidence for always-on agents"
best_for:
  - "You run Codex, Claude Code or a custom agent for hours or days and need one durable place for goals, todos, claims and stop conditions"
  - "You want explicit human gates and evidence records when an agent continues work without a person watching every step"
  - "You need to switch agent harnesses without losing the objective, task ownership and prior validation"
avoid_if:
  - "You need a single-shot coding assistant or a chat wrapper; LoopX adds state, governance and a separate runtime around the agent"
  - "You cannot run an additional Python service and database and cannot tolerate another place for task state to live"
  - "You expect the control plane to improve model reasoning or enforce security without correctly scoped agent permissions"
upstream_dependencies: []
downstream_consumers: []
alternatives: [orchestrator-ao, conductor-oss-conductor]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: README, docs site and ungh.cc (6,900 stars; Apache-2.0; push 2026-12-26). Independent: The Tessera Press review (https://thetesserapress.com/articles/huangruitengloopx) notes the evidence base is creator-owned trajectories and a single-maintainer project. No hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

LoopX is a control plane for always-on agents. It turns long-horizon goals into owned todos, explicit human gates, evidence records and stop conditions, and keeps that state outside any one agent harness. The README positions it as working across Codex, Claude Code and custom agents: the harness can change while the goal, work ownership and audit trail remain.

## Why it's in the Arsenal

Long-running agents fail in operational ways that a better prompt does not fix: who owns the next step, whether an action needs human judgment, what evidence changed, and when the loop must stop. LoopX makes those questions explicit data. It is worth cataloguing as an agent-system because it offers a concrete state model for governed autonomy, and because it sits between orchestration frameworks and project-management platforms.

## Architecture

The README describes a Kernel built around five questions: what is the objective, what happens next, what needs human judgment, what evidence changed, and whether the loop may continue. The first tracks the active goal, explicit scope and current authority. The second tracks ordered user and agent todos with ownership, claims and leases. The third records concrete user gates instead of a vague waiting state. The fourth keeps compact run history, validation, blockers and accepted writeback. The fifth holds quota, capabilities, safe fallback, scheduler hints and stop conditions.

Goals have a lifecycle with stop and resume operations, and the README shows previewing a transition before applying it with an expected-state fingerprint. The `loopx-core` package and CLI share the same lifecycle owner as the broader product, and a workflow-skills command installs reusable workflow guidance. The architecture documentation distinguishes the control plane from agent harnesses and external services so that an outcome can survive a change of harness.

## Ecosystem Position

LoopX compares with harnesses such as Codex and Claude Code, which execute within a session, and with orchestration systems such as Agent Orchestrator and Conductor. Compared with those execution tools, LoopX focuses on durable goal state, leases and evidence that persist between runs. Compared with Paperclip, which models an organization of agents with roles and budgets, LoopX is leaner and centers on the loop lifecycle of one or more long-running objectives. It is not an inference engine, a sandbox or a replacement for the agent harness itself.

## Getting Started

Install the Python package with `pip install --upgrade loopx` and run `loopx workflow-skills --install` to add its workflow guidance. The project docs at loopx-project.github.io/loopx/docs/ cover goal lifecycle operations, the core package and runtime surfaces. Begin with a bounded goal and a single agent harness; verify that todos, leases, stop conditions and evidence appear where expected before enabling continuous or scheduled runs.

```bash
pip install --upgrade loopx
loopx workflow-skills --install
```

## Key Use Cases

1. **Always-on maintenance agent**: keep a multi-day refactor or monitoring objective alive across sessions, with leases to stop two workers from owning the same todo.
2. **Cross-harness handoff**: start work in Codex, continue in Claude Code and preserve goal scope, prior validation and open human gates.
3. **Human-gated automation**: require an explicit approval before an agent crosses a risky step, then record the decision and resulting evidence.

## Strengths

- Separates durable goal state from the agent runtime, which makes harness swaps and session recovery easier to reason about.
- First-class claims, leases, human gates and evidence records address common failures of long-running autonomous work.
- Explicit lifecycle operations and expected-state fingerprints make stopping or resuming work auditable.
- CLI and core package share lifecycle logic, avoiding two definitions of goal state.

## Limitations

- It is another stateful layer to install, back up and operate, and agents that bypass the control plane can leave stale state behind.
- The control plane cannot make an unsafe or incorrect agent action safe; permissions, sandboxing and external monitoring still matter.
- The project is community-driven and young, so API and state-schema changes should be expected; pin versions for long runs.
- Long-horizon autonomy can burn tokens even with quotas; the README's scheduler hints and stop conditions need tuning per workload.
- No independent studies of reliability or cost savings were found for this entry.

## Relation to the Arsenal

LoopX belongs in agent-systems beside Agent Orchestrator, Conductor and Paperclip. It complements harnesses such as Freehand, OpenCode and Codex by supplying the durable loop state they lack. For production use, pair it with the observability and guardrail patterns in the Arsenal that record tool calls, spend and approval decisions.

## Resources

- [LoopX documentation](https://loopx-project.github.io/loopx/docs/)
- [Project site](https://loopx-project.github.io/loopx/)
- [GitHub repository](https://github.com/loopx-project/loopx)
