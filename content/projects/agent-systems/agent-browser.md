---
id: agent-browser
name: Agent Browser
version_tracked: null
artifact_type: tool
category: agents
subcategory: browser-agents
description: Native Rust browser-automation CLI for AI agents that returns compact accessibility snapshots with element refs
github_url: https://github.com/vercel-labs/agent-browser
license: Apache-2.0
primary_language: Rust
org_or_maintainer: Vercel Labs
tags:
  - agents
  - tool-use
  - local
  - mcp
maturity: beta
cost_model: open-source
github_stars: 56977
github_stars_last_30d: 144
trending_score: 42
last_commit: "2026-12-28"
docs_url: https://agent-browser.dev
demo_url: null
paper_url: null
paper_id: null
phase: agent-system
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
  - Shell-first browser automation CLI that an agent drives one snapshot-and-action command at a time
best_for:
  - Your coding agent or shell script needs a persistent browser it can control through short commands without loading a large MCP tool schema
  - You want deterministic accessibility-tree element refs instead of pixel coordinates or screenshot matching for web tasks
  - You are building an agent loop that checks the page after every action and needs a browser process that stays open between commands
avoid_if:
  - You need full end-to-end test authoring with Playwright's assertions and test runner; this is an agent control surface, not a test framework replacement
  - Your environment cannot install or launch a native browser binary, or must run in a fully sandboxed browser service with no local process
  - You require a stable long-term API with no CLI command changes; pin a version and check the changelog before depending on it
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - playwright-mcp
  - browser-use
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and independent DevelopersIO measurement of agent-browser (https://dev.classmethod.jp/en/articles/agent-browser-output-and-time-measured, 2026-09-17) on 2026-12-25; no hands-on run.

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

Agent Browser is a native Rust CLI that gives an AI agent a browser it can drive from a shell. The `snapshot` command turns the current page into compact text with a reference such as `@e1` for each actionable element; the agent acts on a reference, reads the page again, and repeats. The browser process stays open between commands, which keeps each step small and makes the CLI usable as a skill or shell tool rather than only as an MCP server.

## Why it's in the Arsenal

- It offers a token-efficient alternative to screenshot agents and large browser-tool schemas: snapshots are compact text with stable element references.
- The persistent browser plus one-command-per-step model fits terminal coding agents that already work through shell tools and skill files.
- It installs through Homebrew or npm and supports CSS, text, XPath, and semantic locators in addition to snapshot refs.

## Architecture

The CLI launches and keeps a browser instance alive across invocations, translates page state into an accessibility-tree snapshot, and maps each node to a short reference. Commands such as click, type, and navigate resolve those references or ordinary selectors, then the next snapshot verifies the result. Because references describe the page at snapshot time, navigation or DOM changes invalidate old refs and require a fresh snapshot. The repository also ships agent skill instructions so a coding agent can learn the command vocabulary.

## Ecosystem Position

Agent Browser overlaps Playwright MCP, Browser Use, and Agent Desktop as a way to give an agent browser control, but it is shell-first and native rather than an MCP server or a Python agent framework. Compared with Playwright MCP, it avoids loading a large MCP tool schema into the context; compared with Browser Use, it leaves the planning loop in the calling agent. It is not a test runner and does not replace Playwright for deterministic CI assertions.

## Getting Started

Install with `brew install agent-browser` then run `agent-browser install`, use the Linux installer with `--with-deps` for system libraries, or run it without installing through `npx agent-browser open example.com`. Run `snapshot` to get refs, act on a ref, then take a new snapshot. The repository also includes `npx skills add` instructions for agent harnesses and links the full command reference.

## Key Use Cases

1. **Agent-driven web research**: let a terminal agent snapshot a page, click through results, and read compact text without screenshot tokens.
2. **Browser automation in a shell skill**: add a skill to a coding agent so it can open a local preview, fill a form, and verify the state.
3. **Debugging a web UI**: inspect the accessibility tree and element refs while reproducing a bug in a persistent browser session.

## Strengths

- Small text snapshots and element references reduce context use compared with screenshot-based agents.
- Persistent browser process keeps multi-step interactions fast and easy to script.
- Rust native CLI with Homebrew and npm install paths plus agent-skill packaging.

## Limitations

- Snapshot references are valid only for the page state that produced them; agents must re-snapshot after navigation or DOM changes, which adds turns and can cause stale-ref failures.
- Accessibility snapshots can omit canvas, complex shadow-DOM, or visual-only content, so screenshot models or DOM-specific scripts are still needed for some applications.
- The command surface is young and evolving; pin a CLI version in automation and test selectors against the actual sites you target.

## Relation to the Arsenal

Agent Browser belongs in the agent-systems phase beside Playwright MCP, Browser Use, and Agent Desktop. Choose it when a shell-oriented agent needs a lightweight browser loop; choose Playwright MCP for MCP-native clients, Browser Use for a full Python agent framework, and Agent Desktop for non-browser desktop applications.

## Resources

- [GitHub repository](https://github.com/vercel-labs/agent-browser)
- [Documentation](https://agent-browser.dev)
- [Installation guide](https://agent-browser.dev/installation)
