---
id: harness2
name: Harness²
version_tracked: null
artifact_type: framework
category: agents
subcategory: agent-frameworks
description: Research framework for recursive agent harnessing that optimizes prompts, tools, memory, and orchestration while keeping model weights fixed
github_url: https://github.com/google-research/harness2
license: Apache-2.0
primary_language: Python
org_or_maintainer: Google Research
tags:
  - agents
  - orchestration
  - research
  - planning
  - tool-use
maturity: experimental
cost_model: open-source
github_stars: 33899
github_stars_last_30d: 566
trending_score: 70
last_commit: "2026-11-02"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain:
  - reasoning
  - general-purpose
relation_to_stack:
  - study-and-reference
  - build-on-top
health_signals:
  - org-backed
  - research-origin
  - experimental
ecosystem_role:
  - Research framework for task-level and harness-level recursive improvement of agent scaffolding without changing model weights
best_for:
  - 'You want to study harness optimization: prompts, tools, memory, skills, and orchestration tuned around a fixed model'
  - You need a reproducible framework for tasks unseen during harness design, with Propose-Probe-Compose contrastive refinement
  - You are building evaluation infrastructure for agents that improve their own scaffolding from execution evidence
avoid_if:
  - You need a production agent framework with maintenance cadence and stable APIs; this is an experimental research release with a slower commit cadence
  - You cannot use Google Cloud Vertex AI, which the setup instructions require for models
  - You want a simple prompt-optimization loop; Harness² involves benchmark adapters, experiment configuration, and recursive harness state
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and Hacker News discussion https://news.ycombinator.com/item?id=50151059 (2026-10-19; 81 points, 19 comments) on 2026-12-25; no hands-on run.

  Promoted to reviewed on 2026-12-26; batch report: docs/reports/draft-promotion-2026-12-26-projects-tools.md
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

Harness² is a Google Research framework for recursive agent harnessing. The README defines a harness as the system around a model: prompts, tools, memory, skills, orchestration, and more, and harnessing as optimizing that system. The project connects task-level recursion, which refines an execution harness through a contrastive Propose-Probe-Compose step, with harnessing-level recursion, which updates a persistent improvement harness from adopted refinements and lessons while keeping model weights fixed.

## Why it's in the Arsenal

- It treats the agent wrapper as the object of optimization instead of fine-tuning weights, a distinct approach to improving agent performance.
- The two-level recursive design and contrastive refinement are concrete mechanisms that can be compared with hand-written prompting or prompt-optimization tools.
- It is a research-backed Apache-2.0 release with benchmark setup and experiment scripts, useful for studying generalization to unseen tasks.

## Architecture

An agent executes a task inside a configurable harness. At the task level, the system proposes changes to harness components, probes their effect on the current task, and composes a refined harness from behavioral contrasts between runs without ground-truth feedback. At the harnessing level, adopted harnesses and evidence-supported lessons update a persistent improvement harness that guides the next task. The Python repository includes harness components, a JobBench benchmark path, experiment configurations, a web-access option, and result/resume handling; the setup instructions use Vertex AI project and model IDs.

## Ecosystem Position

Harness² overlaps prompt-optimization and agent-scaffolding frameworks, but it optimizes the entire task harness across levels rather than tuning one prompt or choosing a static framework. It is not a production serving framework or a replacement for LangGraph-style orchestration; it is a research method for improving the harness around a fixed model. Compared with manual agent evaluation, its distinguishing claim is contrastive task-level refinement plus a persistent improvement harness for open-world tasks.

## Getting Started

Install the Python package in editable mode with `uv pip install -e '.[render]'`, configure `.env` with Google Cloud Vertex AI project and model IDs, run `harness2-setup jb`, then run a small JobBench experiment with `harness2 --bench jb --k 1 --mode parallel`. The README documents experiments, web access, and result/resume paths; start with one task and inspect the proposed harness edits and contrastive evidence before scaling.

## Key Use Cases

1. **Harness research**: compare recursive self-improvement of agent scaffolding against static prompts on open-world tasks.
2. **Generalization experiments**: test whether harness changes adopted on one task improve performance on unseen tasks.
3. **Task-level refinement studies**: inspect Propose-Probe-Compose traces to understand which harness components drive behavior.

## Strengths

- Original research framing: optimizes the whole harness without changing model weights.
- Clear two-level recursion with a persistent improvement harness and contrastive evidence.
- Google Research Apache-2.0 implementation with reproducibility code and benchmark setup.

## Limitations

- This is experimental research software with a last recorded commit on 2026-11-02; APIs, benchmark adapters, and setup are not presented as production-stable, and Vertex AI is required.
- Recursive harness search can consume many model calls and produce changes that overfit one task; the contrastive mechanism helps but does not remove the need for held-out evaluation and budget caps.
- No experiment was run for this entry, and reported results are research claims; reproducing them requires Vertex AI credentials, compute, and careful configuration.

## Relation to the Arsenal

Harness² belongs in the frameworks phase as a research framework for agent improvement. Read it alongside evaluation harnesses, prompt-management tools, and agent frameworks; it sits above those components as a method for optimizing them. It is a study-and-reference entry, not a default runtime for production agents.

## Resources

- [GitHub repository](https://github.com/google-research/harness2)
- [Harness² README and setup](https://github.com/google-research/harness2#readme)
- [JobBench experiment notes](https://github.com/google-research/harness2#experiments)
