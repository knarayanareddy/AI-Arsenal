---
id: graphite
name: Graphite
type: tool
job:
  - evaluation
  - monitoring
description: "Stacked-PR code review platform with AI reviews, a merge queue, CI optimization, and GitHub integrations"
url: "https://graphite.com/"
cost_model: freemium
pricing_detail: "Hobby free; Starter $20/user/mo and Team $40/user/mo billed annually; Enterprise custom with SAML, audit log, GHES, and advanced merge queue."
tags:
  - code-gen
  - evaluation
  - monitoring
  - agents
free_tier: true
free_tier_limits: "Hobby plan supports personal GitHub repositories, CLI, MCP, VS Code extension, and limited AI reviews and Chat."
maturity: production
stack:
  - polyglot
self_hostable: false
open_source: false
source_url: null
docs_url: "https://graphite.com/docs/get-started"
github_url: null
alternatives:
  - coderabbit
  - greptile
  - sourcery
integrates_with: []
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Begins with stacked pull requests and adds AI review and merge queue; best for GitHub teams willing to adopt its workflow and per-seat pricing."
status: active
phase: dx-and-tooling
audience:
  - production
best_when:
  - "Your team writes stacked pull requests and wants a CLI, VS Code extension, and MCP that manage that workflow."
  - "You need AI reviews, a merge queue, CI optimization, and automations in one GitHub-centric review tool."
  - "You want a free entry plan for personal repositories before paying per user for an organisation."
avoid_when:
  - "You use GitLab or Bitbucket as the primary code host, because Graphite's listed repository support is GitHub and GitHub Enterprise Server."
  - "You need self-hosted code review, since Graphite is a hosted product with no self-host option."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26: graphite.com/pricing and docs checked; Hobby free (limited AI), Starter $20, Team $40 annual with unlimited AI reviews, merge queue; Enterprise SAML/audit/GHES; GitHub-only. Independent TechHQ guide (2026-12-07) https://techhq.com/news/6-best-tools-to-speed-up-code-review-for-ai-generated-pull-requests/ covers stacked PRs, AI reviewer and merge queue."
corresponding_project_entry: null
---

## Overview

Graphite is a code-review and shipping platform built around stacked pull requests. It combines a CLI and VS Code extension for stacking with AI-generated PR titles and descriptions, AI reviews, Graphite Chat, a merge queue, CI optimization, and team insights. It integrates with GitHub and GitHub Enterprise Server, and its pricing page also notes that Cursor Cloud Agents are now available in Graphite.

## Why It's in the Arsenal

Many review tools sit on top of a normal branch-and-PR flow. Graphite instead proposes a workflow: break work into stacked PRs, review them in order, and merge through a queue. That can reduce review size and waiting time, but it also asks a team to change habits and tooling. The AI review and chat features sit inside that workflow, so this entry is useful for teams comparing a workflow product with standalone reviewers such as CodeRabbit and Greptile.

## Key Features

- Stacked pull requests through CLI, VS Code extension, MCP, and web UI, with stack merge.
- AI-generated PR titles and descriptions, AI reviews with suggested fixes and CI summaries, and Graphite Chat.
- Merge queue, CI optimizer, automations, and team insights on higher plans.
- AI review customisation through rules and filters on Team.
- Enterprise administration: SAML/SSO, audit log for SIEM, GHES support, ACLs, private uploads, and premium support.

## Architecture / How It Works

Graphite syncs pull requests from GitHub and maintains its own stack relationships and review state. The CLI creates branches with parent-child links, and the merge queue merges approved changes in dependency order after running configured checks. AI reviews read the diff and indexed repository context to produce comments and suggested fixes, while Graphite Chat answers questions about the repository and open PRs. Team-level automations trigger actions on PR events; Enterprise adds identity, audit, and code-indexing controls. Cursor Cloud Agents, announced on the pricing page, can be used within Graphite for creating and reviewing changes.

## Getting Started

Create a Graphite account, connect GitHub, and install the CLI or VS Code extension on a repository. Hobby is limited to personal-account repositories; team repositories require Starter or Team. Open a pull request or start a stack to see the review and merge workflow before enabling the merge queue for the team.

## Use Cases

- Splitting a large feature into a stack of small PRs that reviewers can approve independently.
- Adding AI review and generated PR descriptions to an existing GitHub workflow without switching code hosts.
- Enforcing a merge queue for a high-traffic repository where rebases and flaky checks cause ordering problems.
- Using MCP or the VS Code extension to work with stacked changes from a coding agent.

## Strengths

- Stacked PRs and merge queue are integrated into the same product as AI review, rather than being separate add-ons.
- Unlimited AI reviews, Chat, merge queue, and automations arrive on the Team plan.
- Enterprise covers GitHub Enterprise Server, SAML, SIEM audit logs, and ACLs.
- Free Hobby tier lets an individual test the workflow on personal repositories.

## Limitations / When NOT to Use

Self-serve support is limited to GitHub repositories; GitLab, Bitbucket, and Gitea are not listed as supported code hosts, and GHES needs Enterprise. AI reviews are limited on Hobby and Starter and become unlimited only on Team at $40 per user per month billed annually. Pricing is per user, which is costly for occasional reviewers compared with per-review or per-credit pricing. The product is hosted only, so network-isolated teams cannot self-host. Adopting stacked PRs changes developer habits and requires team-wide buy-in; the AI review quality has not been independently benchmarked here.

## Integration Patterns

- Run Graphite CLI on a feature branch to split a large diff before requesting review.
- Enable the merge queue only after required checks are stable and reliable.
- Use review rules to focus AI comments on security-sensitive paths or repository conventions.
- Pair Graphite's review workflow with a security scanner if advanced application-security analysis is required.

## Resources

- [Graphite pricing](https://graphite.com/pricing)
- [Graphite documentation](https://graphite.com/docs/get-started)
- [Graphite homepage](https://graphite.com/)

## Buzz & Reception

Graphite's pricing page states that Cursor Cloud Agents are now in Graphite. TechHQ's 2026-12-07 guide covers Graphite's stacked-PR workflow, AI reviewer and merge queue, and notes the process change required for teams.
