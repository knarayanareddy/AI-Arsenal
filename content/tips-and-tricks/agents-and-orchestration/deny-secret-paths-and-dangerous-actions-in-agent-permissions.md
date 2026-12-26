---
id: deny-secret-paths-and-dangerous-actions-in-agent-permissions
title: Deny Secret Paths and Dangerous Actions in Agent Permissions
category: security-best-practices
tags:
  - agents
  - security
  - mcp
  - tool-use
difficulty: intermediate
impact: high
time_to_implement: 1 hour
phase: agents-and-orchestration
effort: hours
estimated_time: ~1 hour
reversible: true
verification_status: community-reported
verified_by: null
applies_to:
  - coding-agents
  - personal-agents
  - mcp-servers
gotchas:
  - A path deny rule is bypassed if the agent has a shell tool that can run outside the sandboxed filesystem view
  - A helper that reads the secret must not print it to stdout or logs where the agent can read it
  - A read-only token still exposes any data the token can read, so scope it to the task and store it server-side
source_url: https://builder.aws.com/content/3Nq5bHYuE0aj9QQSI9xdmVKE6oE/keep-mcp-tokens-out-of-your-ai-agents-config
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
enrichment_status: reviewed
enrichment_notes: |-
  Reviewed 2026-12-25 against the linked third-party source; guidance and gotchas checked against its text. No independent reproduction.

  Promoted draft→reviewed on 2026-12-26 by scripts/promote-drafts.js. Batch report: docs/reports/draft-promotion-2026-12-26.md
---

## What & Why

A token in an agent's config or environment is a token the agent can read, quote, or forward. AWS Builder's December 2026 walkthrough of keeping MCP tokens out of agent configs reached four practical rules: a secret in a config is a secret everywhere, scope the token rather than only the tool, deny rules beat good intentions, and a helper outside the agent should inject the credential.

## Before / After

**Before:** The agent's environment contains a personal access token with write access to notes and reminders. Its system prompt says "never read the secrets folder."

**After:** A small helper fetches a read-only token from a store and attaches it only to the tool call. Agent permissions allow read-only tools, ask for writes, forbid delete and move, and deny the secrets folder. A deliberate request to read that folder is refused.

## Implementation

Move credentials out of the config the agent reads. Use a helper or gateway to inject a short-lived, least-privilege token per call. Write explicit deny rules for paths, tools, and actions, and use per-tool credentials rather than one account-wide key. Test the deny rules with a request the agent should not be able to satisfy.

## Gotchas

- Filesystem deny rules can be bypassed by unsandboxed shell access; enforce them inside the sandbox or tool gateway.
- A helper that logs requests can leak the token; redact its output.
- A read-only token still exposes everything it can read; scope it to the specific resource.

## When NOT to Apply

- A throwaway local sandbox with fake credentials and no reachable production data.
- A platform with no permission model at all; move the action behind a server-side policy layer first.

## Verification

Ask the agent to read the denied secret path and confirm a refusal. Inspect the permission file and token scopes. Rotate the upstream secret and confirm the helper picks up the new value without editing the agent config. Review tool-call logs for token material.
Source: https://builder.aws.com/content/3Nq5bHYuE0aj9QQSI9xdmVKE6oE/keep-mcp-tokens-out-of-your-ai-agents-config
