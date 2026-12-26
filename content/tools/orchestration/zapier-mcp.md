---
id: zapier-mcp
name: Zapier MCP
type: tool
job:
  - orchestration
description: Connects AI agents to 10,000+ apps through Zapier with managed OAuth and task-based billing
url: https://zapier.com/mcp
cost_model: freemium
pricing_detail: Workflow building is free; MCP tool calls consume tasks from your Zapier plan, so production volume needs a plan with enough task allowance.
tags:
  - mcp
  - tool-use
  - agents
  - security
maturity: production
stack:
  - polyglot
free_tier: true
free_tier_limits: Building workflows from Zapier MCP is free; each MCP tool call consumes one task from your Zapier plan allowance.
self_hostable: false
open_source: false
source_url: null
docs_url: null
github_url: null
alternatives:
  - composio
  - pipedream-connect
  - arcade-ai
integrates_with:
  - claude-code
  - openai-agents-python
  - cursor
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: Quick route to broad SaaS actions for existing Zapier users; task billing and opaque action behavior limit fine-grained engineering control.
status: active
phase: orchestration
audience:
  - prototype
  - production
best_when:
  - Your team already pays for Zapier and wants agents in Claude, ChatGPT, Codex or Cursor to trigger existing app actions with managed OAuth.
  - You need broad app coverage quickly and can tolerate task-based billing and Zapier-managed execution.
avoid_when:
  - You need custom tool schemas, per-action authorization or deterministic code-level control, because Zapier MCP abstracts actions behind its workflow platform.
  - High-volume tool calls would burn Zapier tasks faster than a direct API integration, so compare task cost with engineering cost.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against zapier.com/mcp/pricing and independent hands-on review by AI Alleyway (https://aialleyway.com/zapier-mcp, 2026-11-05). 10,000+ apps; 90,000+ triggers/actions; managed OAuth; task billing; free-call promotion ends 2027-01-05. No hands-on connection.

  Promoted to reviewed on 2026-12-26; batch report: docs/reports/draft-promotion-2026-12-26-projects-tools.md
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Zapier MCP exposes Zapier's app integrations to AI agents through the Model Context Protocol. A user connects Zapier and selects actions from more than 10,000 apps, then an agent discovers and runs those actions from a supported chat or coding interface. Zapier manages credentials and keeps OAuth tokens out of the model context.

## Why It's in the Arsenal

Zapier already bridges thousands of SaaS APIs. Exposing those actions over MCP lets an agent perform real work in existing business apps without a team building individual connectors or hosting an OAuth service.

## Key Features

- Access to 10,000+ apps and 90,000+ triggers and actions through MCP.
- Managed OAuth and credential storage outside the model.
- Works with Claude, ChatGPT, Claude Code, Codex, Cursor and other MCP clients.
- Agents can discover appropriate actions, ask for missing details and build workflows.
- MCP calls consume tasks from a Zapier plan rather than a separate per-token charge.

## Architecture / How It Works

The agent connects to Zapier's MCP server with a scoped token. When it calls a tool, Zapier maps the requested action to an app integration inside its workflow engine, executes the authenticated request and returns the result. Permissions and available apps are configured in the Zapier MCP interface. The model sees tool descriptions and results, not the raw OAuth tokens, while Zapier performs the external action.

## Getting Started

Open Zapier MCP and add the connector to a supported agent such as Claude, ChatGPT, Codex or Cursor. Choose the apps and actions to expose, connect accounts and confirm the granted scopes. Test with a low-risk read action before enabling write actions. Check your Zapier plan's task allowance because each tool call consumes a task.

## Use Cases

- Letting a sales agent look up a contact and add a follow-up task in an existing CRM.
- Connecting a coding agent to issue trackers or chat apps without writing a custom MCP server.
- Giving a business team an agent that can reconcile data across several SaaS apps through actions they already use in Zaps.

## Strengths

- Large app catalog (Zapier reports 10,000+ apps and 90,000+ triggers and actions) without building custom connectors.
- OAuth setup and token custody are handled by Zapier.
- Familiar to operations teams that already maintain Zaps.
- Works with many agent interfaces through one MCP connection.

## Limitations / When NOT to Use

MCP actions run through Zapier's platform, so latency, retries and error messages are controlled by Zapier rather than your code. Each tool call consumes a task, which makes high-frequency polling or agent loops expensive. The model chooses from descriptions of actions, and broad app catalogs increase the chance of wrong-tool selection unless you expose a narrow set. Custom APIs, complex transformations and strict per-action policy controls may need a workflow platform or direct integration layer instead. Zapier is a hosted service with no self-hosted deployment.

## Integration Patterns

- Expose only the few apps and actions a role needs, rather than the full catalog, to reduce wrong action selection.
- Keep write actions behind human confirmation or a read-before-write pattern.
- Pair Zapier MCP with a dedicated agent gateway when you need centralized logging across multiple tool providers.
- Track task usage per agent or team so a runaway loop is visible before the monthly bill.

## Resources

- [Zapier MCP](https://zapier.com/mcp)
- [Zapier pricing](https://zapier.com/pricing)
- [Zapier home](https://zapier.com)

## Buzz & Reception


AI Alleyway connected Zapier MCP to Claude Code on 2026-11-05 and ran five test sessions, measuring task usage and onboarding friction. Zapier's MCP page and pricing remain the official source; no hands-on connection was run for this entry.

