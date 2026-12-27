---
id: taste-lab
name: Taste Lab
type: tool
job:
  - web-scraping
description: "Claude Code skill that reverse-engineers any website's design DNA and trade-offs for AI agent consumption"
url: https://www.tastelab.xyz/
cost_model: open-source
pricing_detail: "MIT open-source Claude Code skill (free); requires Playwright MCP; a paid v2 is in beta"
tags:
  - agents
  - retrieval
maturity: beta
stack:
  - python
free_tier: true
free_tier_limits: "Free and open source; you pay only your own model and tool usage"
self_hostable: true
open_source: true
source_url: "https://github.com/senlindesign/taste-skill"
docs_url: "https://www.tastelab.xyz/"
github_url: "https://github.com/senlindesign/taste-skill"
alternatives: []
integrates_with: []
added_date: '2026-06-14'
last_reviewed: '2026-12-27'
added_by: maintainer
reviewed_by: ai-assisted
phase: data-ingestion
audience:
  - prototype
best_when:
  - You want to extract a website's visual/design system programmatically for an agent to reuse or reference
  - You're building a design-aware agent and need structured 'design DNA' rather than raw screenshots
avoid_when:
  - You need general-purpose web scraping/crawling (this tool is narrowly scoped to design extraction)
  - You do not use Claude Code or Gemini CLI — it installs as an agent skill and requires Playwright MCP
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Refreshed 2026-12-27: taste-lab.com is a parked page; the product lives at tastelab.xyz and github.com/senlindesign/taste-skill (MIT, 615 stars, last push 2026-07-07). The repo documents the /taste four-step design-DNA skill for Claude Code and Gemini CLI. Source-based check; no hands-on run."
verdict: watching
verdict_rationale: Newly listed on Techpresso; evaluate for design-aware agent pipelines
status: active
buzz_sources:
  - source: newsletter
    url: https://toolradar.com/featured/techpresso
    date: '2026-06-14'
    description: Featured in Techpresso as a web-scraping tool
---

## Overview

Taste Lab (the /taste skill) reverse-engineers a website's visual design taste for AI agents. Running `/taste <url>` in Claude Code or Gemini CLI drives Playwright MCP through a four-step pipeline — Extract Measurements, Detect Patterns, Infer Taste, Observer — and writes a Design Map plus a Taste DNA file in Markdown and JSON, with concrete tokens and the trade-offs behind them.

## Why It's in the Arsenal

The case for Taste Lab rests on its documentation and observed adoption rather than a controlled comparison here; the sections below state what it claims and what depending on it would commit you to.

## Key Features

- Produces a Design Map (colors, typography, spacing, radius, shadows) and a Taste DNA of four principles with trigger, decision, reason, evidence and trade-off
- Runs as a /taste slash command in Claude Code and Gemini CLI via Playwright MCP
- Outputs Markdown and JSON files that can feed CLAUDE.md, Cursor/Windsurf rules or design pipelines

## Architecture / How It Works

The skill runs a four-step agent pipeline on the target URL: Extract Measurements, Detect Patterns, Infer Taste and Observer. Playwright MCP loads the page and captures screenshots, an anti-slop check validates the output, and the skill writes `{domain}.md` and `{domain}.json` and can copy the Taste DNA section into `CLAUDE.md`.

## Getting Started

```bash
git clone https://github.com/senlindesign/taste-skill ~/.claude/skills/taste
# install Playwright MCP, then in Claude Code:
/taste https://linear.app
```

## Use Cases

1. **Where it sits**: on the web-scraping leg, which means the decisions that matter are timeout, retry and degraded-mode behaviour, plus an interface boundary so Taste Lab can be swapped without touching callers.
2. **Measuring it**: the two numbers this entry does not give you are end-to-end latency at your real request shape and the error rate when the upstream is degraded; both are worth recording before you depend on Taste Lab.
3. **Deciding at all**: nothing is catalogued against Taste Lab here, so the honest first step is confirming the web-scraping job needs a dedicated tool rather than the simpler approach you already have.

## Strengths

- The implementation detail worth reading before adopting Taste Lab is specific — analyzes a target site's rendered styles and layout, then outputs a structured summary of its design system for downstream use by a design-aware agent — and that is where a capability claim either survives contact with your data or does not.
- No direct sibling is catalogued for Taste Lab in this phase, so it is the reference point for the job here; treat the absence as a gap in the catalog rather than as evidence that nothing else fits.
- It is an open-source MIT skill: it runs locally inside your agent with no account, API key or hosted service to depend on.
- Marked beta, so Taste Lab's interface may still move; pin the version you build against rather than tracking latest.

## Limitations / When NOT to Use

- It requires an agent host that supports skills plus a Playwright MCP setup, and the README documents Claude Code and Gemini CLI rather than every agent.
- Documentation for Taste Lab describes capability, not behaviour at your request shape; latency, concurrency and failure handling are the parts you must measure yourself.
- Repository activity is slow (last push 2026-07-07), so pin the commit you install and expect to maintain any fixes yourself.

## Integration Patterns

- *Wiring*: clone the skill into your agent's skills directory and connect Playwright MCP; no API key or service is required.
- *Alternatives*: no direct sibling is catalogued in this phase yet, which makes this entry the reference point for the job. Treat that as a gap to check rather than as evidence of uniqueness: the honest comparison is against whatever your team already runs for this job.
- *Deployment and cost*: The skill is MIT-licensed and free; budget only your own model and Playwright usage.
- *Before production*: measure latency and error rate at your real traffic shape, set an explicit timeout and retry policy on every call, and decide what happens when the dependency is unavailable — a cached response, a degraded answer, or a hard failure. Add the calls to your tracing so the cost of this integration is visible next to the rest of the request.

## Resources

- [Taste Lab site](https://www.tastelab.xyz/)
- [GitHub — senlindesign/taste-skill](https://github.com/senlindesign/taste-skill)

## Buzz & Reception

- Featured in [Techpresso](https://toolradar.com/featured/techpresso).

---

_Last reviewed: 2026-12-27 by @maintainer; site and repository verified live._
