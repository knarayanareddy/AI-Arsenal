---
id: noca
name: NVIDIA Open Computer Agent (NOCA)
version_tracked: null
artifact_type: framework
category: agents
subcategory: autonomous
description: NVIDIA tool for running computer-use agent experiments across isolated desktops, browsers, and terminals with recorded actions
github_url: https://github.com/NVIDIA/NOCA
license: Apache-2.0
primary_language: Python
org_or_maintainer: NVIDIA
tags:
  - agents
  - tool-use
  - security
  - local
  - research
maturity: experimental
cost_model: open-source
github_stars: 13980
github_stars_last_30d: 1058
trending_score: 70
last_commit: "2026-12-23"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain:
  - general-purpose
  - safety-and-alignment
relation_to_stack:
  - study-and-reference
  - deploy-as-is
health_signals:
  - actively-maintained
  - org-backed
  - research-origin
  - experimental
ecosystem_role:
  - Research toolkit that pairs a computer-use agent with an isolated target machine and an OpenShell sandbox for inspectable experiments
best_for:
  - You need to study computer-use agent behavior across desktop, browser, and terminal tools with isolated target VMs and recorded approvals
  - You want to vary planning and execution models while keeping the target machine separate from the agent sandbox
  - You are building an evaluation harness for secure computer use and need an open reference implementation from an organization-backed project
avoid_if:
  - You need a production end-user desktop assistant; NOCA is an experimental research toolkit with isolated target-machine setup
  - You cannot provision VMs, containers, or OpenShell sandboxes for each experiment
  - You need a stable supported API with long-term guarantees; the README labels this as experimental
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - agent-s
  - browser-use
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and Hacker News discussion https://news.ycombinator.com/item?id=50986171 (2026-12-21; 28 points, 1 comments) on 2026-12-25; no hands-on run.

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

NVIDIA's NOCA is an experimental toolkit for running computer-use agent experiments on isolated target machines. It provides a Python agent, a CLI, target-machine services for screen, browser, and terminal control, and an OpenShell sandbox that applies filesystem and network restrictions to the agent process. The README emphasizes inspecting approvals, recorded actions, and outcomes rather than shipping a general-purpose desktop assistant.

## Why it's in the Arsenal

- It treats secure computer use as an evaluation problem: each run has a target machine, a sandboxed agent, and recorded tool approvals.
- The separation between the agent sandbox and the target machine is a useful reference design for teams that want to study prompt injection or dangerous tool calls without touching a real workstation.
- NVIDIA's Apache-2.0 implementation and example experiments give researchers a concrete starting point for reproducible computer-use studies.

## Architecture

The repository separates a Python agent built on Pydantic AI, a Go CLI, and VM services that expose screen, browser, and terminal controllers inside the target machine. The CLI creates an OpenShell sandbox, pulls a verified agent container image, connects the agent to the target's HTTPS services, and stores a record of tool calls, approvals, and outcomes. Because the agent and target are separate, the target's controllers act through the target user's session while the agent remains inside the sandbox's filesystem and network policy.

## Ecosystem Position

NOCA overlaps Agent S and Browser Use as a computer-use agent, but its primary identity is a research harness rather than an end-user automation tool. Compared with those projects, it adds explicit target-machine isolation and experiment recording; it is not a hosted service and does not attempt to be a polished desktop operator. It complements the security and evaluation entries in the Arsenal, especially work on agent sandboxing and prompt-injection testing.

## Getting Started

Follow the repository quickstart and CLI reference to configure a target machine, start the VM services, and launch an isolated agent task. The examples cover desktop, browser, and terminal workflows; start with one machine and one task, inspect the recorded approvals and actions, then scale to parallel VMs. Expect to supply GPU/container infrastructure and read the security notes before exposing any real accounts.

## Key Use Cases

1. **Secure computer-use evaluation**: run the same task across models while the agent stays in a sandbox and the desktop target runs separately.
2. **Tool-approval audits**: inspect recorded approvals and action traces to see where an agent attempted risky or out-of-scope behavior.
3. **Reproducible agent research**: adapt the example experiments to compare planning and execution models on a controlled target.

## Strengths

- Clear isolation model separating agent sandbox, target machine, and recorded action evidence.
- Organization-backed Apache-2.0 code with a CLI, agent package, and example experiments.
- Supports parallel experiments from one terminal, which helps when comparing models or prompts.

## Limitations

- It is an experimental research toolkit: setting up target VMs, OpenShell sandboxes, and the agent container is heavier than installing a desktop agent, and the README warns that interfaces may change.
- The agent is only as safe as the configured sandbox and approval policy; a misconfigured target network or shared credential can still expose data, so treat the defaults as a starting point to audit.
- No local run was performed for this entry; benchmark figures and feature claims come from the repository documentation and should be rechecked on the target infrastructure.

## Relation to the Arsenal

NOCA belongs in the agent-systems phase as a secure computer-use research harness. It is a natural companion to Agent S and Browser Use for comparing agent loops, and to sandbox-runtime and agentic security projects for evaluating isolation. Read it when the question is how to measure and constrain computer-use agents, not merely how to automate a click.

## Resources

- [GitHub repository](https://github.com/NVIDIA/NOCA)
- [NOCA quickstart and CLI docs](https://github.com/NVIDIA/NOCA/tree/main/hosted_docs)
- [NVIDIA OpenShell](https://github.com/NVIDIA/OpenShell)
