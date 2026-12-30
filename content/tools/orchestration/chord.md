---
id: chord
name: Chord
type: tool
job:
  - orchestration
description: "Desktop workspace where small teams co-write plans, run coding agents in parallel git-worktree lanes, and review diffs beside the spec"
url: "https://chord.xerus.ai/"
cost_model: freemium
pricing_detail: "Free for up to 5 seats; Pro paid per seat/month at launch (price not yet listed) up to 50 seats; Custom above 50; each agent provider bills model use."
tags:
  - agents
  - orchestration
  - code-gen
  - local
maturity: beta
stack:
  - polyglot
free_tier: true
free_tier_limits: "Free for up to 5 seats with every feature and no card; Pro price is not yet listed; agent providers bill model use on the team's own accounts and keys."
self_hostable: false
open_source: false
source_url: "https://chord.xerus.ai/"
docs_url: "https://chord.xerus.ai/docs"
github_url: null
alternatives:
  - omnigent-tool
  - rowboat
  - openagents
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Strong collaborative workflow around plans, worktree lanes and PR review; the product launched on 2026-12-28 with Pro pricing still unlisted and no independent track record."
status: active
phase: orchestration
audience:
  - prototype
  - production
best_when:
  - "A small team coordinates several coding agents on shared work and wants plans, worktree lanes, live presence and PR review in one desktop app."
  - "You already use Claude Code, Codex or other agent CLIs and want to bring teammates into the plan and review loop without moving code to a cloud IDE."
avoid_when:
  - "You are a solo developer who does not need team presence, shared documents or invitations; a lighter local agent session is enough."
  - "You need a published Pro price, a browser-only workspace, open-source code or central hosted execution of your repositories."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: chord.xerus.ai, /docs, HN 51081274 (Show HN, 2026-12-28, 16 points). Site lists Free up to 5 seats; Pro priced at launch per seat; Custom above 50. No install or run."
corresponding_project_entry: null
buzz_sources:
  - source: hackernews
    url: "https://news.ycombinator.com/item?id=51081274"
    date: "2026-12-28"
    description: "Show HN launch for Chord on 2026-12-28; 16 points at fetch time."
---

## Overview

Chord is a desktop workspace for teams that run coding agents on shared work. A work item ties a git branch to agent sessions, plan documents, linked tickets and a pull request. Teammates and agents write the plan together, each agent gets a lane with its own git worktree and branch, and the diff, checks and pull request sit beside the plan that produced them.

The product launched with a Show HN post on 2026-12-28. It supports macOS on Apple silicon, Windows x64 and Linux x64, and requires a sign-in so teammates can find shared work. Repositories, worktrees and agent runtimes stay on each person's machine.

## Why It's in the Arsenal

Parallel coding agents create two problems: collisions between agents and coordination between people. Chord addresses both with worktree lanes for isolation and a shared work item for planning, comments, live presence and review. That makes it closer to a multiplayer development environment than to a single-user agent manager.

It is also a useful example of local-first team architecture: code and agent sessions stay local, while the service syncs the git state, diffs, lanes and session metadata needed for teammates to follow along.

## Key Features

- Work items connect a branch, agent sessions, plan documents, tickets and pull request in one place.
- Plans and docs support live co-editing with cursors for people and agents, versions and comments.
- Each agent works in a lane with its own worktree and branch; lanes can run their own app copy on separate ports or queue through Solo mode.
- Six agents run as native chat (Codex, Claude Code, Qwen Code, OpenCode, GitHub Copilot and Goose); other supported agents run their CLI in a terminal lane.
- Permission requests and agent-driving controls let a teammate answer an agent or steer it from their own Chord.
- Documents that list their source files are marked out of date when those files change, with options to ask the agent to update or mark reviewed.
- MCP servers and skills are written into each agent's own config; GitHub, Linear and Jira integrations link tickets and pull requests.

## Architecture / How It Works

Chord is a desktop client that runs the agent CLIs installed on the local machine. A work item is backed by a Git branch; each lane is a separate worktree created in a configured folder, and Chord copies selected ignored files such as `.env*` into new lanes. Run scripts live in `.chord.json` in the main checkout. Per-lane mode starts each lane on its own port block and sets `CHORD_PORT`; Solo mode runs one lane in the repository folder for stacks with fixed ports or Docker Compose.

Team sync shares git state, diffs, lanes and session state so teammates can follow or steer work; the Files panel remains local, and credentials stay in the operating system's secure storage. Sign-in uses WorkOS AuthKit. Team Pulse summaries are generated with the team's own OpenRouter key, and anonymous telemetry can be switched off. Chord writes MCP server definitions into each agent's own config file in that agent's format.

## Getting Started

Download the installer for macOS on Apple silicon, Windows x64 or Linux x64. Install at least one coding-agent CLI such as Claude Code or Codex, or let Chord install a supported agent from Settings. Open the app, choose Sign in, finish the browser sign-in through WorkOS AuthKit, name the workspace, connect GitHub and add a local git repository. Invite teammates by email if needed.

Create a work item, write the plan with the team and agent, then add a lane and choose an agent. Configure setup, run and test scripts in repository settings so each lane can start the app and run checks. Review the diff, open or follow the pull request, and merge from Chord when checks and reviews pass.

## Use Cases

1. **Team feature planning**: a small team co-writes a plan with an agent, comments on specific lines and splits the implementation into lanes.
2. **Parallel agent implementation**: different agents work on separate branches in isolated worktrees while the developer answers permission requests and compares diffs.
3. **Docs that track code**: a plan or API note lists its source files and is flagged out of date when an agent changes them.
4. **Ticket-to-PR workflow**: a Linear, Jira or GitHub issue becomes a work item whose branch, agent lane, checks and pull request stay linked.

## Strengths

- The work item combines plan, lanes, sessions, documents and PR review, which reduces the tab switching of a multi-agent workflow.
- Worktree isolation and per-lane ports let several agents build and run the app at once without overwriting each other.
- Sharing plans and allowing teammates to steer an agent makes the agent work reviewable while it runs, not only after a pull request.
- Code, worktrees and session history stay local, with credentials in the OS keychain and a clear split between local and synced data.

## Limitations / When NOT to Use

- Chord launched on 2026-12-28 with a Show HN post; it has no independent long-term production track record.
- Pro pricing is described only as "priced per seat per month at launch" and is not listed yet, so budget planning beyond the five-seat Free plan is uncertain.
- It is a desktop app requiring local repositories and a sign-in; browser-only users and teams that keep code off developer machines are not served.
- Only six agents run as native chat; the rest run as CLI terminals inside Chord, and features vary by agent.
- Agent providers bill model use directly on each user's accounts and keys, and team sync shares git state, diffs, lanes and session metadata with teammates.
- Team Pulse summaries require the team's own OpenRouter API key; without it that feature is unavailable.

## Integration Patterns

Use a work item per feature or bug and write the plan before starting any agent. Give each agent a separate lane and tell it which files and checks it owns; require a test run and review before opening or merging the pull request. Put setup, run, test and teardown scripts in `.chord.json` so every teammate gets the same lane behaviour, and use Solo mode for stacks that cannot run on dynamic ports.

Connect issue trackers to the work item so the plan and PR keep ticket context. For MCP servers, add them once in Chord and sync only to the agents that need them. Treat synced documents and Team Pulse as team-visible content, and keep secrets in environment files that are excluded from sync except for the explicit copy list.

## Resources

- [Chord](https://chord.xerus.ai/)
- [Documentation](https://chord.xerus.ai/docs)
- [Show HN thread, 2026-12-28](https://news.ycombinator.com/item?id=51081274)
- [Hacker News launch discussion](https://news.ycombinator.com/item?id=51081274)

## Buzz & Reception

Chord introduced the product with a Show HN post on 2026-12-28 that had 16 points at fetch time. The docs and site describe lanes, worktrees, shared plans, MCP config management and the seat-based plans; Pro pricing is marked as coming at launch. No independent review or hands-on test was found, so this entry records the launch and product documentation rather than production evidence.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
