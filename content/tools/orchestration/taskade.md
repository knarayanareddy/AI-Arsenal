---
id: taskade
name: Taskade
type: tool
job:
  - orchestration
  - prototyping
description: "AI app builder and automation workspace whose hosted MCP server lets assistants create apps, agents and branching workflows"
url: "https://www.taskade.com/"
cost_model: freemium
pricing_detail: "Free: 3 apps, 1 agent, 2 members, 10 automation runs/month; Starter $6/month annual; Pro $10/month annual ($20 monthly); Business $25/month annual; Enterprise custom."
tags:
  - agents
  - orchestration
  - mcp
  - cloud
maturity: production
stack:
  - polyglot
free_tier: true
free_tier_limits: "Free: up to 3 live apps, 1 AI agent, 2 workspace members, 10 automation runs per month and 0 starting AI credits; extra credits can be earned through referrals, sharing and milestones."
self_hostable: false
open_source: false
source_url: "https://www.taskade.com/pricing"
docs_url: "https://www.taskade.com/docs"
github_url: null
alternatives:
  - n8n
  - flowise
  - activepieces
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: "Broad app, agent and automation builder with a free tier and hosted MCP; it is an all-in-one workspace rather than a narrow agent runtime, and most AI work is credit-metered."
status: active
phase: orchestration
audience:
  - prototype
  - production
best_when:
  - "A small team wants one workspace to build internal apps, AI agents and branching automations with a hosted MCP surface."
  - "You want an AI assistant to inspect app health, create automation branches or restore app versions from a chat client."
avoid_when:
  - "You need a narrow, code-first agent orchestration runtime with an open-source engine and no credit-based pricing."
  - "Your workload runs high-volume AI steps that would exceed the credit and automation-run limits, or you need self-hosting."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: taskade.com, /pricing, /docs, hosted MCP docs, changelog v6.329.0 (2026-12-08). Free tier limits verified; GitHub release note (2026-12-20) repeats the v6.329.0 changes. No hands-on run."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Taskade combines a project workspace, an AI app builder, agents and workflow automation in one hosted product. Taskade Genesis turns a prompt into a live app with projects for data, agents, automations and a generated interface; EVE is the assistant that builds those apps and workflows. A hosted MCP server lets an external AI tool inspect apps, create automations and manage versions from a chat client.

The window event is version 6.329.0, published on 2026-12-08. It added branching automations from AI tools, app health checks, backup links and version restore previews through the hosted MCP surface.

## Why It's in the Arsenal

Taskade is not a pure agent workflow engine. It is a collaboration workspace that has absorbed agents and generated apps, which makes it a useful example of how orchestration reaches non-engineering teams. An automation can start from a form or a webhook, branch on conditions, wait for approval, call an agent and update project data without leaving the workspace.

The MCP changes are the reason to add it now: an assistant can build and repair an automation or app through a chat client, while the workspace keeps the approval and publishing controls.

## Key Features

- Taskade Genesis apps, AI agents, automation flows and project views live in one workspace.
- Hosted MCP lets AI tools build automations with filters, branches, loops, waits and "Wait for approval" steps.
- Automation triggers include forms and webhooks; a webhook address can be shared without exposing the secret token.
- AI tools can list apps with live link, publish state and health, list app versions, restore a version after preview and approval, and request a short-lived backup link.
- Automations connect to 100+ apps; Vercel Connect and Google Antigravity can connect to a Taskade workspace.
- Free and paid plans meter AI work through credits; manual app visitors and non-AI automations do not consume credits.

## Architecture / How It Works

A workspace holds projects, docs and app data. An agent has instructions, model access and tools, and an automation is a trigger plus a sequence of steps that can call agents, app connections or generated app actions. Taskade Genesis compiles the app definition into a hosted app with its own pages, data projects, agents and automations.

The hosted MCP server sits in front of that workspace. When an AI tool asks to build an automation, the request is applied to an automation that is off by default until a person turns it on. Webhook creation returns the URL to the tool but keeps the secret in Taskade. Version restore and backup operations go through preview and approval steps, and a restore creates a new version so it can be undone. Credits pay for AI app builds, agent steps and AI automation steps; automation run allowances are separate from credits.

## Getting Started

Create a free workspace, build one small app or project, and test one agent task before connecting external tools. To use the hosted MCP from Claude or another MCP-capable assistant, follow the hosted MCP connection guide and connect the workspace. Start with a low-risk automation that stays off, ask the assistant to add one branch or approval step, then review the generated flow and enable it manually.

For teams, compare the Pro and Business plans against the number of members, automation runs and monthly AI credits you expect. The Free plan is an evaluation tier: three apps, one agent, two members and ten automation runs per month.

## Use Cases

1. **Internal app prototype**: a team turns a prompt into an app with a data project, an agent and a workflow, then shares it with a small group.
2. **Approval-gated automation**: an intake form triggers an agent that prepares a response and waits for human approval before sending or publishing.
3. **Assistant-driven repair**: a workspace owner asks an external AI tool to check which apps are healthy and restore a previous version after reviewing the preview.
4. **Cross-tool workflow**: an automation connects Taskade projects with services such as Slack, Google Workspace or Vercel Connect.

## Strengths

- The same workspace covers apps, data, agents and automations, which reduces the number of separate tools a small team needs to learn.
- Hosted MCP exposes practical maintenance actions such as app health checks, backup links and version restore with an approval preview.
- Automation branches and approval waits are created with the automation off until a person enables them, which limits accidental live changes.
- The Free tier is permanent and usable for a small prototype, and paid tiers publish starting prices and credit allowances.

## Limitations / When NOT to Use

- AI work is credit-metered, and the Free plan starts with zero AI credits; heavy app-building, agent or automation use requires a paid plan and can still need credit packs.
- The Free tier caps apps at three, agents at one, members at two and automation runs at ten per month, which is too small for a real team.
- Taskade is a broad collaborative workspace, not a focused code-first orchestration runtime; teams that need typed agents, self-hosting or repository-driven workflows will prefer a different tool in this folder.
- The platform is hosted and closed source, with no self-hosted deployment option on the pricing page.
- The 6.329.0 release note is a vendor changelog; no independent verification of the branching automation behaviour was found.

## Integration Patterns

Use Taskade as the front end for form- or webhook-driven workflows that involve a small team and a few connected apps. Keep an automation off while an assistant edits it, review branches and approval steps in the editor, then enable it only after testing a sample input. Store business logic in short, single-purpose agents and flows rather than one large automation, and use the hosted MCP for maintenance actions rather than for bulk data migration.

When an automation writes outside Taskade, keep credentials in Taskade's connections and use approval steps for actions that change customer records, publish apps or send messages. If cost is a concern, estimate credits per build and run before moving to a paid tier, and keep non-AI work out of AI steps.

## Resources

- [Taskade](https://www.taskade.com/)
- [Pricing](https://www.taskade.com/pricing)
- [Documentation](https://www.taskade.com/docs)
- [Hosted Taskade MCP documentation](https://www.taskade.com/docs/mcp/hosted-mcp)
- [v6.329.0 changelog, 2026-12-08](https://www.taskade.com/changelog/v6.329.0)

## Buzz & Reception

Taskade published v6.329.0 on 2026-12-08 and repeated the changes in a GitHub release note dated 2026-12-20. The entry uses the vendor's changelog, pricing page, documentation and hosted MCP guide. No independent review or hands-on test of the new branching MCP controls was found, and the vendor's badges and customer counts were not independently verified.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
