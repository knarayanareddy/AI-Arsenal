---
id: multica
name: Multica
type: tool
job:
  - orchestration
  - monitoring
description: "Source-available workspace where a shared issue board, Docs, MCP and a daemon run the coding-agent CLIs your team already uses"
url: "https://multica.ai/"
cost_model: freemium
pricing_detail: "Free: 2 members, 200 autopilot runs and 100 app calls/month; Pro $15/member/month ($12 annual); Business $30 ($24 annual); Scale $375/month ($299 annual); Enterprise custom; self-host Community edition."
tags:
  - agents
  - orchestration
  - code-gen
  - mcp
  - self-hosted
maturity: production
stack:
  - go
free_tier: true
free_tier_limits: "Free: up to 2 members, unlimited agents, runtimes, squads and skills, unlimited issues and projects, 200 autopilot runs/month, 100 app calls/month, 1 GB storage and 30-day usage history."
self_hostable: true
open_source: false
source_url: "https://github.com/multica-ai/multica"
docs_url: "https://multica.ai/docs"
github_url: "https://github.com/multica-ai/multica"
alternatives:
  - open-swe
  - omnigent-tool
  - rowboat
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: "Mature workspace with 62k stars, real self-hosting and clear pricing; its source-available licence restricts hosted use and a November Cloud incident raises security-care needs."
status: active
phase: orchestration
audience:
  - prototype
  - production
best_when:
  - "A team wants one issue board and Docs surface where coding-agent CLIs already installed on developer machines claim work and report progress."
  - "You want a self-hosted or cloud workspace with squads, structured question cards and an MCP entry point for external assistants."
avoid_when:
  - "You plan to host Multica as a commercial service or remove its branding; the Multica licence requires a separate grant for those uses."
  - "Your procurement requires an OSI-approved open-source licence or a clean Cloud security history with no third-party credential exposure."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: multica.ai/pricing, /docs, /changelog, GitHub repo (Go, 62,101 stars, source-available), releases v0.15.0 (2026-12-11) and v0.17.3 (2026-12-24), Open Orchestrators catch-up (2026-12-25). No hands-on run."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Multica is a team workspace built around the coding-agent command-line tools a team already has installed. A local daemon connects those tools to a shared board of issues, projects, Docs and chat, so an issue can be assigned to an agent as readily as to a person. Squads group agents and people, autopilot rules start work from triggers, and the Multica MCP server lets Claude Code, Codex, Cursor or another MCP client read and write the same workspace.

The project has a fast release cadence: thirteen tagged releases landed between 2026-11-25 and 2026-12-24. The entry records the current pricing and the licence boundary because both affect whether a team should choose Cloud or run the Community edition itself.

## Why It's in the Arsenal

Coding agents usually run in a terminal or desktop app tied to one developer. Multica adds the coordination layer around them: who owns an issue, which agent runtime should run it, what blocks the next step, and where the decision was recorded. That puts it closer to a team issue tracker with agent execution than to a bare agent framework.

Its recent releases added workspace Docs, MCP access, structured question cards and run waterfalls. Those features matter when several agents work on one codebase and a human must answer a blocking question without losing the run.

## Key Features

- Issues, sprints and projects share a board with agent and human assignees, blockers, and automatic starts when dependencies finish.
- Squads let agents hand work to each other, with return-to-leader behaviour when a run hits a limit or fails.
- Workspace Docs support live co-editing with agents, comments, versions and links from issues.
- Multica MCP exposes issues, Docs and projects to external MCP clients over HTTP or stdio (`multica mcp`).
- Structured question cards pause an agent and collect options, notes or screenshots in the inbox.
- Autopilot runs and app calls are metered per plan; manual runs started by a person are not counted.
- Cloud plans run from Free through Scale; the Community edition is free for internal use and Enterprise adds SSO, audit logs and support.

## Architecture / How It Works

A daemon runs on the machine or server where the coding-agent CLIs are installed and authenticated. It registers that machine as a runtime and receives issue work from the Multica workspace. The workspace stores the board, Docs, squads, skills, workflow rules and run history; the agent process itself runs through the local CLI, which keeps the model subscription and credentials tied to the runtime owner.

MCP clients connect either through the browser-approved remote endpoint or over stdio with `multica mcp`. Workflow steps can route by explicit rules or by instructions, and agents can comment as `multica[bot]` with the triggering user as co-author. Recent versions expose run logs as a duration, cost and slowest-step waterfall. The hosted Cloud also had a credential incident in November 2026: an attacker used a legacy system and compromised internal credentials to access stored agent environment configurations for a subset of Cloud users. Multica reported that self-hosted deployments and local files were not affected, rotated credentials and encrypted stored agent credentials at rest.

## Getting Started

Start on the Free plan with a small team, connect one runtime, and assign a low-risk issue to an installed agent. Let the agent work through the board, then use an issue comment or a structured question card to test human handoff. Connect an MCP client from Settings if you want an external assistant to search issues or post comments.

For self-hosting, use the Community edition from the GitHub repository and plan the database, authentication and upgrade path before inviting a team. Treat the release notes and licence before pulling a new version; the Community edition excludes some Cloud Enterprise features.

## Use Cases

1. **Coding-agent triage**: a small team puts bugs and feature requests on one board and routes each to the appropriate agent runtime or developer.
2. **Parallel squad work**: a lead agent splits a task, squad members hand work to each other, and blockers return to the lead when a run fails.
3. **Human-in-the-loop approvals**: an agent pauses on a structured question card and resumes after a reviewer answers.
4. **External assistant access**: a developer uses Claude Code or Cursor over MCP to inspect issues, docs and project state without copying them into chat.

## Strengths

- The workspace meets agents where they already run: installed CLIs keep their own sign-in, models and local files.
- Squads, blockers, question cards and run waterfalls cover coordination and debugging, not just task dispatch.
- Self-hosting is a first-class plan, and the Community edition is free for internal organisational use.
- The hosted pricing page lists concrete member, run, call and storage limits for every tier, including flat Scale pricing.

## Limitations / When NOT to Use

- The repository is source-available under the Multica License, not an OSI open-source licence. It prohibits third-party hosted use even when free, commercial embedding without a licence, and removal of branding or attribution without a waiver; `server/ee/` and `packages/ee/` carry separate terms.
- The November 2026 Cloud incident exposed stored agent environment configurations for a subset of users through compromised internal credentials. Teams with strict security reviews should read the notice and decide whether self-hosting or key rotation is required.
- Each runtime still needs the relevant agent CLI, credentials and project checkout. Multica coordinates the work but does not remove the overhead of installing and authenticating those tools.
- Self-hosted Community users do not get every Cloud Enterprise feature, and upgrade migrations need a planned backup because the schema changes frequently.
- Metering counts autopilot runs and app calls, so heavy scheduled automation can cost more than the per-member price suggests.

## Integration Patterns

Run the Multica daemon next to the repositories and agent CLIs a team already trusts, and keep model keys on that runtime rather than storing them in issue text. Use issues for durable work items, Docs for plans and decisions, and structured question cards at approval gates. Expose the workspace through Multica MCP to assistants that need to read issues or post comments, with browser approval on the connection. For security-sensitive teams, start on the self-hosted Community edition, restrict who can create runtimes, and audit connected apps and squads before enabling autopilot.

## Resources

- [Multica](https://multica.ai/)
- [Pricing](https://multica.ai/pricing)
- [Documentation](https://multica.ai/docs)
- [Changelog](https://multica.ai/changelog)
- [GitHub repository](https://github.com/multica-ai/multica)
- [v0.17.3 release](https://github.com/multica-ai/multica/releases/tag/v0.17.3)
- [Open Orchestrators release catch-up, 2026-12-25](https://openorchestrators.org/news/multica-0-17-docs-mcp-question-cards-scale)

## Buzz & Reception

Open Orchestrators published a detailed catch-up on 2026-12-25 covering Multica 0.13 through 0.17, including the MCP server, Docs, question cards and Cloud pricing. The GitHub repository showed 61,735 stars in that report and 62,101 stars in the GitHub API response fetched on 2026-12-28. No independent runtime test was found; the entry uses the vendor's pricing, docs and changelog plus the public release notes and licence.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
