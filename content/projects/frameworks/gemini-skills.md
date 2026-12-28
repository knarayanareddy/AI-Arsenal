---
id: gemini-skills
name: Gemini API Skills
version_tracked: null
artifact_type: tool
category: tooling
subcategory: libraries
description: Library of agent skills for the Gemini API, SDK, and model interactions that installs into coding agents and skills CLIs
github_url: https://github.com/google-gemini/gemini-skills
license: Apache-2.0
primary_language: Other
org_or_maintainer: Google
tags:
  - agents
  - tool-use
  - structured-output
maturity: beta
cost_model: open-source
github_stars: 8528
github_stars_last_30d: 338
trending_score: 57
last_commit: "2026-12-18"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain:
  - general-purpose
relation_to_stack:
  - build-on-top
  - deploy-as-is
health_signals:
  - actively-maintained
  - org-backed
ecosystem_role:
  - Maintained set of Gemini API skills that gives coding agents current SDK, parameter, and thought-signature guidance
best_for:
  - Your coding agent has stale knowledge of the Gemini API and needs maintained skill files for SDK usage, parameters, and current best practices
  - You want to install a focused Gemini skill through the Vercel skills CLI, Context7, Claude Code marketplace, or Antigravity
  - You are building Gemini-powered applications and want examples of thought circulation, SDK changes, and model interaction patterns from the vendor
avoid_if:
  - You need a runtime library or SDK; these are agent skills and instructions, not a replacement for the Gemini SDK
  - Your agent harness does not support Agent Skills or a skills installer, unless you manually adapt the markdown files
  - You need a vendor-neutral guide across many model providers; this repository is specific to Gemini and will track Google's API
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: GitHub repo/README (8,190 stars, last commit 2026-12-18, Apache-2.0). Independent: andrew.ooo review (https://andrew.ooo/posts/gemini-skills-review-google-agent-skills-gemini-api) confirms install flow, catalog limits and vendor-reported 87%/96% eval. No skill installed or run."
added_date: '2026-12-25'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Gemini API Skills is a maintained library of Agent Skills for the Gemini API, SDK, and model interactions. The README explains the motivation plainly: model training data ages while SDKs and API best practices change, so skills supply current context to an assistant when it builds Gemini-powered apps. It includes install paths for the Vercel skills CLI, Context7 skills CLI, Antigravity, and Claude Code marketplace.

## Why it's in the Arsenal

- Vendor-maintained skill files give coding agents current API guidance without retraining the model.
- The repository shows how a model provider packages current usage patterns, such as thought signatures and SDK changes, as installable skills.
- It demonstrates the emerging Agent Skills distribution layer: installable markdown skills shared across multiple agent harnesses.

## Architecture

Each skill is a packaged set of instructions and supporting files that an agent loads into context when a task matches Gemini API development. Installers copy or register the selected skill with a coding agent; the Vercel skills CLI and Context7 catalog are separate distribution paths, and Claude Code uses a plugin marketplace registration. The skills themselves carry API-specific guidance and examples rather than executing code, so their effect depends on the host model following instructions and on the installer keeping versions current.

## Ecosystem Position

Gemini API Skills overlaps Google's broader `google/skills` collection and third-party prompt catalogs, but it is narrowly scoped to the Gemini API, SDK, and model interactions. It is not an SDK or an agent framework; compared with reading docs directly, it brings current guidance into the agent's context at the moment of use. It is complementary to Gemini model entries and coding-agent harnesses, and it competes mainly with outdated model memory or ad hoc prompt snippets.

## Getting Started

List available skills with `npx skills add google-gemini/gemini-skills --list`, install a specific one such as `gemini-api-dev` with `--skill gemini-api-dev`, or use `npx ctx7 skills install /google-gemini/gemini-skills`. The README also covers Antigravity and Claude Code registration; after installing, ask the agent to use the skill for a Gemini SDK task and inspect the generated code.

## Key Use Cases

1. **Building with the Gemini SDK**: give a coding agent current API parameters, structured output patterns, and thought-signature guidance.
2. **Upgrading an integration**: refresh an older Gemini app with instructions that reflect recent SDK changes.
3. **Cross-harness skill distribution**: install the same vendor skill into several coding agents through a common skills CLI.

## Strengths

- Maintained by the model vendor and distributed through multiple agent skill installers.
- Narrow scope keeps the loaded context focused on Gemini API work.
- Open Apache-2.0 content that can be inspected and adapted.

## Limitations

- Skills are instructions, not enforced APIs; a host model can still ignore a parameter, hallucinate a method, or mix old and new SDK patterns, so generated code needs tests and type checks.
- The repository is Gemini-specific and will change as the API evolves; a skill installed once can become stale without updates.
- Install commands and skill formats vary by agent harness, and no installation or output evaluation was performed for this entry; rely on the README's performance notes only as vendor claims.

## Relation to the Arsenal

Gemini API Skills belongs in the frameworks phase as an agent-skill library. Read it alongside coding-agent entries and Google's model entries, and compare it with broader skill collections when choosing what context to load. It is a distribution mechanism, not a model or an orchestration runtime.

## Resources

- [GitHub repository](https://github.com/google-gemini/gemini-skills)
- [Agent Skills specification](https://agentskills.io/)
- [Gemini API documentation](https://ai.google.dev/gemini-api/docs)
