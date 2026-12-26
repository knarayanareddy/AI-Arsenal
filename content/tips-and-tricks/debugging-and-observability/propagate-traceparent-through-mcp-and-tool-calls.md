---
id: propagate-traceparent-through-mcp-and-tool-calls
title: Propagate traceparent Through MCP and Tool Calls
category: debugging-llm-apps
tags:
  - tracing
  - mcp
  - observability
  - tool-use
difficulty: intermediate
impact: high
time_to_implement: 4 hours
phase: debugging-and-observability
effort: hours
estimated_time: ~4 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - mcp-servers
  - agent-observability
  - distributed-tracing
gotchas:
  - Do not accept inbound trace context blindly from untrusted callers; validate and start a new trace when the source is not trusted
  - Trace baggage can carry personal data across service boundaries, so limit it to routing fields
  - A missing span at the MCP server or downstream API breaks the tree even if the agent and gateway are instrumented
source_url: https://www.tigera.io/learn/guides/ai-agent-security/ai-agent-observability/
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

One user request can cross an agent loop, an MCP server, a downstream API, and a database. Without shared trace context, each service records its own disconnected log lines. Tigera's December 2026 observability guide recommends giving every hop in a request the same trace ID using the W3C traceparent header. That turns the chain into one trace tree.

## Before / After

**Before:** The agent logs one span in the app, the MCP server logs a separate request, and the CRM API logs a third. Debugging a failed update means matching timestamps by hand across three systems.

**After:** The agent starts a trace and injects traceparent into the MCP request. The MCP server creates child spans for each downstream call, and the API continues the same trace. One query shows the full path from user message to database write.

## Implementation

Use an OpenTelemetry-compatible SDK or set traceparent manually on outbound HTTP and queue messages. Create one span per tool call with tool name and call ID. Record retries as attempts under one logical operation span. Propagate context through MCP transport headers or request metadata where supported. Validate inbound trace headers at public edges and drop untrusted baggage.

## Gotchas

- Untrusted clients can send arbitrary trace headers; validate or restart the trace at public edges.
- PII placed in baggage travels to every service in the path.
- Sampling decisions made at one hop may drop a downstream span; align sampling rules.

## When NOT to Apply

- A single-process tool call with no network hop or queue; one local span is sufficient.
- The observability backend cannot store or join distributed traces; fix data storage first.

## Verification

Send one request through agent, MCP server, and a downstream test API. Confirm all spans share the same trace ID and form a parent-child tree. Break the header propagation on purpose and confirm a trace test fails.
Source: https://www.tigera.io/learn/guides/ai-agent-security/ai-agent-observability/
