---
id: rea
name: REA
version_tracked: null
artifact_type: tool
category: agents
subcategory: autonomous
description: MCP server and agent skill pack that lets coding agents reverse engineer binaries, apps, games, and websites with evidence
github_url: https://github.com/morluto/rea
license: MIT
primary_language: TypeScript
org_or_maintainer: morluto
tags:
  - agents
  - tool-use
  - mcp
  - security
  - code-gen
maturity: beta
cost_model: open-source
github_stars: 513933
github_stars_last_30d: 3233
trending_score: 70
last_commit: "2026-12-28"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain:
  - general-purpose
  - safety-and-alignment
relation_to_stack:
  - deploy-as-is
  - build-on-top
health_signals:
  - actively-maintained
  - community-driven
ecosystem_role:
  - Agent skill pack and MCP server for reverse engineering app and binary behavior with traceable evidence
best_for:
  - You need a coding agent to inspect an application, game, or website and explain how a feature works with evidence from the binary or runtime
  - You are doing authorized interoperability or security research and want the agent to move from behavior to implementation notes
  - You want reverse-engineering capabilities available through an MCP server or setup command inside existing coding agents
avoid_if:
  - You do not have authorization to inspect or reverse engineer the target; the project is a capability, not a legal or ethical permission
  - You need a deterministic decompiler output for a safety-critical build pipeline; agent-guided exploration adds non-determinism and model cost
  - Your target is protected by technical measures or license terms that prohibit reverse engineering in your jurisdiction
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - zword
  - reverse-api-engineer
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and Hacker News discussion https://news.ycombinator.com/item?id=50058850 (2026-10-12; 101 points, 39 comments) on 2026-12-25; no hands-on run.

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

REA is a reverse-engineering capability for coding agents, distributed as an MCP server and skill pack. The README asks an agent to look inside an app, game, or website, explain how a feature works, show the evidence, and help build a version for the user's project. It includes worked showcases such as changing a game's dinosaur speed, tracing a clipboard copy in Notion, recovering Android login codes, and solving a flag checker.

## Why it's in the Arsenal

- Reverse engineering is a frequent practical need in interoperability, security review, and porting, but most agent toolboxes stop at source-level grep.
- It puts analysis behind an MCP server and an installer that configures coding agents, rather than requiring a standalone reverse-engineering GUI.
- The examples show how evidence from binaries and runtime behavior can be returned to an agent, which fits the catalog's emphasis on traceable claims.

## Architecture

REA installs agent skills and an MCP server that expose analysis operations for different targets, including native applications, game binaries, Android packages, JavaScript applications, and runtime traces. The agent chooses analyzers, runs commands, and receives structured evidence such as functions, references, strings, and runtime observations, then synthesizes an explanation or rebuild. Setup uses `npx rea-agents setup`, and the README documents multiple target categories and example workflows; the underlying analysis tools remain the source of deterministic output, while the model supplies investigation and explanation.

## Ecosystem Position

REA overlaps Zword and Reverse API Engineer, but its scope is broader and agent-oriented: Zword focuses on binary decompilation and MCP access, Reverse API Engineer focuses on turning website traffic into API clients, while REA packages a multi-target reverse-engineering workflow for coding agents. It is not a replacement for Ghidra or a dedicated debugger, and it is not a security scanner; it is an assistant layer that drives analysis and explains results. Teams should compare evidence quality and target coverage, not only star count.

## Getting Started

Run `npx rea-agents setup` to configure the supported coding agents, then ask the agent to analyse a target path or package. The README also shows direct JSON commands such as `npx -y rea-agents@latest analyze-javascript-application /path/to/app --json`; start with a small authorized sample and verify the returned evidence before acting on an explanation.

## Key Use Cases

1. **Interoperability research**: understand how a closed-source client produces a feature so you can build a compatible open implementation.
2. **Security review**: trace an application's authentication or update flow during an authorized assessment and keep the evidence with the finding.
3. **Game or app modding**: inspect a binary's behavior and locate the relevant data or logic before making a change in a private project.

## Strengths

- Multi-target reverse-engineering workflows exposed through agent skills and MCP.
- Evidence-first framing: the agent is expected to show how it reached a conclusion.
- Large, active community and MIT licence with simple npx setup.

## Limitations

- Reverse engineering can violate license terms, anti-circumvention law, or scope rules; authorization and legal review must happen before an agent touches the target.
- Agent-guided analysis is non-deterministic and can misread decompiler output; keep the raw tool output and validate claims against a debugger or a second tool.
- The project is very popular and fast-moving, so skill and MCP interfaces may change; no hands-on reverse-engineering run was performed for this entry, and README examples are self-reported.

## Relation to the Arsenal

REA belongs in the agent-systems phase beside Zword and Reverse API Engineer. It is relevant to security and interoperability work and should be read with the catalog's agent security and sandbox entries, because giving an agent binary-analysis tools requires scoped authorization and safe execution.

## Resources

- [GitHub repository](https://github.com/morluto/rea)
- [REA setup and documentation](https://github.com/morluto/rea#get-started)
- [Worked showcases](https://github.com/morluto/rea#showcases)
