---
id: openmaic
name: OpenMAIC
version_tracked: null
artifact_type: platform
category: agents
subcategory: multi-agent
description: Multi-agent interactive classroom platform that turns lessons into immersive agent-led learning scenarios
github_url: https://github.com/THU-MAIC/OpenMAIC
license: MIT
primary_language: TypeScript
org_or_maintainer: THU-MAIC
tags:
  - agents
  - orchestration
  - multimodal
  - voice
  - research
maturity: beta
cost_model: open-source
github_stars: 49575
github_stars_last_30d: 408
trending_score: 63
last_commit: "2026-12-28"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
domain:
  - general-purpose
  - audio
relation_to_stack:
  - deploy-as-is
  - build-on-top
health_signals:
  - actively-maintained
  - org-backed
  - research-origin
  - community-driven
ecosystem_role:
  - Multi-agent classroom application with mentor, planner, coder, whiteboard, avatar, and learner-assessment roles
best_for:
  - You want to build or study an agent-led learning environment where several roles collaborate on a lesson, project, or code exercise
  - You need a TypeScript application with PostgreSQL persistence, provider configuration, and an escape hatch for local or hosted models
  - You are researching multi-agent collaboration, whiteboard explanations, and learner-paced assessment in a realistic educational workflow
avoid_if:
  - You need a general-purpose agent framework for backend automation; OpenMAIC is a classroom product, not a minimal orchestration library
  - You cannot deploy a web stack with a database and model API keys, or you need a fully offline classroom
  - You need a mature learning management system with accreditation, gradebooks, and enterprise compliance; this is a research-oriented platform
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and Caixin report on OpenMAIC (https://www.caixin.com/2026-04-03/102430399.html, 2026-04-03) on 2026-12-25; no hands-on run.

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

OpenMAIC is an open multi-agent interactive classroom from the Tsinghua MAIC group. The README presents immersive lessons generated from a single click, including twelve free lessons by Professor Zhiyuan Liu, and describes a four-stage project-based learning flow with a mentor, planner, coder, whiteboard explanations, avatars, and learner-paced milestones. It ships as a full TypeScript web application with Docker and PostgreSQL deployment paths rather than as a standalone agent library.

## Why it's in the Arsenal

- It is a concrete multi-agent product that goes beyond chat: agents collaborate on a lesson, code projects, explain on a whiteboard, and recap with quizzes.
- The repository shows how to package multi-agent roles into a real application with persistence, provider configuration, avatars, and classroom assessment.
- It is backed by a university research group and includes actual course material, making the interaction design inspectable.

## Architecture

The application runs a Next.js-style TypeScript web stack with Prisma-style PostgreSQL persistence and a multi-agent orchestration layer. A mentor, planner, coder, and other classroom roles coordinate through a lesson or project state machine; a whiteboard and avatar layer render explanations while the learner works through discuss, plan, code, and recap stages. Provider transport limits decompressed response size, and Docker Compose can start a local database. Model keys and provider settings are supplied in `.env.local`; optional access codes support shared deployments.

## Ecosystem Position

OpenMAIC overlaps multi-agent frameworks such as CrewAI or AutoGen only at the orchestration layer; it is an application with fixed roles and classroom workflows, not a general SDK. Compared with a learning-management system, it generates and runs interactive agent lessons rather than managing courses; compared with a simple chat tutor, it adds multiple cooperating roles, code execution, avatars, and structured stages. It is complementary to model providers and speech components referenced in its stack rather than a replacement for them.

## Getting Started

Clone the repository, run `pnpm install`, copy and edit `.env.local` with model provider keys, and start with `pnpm dev`; `pnpm db:up` launches a local PostgreSQL container for persistence. The README also covers a production build, Docker deployment, optional access codes, and Vercel deployment up to version 1.1.x. Begin with a short lesson and inspect the generated project stages before opening it to learners.

## Key Use Cases

1. **Interactive technical lessons**: run a classroom where a mentor explains, a planner sequences work, and a coder demonstrates in a runnable project.
2. **Project-based learning experiments**: study how learners progress through discuss, plan, code, and recap stages with agent support.
3. **Multi-agent collaboration research**: inspect role prompts, orchestration state, and whiteboard/avatar interaction in an open application.

## Strengths

- Complete application rather than a demo: database persistence, Docker deployment, provider configuration, and release notes.
- Rich multi-agent classroom design with code projects, whiteboard, avatars, and assessment recap.
- Organization-backed MIT project with real lessons and active releases.

## Limitations

- The project is a classroom application, so adapting it to another domain means changing roles, prompts, and UI rather than reusing a generic orchestration API.
- Running generated code and hosting a multi-user app requires sandboxing, access control, and spend limits; the README's releases do not replace those operational controls.
- Deployments need model provider keys and a database, and features such as avatars or voice may depend on additional services; the Arsenal did not deploy or evaluate classroom outcomes.

## Relation to the Arsenal

OpenMAIC belongs in the agent-systems phase as a multi-agent application, alongside frameworks like CrewAI and LangGraph but at the product end of the spectrum. Read it when studying role-based collaboration and human-in-the-loop learning flows, not as a minimal backend orchestration choice.

## Resources

- [GitHub repository](https://github.com/THU-MAIC/OpenMAIC)
- [OpenMAIC releases](https://github.com/THU-MAIC/OpenMAIC/releases)
- [Course and live demo links in the README](https://github.com/THU-MAIC/OpenMAIC#readme)
