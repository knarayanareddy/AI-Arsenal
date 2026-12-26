---
id: use-stateless-mcp-endpoints
title: Use Stateless MCP Endpoints Where the Spec Allows It
category: agent-reliability
tags:
  - mcp
  - agents
  - serverless
  - docker
difficulty: intermediate
impact: medium
time_to_implement: 4 hours
phase: inference-and-serving
effort: hours
estimated_time: ~4 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - mcp-servers
  - deployment
gotchas:
  - Some tools need server-side session state, long-running tasks, or resumable streams that a stateless request flow cannot provide
  - Client support for newer MCP transport details varies, so test the clients your users run
  - A read-only SQL tool still needs a read-only database role and server-side limits; an instruction cannot make a write-capable connection safe
source_url: https://simonwillison.net/2026/Jul/31/stateless-mcp/
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Older MCP servers often keep a session open per client, which adds state and lifecycle management to deployment. Simon Willison's July 2026 note on stateless MCP describes how the newer specification made a Datasette plugin practical: a /-/mcp endpoint with three tools that answer independent calls without a persistent session. Stateless endpoints fit normal HTTP scaling, auth, and rate limiting.

## Before / After

**Before:** A server maintains per-client sessions and sessions must survive restarts or be recovered, while a simple database lookup waits behind session setup.

**After:** The server exposes a stateless endpoint for independent tools such as list_databases, get_database_schema, and execute_sql. Requests are authenticated and rate-limited like normal HTTP calls, and replicas scale horizontally.

## Implementation

Choose tools that do not depend on prior calls and expose them over the stateless transport. Keep request authentication and authorization per call. For SQL or other sensitive tools, connect with a read-only role and enforce row and statement limits at the database. Put a gateway or normal web middleware in front for auth, logging, and rate limits.

## Gotchas

- A tool that needs a multi-step session or resumable task may need the stateful transport.
- Read-only behavior enforced by prompt text is not a control; use a read-only database role.
- Stateless does not remove the need for tool-call audit logs and per-call authorization.

## When NOT to Apply

- The server depends on long-lived state, subscriptions, or resumable streams.
- Clients in use do not support the required transport or authentication flow.

## Verification

Call the endpoint from a cold client with no session initialization and confirm the result. Run a horizontal scaling test across replicas. Try a write statement through a read-only tool and confirm rejection. Inspect auth and rate-limit logs.
Source: https://simonwillison.net/2026/Jul/31/stateless-mcp/
