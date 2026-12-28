---
id: agensh
name: Agensh
version_tracked: null
artifact_type: framework
category: agents
subcategory: multi-agent
description: Microsoft research harness for self-organized multi-agent work that scales to 1,024 agents with shared workspace, messaging, and context
github_url: https://github.com/microsoft/agensh
license: MIT
primary_language: Python
org_or_maintainer: Microsoft
tags:
  - agents
  - orchestration
  - stateful
  - research
  - tool-use
maturity: experimental
cost_model: open-source
github_stars: 2214
github_stars_last_30d: 98
trending_score: 38
last_commit: "2026-12-22"
docs_url: null
demo_url: null
paper_url: https://arxiv.org/abs/2609.26781
paper_id: null
phase: agent-system
domain:
  - reasoning
  - general-purpose
relation_to_stack:
  - study-and-reference
  - build-on-top
health_signals:
  - actively-maintained
  - org-backed
  - research-origin
  - experimental
ecosystem_role:
  - Decentralized multi-agent research harness where workers claim, verify, and merge sub-tasks through shared infrastructure
best_for:
  - You are studying decentralized multi-agent coordination and want an open harness that scales worker count without a central orchestrator
  - You need a reproducible stack for comparing team sizes on long coding tasks such as ProgramBench or DeepSWE-Hard
  - You want to test multiple single-agent harnesses behind one cooperation protocol, including Copilot, Codex, Claude Code, and Pi
avoid_if:
  - You need a lightweight library for one agent or a few workers; Agensh's Docker Compose stack, database, messaging, and proxy are heavy for small tasks
  - You want a supported product with stable APIs; this is a research release with experiment scripts and moving infrastructure
  - You cannot run containers and multiple sandboxed workers in your environment
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - claw-orchestrator
  - orchestrator-ao
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and Hacker News discussion https://news.ycombinator.com/item?id=50223759 (2026-10-24; 12 points, 1 comments) on 2026-12-25; no hands-on run.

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

Agensh is a Microsoft research harness for self-organized multi-agent work. Instead of a central orchestrator assigning every step, agents discover and claim sub-tasks, share findings, verify results, and merge progress asynchronously through a shared workspace, messaging layer, and context board. The repository targets scaling experiments up to 1,024 workers and includes reproduction instructions for ProgramBench and DeepSWE-Hard.

## Why it's in the Arsenal

- It is a concrete open implementation of decentralized multi-agent coordination, a different design from graph-based or supervisor-led orchestration frameworks.
- The repository includes the infrastructure needed to reproduce its experiments: worker containers, a shared context board, a model proxy with egress filtering, and harness adapters.
- It supports several single-agent backends, which lets researchers compare harness behavior inside one cooperation protocol.

## Architecture

The core directory holds worker containers with adapters for Copilot, Codex, Claude Code, and Pi, a FastAPI shared context board backed by MySQL, a per-worker TypeScript router that turns Gitea and Mattermost events into ACP actions, an identity and secret service, and a model proxy with an allowlist HTTP egress filter. Gitea supplies the shared workspace, Mattermost supplies messaging, and agents exchange progress through the context board. A Docker Compose stack and benchmark-specific profiles assemble the team, while the runners log configuration, prompt, and model usage for each run.

## Ecosystem Position

Agensh overlaps supervisor-led agent fleets such as Orchestrator and Claw Orchestrator, but it uses self-organization rather than a central scheduler to divide work. It is not a general-purpose framework for small applications; compared with LangGraph or CrewAI, its scale and reproducibility infrastructure are much heavier, and its research origin is explicit. Teams evaluating it should compare failure recovery, coordination overhead, and token cost at their target worker count.

## Getting Started

Follow the core README and REPRODUCE guide: prepare Docker and the shared host prerequisites, configure model proxy credentials, build the worker images, and run a small smoke team before launching a full benchmark. The repository organizes code into `core/` for shared infrastructure, `skills/` for plugins, and `tasks/` for benchmark-specific scripts; start with a four-worker smoke run and inspect the board and logs.

## Key Use Cases

1. **Coordination research**: compare centralized, decentralized, and single-agent baselines on the same long coding task.
2. **Team-size scaling experiments**: measure how success, token cost, and coordination overhead change as worker count grows.
3. **Harness comparison**: run different underlying agent CLIs inside the same shared-workspace protocol and observe behavioral differences.

## Strengths

- Open, inspectable implementation of a decentralized multi-agent cooperation loop.
- Includes reproduction guides and benchmark infrastructure rather than only a conceptual paper.
- Organization-backed MIT release with explicit adapters for several popular coding-agent harnesses.

## Limitations

- The stack is infrastructure-heavy: containers, Gitea, Mattermost, MySQL, a model proxy, and identity services must all be healthy before a run works, which is far more than most teams need for a small agent task.
- This is experimental research software; interfaces, scripts, and benchmark protocols can change, and the README's claims should be treated as reported research results rather than independent production validation.
- Running dozens of agents multiplies model spend and can create coordination loops that look busy without improving task success; budget caps, run budgets, and trace review are essential before scaling worker counts.

## Relation to the Arsenal

Agensh sits in the agent-systems phase as a research harness beside Orchestrator and Claw Orchestrator. It is also a useful companion to evaluation and observability entries because its value depends on measuring coordination quality and cost. Read it when decentralized multi-agent coordination is the design question, not as a default choice for a small agent application.

## Resources

- [GitHub repository](https://github.com/microsoft/agensh)
- [Agensh preprint](https://arxiv.org/abs/2609.26781)
- [Reproduction guide](https://github.com/microsoft/agensh/blob/main/REPRODUCE.md)
