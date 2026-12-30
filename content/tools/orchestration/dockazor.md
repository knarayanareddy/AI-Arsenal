---
id: dockazor
name: Dockazor
type: tool
job:
  - orchestration
description: "macOS app that runs coding-agent CLIs in parallel, each in its own git worktree, with review, conflict checks and merge controls"
url: "https://www.dockazor.com/"
cost_model: freemium
pricing_detail: "Free for study, hobby work and projects earning under $10,000 in 12 months; Pro $99/person/year; Enterprise $299/person/year; 14-day Pro trial; model subscriptions excluded."
tags:
  - agents
  - orchestration
  - code-gen
  - local
maturity: beta
stack:
  - swift
free_tier: true
free_tier_limits: "Free for personal use, study, hobbies and any project, business, non-profit or open-source project receiving under $10,000 in a 12-month period; every Pro feature is included for the first 14 days."
self_hostable: false
open_source: false
source_url: "https://www.dockazor.com/pricing/"
docs_url: "https://www.dockazor.com/docs/"
github_url: null
alternatives:
  - omnigent-tool
  - open-swe
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: "Native Mac workflow with worktrees, devcontainers and cross-agent review; closed source, Apple-silicon-only today, and priced for work that earns above the free threshold."
status: active
phase: orchestration
audience:
  - prototype
  - production
best_when:
  - "A Mac developer runs several coding-agent CLIs in parallel and wants each change isolated in a git worktree with diff review and conflict detection."
  - "You want a lead agent to coordinate cross-repository work while a devcontainer or SSH server keeps agents away from the rest of the Mac."
avoid_when:
  - "You use Windows, Linux or an Intel Mac; Dockazor requires Apple silicon and macOS 14.4 or later, with other platforms planned for 2027."
  - "You need open-source code or a hosted team control plane; Dockazor is a closed-source local app with no account or central server."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: dockazor.com, /docs/, /pricing/, /changelog/; HN 50936654 (Show HN, 2026-12-17, 14 points). Site schema dateModified 2026-12-17, version 2.0.0-rc.1. No install or run."
corresponding_project_entry: null
buzz_sources:
  - source: hackernews
    url: "https://news.ycombinator.com/item?id=50936654"
    date: "2026-12-17"
    description: "Show HN launch for Dockazor on 2026-12-17; 14 points at fetch time."
---

## Overview

Dockazor is a macOS desktop application that runs coding-agent command-line tools in parallel. Each change gets a brief, a git branch and a worktree, and an agent session runs in that checkout while the project's main folder stays untouched. A sidebar collects the sessions, a diff view shows every file touched, and conflicts between worktrees are marked before either change is merged.

The product appeared on Hacker News on 2026-12-17. Its site describes a lead agent that plans work across repositories, per-project devcontainers, optional SSH servers and a merge flow that runs git locally against GitHub, GitLab, Gitea, Forgejo or any plain remote.

## Why It's in the Arsenal

Most coding-agent tools optimise one session. Dockazor addresses the coordination problem that appears when a developer runs Claude Code, Codex, OpenCode, Grok Build and Antigravity on several changes at once: where each agent works, how to see which one needs attention, how to stop two worktrees from conflicting, and how to review before merging.

It is a Mac-native entry in the orchestration folder, alongside terminal and web workspaces such as Omnigent and Open-SWE. Its local-only design and usage-based free threshold make it distinct from team platforms that require an account.

## Key Features

- One worktree and branch per change, with a setup command run automatically and the agent started in chat or a terminal.
- Dockazor runs each agent's own CLI with the user's existing sign-in, models and settings for Claude Code, Codex, OpenCode, Grok Build and Antigravity.
- A lead agent can orchestrate work across repositories while each repository's agent builds its part in its own worktree.
- Diff review, inline comments, a second review agent, test runs and conflict detection sit beside the session.
- Optional devcontainer per project on Docker Desktop or OrbStack limits agent access to the project and its worktrees.
- SSH servers let agents keep working on a Linux server or another Mac while the laptop sleeps.
- Git operations are plain git: any remote works or none, and a merge is attributed to the person with the agent as co-author.

## Architecture / How It Works

Dockazor is a local Mac app, not a hosted service. When a change starts, it creates a branch and worktree from the chosen base, runs the project's setup command, and launches the selected agent CLI in that directory. The app tracks sessions, terminals, previews and diffs per worktree. Because each agent is the vendor's own CLI, model authentication and context stay with that CLI rather than passing through Dockazor's servers.

For stronger isolation, a project can run inside a devcontainer configured by the user or generated by Dockazor; the container reaches the project and its worktrees while the rest of the Mac stays outside. Remote projects run their agents over SSH. Merge and conflict operations use local git against any remote, and sessions that support resume can pick up their conversation after the app quits or the Mac sleeps. The site says there is no sign-up, no telemetry, and only update checks contact the vendor, which can be turned off.

## Getting Started

Dockazor requires an Apple-silicon Mac on macOS 14.4 or later and Git 2.45 or later. Install it with Homebrew:

```bash
brew install --cask dockazor/tap/dockazor
```

Sign in to at least one supported coding-agent CLI outside Dockazor, add a repository, and create a new worktree from a short brief. Run the change, review the diff and checks, then merge on the Mac. Windows and Linux are listed as coming in Q1 2027; an Intel Mac is not supported today.

## Use Cases

1. **Overnight batch of small fixes**: a maintainer queues five independent bug fixes, assigns one coding tool to each branch, and merges only the changes whose checks and review pass.
2. **Handling a broad refactor**: a lead session breaks a migration into repository-specific briefs, then collects the resulting branches for one coordinated review.
3. **Testing risky setup commands**: an agent installs packages and runs a development server inside a project container while other folders on the host stay unavailable.
4. **Long build on a spare machine**: work continues on a remote Linux box after the laptop disconnects; the reviewer picks up the diff and merge controls on return.

## Strengths

- Worktrees, branches and conflict checks give parallel agents a clear filesystem and git boundary without custom scripts.
- The app uses each vendor's CLI and sign-in, so it does not require a separate model subscription or API key vault.
- Devcontainers and SSH hosts add isolation and remote execution without changing the underlying review workflow.
- Local git support avoids tying the workflow to one code host, and plain branches remain usable if the app is removed.

## Limitations / When NOT to Use

- Dockazor is macOS on Apple silicon only; Windows and Linux are planned for Q1 2027, and an Intel Mac cannot run it now.
- The app is closed source, so security review of the client itself is not possible beyond the vendor's statements about local data and update checks.
- Personal and study use is free, but a business, employer project, funded startup or non-profit must pay once it receives more than $10,000 in a 12-month period; Pro is $99 per person per year and Enterprise $299.
- Model subscriptions are not included, and each agent CLI still bills its own provider.
- The current product is at 2.0.0-rc.1 per the site schema. It is young, and no independent long-term production report was found.

## Integration Patterns

Use Dockazor as the local control surface for several coding-agent CLIs, with one worktree per independent change and a devcontainer for any project where an agent needs to install packages or run untrusted commands. Keep repositories on plain git and let Dockazor run the merge after review. Where a change must continue while the Mac is asleep, add an SSH server and run the agent there, then review from the laptop.

Review the worktree diff and conflict markers before merging, and use a second agent for review only when its model and permissions differ from the implementing agent. For teams, keep agent accounts separate from personal accounts in the supported work and personal profile setup, and review the pricing threshold before using Dockazor on client or company projects.

## Resources

- [Dockazor](https://www.dockazor.com/)
- [Documentation](https://www.dockazor.com/docs/)
- [Pricing](https://www.dockazor.com/pricing/)
- [Changelog](https://www.dockazor.com/changelog/)
- [Show HN thread, 2026-12-17](https://news.ycombinator.com/item?id=50936654)

## Buzz & Reception

Dockazor launched with a Show HN post on 2026-12-17 that had 14 points at fetch time. The site lists version 2.0.0-rc.1 and a modification date of 2026-12-17, and the pricing page publishes the free threshold and paid prices. No independent hands-on review or production report was found; this entry uses the product site, docs, pricing page and launch thread.

---
*Last reviewed: 2026-12-28 by @repo-maintainer*
