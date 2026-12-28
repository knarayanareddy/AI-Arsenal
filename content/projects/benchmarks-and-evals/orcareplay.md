---
id: orcareplay
name: OrcaReplay
version_tracked: null
artifact_type: tool
category: evaluation
subcategory: tools
description: Record, replay, fork, and debug AI agent runs offline, including byte-for-byte replay and model comparison at any step
github_url: https://github.com/Continuum-AI-Corp/OrcaReplay
license: Apache-2.0
primary_language: TypeScript
org_or_maintainer: Continuum AI
tags:
  - evaluation
  - agents
  - observability
  - tracing
  - tool-use
maturity: beta
cost_model: open-source
github_stars: 1251
github_stars_last_30d: 2
trending_score: 30
last_commit: "2026-10-01"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: benchmark-and-eval
domain:
  - general-purpose
relation_to_stack:
  - deploy-as-is
  - build-on-top
health_signals:
  - org-backed
  - community-driven
ecosystem_role:
  - Agent debugging tool that records a run and replays it without calling the model, or forks from a step onto a different model
best_for:
  - An agent failed in a way you cannot reproduce from logs, and you want to replay the exact recorded run offline and inspect each step
  - You want to fork a recorded run at a checkpoint onto a different model to compare outcomes without rerunning the whole task
  - You need a trace timeline of model calls, tool calls, and filesystem state for debugging an agent regression
avoid_if:
  - Your agent makes non-recorded external side effects or calls tools whose results cannot be replayed deterministically; exact replay then depends on recorded outputs
  - You need an actively maintained project with recent commits; the last recorded commit is 2026-10-01, so verify maintenance before relying on it
  - You want a hosted evaluation platform; OrcaReplay is a local CLI and gateway-oriented tool
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against Continuum-AI-Corp/OrcaReplay README and metadata (1,249 stars; push 2026-10-01). Independent: Jesam Kim technical analysis (https://jesamkim.github.io/ai-tech-blog/posts/2026-09-06-orcareplay-agent-record-replay); confirms local-proxy replay, fork/compare and CLI limits; no agent run."
added_date: '2026-12-25'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

OrcaReplay is an agent debugging tool from the team behind OrcaRouter. The README frames the problem as an agent breaking something at 2am and needing to replay it exactly at 9am, offline, as many times as needed. It records a coding-agent run, replays it byte-for-byte without calling a model, and can fork from any step onto a different model to compare results. It works by routing agent calls through a recording gateway.

## Why it's in the Arsenal

- Reproducing an agent failure is a core evaluation and debugging problem, and deterministic replay is a stronger tool than rereading logs.
- Forking a recorded run at a checkpoint onto another model enables controlled model comparisons from identical starting state.
- It supports common agent stacks through OpenAI and Anthropic base URL overrides and includes LangGraph integration notes.

## Architecture

OrcaReplay records model and tool interactions through a gateway that an agent uses in place of the provider endpoint; the recording captures checkpoints, prompts, tool calls, and results. Replay feeds the recorded responses back so the agent executes the same path without a live model call, and the timeline shows each step and filesystem state. A fork starts from a chosen checkpoint and sends subsequent calls to another model, enabling comparison runs. The README documents using `orca` commands, LangGraph integration through environment variables, and push/pull functionality for moving recordings.

## Ecosystem Position

OrcaReplay overlaps tracing and evaluation platforms such as Langfuse or Future AGI, but its differentiator is deterministic offline replay and checkpoint forking rather than dashboards or metrics at scale. Compared with a trace viewer, it can re-execute the run without provider calls; compared with a test harness, it records real agent behavior rather than hand-authored cases. It is not a benchmark generator or a hosted evaluation service, and exact replay depends on which interactions were captured.

## Getting Started

Follow the three-command quickstart in the README to route an agent through the recording gateway, run a task, and replay it. Use a small repository and a reversible task first, inspect the timeline, then fork at a checkpoint onto a second model and compare outcomes. The README links integration notes for LangGraph and provider environment variables; verify that tools and side effects are safe to repeat.

## Key Use Cases

1. **Offline bug reproduction**: replay a failed agent run without a model call and step through the recorded decisions.
2. **Model comparison at a checkpoint**: fork the same recording onto two models and inspect where behavior diverges.
3. **Regression review**: share a recorded run with a teammate so both see the same tool inputs, outputs, and state.

## Strengths

- Deterministic replay and checkpoint forking are direct tools for debugging non-reproducible agents.
- Works with OpenAI/Anthropic-compatible agents and includes LangGraph integration.
- Apache-2.0 CLI with a clear gateway-based recording model.

## Limitations

- Exact replay depends on capturing every model and tool interaction; unrecorded network calls, clocks, randomness, or external state can break byte-for-byte fidelity.
- The last recorded commit is 2026-10-01, several months before this review; check release activity, dependencies, and compatibility with current agent CLIs before adopting it.
- Replaying an agent can repeat side effects if tools are not isolated; use a sandbox or recorded tool responses, and note that no recording or replay was performed here.

## Relation to the Arsenal

OrcaReplay belongs in the benchmark-and-eval phase as an agent debugging and replay tool beside tracing and evaluation platforms. Read it when the problem is reproducing and comparing specific agent runs, not when building a large-scale eval dataset. It complements sandbox and observability entries because safe replay needs isolated tools and captured traces.

## Resources

- [GitHub repository](https://github.com/Continuum-AI-Corp/OrcaReplay)
- [OrcaReplay quickstart](https://github.com/Continuum-AI-Corp/OrcaReplay#try-it-in-three-commands)
- [OrcaRouter](https://www.orcarouter.ai)
