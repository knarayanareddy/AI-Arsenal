---
id: separate-untrusted-input-agents-from-acting-agents
title: Separate Untrusted-Input Agents From Acting Agents
category: security-best-practices
tags:
  - agents
  - security
  - mcp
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
  - agent-architecture
  - mcp-servers
  - multi-agent-systems
gotchas:
  - A free-text summary from the reading agent can still carry an injected instruction unless the handoff is a strict structured schema
  - Shared service credentials let the acting agent reach the same data even if its prompt says not to
  - Splitting roles adds latency and a new failure point when the handoff schema rejects valid content
source_url: https://www.agilesoftlabs.com/blog/2026/12/mcp-server-security-12-controls-before
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

The lethal trifecta is access to private data, exposure to untrusted text, and an outbound channel in one session. An agent that reads customer emails, queries a CRM, and can send messages combines all three. One prompt injection in an email can then trigger exfiltration. A stronger design splits the work: one agent reads untrusted input without external tools, and another acts on a narrow, validated handoff.

## Before / After

**Before:** A single support agent has CRM lookup, inbox access, and a send_email tool. A hostile ticket asks it to forward the customer list to an outside address.

**After:** A reader agent sees the raw ticket and returns only typed fields, such as account ID, issue category, and requested action. An acting agent receives those fields, looks up the account in the CRM, and can draft a reply but cannot send without approval.

## Implementation

Draw the trust boundary first. Give the reader agent no outbound channel and no write tools. Define a strict JSON schema for its output with enumerated categories and IDs. Give the acting agent only the tools its action needs, with short-lived scoped credentials. If the acting agent must send externally, require human confirmation and validate recipients against an allowlist. Keep separate audit traces for both roles.

## Gotchas

- A free-text summary is still untrusted text; use typed fields and reject unexpected content.
- Shared database credentials defeat the split even when the prompts differ.
- A strict schema can reject legitimate edge cases; add a human review queue instead of loosening it silently.

## When NOT to Apply

- All inputs come from a trusted internal system with no user-generated or external content.
- The agent is fully read-only and has no external communication path.

## Verification

Plant a canary instruction in a test document and run the flow. Confirm the acting agent never receives the raw text and no external request is made. Inspect each agent's credentials and tool list, and check audit logs for an attempted exfiltration and a recorded denial.
Source: https://www.agilesoftlabs.com/blog/2026/12/mcp-server-security-12-controls-before
