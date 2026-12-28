---
id: deeptutor
name: DeepTutor
version_tracked: null
artifact_type: platform
category: agents
subcategory: platforms
description: "Agent-native tutoring workspace with multiple learning modes, retrievable libraries and inspectable L1–L3 memory"
github_url: "https://github.com/HKUDS/DeepTutor"
license: Apache-2.0
primary_language: Python
org_or_maintainer: HKUDS
tags: [agents, rag, memory, mcp, research]
maturity: beta
cost_model: open-source
github_stars: 69674
github_stars_last_30d: 434
trending_score: 65
last_commit: "2026-12-28"
docs_url: "https://deeptutor.info"
demo_url: null
paper_url: "https://arxiv.org/abs/2604.26962"
paper_id: null
phase: agent-system
domain: [language, reasoning]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [org-backed, research-origin, actively-maintained, community-driven]
ecosystem_role:
  - "Learning workspace that combines tutoring modes, retrieval libraries and memory traces in one agent runtime"
best_for:
  - "You want a self-hosted AI tutor that connects chat, quizzes, reading, practice and research over your own learning materials"
  - "You need source-linked citations across documents, video and audio while keeping memory traces editable and auditable"
  - "You want to connect external coding agents or MCP services as partners inside a persistent learning workspace"
avoid_if:
  - "You need a minimal question-answering interface; DeepTutor bundles many learning modes, memory layers, skills and integration surfaces"
  - "You cannot host a Python runtime with model provider keys and local or remote knowledge stores"
  - "You require independently validated learning gains; the project's educational outcomes are based on its own evaluation"
upstream_dependencies: []
downstream_consumers: []
alternatives: [gpt-researcher, khoj]
integrates_with: [lightrag, graphrag, pageindex]
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: README, deeptutor.info, arXiv 2604.26962 and ungh.cc (69,240 stars; Apache-2.0; push 2026-12-26). Independent: AI Ferryman Alex teardown (https://blog.go5.si/posts/deeptutor-teardown) notes self-built TutorBench results are not learning outcomes. No hands-on run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

DeepTutor is an agent-native learning workspace from HKUDS. It connects tutoring, research, creation and practice in one runtime: chat, quiz, research, visualize, solve and mastery-path modes share session context, while books, reading, practice, a task board, calendar and notebook sit around them. Knowledge libraries can be built with LlamaIndex, PageIndex, GraphRAG or LightRAG, and answers carry citations back to the source material.

## Why it's in the Arsenal

DeepTutor is a concrete example of an agent system tailored to one domain instead of a general assistant. It combines retrieval over personal materials, persistent learner memory and multiple task modes with an inspectable memory graph. The design is useful for anyone building a stateful educational agent because it separates L1 traces, L2 facts and L3 synthesis rather than hiding all personalization in one opaque vector store.

## Architecture

The README describes one runtime with many learning modes and a connected workspace. Chat, Quiz, Research, Visualize, Solve, Mastery Path and Reading retain their own workflows but share session context; Home, Learning and Resources link them to books, practice items, the task board, calendar and learning notebook. Grounded knowledge is assembled into versioned libraries with adapters for LlamaIndex, PageIndex, GraphRAG and LightRAG, and can connect to external sources over documents, video and audio with source-linked citations.

Memory is split into three inspectable levels: L1 traces, L2 facts and L3 synthesis. The Memory Graph exposes evidence links so a learner can audit and edit personalization. Partners and subagents can call live coding agents such as Claude Code, Codex or Grok CLI, import prior conversations, or run as persistent Partners with their own memory, resources and IM channels. Personas, built-in and community skills, MCP services, CLI apps and generation models extend the same runtime.

## Ecosystem Position

DeepTutor competes with learning assistants and research-oriented agents such as GPT Researcher and Khoj. Compared with GPT Researcher, which focuses on producing a research report, DeepTutor is a persistent learning workspace with quizzes, reading, mastery paths and learner memory. Compared with Khoj, it leans more heavily on structured tutoring modes and an explicit memory graph. It is not a generic RAG framework; LightRAG, GraphRAG and PageIndex are backends it can use, not competitors it replaces. It also differs from a flashcard app because the agent can plan and run multi-step study tasks.

## Getting Started

Install the full Python package with `pip install -U "deeptutor[full]"`, or use the desktop builds linked from the README. After launch, open Settings to configure providers and models, then create a knowledge library and import documents or media. The documentation at deeptutor.info covers modes, library adapters, memory and extensions; private settings live under `data/user/settings/` in the launch directory unless `DEEPTUTOR_HOME` is set.

```bash
pip install -U "deeptutor[full]"
# Start DeepTutor, then configure providers in Settings and import a library.
```

## Key Use Cases

1. **Course companion**: combine a textbook library with quiz, reading and mastery-path modes while the memory graph tracks what the learner has covered.
2. **Research study**: use the Research and Solve workflows over papers and notebooks, with cited passages instead of unsourced model recall.
3. **Multi-agent study session**: bring a coding agent or MCP service in as a partner for a technical topic while the tutor keeps the learning context.

## Strengths

- Several purpose-built learning modes share one session context, reducing copy-paste between chat, quiz and notes.
- Source-linked citations and four retrieval backends make the knowledge layer adaptable to different corpus sizes.
- Memory is visible at trace, fact and synthesis levels with evidence links.
- Extensible through personas, skills, MCP services and external coding agents.

## Limitations

- The feature surface is broad: a full install, model keys, multiple retrieval backends and optional media providers add setup and maintenance work.
- Personal learning data and memory traces can be sensitive; operators must control access to the database, files and configured IM channels.
- Partner agents such as Claude Code or Codex may take actions with their own permissions; treat those integrations as separate trust boundaries.
- Educational effectiveness claims come from the project's own paper and evaluations, not an independent learning study.
- Rapid releases (several versions in December 2026) mean APIs and desktop builds can change quickly.

## Relation to the Arsenal

DeepTutor sits in the agent-systems phase near GPT Researcher and Khoj. It is also a consumer of retrieval projects in the data-and-retrieval vertical, including LightRAG, GraphRAG and PageIndex, and of MCP and coding-agent tools. Use it as a reference for layered memory and domain-specific agent UX rather than as a general-purpose workflow engine.

## Resources

- [Documentation](https://deeptutor.info)
- [Paper: DeepTutor: Towards Agentic Personalized Tutoring](https://arxiv.org/abs/2604.26962)
- [GitHub repository](https://github.com/HKUDS/DeepTutor)
