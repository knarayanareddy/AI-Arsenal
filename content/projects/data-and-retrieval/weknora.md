---
id: weknora
name: WeKnora
version_tracked: null
artifact_type: platform
category: rag
subcategory: document-processing
description: Tencent open-source LLM knowledge platform for enterprise document understanding, hybrid retrieval, agents, and a maintained wiki
github_url: https://github.com/Tencent/WeKnora
license: MIT
primary_language: Go
org_or_maintainer: Tencent
tags:
  - agents
  - rag
  - retrieval
  - self-hosted
  - tool-use
maturity: beta
cost_model: open-source
github_stars: 40195
github_stars_last_30d: 162
trending_score: 43
last_commit: "2026-12-28"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: data-and-retrieval
domain:
  - general-purpose
relation_to_stack:
  - deploy-as-is
  - build-on-top
health_signals:
  - actively-maintained
  - org-backed
  - community-driven
ecosystem_role:
  - Grounded knowledge platform combining document RAG, multi-step agents, sandboxed skills, and a shared wiki
best_for:
  - You need an enterprise-style knowledge base where RAG lookup, agent tasks, and an organized wiki work over the same documents
  - You want skills and MCP tools to run in session-persistent Docker, E2B, or Cube sandboxes with a terminal and browser beside the chat
  - You are evaluating a self-hosted Tencent-backed RAG platform with Docker Compose and Kubernetes deployment options
avoid_if:
  - You need a small library embedded in an application; WeKnora is a full platform with database, model, and deployment infrastructure
  - You cannot run a multi-service stack or cannot comply with the repository's licence and third-party component terms
  - You want a managed zero-ops knowledge product; this repository requires self-hosting and model configuration
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - openkb
  - openviking
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and independent WeKnora review (https://andrew.ooo/posts/weknora-tencent-open-source-rag-wiki-platform-review, 2026-09-17) on 2026-12-25; no hands-on run.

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

WeKnora is Tencent's open-source, LLM-powered knowledge framework for enterprise document understanding, semantic retrieval, and reasoning. Its README presents three working modes over the same knowledge bases: RAG for lookup, an agent for multi-step tasks, and a wiki for organizing knowledge. It also exposes an agent toolbox where installed skills run in session-persistent Docker, E2B, or Cube sandboxes with a terminal and graphical desktop beside the chat.

## Why it's in the Arsenal

- It combines RAG, agent workflows, and a maintained wiki instead of treating document search and task execution as separate products.
- Sandboxed skills, a browser skill over the user's Chrome or Edge, and MCP connections give the agent controlled access to tools.
- Docker Compose and Kubernetes deployment paths plus active releases make it a serious self-hosted platform candidate.

## Architecture

The Go-based platform ingests documents into knowledge bases and serves retrieval and reasoning through configured model providers. A chat interface presents RAG answers, agent tool use, and wiki pages over the same store. Skills installed from ClawHub, SkillHub, Git, or ZIP run in persistent sandboxes with terminal and desktop access; BrowserSkill drives the user's browser, and external MCP services can be connected and enabled per tool with OAuth support. PostgreSQL and other optional services are configured through the Compose stack, and release notes track frequent versions.

## Ecosystem Position

WeKnora overlaps OpenKB and OpenViking on knowledge and context management, but it is a full enterprise platform with agent sandboxes, wiki, and model management rather than a CLI compiler or a context database. Compared with a pure RAG engine, it adds agents and sandboxed skills; compared with a general agent framework, it starts from document knowledge and retrieval. It is not a minimal library, and its own wiki and skills should be evaluated alongside existing catalogued RAG and agent tools.

## Getting Started

Clone the repository and run the documented Docker Compose stack, then configure model providers and optional services through the environment files. Create a knowledge base, upload documents, and test a RAG question before enabling agent skills or MCP tools. The README covers upgrades by `WEKNORA_VERSION`, Kubernetes and other deployment paths, and the latest release notes; begin with a limited test knowledge base.

## Key Use Cases

1. **Enterprise document assistant**: serve RAG answers and multi-step agent tasks over internal documents with a shared wiki.
2. **Sandboxed skill execution**: let an agent run installed skills with terminal or browser access inside a persistent sandbox.
3. **MCP tool integration**: connect external MCP services and enable tools per agent task with OAuth where needed.

## Strengths

- The Go service keeps RAG lookup, multi-step agent tasks, and wiki pages on the same underlying document store, avoiding three separate permission models and indexes.
- Skill execution is session-persistent and can use Docker, E2B, or Cube sandboxes, while BrowserSkill and MCP extend reach without hard-coding each tool integration.
- Frequent release notes plus Docker Compose and Kubernetes deployment material show active shipping; confirm upgrade effort and resource needs before production.

## Limitations

- The platform is large: databases, model configuration, sandboxes, and optional services create significant operational and security surface, and a misconfigured sandbox or browser skill can expose data.
- The licence is MIT for the project with third-party component terms listed in the LICENSE file; verify those terms before redistribution, and note that releases are frequent and young.
- The README's feature and performance claims are self-reported, and no deployment was run here; test retrieval quality, sandbox isolation, and upgrade paths on your own documents first.

## Relation to the Arsenal

WeKnora belongs in the data-and-retrieval phase as a document knowledge and agent platform beside OpenKB and OpenViking. Read it when the requirement is a self-hosted RAG-plus-agent system with a wiki and tool sandboxes, not when choosing a small parser or a standalone vector store. It complements security and observability entries because it manages both data and tool execution.

## Resources

- [GitHub repository](https://github.com/Tencent/WeKnora)
- [WeKnora product site](https://weknora.weixin.qq.com)
- [Release notes and upgrade guide](https://github.com/Tencent/WeKnora#whats-new)
