---
id: ai-safe2-framework
name: "AI SAFE² Framework"
version_tracked: "v3.5"
artifact_type: framework
category: agents
subcategory: frameworks
description: "Open governance and control framework with a Python CLI, control catalog and MCP knowledge server for agentic AI systems"
github_url: "https://github.com/CyberStrategyInstitute/ai-safe2-framework"
license: "MIT (code); CC-BY-SA-4.0 (docs); Apache-2.0 (NEXUS)"
primary_language: "Python"
org_or_maintainer: "Cyber Strategy Institute (CSI)"
tags: [agents, guardrails, security, mcp, evaluation]
maturity: beta
cost_model: open-source
github_stars: 159
trending_score: 0
last_commit: "2026-12-28"
docs_url: "https://github.com/CyberStrategyInstitute/ai-safe2-framework/blob/main/docs/README.md"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [general-purpose, safety-and-alignment]
relation_to_stack: [build-on-top, study-and-reference]
health_signals: [actively-maintained, org-backed, research-origin]
ecosystem_role:
  - "Governance and evidence framework mapping agentic AI risks to controls, implementation boundaries and review artifacts"
best_for:
  - "You need to turn agentic AI risks into explicit control requirements, implementation evidence and a reviewable decision for an accountable owner."
  - "You want a control catalog and read-only MCP knowledge server that help an agent look up applicable controls without granting execution authority."
avoid_if:
  - "You need a drop-in runtime firewall; the framework's guidance and CLI produce evidence, while an enforcement component must mediate the protected action."
  - "You expect a compliance certificate or verified coverage; the Rosetta Stone mappings are attributed records that still require scope and applicability review."
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: repo README, license files (path-based dual licensing), ungh metadata (159 stars, created 2025-12-12, pushed 2026-12-28), releases safe2-cli v1.2.1 and nexus-v0.6.2 (2026-12-20), languages API (Python primary). Checked v3.5 controls, CLI, Rosetta Stone, NEXUS and MCP sections; no install or assessment run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

AI SAFE² Framework is an open governance and control framework for agentic AI from the Cyber Strategy Institute. Version 3.5 connects AI risks to control requirements, implementation boundaries and evidence, and ships a Python CLI, a read-only MCP knowledge server, a Rosetta Stone mapping registry and the NEXUS reference implementation for agent-to-agent security. The repository was created on 2025-12-12, had 159 stars on 2026-12-28 and published safe2-cli v1.2.1 and nexus-v0.6.2 on 2026-12-20.

## Why it's in the Arsenal

Governance material often stops at principles or a compliance badge, leaving a team unsure which control applies to a specific agent action and what evidence would show it works. AI SAFE² separates implementation, effectiveness, assurance and authorization findings, then asks the accountable owner to choose the next action from a Decision Card. It is a useful reference when designing an agent that touches tools or money, reviewing a vendor, or testing whether a proposed protection actually holds at the action boundary.

## Architecture

The repository centers on a control catalog with 173 core controls, 175 child clauses and 63 research decisions or notes in v3.5. The Python SAFE2 CLI inventories and assesses projects, queries controls or external source mappings and emits JSON evidence plus a readable Decision Card; it states that assessment output grants no deployment authority. A read-only MCP knowledge server exposes the catalog for agent lookup, while a separate skill folder supplies guidance. The Rosetta Stone registry records 1,202 attributed relationships across 33 external source families to connect controls with frameworks such as NIST AI RMF. Optional implementation surfaces include the NEXUS agent-to-agent security SDK and MCP adapter, a Core Gateway reference for agent-to-model traffic, and sovereign runtime examples; the README marks each at its own maturity and requires deployment evidence.

## Ecosystem Position

AI SAFE² is a governance and evidence framework, not an agent runtime or a runtime guardrail. Guardrail libraries and gateways enforce a specific policy in code at request time, whereas AI SAFE² supplies control requirements, mappings and assessment artifacts; its README explicitly says that guidance alone does not mediate a protected action. Compared with [LangGraph](langgraph.md) or [CrewAI](crewai.md), which build and run agent workflows, it sits above the runtime as a design, review and assurance layer. NEXUS and the Core Gateway are optional reference components, not a complete managed security product.

## Getting Started

The README's shortest path installs the public Python package in an isolated environment and runs a strict self-check:

```bash
python -m pip install --upgrade "ai-safe2[all]"
safe2 self-check --strict
safe2 framework query --control CP.12
safe2 framework audit
```

For a candidate checkout, the README uses `python -m pip install ".[all]"` before the same commands. The source tree contains CLI 1.2.1, while the immutable release record and hosted workflow determine PyPI availability, so check the release notes before pinning a version. The CLI can then initialize and assess a project while preserving the JSON evidence for review.

## Key Use Cases

1. **Agent design review**: inventory a project, identify implemented, tested, partial and unknown controls, and record the gaps in a Decision Card for the accountable owner.
2. **Control lookup by an agent**: connect the read-only MCP knowledge server so a coding or security assistant can query a control, risk mapping or requirement without gaining execution authority.
3. **Vendor or system assessment**: use the AISM assessment guide and Technology Card to evaluate an organization or technology, then test proposed protections in the Challenge Lab.

## Strengths

- The framework separates implementation, effectiveness, assurance and authorization rather than collapsing them into one pass or fail label.
- The Rosetta Stone registry gives teams a traceable path from external standards to concrete control requirements and evidence.
- A CLI, read-only MCP server, agent skill and reference implementations cover assessment, lookup and design in one repository.
- The documentation is unusually explicit about boundaries, component maturity and the difference between a control mapping and verified compliance.

## Limitations

The scope is large: 173 core controls, 175 child clauses and dozens of research notes require a team to choose the applicable profile and scope rather than adopting everything. The framework is guidance and assessment infrastructure, not an enforcement point; NEXUS, the Core Gateway and the MCP adapter must be qualified at the actual action boundary before they protect anything. The Rosetta Stone mappings do not establish verified coverage or compliance, component versions and deployment status differ, and the repository uses path-based licensing across MIT code, CC-BY-SA-4.0 documentation and Apache-2.0 NEXUS. This entry did not install the CLI or run an assessment.

## Relation to the Arsenal

Use AI SAFE² when the question is which controls an agent system must satisfy and what evidence shows they work; use [LangGraph](langgraph.md) or [CrewAI](crewai.md) when the question is how to build the agent workflow itself. Its separation of guidance from enforcement is important next to runtime guardrails: the MCP server can answer control questions, but a gateway or policy layer must still block disallowed actions. Teams building agent-to-agent systems can use NEXUS as an optional reference implementation while treating the framework's assessment artifacts as review inputs.

## Resources

- [GitHub repository](https://github.com/CyberStrategyInstitute/ai-safe2-framework)
- [Framework documentation map](https://github.com/CyberStrategyInstitute/ai-safe2-framework/blob/main/docs/README.md)
- [v3.5 control catalog](https://github.com/CyberStrategyInstitute/ai-safe2-framework/blob/main/docs/CONTROLS-V3.5.md)
- [Rosetta Stone](https://github.com/CyberStrategyInstitute/ai-safe2-framework/blob/main/docs/ROSETTA-STONE-V35.md)
- [SAFE2 CLI guide](https://github.com/CyberStrategyInstitute/ai-safe2-framework/blob/main/safe2/README.md)
- [NEXUS implementation](https://github.com/CyberStrategyInstitute/ai-safe2-framework/blob/main/NEXUS/README.md)
- [MCP knowledge server](https://github.com/CyberStrategyInstitute/ai-safe2-framework/blob/main/skills/mcp/README.md)
