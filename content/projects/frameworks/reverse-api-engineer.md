---
id: reverse-api-engineer
name: Reverse API Engineer
version_tracked: null
artifact_type: tool
category: code-generation
subcategory: tools
description: CLI and agent skill that captures a website's network traffic and generates a typed API client in one of several languages
github_url: https://github.com/kalil0321/reverse-api-engineer
license: MIT
primary_language: Python
org_or_maintainer: kalil0321
tags:
  - agents
  - code-gen
  - tool-use
  - local
maturity: beta
cost_model: open-source
github_stars: 14594
github_stars_last_30d: 3311
trending_score: 70
last_commit: "2026-12-28"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain:
  - language
  - general-purpose
relation_to_stack:
  - deploy-as-is
  - build-on-top
health_signals:
  - actively-maintained
  - community-driven
ecosystem_role:
  - Browser-assisted workflow that turns observed website network traffic into a working typed API client
best_for:
  - You need a typed client for a website's private or undocumented endpoints and can capture the traffic you are authorized to use
  - You want a coding agent to browse a site, inspect a HAR capture, and write a Python, TypeScript, Go, Java, C#, PHP, Ruby, C, or PowerShell client
  - You are building internal automation against a site you own or have permission to integrate with and want repeatable client scaffolds
avoid_if:
  - You do not have permission to access the site's endpoints or the terms of service prohibit automated extraction
  - The site's traffic is protected by bot defenses, certificate pinning, or client-side encryption that your browser cannot capture in a HAR
  - You need a maintained vendor SDK; generated clients are starting points and still require review, retries, and contract tests
upstream_dependencies: []
downstream_consumers: []
alternatives: []
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: repo/docs (11,283 stars, last commit 2026-12-24, MIT). Independent: AI Frontier Post test (https://aifrontierpost.com/articles/reverse-api-engineer-har-typed-client-hands-on-tutorial) confirms isolated HAR flow and secret-scan limits. No client was generated here."
added_date: '2026-12-25'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

Reverse API Engineer turns a website into a typed API client. A browser visits the site, either driven by the user or by an AI agent, and captures network traffic to a HAR file; a configured model then reads the traffic and writes a working client in Python, JavaScript, TypeScript, Go, Java, C#, PHP, Ruby, C, or PowerShell. The README notes that the browser workflow uses the same accessibility/automation layer exposed by Agent Browser.

## Why it's in the Arsenal

- It demonstrates a practical agent-assisted code-generation loop that starts from observed network traffic rather than guessed documentation.
- The output covers many mainstream languages and packages the result as a client directory with an example and README.
- It separates the browser capture step from the model step, so engineers can inspect the HAR evidence before code is generated.

## Architecture

The CLI launches or connects to a browser, records HAR traffic while the user or an agent navigates, and extracts requests and responses. A configured model analyzes the capture and emits a client implementation in the selected language, along with usage examples. The agent mode exposes structured JSON output and exit codes; the tool can use the Vercel Agent Browser CLI if already installed. Isolated runs keep generated projects in separate output directories, and the README documents configuration and debugging for failed agent runs.

## Ecosystem Position

Reverse API Engineer overlaps browser automation CLIs and general code-generation agents, but it specializes in deriving API clients from observed traffic. It is complementary to Agent Browser and Playwright MCP, which capture or drive the browser, and to REA, which inspects binaries or apps; none of them replaces a vendor SDK when one exists. It is not a scraping proxy or an authorization mechanism, so legality and terms of service remain user responsibilities.

## Getting Started

Install with `uv tool install reverse-api-engineer` or `pip install reverse-api-engineer`, configure a model provider, and run the agent command with a website and goal. Navigate the site to capture the needed requests, close the browser, and inspect the generated `scripts/..._api` directory for the client, README, and example usage. Add the agent skill with `npx skills add kalil0321/reverse-api-engineer` when using a coding-agent harness.

## Key Use Cases

1. **Internal API client scaffold**: capture traffic from a site you own and generate a typed client for a language your team uses.
2. **Agent-assisted integration**: let a coding agent browse a target, record the session, and draft a client before a human reviews endpoints and auth.
3. **Migration research**: compare generated clients across languages from the same HAR to choose an implementation path.

## Strengths

- Starts from real captured traffic, which is more grounded than asking a model to invent an API from a page.
- Supports many output languages and a CLI plus agent-skill workflow.
- Isolated run directories and documented exit codes make automation easier to debug.

## Limitations

- It only sees traffic the browser can capture; WebSocket-only protocols, certificate-pinned apps, native clients, and encrypted payloads may not yield usable HAR entries.
- Generated clients can mishandle authentication, pagination, rate limits, or error envelopes; review every endpoint and add contract tests before relying on the code.
- Using the tool against third-party sites can violate terms of service or law, and the README's agent mode is young; no generation run was performed for this entry.

## Relation to the Arsenal

Reverse API Engineer sits in the frameworks phase as a code-generation tool beside browser agents and other reverse-engineering entries. Read it when the problem is turning a site's traffic into a client, not when choosing a browser automation runtime or a hand-written SDK. Pair it with legal review and API testing practices.

## Resources

- [GitHub repository](https://github.com/kalil0321/reverse-api-engineer)
- [Reverse API Engineer demo site](https://reverseapi.dev)
- [Install and CLI docs](https://github.com/kalil0321/reverse-api-engineer#install)
