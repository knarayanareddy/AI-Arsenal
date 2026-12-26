---
id: test-mcp-tool-descriptions-like-a-public-api
title: Test MCP Tool Descriptions Like a Public API
category: agent-reliability
tags:
  - mcp
  - agents
  - evaluation
  - security
difficulty: intermediate
impact: high
time_to_implement: 1 day
phase: agents-and-orchestration
effort: day
estimated_time: ~1 day
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - mcp-servers
  - agent-platforms
gotchas:
  - A recorded session replay drifts when live APIs change, so refresh fixtures on a schedule
  - Schema contract tests can pass while the model still selects the wrong tool because descriptions overlap
  - Forwarding the client token to a downstream API is token passthrough and breaks per-service audience checks
source_url: https://leaddev.com/ai/what-mcp-servers-taught-me-about-ai-platform-engineering
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

MCP tool descriptions are part of the interface the model sees. Weak descriptions, ambiguous names, or overlapping input schemas produce quiet failures: the agent calls something plausible and returns a poor answer without raising an error. LeadDev's December 2026 report from MCP platform teams recommends treating descriptions and schemas like a public API, with contract tests, recorded-session replay, and a named owner before production.

## Before / After

**Before:** A server ships after two manual chat tests. Nobody owns on-call, descriptions change without review, and auth scope is undocumented.

**After:** CI runs schema contract tests and replays 20 recorded sessions against every description change. Each tool has an owner, each credential is scoped and short-lived, and the server refuses to forward the client's token downstream.

## Implementation

Write contract tests that assert tool name, required parameters, return shape, and error format. Record real agent sessions that exercise common and edge-case calls, then replay them in CI and compare expected tool selection and arguments. Add an evaluation that asks the agent to pick a tool for ten user intents and flags wrong or missed selections. Document the owner and escalation path before sharing the server.

## Gotchas

- Replay fixtures age as APIs change; refresh them and fail loudly when a fixture endpoint disappears.
- Tool-selection errors do not appear in schema tests; add intent-level selection cases.
- Token passthrough lets a client token reach downstream APIs and breaks audience isolation.

## When NOT to Apply

- A private prototype with one user and no sensitive downstream access; add these checks before it becomes shared infrastructure.

## Verification

Run the replay and selection suites in CI on every description or schema change. Track the pass rate and inspect failed cases for wrong tool choices. Check server logs to confirm no client token is forwarded downstream.
Source: https://leaddev.com/ai/what-mcp-servers-taught-me-about-ai-platform-engineering
