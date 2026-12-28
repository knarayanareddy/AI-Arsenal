---
id: decepticon
name: Decepticon
version_tracked: null
artifact_type: framework
category: agents
subcategory: autonomous
description: Open-source autonomous red-team agent with a CLI, Docker Compose stack, Python SDK, and optional attack-chain knowledge graph
github_url: https://github.com/BitterSecurity/Decepticon
license: Apache-2.0
primary_language: Python
org_or_maintainer: BitterSecurity
tags:
  - agents
  - security
  - tool-use
  - planning
  - graphs
maturity: beta
cost_model: open-source
github_stars: 27716
github_stars_last_30d: 3824
trending_score: 70
last_commit: "2026-12-28"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain:
  - safety-and-alignment
  - reasoning
relation_to_stack:
  - deploy-as-is
  - build-on-top
health_signals:
  - actively-maintained
  - org-backed
  - community-driven
ecosystem_role:
  - Autonomous red-team agent distributed as a CLI, Compose stack, and Python SDK with optional Neo4j attack-chain memory
best_for:
  - You need an interactive autonomous red-team CLI for an authorized engagement and want to install the core stack quickly
  - You want to embed red-team agents as a Python library or invoke them from Claude Code and Codex workflows
  - You need optional knowledge-graph attack-chain tracking through the Neo4j extra rather than a stateless scanner run
avoid_if:
  - You do not have written authorization and a scoped target list for the engagement
  - You need the unreleased desktop or mobile app, or a Rust runtime that is still a source preview
  - You want a deterministic scanner with no model-driven planning; Decepticon is an autonomous agent with LLM variability
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - artex
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26. Official: README, commits feed and PyPI (23,892 stars; Apache-2.0; last commit 2026-12-25). Independent: andrew.ooo review (https://andrew.ooo/posts/decepticon-review-autonomous-red-team-agent) notes the 98% XBOW score is self-reported with hints and guardrails require an audit. No security test.'
added_date: '2026-12-25'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Decepticon is an open-source autonomous red-team agent from BitterSecurity. The installable release provides a terminal CLI and a Docker Compose stack, with a Python SDK and an optional Neo4j-backed knowledge graph for attack chains; the README also mentions a Rust runtime preview and an unreleased desktop app. It is intended for interactive authorized security testing, with integrations for invoking it from coding agents such as Claude Code and Codex.

## Why it's in the Arsenal

- It is a full autonomous red-team workflow rather than a single-purpose exploit script, covering CLI, library, and agent-client paths.
- The optional knowledge graph gives long engagements a way to preserve attack chains across steps.
- A Python SDK makes it usable inside custom security automation, while the Compose stack lowers the setup cost of the supporting services.

## Architecture

The Python CLI drives an agent runtime with security tools and a model provider; Docker Compose supplies the supporting stack, while `decepticon[neo4j]` adds knowledge-graph storage for attack chains. The README describes agents, models and providers, an interactive CLI, a library API, and a benchmark; a Rust port and migration to a different agent runtime are listed as in-progress roadmap items. The source preview differs from the installable Python release, so deployment instructions and feature parity must be checked against the version in use.

## Ecosystem Position

Decepticon overlaps ARTEX as an autonomous penetration-testing platform, but Decepticon emphasizes a CLI/SDK and optional graph memory, while ARTEX emphasizes planner-worker graphs and evidence-bound HTTP findings. It is not a replacement for a manual tester or a compliance process, and compared with general agent frameworks it is domain-specific for offensive security. Teams should compare installation footprint, evidence capture, and authorization gates rather than headline agent features.

## Getting Started

Install the Python package with `pip install decepticon`, or add the Neo4j extra for attack-chain graph tools, then start the CLI or the Docker Compose stack. For library use, import the SDK; for agent-client use, follow the Claude Code and Codex integration instructions. The README warns that the desktop app is not released and that the Rust runtime is an opt-in source preview; test on a lab target before any real engagement.

## Key Use Cases

1. **Interactive authorized assessment**: use the CLI to plan and execute tests against an agreed scope while keeping the operator in the loop.
2. **Security automation SDK**: embed agents in an internal pipeline for repeatable checks against a controlled lab range.
3. **Attack-chain tracking**: enable the Neo4j extra when a multi-step engagement needs persistent graph context across sessions.

## Strengths

- Multiple consumption modes: CLI, Docker Compose stack, Python SDK, and integration with coding-agent clients.
- Optional Neo4j attack-chain knowledge graph for longer engagements.
- Apache-2.0, actively maintained, and organization-backed with published roadmap and documentation links.

## Limitations

- The project is in transition: a Rust runtime and a new agent runtime are preview or roadmap items, so pin the Python release and test integrations before depending on them.
- Autonomous red-team actions can damage targets or exceed scope; the tool does not replace written authorization, human supervision, or legal review.
- README benchmark and capability claims are self-reported, and the Arsenal has not run Decepticon against a target; validate evidence capture and false-positive behavior on a lab range first.

## Relation to the Arsenal

Decepticon sits in the agent-systems phase beside ARTEX and other security agents. It is a candidate when the question is how to operate an autonomous red-team workflow with a CLI or SDK; pair it with sandbox, approval-gate, and observability guidance in the catalog rather than treating it as a standalone safety control.

## Resources

- [GitHub repository](https://github.com/BitterSecurity/Decepticon)
- [Python package](https://pypi.org/project/decepticon/)
- [Releases and Compose stack](https://github.com/BitterSecurity/Decepticon/releases)
