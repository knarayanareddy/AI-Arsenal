---
id: augment-code
name: Augment Code
type: tool
job:
  - prototyping
description: "Agentic coding platform with a Context Engine, CLI, Cosmos cloud compute, and GitHub code review under flat team plans"
url: "https://www.augmentcode.com/"
cost_model: paid
pricing_detail: "Standard $20/mo and Business $100/mo, flat up to 50 seats with included usage; Enterprise custom; LLM usage at list price plus a 40% service fee."
tags:
  - code-gen
  - agents
  - tool-use
  - cloud
free_tier: false
free_tier_limits: null
maturity: production
stack:
  - polyglot
self_hostable: false
open_source: false
source_url: null
docs_url: "https://docs.augmentcode.com/introduction"
github_url: null
alternatives:
  - cursor
  - windsurf
  - claude-code
integrates_with: []
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Flat team pricing and a strong context engine suit large codebases; the 40% service fee on LLM usage and lack of a free tier need clear budget modelling."
status: active
phase: dx-and-tooling
audience:
  - production
  - prototype
best_when:
  - "You have up to 50 developers and want one flat workspace price with pooled LLM, Context Engine, and compute usage."
  - "You work in a large codebase and want a context engine plus coding agent, CLI, MCP tools, and GitHub code review."
  - "You need Cosmos cloud compute, daemon mode, and up to 50 concurrent sessions for longer tasks."
avoid_when:
  - "You need a free or self-hosted coding agent, because Augment Code is a paid hosted product."
  - "You want to pay only direct provider API rates, since LLM usage incurs an additional 40% service fee on Standard and Business."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against augmentcode.com/pricing and docs; independent GearScored review (https://gearscored.com/augment-code) confirms the Context Engine, Cosmos/Auggie CLI and usage-based credit pricing. Pricing checked on official pages; no hands-on test."
corresponding_project_entry: null
---

## Overview

Augment Code is an agentic software-development platform built around a Context Engine for large codebases. It offers chat and coding agents, a CLI, MCP and native tools, Cosmos cloud compute, daemon mode, usage analytics, and AI code review for GitHub pull requests. Standard and Business plans are flat per workspace for up to 50 seats with pooled usage.

## Why It's in the Arsenal

Augment's pricing is different from per-seat coding assistants: one workspace price covers up to 50 seats, and included usage is pooled across the team. That is attractive for teams with uneven usage. The Context Engine is the central technical claim, aimed at large multi-repository codebases where simpler retrieval misses cross-file dependencies. Teams still need to price the 40% service fee on LLM usage and the separate compute charges for Cosmos, so this is a tool to evaluate with real billing data.

## Key Features

- Context Engine and coding agent with chat, CLI, MCP, and native tools.
- Cosmos cloud compute, daemon mode, and up to 50 concurrent sessions on Standard and Business.
- GitHub pull-request code review on all plans, with advanced analytics and multi-org support on Enterprise.
- Usage analytics and pooled monthly usage: $20 included on Standard, $100 on Business, then pay-as-you-go top-ups.
- Enterprise security: SSO/OIDC/SCIM, SOC 2 Type II, CMEK, ISO 42001, SIEM, data residency, and audit trails.

## Architecture / How It Works

Augment indexes repositories into its Context Engine, which supplies relevant code context to chat, agents, CLI commands, and code review. Usage is measured in dollars across three meters: LLM inference at provider list price, a flat 40% service fee on LLM usage, and Cosmos compute time with no service fee. Standard and Business are flat workspace plans for up to 50 seats, with pooled included usage and top-ups valid for 12 months. Enterprise adds custom user and usage terms, multi-region compute, identity integration, and compliance controls. Code Review can be installed on GitHub organisations, with MCP configuration for Jira, Linear, and Notion on Enterprise.

## Getting Started

Create a workspace at `cosmos.augmentcode.com`, connect a repository, and choose an IDE extension or the CLI. The Standard plan includes $20 of monthly usage for the whole workspace; add top-ups only after reviewing the usage breakdown across LLM, service fee, and compute.

## Use Cases

- Onboarding a team of 20–50 developers under one flat workspace plan with pooled usage.
- Using the Context Engine to answer architecture questions across a multi-service repository.
- Running longer coding tasks in Cosmos with daemon mode and concurrent sessions.
- Adding GitHub pull-request review alongside the coding agent.

## Strengths

- Flat workspace pricing removes per-seat cost for up to 50 seats and pools usage across heavy and light users.
- The Context Engine is applied across chat, agents, CLI, and review, so context work is reused across surfaces.
- Cosmos adds managed compute for long-running or parallel agent tasks.
- Enterprise covers CMEK, ISO 42001, SIEM, data residency, and SSO/SCIM for regulated buyers.

## Limitations / When NOT to Use

Commercial licensing starts at $20 per month, with Business at $100; each tier includes $20 or $100 of pooled capacity rather than unlimited use. Beyond that pool, model calls carry the provider's listed inference rate plus a 40% surcharge, and Cosmos compute is metered on a separate line; top-ups lapse after 12 months, so heavy adoption needs monthly forecasting. Standard and Business cover at most 50 seats, and no self-managed deployment is offered. Identity federation, CMEK, ISO 42001 evidence, and multi-region compute belong to custom contracts. Independent performance data for the Context Engine was not fetched.

## Integration Patterns

- Connect the CLI and IDE extension to the same workspace so Context Engine indexing and usage pools are shared.
- Set per-workspace usage alerts and review the LLM-versus-compute split before adding top-ups.
- Pair GitHub code review with the coding agent so review findings feed back into fixes.
- Use Enterprise MCP configuration to pull Jira, Linear, and Notion context into reviews.

## Resources

- [Augment Code pricing](https://www.augmentcode.com/pricing)
- [Augment Code documentation](https://docs.augmentcode.com/introduction)
- [Augment Code homepage](https://www.augmentcode.com/)

## Buzz & Reception

Augment Code's pricing page names Adobe, MongoDB, Pure Storage, and other customer logos and list pricing. These are vendor-published references; the independent GearScored review (https://gearscored.com/augment-code) assesses the Context Engine, agent products and usage-based pricing.
