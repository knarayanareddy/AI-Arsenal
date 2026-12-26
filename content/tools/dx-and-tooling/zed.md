---
id: zed
name: Zed
type: tool
job:
  - prototyping
description: High-performance code editor with collaboration and Agent Client Protocol support for external coding agents
url: https://zed.dev
cost_model: freemium
pricing_detail: Personal $0 forever with your own API keys or external agents; Pro $10/mo with $5 tokens and unlimited edit predictions; Business $30/seat/mo with org policies and no bundled credits.
tags:
  - local
  - code-gen
  - tool-use
  - agents
maturity: production
stack:
  - rust
free_tier: true
free_tier_limits: Personal plan is free forever with your own API keys or external agents; Pro $10/mo includes $5 of tokens and unlimited edit predictions.
self_hostable: true
open_source: true
source_url: https://github.com/zed-industries/zed
docs_url: https://zed.dev/docs
github_url: https://github.com/zed-industries/zed
alternatives:
  - cursor
  - windsurf
  - continue-dev
integrates_with:
  - claude-code
  - openai-codex-cli
  - gemini-cli
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: Fast, collaborative editor with a clean external-agent path; hosted AI features and team governance are optional and cost extra beyond the free editor.
status: active
phase: dx-and-tooling
audience:
  - prototype
  - production
best_when:
  - You want a fast native editor that can run external coding agents such as Claude Agent or Codex CLI without locking into one AI vendor.
  - Your team wants multiplayer editing and org-level AI policies, spend visibility and role controls on a business plan.
avoid_when:
  - You need a full managed coding-agent platform with cloud task orchestration out of the box, because Zed is primarily an editor that integrates agents through protocols.
  - You require bundled AI credits on every seat, since Business plans do not include a fixed credit allotment and AI usage is billed separately.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against zed.dev/pricing/docs and HN discussion of Zed 1.0 https://news.ycombinator.com/item?id=47949027 (2026-04-29). GitHub live check 2026-12-25: 97,628 stars, last commit 2026-12-25, GPL-3.0. Personal $0, Pro $10/mo with $5 tokens, Business $30/seat/mo. No hands-on editor test.

  Promoted to reviewed on 2026-12-26; batch report: docs/reports/draft-promotion-2026-12-26-projects-tools.md
corresponding_project_entry: null
buzz_sources:
  - source: hackernews
    url: https://news.ycombinator.com/item?id=47949027
    date: '2026-04-29'
    description: HN discussion of Zed 1.0 release (2,153 points, 690 comments)
---

## Overview

Zed is a native code editor focused on speed, collaboration and agent integration. It supports external agents such as Claude Agent and Codex CLI through the Agent Client Protocol alongside built-in AI editing features on paid plans. The editor is open source and offers Personal, Pro and Business pricing tiers.

## Why It's in the Arsenal

Many teams want coding agents inside a fast editor without committing to one agent vendor. Zed provides an editor-first surface and an agent protocol that lets external agents plug in, which is a useful counterweight to all-in-one hosted IDEs.

## Key Features

- High-performance native editor with weekly releases.
- Multiplayer collaboration built into the editor.
- Agent Client Protocol support for external coding agents.
- Personal plan with your own API keys or external agents.
- Business controls for AI model policies, data governance, unified spend and role-based access.

## Architecture / How It Works

Zed pairs a native Rust editor core with a collaboration backend and an agent panel. Built-in AI features call Zed-hosted models or user-supplied keys for edit predictions and chat. External agents run through the Agent Client Protocol, allowing a CLI agent to read editor context, propose edits and report tool activity inside the editor. Business deployments add organization policy and billing layers on top of the same client.

## Getting Started

Download Zed for your platform and sign in if you want collaboration or hosted AI. Configure your own provider API keys, or connect an external agent such as Claude Agent or Codex CLI for the Personal plan. Try an agent on a small repository and review its edits in normal diffs before enabling organization-wide policies on Business.

## Use Cases

- A developer who wants fast editing plus their existing Claude or Codex CLI subscription.
- Pair programming or multiplayer editing sessions.
- Teams that need centralized AI feature policies and spend visibility across editors.

## Strengths

- Editor performance and low latency are the product's core design goal.
- External agent support avoids forcing one model or agent vendor.
- Free Personal tier works with your own keys or agents.
- Business tier adds organization-level AI controls and governance.

## Limitations / When NOT to Use

Zed is an editor, not a cloud agent orchestration platform; long-running remote tasks still depend on the external agents you connect. Pro includes only $5 of tokens and Business has no bundled AI credits, so AI-heavy usage adds variable billing. Hosted AI features require a Zed account and connectivity, and external agents require separate installation, authentication and permission review. The open-source code and the hosted AI/collaboration services have different terms, and the server-side collaboration architecture is distinct from the local editor.

## Integration Patterns

- Connect Claude Agent, Codex CLI or another ACP-compatible agent for coding tasks while keeping edits reviewable in Zed.
- Use Personal with BYOK for individuals and Business policies for team-wide AI governance.
- Keep model keys in Zed's credential store or external agent configs rather than repository files.
- Standardize formatters and test commands in the editor so agent-generated edits follow team conventions.

## Resources

- [Zed pricing](https://zed.dev/pricing)
- [Zed documentation](https://zed.dev/docs)
- [Zed GitHub repository](https://github.com/zed-industries/zed)

## Buzz & Reception


Zed 1.0's Hacker News thread drew 2,153 points and 690 comments on 2026-04-29, with discussion of performance, AI features and the GPL-3.0 release. Zed's pricing and docs remain the official source for plan details; no hands-on editor test was added.

