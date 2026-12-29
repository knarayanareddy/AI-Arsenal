---
id: evaluating-deep-research-agents-across-turns
title: "Evaluating Deep Research Agents Across Evolving Turns"
entry_type: guide
section: skills
description: "Evaluate deep research agents with multi-turn requirement changes: score continuing requirements, new requirements, and scope compliance at every turn"
tags:
  - agents
  - evaluation
  - benchmark
  - research
  - reasoning
related_entries:
  - evaluation-methodology
  - evals-in-production
  - agent-design
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
status: active
enrichment_status: draft
enrichment_notes: "Draft 2026-12-28. Primary source: arXiv:2612.41016, EvolvingResearch Benchmark (Xiangjin Hu et al.; posted 2026-12-24). Read the arXiv abstract and verified the linked GitHub repository returns 200; no benchmark run. Results and failure patterns are the authors' on five frontier models."
---

## Overview

Deep research agents are usually evaluated on a single query with fixed requirements. Real users refine the task: they deepen a requirement, withdraw one, switch direction, or mix those changes over several turns. *EvolvingResearch* (posted 2026-12-24) builds on DRACO tasks and their rubrics, applies predefined update rules, and produces 150 multi-turn research tasks with 543 annotated turns. Each task shares one user-query sequence across agents, and each complete report is graded on three dimensions: continuing requirement satisfaction, newly applicable requirement satisfaction, and scope compliance. Experiments with five frontier models in a shared ReAct harness found uneven adaptation, with scope compliance a shared weakness, especially when the user switches direction.

## Why It's in the Arsenal

[Evaluation Methodology](../core-concepts/evaluation-methodology.md) covers single-turn scoring and [Evals in Production](./evals-in-production.md) covers regression gates, but neither tests whether an agent preserves old requirements while adopting new ones. This paper provides a concrete turn-level evaluation design. It is useful for teams building research assistants, analyst copilots, or any long-running agent whose success depends on following a change in user intent without losing earlier constraints.

## Key Features

- 150 multi-turn research tasks spanning 543 annotated turns, built from DRACO tasks and original rubrics using predefined update rules.
- Four scenarios: deepening a requirement, withdrawing a requirement, switching direction, and mixed changes.
- A predefined user-query sequence shared across agents, plus turn-specific criteria that apply to each complete report rather than only the final answer.
- Three evaluation dimensions at each turn: continuing requirement satisfaction, newly applicable requirement satisfaction, and scope compliance.
- Five frontier models evaluated in a shared ReAct harness show incomplete and uneven adaptation; model strengths vary by scenario and dimension, and scope compliance is a shared weakness.
- Turn-level analysis reports that satisfaction of continuing requirements can decline as the task changes, and previously satisfied requirements can go unmet when users return to them.
- The paper lists 13 pages, 3 figures, and 11 tables, and releases evaluation code at the linked GitHub repository.

## Architecture / How It Works

The benchmark fixes the user side: every agent receives the same sequence of queries, so differences come from the agent rather than from a simulator's improvisation. Each turn has criteria for that report. The evaluator checks three things: does the report still satisfy requirements that remain active, does it satisfy requirements that became applicable at this turn, and does it stay within the requested scope? A turn may withdraw an earlier requirement, which removes it from the continuing set; a direction switch may add new requirements and invalidate old assumptions. Evaluating every turn, not only the end, exposes regressions that a final-report score hides. The shared ReAct harness reduces harness variance but also means the results describe that harness as much as the base model; teams running a different agent loop should report the loop.

For an internal evaluation, replay a small set of real requirement changes. For example, start with a broad market question, ask for a deeper comparison in turn two, withdraw a segment in turn three, and switch to a risk-focused question in turn four. Score each report against the active requirements and scope at that turn, then inspect the turn where an earlier requirement disappeared. That failure is the signal EvolvingResearch is designed to reveal.

## Getting Started

1. Clone the benchmark and evaluation code from the paper's repository:

   ```bash
   git clone https://github.com/zjukg/EvolvingResearch
   ```

2. Read the repository's evaluation instructions and run it in a separate environment with a fixed agent harness. The paper's results use a shared ReAct harness; changing the harness or tools changes the comparison.
3. Pick a subset of scenarios that matches your product: deepening, withdrawal, direction switching, or mixed. Define the active requirements and scope for each turn before running any model.
4. Score each report on the three dimensions at every turn, then aggregate by scenario and by requirement. Track continuing requirements that were satisfied in an earlier turn and fail later.
5. Inspect scope violations on direction-switching tasks specifically; the paper identifies that as a shared weakness.
6. Add a few of your own domain tasks using the same query-sequence and turn-criteria pattern, and re-run when the model, tools, or prompt changes.

## Use Cases

1. **Research assistant QA:** test whether an agent retains earlier requirements after a user asks for a deeper analysis.
2. **Analyst copilot regression:** check that a prompt change does not improve style while dropping an earlier scope constraint.
3. **Tool and harness comparison:** run two research stacks on the same multi-turn query sequence and compare turn-level failures.
4. **Product requirement changes:** simulate real user revisions to see whether the agent ignores a withdrawn requirement or pursues an obsolete direction.

## Strengths

The fixed query sequence and turn-specific criteria make multi-turn behaviour comparable across agents. Separating continuing, newly applicable, and scope criteria gives a diagnosis rather than one overall score. The finding that previously satisfied requirements can fail later is a practical warning for product teams that only inspect final reports.

## Limitations / When NOT to Use

This is an abstract-level review of a 13-page paper; the evaluation code is public, but it was not run for this guide. The benchmark has 150 tasks on DRACO-derived scenarios with predefined update rules, so it cannot cover every form of user revision. Five frontier models in one shared ReAct harness are the source of the findings; results may differ with other tools, memory, or agent loops. The paper does not claim a production benchmark, and no independent reproduction was identified. If your agent only handles single-turn questions, this evaluation adds cost without testing a real requirement. If you use it for high-stakes decisions, review the original rubrics and judge prompts rather than relying on aggregate scores.

## Integration Patterns

Use the turn-level criteria with the trace and scoring infrastructure in [Evals in Production](./evals-in-production.md), and tie the evaluation to [Evaluation Methodology](../core-concepts/evaluation-methodology.md) for judge design. For the agent loop that consumes the evolving requirements, review [Agent Design](./agent-design.md); for control over what prior context is carried between turns, see [Context Engineering](./context-engineering.md). When requirements are stored as memory across sessions, combine this with [Budgeting Agent Memory Selection and Order](./budgeting-agent-memory-selection-and-order.md) to check that old requirements are not silently dropped or over-applied.

## Resources

- [EvolvingResearch Benchmark: How Well Do Deep Research Agents Adapt to Evolving User Requirements?](https://arxiv.org/abs/2612.41016) — arXiv:2612.41016, posted 2026-12-24.
- [Paper PDF](https://arxiv.org/pdf/2612.41016)
- [EvolvingResearch code repository](https://github.com/zjukg/EvolvingResearch)
- [Evaluation Methodology](../core-concepts/evaluation-methodology.md)
- [Evals in Production](./evals-in-production.md)
- [Agent Design](./agent-design.md)
- [Context Engineering](./context-engineering.md)

## Buzz & Reception

The benchmark was posted to arXiv on 2026-12-24 with evaluation code on GitHub. No independent reproduction or third-party evaluation report was identified when checked on 2026-12-28.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
