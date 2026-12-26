---
id: sculta
name: Sculta
version_tracked: null
artifact_type: tool
category: multimodal
subcategory: tools
description: Compact pure-Rust headless 3D modeling engine with a CLI, WASM build, and MCP server for AI agents
github_url: https://github.com/wrong-nebula/sculta
license: GPL-3.0
primary_language: Rust
org_or_maintainer: wrong-nebula
tags:
  - agents
  - multimodal
  - tool-use
  - mcp
  - local
maturity: beta
cost_model: open-source
github_stars: 38269
trending_score: 0
last_commit: '2026-12-25'
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain:
  - vision
  - general-purpose
relation_to_stack:
  - deploy-as-is
  - build-on-top
health_signals:
  - actively-maintained
  - community-driven
ecosystem_role:
  - Headless 3D modeling and CSG engine with declarative pipe language and MCP access for agent-authored geometry
best_for:
  - You want an agent to create or edit 3D meshes and produce GLB, STL, CAD, or preview images without a full Blender install
  - You need a compact Rust binary or WASM package that can run in a sandbox or edge environment with a declarative modeling language
  - You are building MCP tools for 3D design and want semantic edge/face selectors, manifold CSG, and transactional snapshots
avoid_if:
  - You need a full 3D creation suite with animation, rigging, sculpting, and a large plugin ecosystem; Sculta is a focused headless modeling engine
  - Your organization cannot use GPL-3.0 software in its pipeline
  - You need complex source-file compatibility with Blender scenes; Sculta has its own scripting model and conversion paths
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: 'Stars (38,269), licence (GPL-3.0) and last commit (2026-12-25) were read from the GitHub repository page and commits Atom feed on 2026-12-25. Engine, MCP, format, and Blender-comparison claims come from the README; no model was generated. Still draft: no completed third-party review recorded.'
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

Sculta is a compact pure-Rust headless 3D polyhedral modeling engine built for AI agents. It provides a native CLI, a roughly 2.96 MB WASM build, and a four-tool MCP server. The README positions it as an alternative to headless Blender's mesh modeling, boolean, and studio-preview workflow: instead of the large Blender stack and `bpy` scripting, it uses a declarative pipe language, semantic edge and face selectors, strict manifold CSG booleans, transactional snapshots, and a zero-GPU studio renderer.

## Why it's in the Arsenal

- Agent-authored 3D geometry is a gap in most toolchains; Sculta gives agents a small deterministic engine instead of driving a desktop 3D suite.
- Its declarative pipe language and semantic selectors are designed to reduce token-heavy scripting and flaky coordinate picking.
- The compact binary, WASM build, and MCP server make it deployable in local or sandboxed environments.

## Architecture

The engine parses a Sculta-Pipe script into geometry operations, applies semantic edge/face selections and manifold CSG booleans, and records transactional snapshots so failed edits can roll back. A native Rust binary and WASM package expose the same model, while the four-tool MCP server lets agents query, modify, convert, and render models. A built-in CPU studio renderer produces previews without a GPU, and conversion commands handle formats such as GLB, STL, CAD STEP, DXF cross-sections, and MagicaVoxel files. The README publishes a Blender 5.3 `bpy` comparison table for speed, tokens, and pass rate.

## Ecosystem Position

Sculta overlaps Blender automation and agent CAD tools, but it is not a general 3D content suite; it is a compact modeling and conversion engine aimed at agent-driven mesh work. Compared with a full Blender stack, it trades broad modeling and animation features for a small install footprint, fast cold start, and a declarative language. It is complementary to Open Design and other multimodal workspaces that need generated 3D assets, and the MCP server makes it usable from agent harnesses that already support MCP.

## Getting Started

Run it without installing through `npx -y sculta-3d`, or build the native Rust binary from source; the README also shows `npx skills add wrong-nebula/sculta` and the `sculta-mcp` server setup. Start with a small parametric part, export GLB or STL, and compare the render preview with the model checks before generating complex assemblies.

## Key Use Cases

1. **Agent-generated parts**: ask an agent to produce a parametric bracket or flange, export GLB/STL, and iterate using Snapshots and checks.
2. **CAD and 3D format conversion**: convert STEP, mesh, or voxel assets and generate cross-sections or previews in one pipeline.
3. **Sandboxed 3D tooling**: embed the WASM or CLI in an evaluation environment where installing Blender is impractical.

## Strengths

- Small Rust/WASM footprint with CLI and MCP surfaces designed for agents.
- Manifold CSG, semantic selectors, transactional snapshots, and a built-in preview renderer.
- Broad conversion and export paths, with published benchmark comparisons.

## Limitations

- README speed, token, and pass-rate comparisons with Blender are self-reported on a selected suite and were not reproduced here; different models and complex scenes can change the result.
- Sculta is a focused modeling engine, not a full animation, rigging, or sculpting suite, and GPL-3.0 may be incompatible with some proprietary pipelines.
- Agent-written geometry can be invalid or fail checks; keep validation and human review for manufactured parts, and verify which conversion formats preserve tolerances before production use.

## Relation to the Arsenal

Sculta belongs in the frameworks phase as a multimodal tooling engine for agents, beside 3D and design workspaces such as Open Design. Read it when the task is agent-authored geometry or format conversion, not when you need a full DCC application. It pairs with MCP and sandbox entries in the catalog.

## Resources

- [GitHub repository](https://github.com/wrong-nebula/sculta)
- [npm package](https://www.npmjs.com/package/sculta-3d)
- [Sculta MCP and skill setup](https://github.com/wrong-nebula/sculta#for-ai-agents)
