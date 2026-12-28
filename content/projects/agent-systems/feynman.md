---
id: feynman
name: Feynman
version_tracked: null
artifact_type: tool
category: agents
subcategory: autonomous
description: Open-source terminal research agent for planned investigations, literature reviews, paper audits, and citation checks
github_url: https://github.com/companion-inc/feynman
license: MIT
primary_language: TypeScript
org_or_maintainer: Companion
tags:
  - agents
  - research
  - tool-use
  - planning
  - reasoning
maturity: beta
cost_model: open-source
github_stars: 10891
github_stars_last_30d: 619
trending_score: 70
last_commit: "2026-12-28"
docs_url: https://feynman.is/docs
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain:
  - reasoning
  - general-purpose
relation_to_stack:
  - deploy-as-is
  - build-on-top
health_signals:
  - actively-maintained
  - org-backed
  - community-driven
ecosystem_role:
  - Terminal research agent with explicit deep-research, literature-review, paper-review, and code-audit workflows
best_for:
  - You need a terminal agent to run a planned investigation with parallel researchers and citation checks before you trust its claims
  - You want a literature review that separates consensus, disagreements, and open questions instead of producing a flat summary
  - You need to audit a paper's claims against its public code and receive severity-ranked findings
avoid_if:
  - You need an autonomous browser or computer-use agent; Feynman is a research CLI with skills, not a desktop controller
  - Your organization cannot send research queries and sources to a hosted model provider or cannot run a local model
  - You need a full reference manager or collaborative document editor; this produces research workflows, not a replacement for a lab notebook
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: 'Reviewed 2026-12-26. Official: README, docs and commits feed (10,272 stars; MIT; last commit 2026-12-24). Independent: Wavect review (https://wavect.io/blog/feynman-open-source-ai-research-agent) finds a strong pilot candidate but fully local is not default and 126 external hosts appear. No research run.'
added_date: '2026-12-25'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Feynman is an open-source terminal research agent from Companion. Its README exposes explicit workflows rather than a generic chat loop: `/deepresearch` runs a planned investigation with parallel researchers and citation checks, `/lit` produces a literature review separating consensus, disagreements, and open questions, `/review` critiques a draft with severity levels, and `/audit` compares a paper's claims with its public code. It is distributed as a CLI, with a skills-only bundle for Codex and OpenCode users.

## Why it's in the Arsenal

- Research agents often blur summary and evidence; Feynman's workflows force citation checks and separate claims from code evidence.
- The `/audit` mode targets a concrete engineering pain point: checking whether a paper's released code supports its headline claims.
- It can run as a standalone CLI or as skills inside existing coding agents, which keeps the workflow reusable across harnesses.

## Architecture

The agent runs in the terminal against a configured model provider and exposes each research workflow as a command or skill. Deep research decomposes a question, dispatches parallel researchers, and checks citations before synthesis; literature mode groups findings into consensus, disagreement, and open-questions sections; review mode applies severity-ranked critique; audit mode reads public code and compares it with paper claims. The README documents local-model and editor setup (including Zed), and a skills-only bundle for Codex and OpenCode. Sources and telemetry notes are linked in the repository.

## Ecosystem Position

Feynman overlaps general research agents and deep-research modes inside coding CLIs, but it packages specific scholarly workflows and a code-audit path instead of a generic browser loop. Compared with a paper-search tool, it adds planning and critique; compared with a full evaluation platform, it produces a report rather than a benchmark harness. It is not a replacement for human peer review or for a citation database, and its outputs still need source verification.

## Getting Started

Install on macOS or Linux with the documented installer, or use `npm install -g @companion-ai/feynman` with Node 22.22 or newer, then sign in to a model provider. Run `/deepresearch <query>`, `/lit <topic>`, `/review <draft>`, or `/audit <paper>` from the terminal; the docs cover local models, pinned versions, and a skills-only install for Codex and OpenCode.

## Key Use Cases

1. **Pre-implementation literature check**: map consensus and disagreements on a technique before committing to an architecture.
2. **Paper-to-code audit**: compare a published method with its public repository and get severity-ranked gaps or unsupported claims.
3. **Draft critique**: run a structured review on an internal design note before circulating it.

## Strengths

- Workflow commands encode research discipline: planning, parallel researchers, citation checks, and severity-ranked review.
- Code-audit workflow connects paper claims to released code, which is rare in general-purpose research agents.
- Available as a CLI and as skills for existing coding agents, with local-model setup documented.

## Limitations

- Citation checks reduce but do not eliminate hallucinated or misread sources; a human must still inspect the cited pages, especially for recent or paywalled work.
- Research workloads can consume many model calls and spend significant time; without budgets and source limits, a broad question can produce an expensive, unfocused report.
- The project is young and its workflows depend on the configured provider and available sources; the Arsenal has not run an end-to-end audit, so treat README claims as documented behavior rather than measured accuracy.

## Relation to the Arsenal

Feynman belongs in the agent-systems phase as a research agent, alongside other autonomous agents and the paper entries it is designed to inspect. Use it before adding a research or architecture decision, then verify its citations against the primary papers in the catalog. It complements rather than replaces evaluation harnesses and tracing tools.

## Resources

- [GitHub repository](https://github.com/companion-inc/feynman)
- [Feynman documentation](https://feynman.is/docs)
- [Installation guide](https://feynman.is/docs/getting-started/installation)
