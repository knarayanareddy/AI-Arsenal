---
id: page-agent
name: PageAgent
version_tracked: null
artifact_type: library
category: agents
subcategory: browser-agents
description: JavaScript in-page GUI agent from Alibaba that controls web interfaces with natural language
github_url: https://github.com/alibaba/page-agent
license: MIT
primary_language: TypeScript
org_or_maintainer: alibaba
tags:
  - agents
  - tool-use
maturity: beta
cost_model: open-source
github_stars: 29819
github_stars_last_30d: 4992
trending_score: 55
last_commit: '2026-12-23'
docs_url: https://alibaba.github.io/page-agent/
demo_url: https://alibaba.github.io/page-agent/
paper_url: null
paper_id: null
phase: agent-system
domain:
  - general-purpose
relation_to_stack:
  - build-on-top
health_signals:
  - org-backed
  - actively-maintained
ecosystem_role:
  - In-page GUI agent that runs inside the web page itself (a script tag, not a separate browser process), letting any site add "control this UI with natural language" — a different architecture from external browser agents like Stagehand or Browser Use
best_for:
  - You want to add a natural-language copilot to your own web app so users can drive its UI conversationally — PageAgent runs in-page with direct DOM access, no browser infrastructure to operate
  - 'You need GUI automation that works without screenshots or CDP: it reads the live DOM directly, which is cheaper and faster than vision-based agents for structured web UIs'
avoid_if:
  - You need to automate third-party sites you don't control — an in-page agent must be embedded by the site owner; use an external browser agent (see the Stagehand entry) instead
  - Your UI is canvas-heavy or renders outside the DOM — DOM-based perception has nothing to read there and vision-based approaches will do better
upstream_dependencies: []
downstream_consumers: []
alternatives:
  - stagehand
integrates_with: []
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Refreshed 2026-12-27: repo and docs checked via GitHub; stars 29,819, last push 2026-12-23; npm package page-agent and script-tag integration confirmed in README. Source-based check; no hands-on run."
added_date: '2026-07-07'
last_reviewed: '2026-12-27'
added_by: maintainer
reviewed_by: ai-assisted
buzz_sources:
  - source: github-trending
    url: https://github.com/trending?since=weekly
    date: '2026-12-27'
    description: 29,819 stars on GitHub as of 2026-12-27 (GitHub API)
featured: false
status: active
---

## Overview

An open-source in-page GUI agent from Alibaba: you embed it in your own web application as a JavaScript library, and it lets users control the interface with natural language by reading and acting on the live DOM directly — no separate browser process, screenshots, or automation infrastructure.

## Why it's in the Arsenal

PageAgent is catalogued here on the strength of its own documentation and public record rather than an independent measurement, so read the sections below as what the project states about itself. What it would cost to adopt — operationally, in spend and on-call — is the question those sections are there to inform.

## Architecture

PageAgent is embedded as a script in the host page. It builds its perception from the live DOM (element roles, text, structure) rather than screenshots, plans actions with an LLM, and executes them as direct DOM interactions (clicks, input, navigation) in the same JavaScript context. Because it shares the page's runtime, it needs no CDP connection or browser infrastructure; MCP support allows exposing page capabilities to external agents as well.

## Ecosystem Position

Upstream: LLM providers for planning. Downstream: any web app that embeds it. Competing: external browser agents ([Stagehand](./stagehand.md), Browser Use) for automation of arbitrary sites; product-copilot SDKs for in-app assistance. Complementary: can coexist with external agents — in-page for first-party UX, external for cross-site workflows.

## Getting Started

```bash
npm install page-agent
```

```javascript
import { PageAgent } from 'page-agent'

const agent = new PageAgent({
    model: 'qwen3.8-flash',
    baseURL: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
    apiKey: 'YOUR_API_KEY',
    language: 'en-US',
})

await agent.execute('Click the login button')
```

You can also load the library from a script tag (`page-agent@1.12.4` on jsDelivr) for a one-line demo integration; see the documentation for details.

## Key Use Cases

1. **Scenario**: you want users of your web app to drive its UI conversationally ("create a report for last quarter and share it with the team") without you hand-wiring each command
2. **Scenario**: you want GUI automation for structured web UIs without the cost and latency of screenshot/vision-based perception

## Strengths

- In-page, DOM-native architecture: no browser infrastructure to operate, and perception is cheaper and faster than vision-based agents on structured UIs
- Org-backed (Alibaba), MIT-licensed, and very actively developed (29.8k stars, pushed 2026-12-23)

## Limitations

- Only works on pages that embed it — it cannot automate third-party sites you don't control
- DOM-based perception fails on canvas-heavy or non-DOM-rendered UIs, where vision-based agents do better

## Relation to the Arsenal

This is an agent-system entry: it documents a standalone, deployable system rather than a library you import. For a library/SDK to build your own agent with, see [Frameworks](../frameworks/_index.md). For job-based tool comparisons, see [tools/by-job/](../../tools/by-job/_index.md).

## Resources

- [GitHub](https://github.com/alibaba/page-agent)
- [Documentation](https://alibaba.github.io/page-agent/)
