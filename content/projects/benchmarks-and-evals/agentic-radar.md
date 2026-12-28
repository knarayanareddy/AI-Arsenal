---
id: agentic-radar
name: Agentic Radar
version_tracked: null
artifact_type: tool
category: evaluation
subcategory: tools
description: Security scanner and visualizer for LLM agent workflows that scans, hardens prompts, and tests for vulnerabilities
github_url: https://github.com/splx-ai/agentic-radar
license: Apache-2.0
primary_language: Python
org_or_maintainer: splx-ai
tags:
  - security
  - agents
  - evaluation
  - tool-use
  - guardrails
maturity: beta
cost_model: open-source
github_stars: 1093
github_stars_last_30d: 2
trending_score: 30
last_commit: "2026-11-13"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: benchmark-and-eval
domain:
  - safety-and-alignment
  - general-purpose
relation_to_stack:
  - deploy-as-is
  - build-on-top
health_signals:
  - community-driven
ecosystem_role:
  - CLI security scanner that visualizes an agent workflow, scans it for weaknesses, hardens prompts, and runs vulnerability tests
best_for:
  - You want to inspect an agent workflow as a graph and identify risky tools, prompts, or data flows before deployment
  - You need a CLI that scans and tests supported agent frameworks with framework-specific extras
  - You are adding prompt hardening and vulnerability checks to an agent security review
avoid_if:
  - You need a full penetration test or runtime sandbox; Agentic Radar is a workflow scanner and tester, not an infrastructure pentest
  - Your agent framework is not supported by the scanner's integrations
  - You need an actively maintained project with recent commits; the last recorded commit is 2026-11-13, so check activity before relying on it
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - ifixai
integrates_with: []
corresponding_tool_entry: null
enrichment_status: 'reviewed'
enrichment_notes: "Reviewed 2026-12-26. Official: splx-ai/agentic-radar README and PyPI page; Apache-2.0 scanner for LangGraph/CrewAI/n8n/OpenAI Agents/AutoGen, HTML reports and OWASP mapping confirmed. Independent: AppSec Santa review (http://appsecsanta.com/agentic-radar) confirms features and per-framework coverage. No workflow scanned."
added_date: '2026-12-25'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Agentic Radar is a security scanner for agentic workflows from splx-ai. The README describes an agentic visualizer, a scan command, prompt hardening, and vulnerability testing, with installation paths through pip and optional framework extras such as CrewAI and OpenAI Agents. It is aimed at engineers who want to inspect an agent's structure and test it for weaknesses before putting it in front of users.

## Why it's in the Arsenal

- Agent workflows combine prompts, tools, and data flows that are hard to audit by reading code alone; a visualizer and scanner make the structure explicit.
- The tool combines static scanning, prompt hardening, and vulnerability tests in a CLI rather than separate products.
- It is small enough to add to a security review or CI step for supported frameworks.

## Architecture

Agentic Radar installs as a Python package, with optional extras for frameworks such as CrewAI and OpenAI Agents. The `scan` command extracts an agent workflow and builds a graph for the visualizer, while `test` runs vulnerability checks against supported agent configurations; prompt-hardening features suggest changes to risky prompts. The README covers prerequisites, installation, advanced features, and a demo; the scanner's findings depend on how well it can introspect the target framework and what test cases it includes.

## Ecosystem Position

Agentic Radar overlaps iFixAi on agent assurance and other agent security scanners, but it is a workflow scanner and vulnerability tester rather than a simulated workday auditor. Compared with a generic application scanner, it understands prompts, tools, and agent graphs; compared with a manual threat model, it automates checks but can miss logic specific to your domain. It is not a runtime guardrail or a sandbox, and it should feed a broader security review rather than replace one.

## Getting Started

Install with `pip install agentic-radar` or with the extra for your framework, then run the `scan` command on an agent project to produce the visualization and findings. Use the `test` step on a sandboxed or test agent, and review the prompt-hardening suggestions before applying them. The README links prerequisites, usage, and advanced features; start with a small example agent and examine false positives.

## Key Use Cases

1. **Pre-deployment workflow review**: visualize tools and prompt flow and check for risky connections or missing guardrails.
2. **Framework-specific security checks**: scan and test CrewAI or OpenAI Agents projects with the corresponding extras.
3. **Prompt hardening support**: get suggestions for risky prompts and validate them with the vulnerability tests.

## Strengths

- Combines workflow visualization, scanning, prompt hardening, and vulnerability testing in one CLI.
- Supports popular agent frameworks through optional extras.
- Small, focused Python tool that fits into a security review or CI job.

## Limitations

- Coverage is limited by framework introspection and built-in tests; custom agent logic, external services, and novel attack paths can go undetected.
- The last recorded commit is 2026-11-13, so maintenance activity should be checked; the project also has a modest star count and its testing features are self-described rather than independently benchmarked.
- Prompt-hardening suggestions can change agent behavior and should be tested for utility regressions; running vulnerability tests requires a safe test environment. No scan or test was run for this entry.

## Relation to the Arsenal

Agentic Radar belongs in the benchmark-and-eval phase as an agent security evaluation tool beside iFixAi and other guardrail entries. Read it when the question is how to inspect and test an agent workflow for security weaknesses, not when choosing a runtime sandbox or an observability platform.

## Resources

- [GitHub repository](https://github.com/splx-ai/agentic-radar)
- [Agentic Radar demo](https://github.com/splx-ai/agentic-radar#description)
- [PyPI package](https://pypi.org/project/agentic-radar/)
