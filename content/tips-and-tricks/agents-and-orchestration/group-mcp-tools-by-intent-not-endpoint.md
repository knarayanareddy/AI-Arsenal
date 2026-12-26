---
id: group-mcp-tools-by-intent-not-endpoint
title: Group MCP Tools by Intent, Not API Endpoints
category: agent-reliability
tags:
  - mcp
  - agents
  - orchestration
  - tool-use
difficulty: advanced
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
  - agent-tooling
gotchas:
  - A broad intent tool hides edge cases that callers could handle by composing lower-level endpoints
  - One coarse call makes partial failure harder to retry because several side effects now happen inside a single request
  - A thin code-execution tool needs a sandbox, strict quotas, and no broad production credentials
source_url: https://claude.com/resources/articles/building-agents-that-reach-production-systems-with-mcp
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

A one-to-one MCP mirror of every REST endpoint forces the model to stitch primitives together and multiplies the chance of an incorrect argument. Anthropic's MCP guidance reports that fewer, well-described tools outperform exhaustive API mirrors. A single intent-level tool can replace several primitive calls that usually happen together.

## Before / After

**Before:** An issue tracker exposes get_thread, parse_messages, create_issue, and link_attachment. The agent makes four calls to file one bug report and can fail between steps.

**After:** The server exposes create_issue_from_thread, which validates the thread ID, extracts the subject, creates the issue, and links it in one call. Low-level operations remain available only for callers that need them.

## Implementation

List the tasks users actually ask the agent to complete and build tools around those tasks. Keep inputs explicit and validated, and return structured IDs plus a short outcome. For very large surfaces, such as a cloud API with thousands of operations, expose a small search tool plus a sandboxed code-execution tool instead of hundreds of definitions. Cloudflare's MCP server is cited as covering roughly 2,500 endpoints with two tools in about 1,000 tokens.

## Gotchas

- Intent grouping can hide rare operations; keep a documented escape hatch.
- Coarse tools need clear error responses that tell the agent which input failed.
- A code-execution tool expands the attack surface unless it runs in a sandbox with limited network access.

## When NOT to Apply

- The API has only a handful of endpoints and callers need exact low-level control.
- An orchestration layer already composes the primitives and exposes its own task-level tools.

## Verification

Record tool calls and tokens per completed task before and after regrouping. Replay 20 representative requests and compare success, latency, and failed-call rate. Review the tool descriptions with someone who has not seen the API docs.
Source: https://claude.com/resources/articles/building-agents-that-reach-production-systems-with-mcp
