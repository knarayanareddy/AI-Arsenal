---
id: playwright-mcp
name: Playwright MCP
version_tracked: null
artifact_type: tool
category: tooling
subcategory: libraries
description: Model Context Protocol server that lets LLM clients automate browsers through Playwright accessibility snapshots
github_url: https://github.com/microsoft/playwright-mcp
license: Apache-2.0
primary_language: TypeScript
org_or_maintainer: Microsoft
tags:
  - agents
  - tool-use
  - mcp
  - local
maturity: beta
cost_model: open-source
github_stars: 41603
github_stars_last_30d: 143
trending_score: 41
last_commit: "2026-12-28"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: framework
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
  - MCP browser server that exposes interaction through structured accessibility snapshots rather than vision models
best_for:
  - Your MCP client needs browser automation and you want Playwright's accessibility-tree snapshots instead of screenshot-based control
  - You want a Microsoft-maintained MCP server that works with Claude, Codex, Cursor, VS Code, and other MCP hosts
  - You need browser profiles, configuration files, and network/security controls for agent-driven local browsing
avoid_if:
  - You are using a coding agent that prefers CLI plus skills; the README itself notes Playwright CLI with skills can be more token-efficient
  - You need pixel-accurate visual testing or canvas interaction that accessibility snapshots cannot describe
  - You cannot grant a server access to a browser profile and local sites, or your policy disallows MCP servers
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - agent-browser
  - browser-use
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against official GitHub repository/docs and Hacker News discussion https://news.ycombinator.com/item?id=43485740 (2025-03-26; 181 points, 34 comments) on 2026-12-25; no hands-on run.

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

Playwright MCP is Microsoft's Model Context Protocol server for browser automation. It lets LLM clients interact with web pages through structured accessibility snapshots, avoiding the need for screenshots or visually tuned models. The README also compares it with a Playwright CLI plus skills approach and notes that CLI-based workflows can be more token-efficient for coding agents because they avoid loading large MCP tool schemas and verbose accessibility trees.

## Why it's in the Arsenal

- It is a widely used, vendor-maintained MCP server that connects browser automation to many MCP clients.
- The accessibility-snapshot approach gives agents a structured, text-oriented view of a page instead of image tokens.
- The README's explicit comparison with CLI plus skills is a useful design lesson about MCP overhead and context cost.

## Architecture

The server exposes Playwright browser operations as MCP tools; an LLM client sends actions and receives accessibility snapshots plus action results. It runs a Playwright browser session, supports configuration for profiles, initial state, and platform paths, and can be installed through `npx @playwright/mcp@latest` or added to clients such as Claude, Codex, Cursor, VS Code, and Amp. Snapshot content is structured accessibility data, not raw pixels, which makes it cheaper and easier to reference element locators but limits coverage of visual-only interfaces.

## Ecosystem Position

Playwright MCP overlaps Agent Browser and Browser Use as agent browser control, but it is an MCP server around Playwright rather than a native CLI skill or a Python agent framework. Compared with Agent Browser's shell-first loop, it fits MCP-native hosts but can consume more context because of tool schemas and large snapshots. It is not a replacement for Playwright test assertions; it is an assistant interface to a browser, and the README points coding-agent users to Playwright CLI with skills when token efficiency matters.

## Getting Started

Add the server to an MCP client with a command such as `claude mcp add playwright npx @playwright/mcp@latest` or the equivalent for VS Code, Cursor, Codex, or Amp, then ask the client to open a page and inspect the snapshot. Use configuration options for browser profile, headless mode, and security restrictions; test one local page before pointing the browser at authenticated or sensitive sites.

## Key Use Cases

1. **MCP-native web tasks**: let a Claude, Codex, or Cursor client navigate, fill forms, and read pages through one standardized tool server.
2. **Local app verification**: open a development build, click through a flow, and inspect the accessibility snapshot as evidence.
3. **Browser research loops**: combine structured page reads with other MCP tools for search and data extraction.

## Strengths

- Microsoft-maintained Apache-2.0 MCP server with broad client support.
- Accessibility-tree snapshots avoid screenshots and visual-model dependencies.
- Documented configuration for profiles, initial state, and platform paths.

## Limitations

- Accessibility snapshots can be large and may dominate context; the README acknowledges that coding agents can be more token-efficient with a CLI plus skills approach.
- Visual-only content, canvas apps, complex DOM, and some authenticated flows may not be represented well in the accessibility tree.
- Browser profiles can expose logged-in sessions and cookies to the MCP client, and a server that drives a browser needs explicit origin and permission boundaries; no client connection was tested here.

## Relation to the Arsenal

Playwright MCP belongs in the frameworks phase as an MCP browser server, beside Agent Browser, Browser Use, and Agent Desktop. Choose it for MCP-native clients that want Playwright semantics; choose Agent Browser for a lightweight shell-first loop, and Browser Use for an agent framework that owns planning. It complements Playwright's own testing story rather than replacing it.

## Resources

- [GitHub repository](https://github.com/microsoft/playwright-mcp)
- [Playwright](https://playwright.dev)
- [MCP configuration notes](https://github.com/microsoft/playwright-mcp#configuration)
