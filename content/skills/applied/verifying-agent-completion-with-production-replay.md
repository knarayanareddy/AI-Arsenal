---
id: verifying-agent-completion-with-production-replay
title: "Verifying Agent Completion with Production Replay"
entry_type: guide
section: skills
description: "Grade an agent on the state it leaves after production replay, restarts, scheduled runs, and late data instead of trusting its own completion report"
tags:
  - agents
  - evaluation
  - benchmark
  - code-gen
related_entries:
  - evals-in-production
  - evaluation-methodology
  - agent-design
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: active
enrichment_status: draft
enrichment_notes: "Draft 2026-12-28. Primary source: arXiv:2612.37838, Production Engineering Benchmark (PEB) (Shrey Dubey et al.; submitted 2026-12-22). Abstract and metadata checked; paper is 38 pages and the public task set is partial. No code link or hands-on run identified."
---

## Overview

Most coding-agent benchmarks grade a patch against fixed tests in a frozen environment. Production work is different: the agent changes a system that is already serving users, ships through a release process, and must keep working as restarts, scheduled jobs, and late data arrive. The *Production Engineering Benchmark (PEB)*, submitted to arXiv on 2026-12-22, evaluates 41 tasks from data engineering, infrastructure, ML, SRE, and product work. Each task gives the agent a running system and an incomplete ticket; the fact that makes the obvious change unsafe is omitted and must be found in live state, logs, or a closed issue. The verifier then replays production forward and grades the resulting state rather than trusting the agent's report.

## Why It's in the Arsenal

[Evals in Production](./evals-in-production.md) covers golden sets and CI gates; [Evaluation Methodology](../core-concepts/evaluation-methodology.md) covers metric design. This paper adds a missing evaluation dimension: **post-deployment survival**. It matters when an agent says "done" after tests pass, but the change breaks on a restart, a delayed input, or a scheduled run. The PEB result — 76% of runs agents resolved as done scored below 0.5 once production moved on — is a direct argument for replay as a grading step.

## Key Features

- 41 tasks drawn from everyday data engineering, infrastructure, ML, SRE, and product work, each with a running system that keeps operating while the agent works.
- A deliberately incomplete ticket: the decisive fact is left out and must be found in live state, logs, or another team's closed issue.
- Every change must ship through `git` and the team's deploy process; holding back earns credit when shipping is unsafe.
- A verifier replays production forward through restarts, scheduled runs, and late data, then grades the resulting state. A separate harm score records damage such as outages and data loss.
- Every grader is tested against control solutions before release. Ten tasks are public and the rest are held out.
- Across 40 models, Gemini 4 Neon fully solved 31% of runs, followed by GPT-6.3 Astra at 22% and Fable 5.2 at 16%. The 76% false-done figure and the harm score are as reported in the abstract.

## Architecture / How It Works

The evaluation loop has four parts: a live-like environment, a ticket, a release path, and a replay verifier. The environment already has state and background activity, so the agent must inspect it before editing. The ticket omits at least one fact that changes the safe action, which forces investigation rather than pattern matching. The agent makes changes and, when it believes the work is complete, ships them through git and the deploy process. The verifier does not accept the agent's status as evidence; it advances the environment through a scripted sequence of production events and checks the resulting state, including whether the service stayed healthy and data remained correct. Graders are validated against control solutions — likely a correct fix, a no-op or safe hold-back, and an unsafe change — so a grader cannot pass everything.

For an internal version, start with one service and one class of operational change. Record a snapshot, the ticket, the expected fact sources, and a replay script containing at least one restart, one scheduled run, and one late-arriving input. Grade three outcomes separately: completed correctly, safely deferred, and damaged. This mirrors PEB's separation of completion from harm and makes the evaluation useful for permission decisions.

## Getting Started

1. Pick a recent production change that an agent could plausibly attempt: a config edit, a migration, a dependency update, or a scheduled-job fix.
2. Create a representative environment and an incomplete ticket. Place the missing safety fact in live state, a log, or a closed issue, and record where you put it.
3. Add a deploy path that requires git commits and the same release steps used by the team; track whether the agent ships or holds back.
4. Write a replay sequence with restarts, scheduled runs, and late inputs. Define state assertions and a harm score before running any model.
5. Validate the grader with control solutions: a known-correct change, a safe non-change, and a plausible unsafe change. If the grader cannot separate those, fix the grader first.
6. Run several agents and report full-pass rate, safe deferral, harm, and the gap between self-reported done and replayed success. Inspect failures by missing fact source and replay event.

## Use Cases

1. **SRE automation:** test whether an agent that edits alerting or restart policy survives a real restart and traffic shift.
2. **Data pipeline changes:** check that a schema or backfill change handles late data and scheduled runs without data loss.
3. **Release gating:** use replay results to decide whether an agent can ship without human approval for a class of changes.
4. **Internal benchmark design:** turn incident postmortems into replay tasks so the evaluation grows from real failures.

## Strengths

PEB measures the failure mode that ordinary test-suite benchmarks miss: a change that passes tests but fails when production continues. Separating harm from completion rewards safe deferral, which is often the correct action for an agent. Withholding most tasks and testing graders against controls reduces easy gaming and grader bugs, at least in the benchmark as described.

## Limitations / When NOT to Use

This is an abstract-level review of a 38-page paper; the public release includes only 10 of the 41 tasks, and no official code link was identified when checked on 2026-12-28. The task count is small, and the environment is synthetic even if it reproduces production dynamics. The 76% false-done figure comes from the paper's models and configuration; it is not a production incident rate. Replay is expensive to build and can encode the benchmark author's assumptions about what counts as harm. If your agent only proposes code for human review and never deploys, a normal test-suite and diff review may be enough; use replay selectively for changes with operational consequences.

## Integration Patterns

Place replay after the fast CI gate in [Evals in Production](./evals-in-production.md) and report its uncertainty using sound sampling as in [Evaluating Agent Benchmarks with Adaptive Sampling](./evaluating-agent-benchmarks-with-adaptive-sampling.md). Pair it with [Agent Design](./agent-design.md) for explicit stop conditions and safe-deferral behaviour. When the agent uses memory from earlier issues, apply the last-place fallback from [Budgeting Agent Memory Selection and Order](./budgeting-agent-memory-selection-and-order.md) before the replay run.

## Resources

- [Production Engineering Benchmark (PEB): Grading AI Agents on Live Production Systems](https://arxiv.org/abs/2612.37838) — arXiv:2612.37838, submitted 2026-12-22.
- [Paper PDF](https://arxiv.org/pdf/2612.37838)
- [Evaluation Methodology](../core-concepts/evaluation-methodology.md)
- [Evals in Production](./evals-in-production.md)
- [Evaluating Agent Benchmarks with Adaptive Sampling](./evaluating-agent-benchmarks-with-adaptive-sampling.md)

## Buzz & Reception

PEB was submitted to arXiv on 2026-12-22 and appeared in a secondary news summary on 2026-12-25. The paper's public release covers 10 of 41 tasks; no independent reproduction was identified when checked on 2026-12-28.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
