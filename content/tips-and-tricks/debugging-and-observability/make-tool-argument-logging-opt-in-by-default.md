---
id: make-tool-argument-logging-opt-in-by-default
title: Make Tool-Argument and Content Logging Opt-In by Default
category: security-best-practices
tags:
  - security
  - observability
  - tracing
  - monitoring
difficulty: intermediate
impact: medium
time_to_implement: 2 hours
phase: debugging-and-observability
effort: hours
estimated_time: ~2 hours
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - agent-observability
  - privacy-governance
gotchas:
  - With argument logging off, debugging a wrong-argument tool call needs another way to inspect inputs without exposing them broadly
  - Redaction rules can miss secrets in nested JSON, file contents, or free text
  - A default truncation limit can remove the evidence you need for a failure; record the original size and a reference to the full payload
source_url: https://code.claude.com/docs/en/monitoring-usage
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

Tool calls often carry file contents, shell commands, customer records, and credentials. Logging them by default turns the observability store into a second copy of sensitive data. Claude Code's monitoring documentation keeps tool-detail and tool-content logging disabled by default and gates prompt text behind separate flags, while still emitting basic events and span attributes such as tool names. The same design applies to any agent stack.

## Before / After

**Before:** Every environment exports full tool arguments and outputs to the trace backend. A support script dumps a customer record, and the trace store now holds personal data with broad access.

**After:** Production traces record tool name, call ID, duration, status, and output size by default. Arguments and content are enabled only in a restricted environment with redaction and a size cap, and logs link to a protected payload store when needed.

## Implementation

Split telemetry into metadata events and content events. Emit metadata for every environment. Put content fields behind an explicit flag that is off by default in production, on only for local synthetic data or a restricted staging project. Redact known secret and PII patterns, cap recorded size, and record the original byte count. Restrict backend access and set retention for content logs shorter than metadata.

## Gotchas

- Without arguments, some failures are hard to reproduce; keep a secure path to fetch a single payload on demand.
- Pattern redaction misses structured secrets; combine with an allowlist of fields to record.
- Truncation can hide the failing part of a long output; log size and a pointer to the full object.

## When NOT to Apply

- A local development environment with synthetic data and no real secrets.
- A compliance regime that forbids storing any tool content; keep metadata and use point-in-time inspection instead.

## Verification

Search a sample of production traces for known test secrets and email patterns; expect none. Enable the content flag in staging and confirm redaction and size limits work. Check access logs and retention settings for the content store.
Source: https://code.claude.com/docs/en/monitoring-usage
