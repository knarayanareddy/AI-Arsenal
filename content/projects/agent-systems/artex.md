---
id: artex
name: ARTEX
version_tracked: null
artifact_type: platform
category: agents
subcategory: multi-agent
description: Self-hosted multi-agent penetration-testing platform that binds every finding to assets and captured HTTP evidence
github_url: https://github.com/BaaRai/ARTEX
license: AGPL-3.0
primary_language: Go
org_or_maintainer: BaaRai
tags:
  - agents
  - security
  - tool-use
  - orchestration
  - stateful
maturity: beta
cost_model: open-source
github_stars: 56231
github_stars_last_30d: 3641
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
  - study-and-reference
health_signals:
  - actively-maintained
  - community-driven
ecosystem_role:
  - Evidence-bound autonomous penetration-testing platform with planner, worker agents, and linked exploration and asset graphs
best_for:
  - You are running authorized penetration tests and want every finding tied to the target asset, request, and response that proves it
  - You need a self-hosted, model-agnostic platform where scope rules, approval gates, and budgets constrain autonomous workers
  - You want a planner-worker architecture that keeps advancing a test goal through durable attack chains instead of producing a chat log
avoid_if:
  - You lack explicit written authorization for the target scope; the platform automates offensive security actions
  - You need a lightweight scanner for a quick single-host check; ARTEX's graphs, workers, and stack are heavier than a focused tool
  - You cannot run Docker or self-host the platform, or your policy forbids AGPL-3.0 software
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - decepticon
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs, Hacker News thread https://news.ycombinator.com/item?id=50846892 (2026-12-11; 220 points, 82 comments), and independent RCE analysis of ARTEX (https://baldur.dk/blog/artex-go-hack-yourself/, 2026-11-30) on 2026-12-25; no hands-on run.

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

ARTEX is a self-hosted, LLM-driven penetration-testing platform. It is built around a planner that decomposes a goal into intents, worker agents that execute real security tools, and two linked graphs: one recording what is known about the target and one tracking test progress. Every finding can carry the captured request and response that justify it, and autonomous actions pass through scope rules, approval gates, and budgets.

## Why it's in the Arsenal

- It treats evidence and scope as platform primitives instead of adding a chat interface to a scanner.
- The planner-worker loop with durable attack chains fills a gap between single-shot security agents and manual pentest toolchains.
- Self-hosting and multiple model-provider workers let teams keep sensitive target data inside their own environment.

## Architecture

A Go service orchestrates a planner and worker pool against an exploration graph and an asset graph. The planner breaks a goal into intents, dispatches work to workers with access to real security tools, and writes outcomes back into the graphs so later steps can reuse assets, credentials, and attack chains. Worker memory, scope rules, approval gates, and budgets live in the control plane; evidence records link findings to HTTP traffic and affected assets. Docker Compose packages the platform and its supporting services.

## Ecosystem Position

ARTEX overlaps Decepticon as an autonomous red-team platform, but ARTEX is organized around dual graphs and evidence-linked findings, while Decepticon offers a CLI and Docker stack with an optional knowledge graph. Compared with a traditional scanner, ARTEX adds planning and adaptive chains; compared with a general agent framework, it is domain-specific and enforces pentest workflow controls. It is not a substitute for a qualified human tester or a legal authorization process.

## Getting Started

Clone the repository and follow the one-click install guide or Docker Compose setup; configure model providers and the target scope, then define an engagement goal. Run a small lab target first, verify that findings carry request and response evidence, and tune approval gates and budgets before touching production-authorized ranges. Review the security and configuration docs before exposing the platform to a network.

## Key Use Cases

1. **Authorized external assessment**: run a scoped engagement where the planner explores the target and workers collect evidence for each finding.
2. **Lab training**: practice multi-step attack chains in a controlled environment with budgets and approval gates visible.
3. **Evidence-backed reporting**: export findings that reference the exact asset and HTTP exchange behind each claim.

## Strengths

- Evidence-linked findings and dual graphs make results auditable rather than narrative-only.
- Self-hosted, model-agnostic architecture with scope, approval, and budget controls.
- Active AGPL-3.0 project with a clear planner-worker design and install guide.

## Limitations

- Automated offensive activity can cause outages, trigger legal issues, or violate third-party terms if scope is misconfigured; authorization and guardrails are mandatory, not optional.
- The platform is young and its LLM planner can make unsafe or inefficient choices; review budgets, logs, and tool allowlists before unattended runs.
- AGPL-3.0 affects redistribution and hosted-service obligations, and the heavy Compose stack needs operational care; the Arsenal did not run an engagement against it.

## Relation to the Arsenal

ARTEX belongs in the agent-systems phase beside Decepticon and security-oriented agent projects. It is relevant when the question is how to coordinate autonomous offensive security work with evidence and scope controls, not when choosing a general-purpose agent framework. Pair it with sandbox and policy tooling from the catalog.

## Resources

- [GitHub repository](https://github.com/BaaRai/ARTEX)
- [ARTEX install guide](https://github.com/BaaRai/ARTEX/blob/main/INSTALL.md)
- [Security policy](https://github.com/BaaRai/ARTEX/blob/main/SECURITY.md)
