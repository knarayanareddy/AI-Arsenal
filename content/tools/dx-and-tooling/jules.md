---
id: jules
name: Jules
type: tool
job:
  - prototyping
description: "Google's asynchronous coding agent that clones a GitHub repo into a cloud VM, plans changes, and opens pull requests"
url: "https://jules.google/"
cost_model: freemium
pricing_detail: "Free: 15 tasks/day and 3 concurrent tasks; Pro tiers raise limits to 100 tasks/day and 15 concurrent, Ultra to 300/day and 60 concurrent."
tags:
  - code-gen
  - agents
  - tool-use
  - cloud
free_tier: true
free_tier_limits: "Free tier: 15 tasks per day and 3 concurrent tasks, powered by Gemini 2.5 Pro."
maturity: production
stack:
  - polyglot
self_hostable: false
open_source: false
source_url: null
docs_url: "https://jules.google/docs"
github_url: null
alternatives:
  - devin
  - openai-codex-cli
  - claude-code
  - augment-code
integrates_with: []
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Simple async GitHub workflow with a usable free daily task count; limited to GitHub and cloud execution, with higher model and concurrency access on paid tiers."
status: deprecated
phase: dx-and-tooling
audience:
  - prototype
  - production
best_when:
  - "You want asynchronous bug fixes, version bumps, test repairs, or small features handled from a GitHub issue or prompt."
  - "You want a free allowance of 15 coding tasks per day with three concurrent tasks to evaluate an agent workflow."
  - "You prefer reviewing a plan and diff before Jules publishes a branch or pull request."
avoid_when:
  - "You need GitLab, Bitbucket, or a self-hosted repository, because Jules works with GitHub repositories."
  - "You need local terminal access or offline operation, since tasks run in a Google Cloud VM rather than on your machine."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against jules.google/docs. Free 15 tasks/day, 3 concurrent; Pro 100/day, 15; Ultra 300/day, 60; GitHub Cloud VM workflow. Official changelog: read-only after 2026-11-11, wind-down 2026-12-31; status deprecated. Independent: The Verge (https://www.theverge.com/tech/1022729/google-is-sunsetting-its-ai-coding-agent-jules). No hands-on test."
corresponding_project_entry: null
---

## Overview

Jules is an asynchronous coding agent from Google Labs. A user selects a GitHub repository and branch, writes a prompt, or applies the `jules` label to an issue. Jules clones the repository into a cloud VM, proposes a plan, makes edits, shows a diff for approval, and can publish a branch and pull request. Google announced on 2026-10-29 that Jules will wind down on 2026-12-31; after 2026-11-11 it is read-only for new tasks.

## Why It's in the Arsenal

Jules is a clean reference for the issue-to-PR agent pattern: the task enters from GitHub, runs in an isolated cloud environment, and returns a reviewable diff. Its free tier was unusually concrete, 15 tasks per day and three concurrent tasks. Paid Jules tiers increased daily task and concurrency limits and unlocked newer Gemini models, but the product stayed GitHub-only and cloud-hosted. Google has announced the shutdown, so treat it as a pattern reference rather than a new deployment.

## Key Features

- GitHub repository and branch selection, with prompts started in the web UI or by adding the `jules` label to an issue.
- Cloud VM execution that fetches the repository, produces a plan, implements changes, and returns a diff for review.
- Plan approval and diff review before publishing a branch or opening a pull request.
- Free tier with 15 tasks per day and 3 concurrent tasks, powered by Gemini 2.5 Pro.
- Pro tier with 100 tasks per day, 15 concurrent tasks, and access to the latest models starting with Gemini 3 Pro.
- Ultra tier with 300 tasks per day and 60 concurrent tasks for larger parallel workloads.

## Architecture / How It Works

Jules connects to GitHub through its app integration and clones the selected branch into an ephemeral Google Cloud VM. A planning stage uses Gemini to break the request into file-level steps; the user can approve or adjust the plan before edits run. The agent modifies files in the VM, validates what it can in that environment, and presents a diff. On approval it pushes a branch and creates a pull request. Concurrency is enforced per tier, so parallel tasks consume the daily task allowance and concurrent-task slots; the page states that the Pro and Ultra tiers raise both limits and change model access.

## Getting Started

Sign in to Jules with a Google account, connect a GitHub repository, choose a branch, and describe the task. For issue-driven work, add the `jules` label to a GitHub issue and describe the desired outcome. Review the plan and diff before publishing the branch or PR.

## Use Cases

- Fixing a failing test or upgrading a dependency across a small repository during the day.
- Turning labelled GitHub issues into draft pull requests for maintainers to review.
- Running several independent small fixes in parallel on the Pro or Ultra tier.
- Evaluating whether an async cloud agent fits a team's review process using the free daily allowance.

## Strengths

- The issue-label entry point fits existing GitHub triage rather than requiring a new task tracker.
- Plan-first and diff-review steps keep a human in control before code is published.
- Daily task and concurrency limits are published for every tier.
- The free tier is sufficient for small maintenance tasks without a credit card.

## Limitations / When NOT to Use

Tier limits are easy to hit: 15 tasks per day and 3 concurrent tasks on free, with newer Gemini 3 Pro access and higher concurrency only on Pro or Ultra. The page does not publish dollar prices, so plan cost depends on the Google subscription tier selected. Long or ambiguous tasks still need clear issue descriptions, and the agent cannot replace local debugging for environment-specific failures. Jules has been read-only for new tasks since 2026-11-11 and winds down on 2026-12-31; Google points users to Antigravity.

## Integration Patterns

- Label well-scoped issues with `jules` so triage queues double as agent work queues.
- Require CI to pass on Jules pull requests and review plans for risky migrations before execution.
- Use the free tier for documentation or test fixes and reserve paid concurrency for parallel feature work.
- Keep repository instructions and test commands current so the cloud VM can verify changes.

## Resources

- [Jules homepage](https://jules.google/)
- [Jules documentation](https://jules.google/docs)
- [Google Labs](https://labs.google/)

## Buzz & Reception

Google's changelog and The Verge (2026-10-29) report the Jules turndown and the move of its background-agent work into Google Antigravity. No hands-on task benchmark was run for this entry.
