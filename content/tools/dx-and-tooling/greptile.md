---
id: greptile
name: Greptile
type: tool
job:
  - evaluation
  - monitoring
description: "AI code review platform with cross-repository context, tiered reviews, QA testing, and security checks"
url: "https://www.greptile.com/"
cost_model: freemium
pricing_detail: "Pro: $1 per credit (100 free credits for 2 weeks); Core $100/mo for one developer with unlimited Lite reviews; Enterprise custom; free for qualified OSS."
tags:
  - code-gen
  - evaluation
  - monitoring
  - security
free_tier: true
free_tier_limits: "100 free credits valid for two weeks on Pro and Core; free for qualified non-commercial open-source projects with an OSI-approved licence."
maturity: production
stack:
  - polyglot
self_hostable: true
open_source: false
source_url: null
docs_url: "https://www.greptile.com/docs/introduction"
github_url: null
alternatives:
  - coderabbit
  - graphite
  - sourcery
integrates_with: []
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Deep repository context and credit-based pricing fit teams with varied review depth; costs scale per review tier and self-hosting is enterprise-only."
status: active
phase: dx-and-tooling
audience:
  - production
best_when:
  - "You want reviews that understand cross-repository context and a learned repository knowledge base."
  - "You need to choose review depth per PR, from cheap Lite reviews to comprehensive Apex reviews."
  - "You want QA testing, security Guard checks, and a knowledge-base MCP for coding agents alongside reviews."
avoid_when:
  - "You need self-hosted review on a self-serve plan, because self-hosting is an Enterprise feature."
  - "You have many occasional contributors and cannot forecast credit consumption, since every review tier consumes a different number of credits."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against greptile.com/pricing and docs.greptile.com. Pro $1/credit (100 trial credits); Core $100/mo one dev unlimited Lite; Lite 0.25, Base 1, Plus 3, Apex 10 credits; Enterprise self-host. Independent: SiliconANGLE coverage (https://siliconangle.com/2025/09/23/greptile-bags-25m-funding-take-coderabbit-graphite-ai-code-validation). No hands-on test."
corresponding_project_entry: null
---

## Overview

Greptile is an AI code review platform that indexes repositories to review pull requests with project context. It offers tiered review depth, cross-repository context and custom learning, a knowledge-base MCP for agents, team analytics, QA testing through TREX, and security checks through Guard. Pricing is credit-based on Pro and per-developer on Core.

## Why It's in the Arsenal

Greptile's review depth is configurable: a Lite review costs 0.25 credits, Base one, Plus three, and Apex ten, so teams can spend more context on risky changes and less on routine ones. The platform also exposes repository knowledge through MCP, which lets coding agents query the same context used for reviews. That makes it relevant beyond a PR comment bot, especially for large or multi-repository codebases.

## Key Features

- Code review tiers from Lite through Base, Plus, Apex, and Auto mode, each with different credit costs.
- Cross-repository context, learned custom context, and a repository knowledge base accessible through MCP.
- QA testing with TREX, security Guard checks, and threat models.
- Review interface with auto-approval, team analytics, and integrations for Jira, Linear, Notion, and coding agents.
- Enterprise controls: self-hosting, SSO/SAML, role-based access, GitHub Enterprise Server, GitLab Self-Managed, Bitbucket Data Center, Gitea, and Perforce.

## Architecture / How It Works

Greptile connects to a code host and indexes repositories into a queryable knowledge base. On a pull request it retrieves relevant code across repositories, combines that with custom context and learnings from feedback, and runs the selected review tier. Review results are posted to the PR and stored in the review interface. Credit consumption is metered per product: Lite 0.25 credits on Pro, Base 1, Plus 3, Apex 10, Auto about 1.5, TREX 3, and Guard 3, with Core giving one developer unlimited Lite reviews. Enterprise deployments can move the service into the customer's infrastructure and add SSO and directory controls.

## Getting Started

Sign up with a GitHub, GitLab, or other supported account and install the Greptile app on a repository. Pro and Core both start with 100 free credits valid for two weeks. Start with Lite or Auto reviews on a few repositories, then tune context and review depth before adding team members.

## Use Cases

- Reviewing an API change together with its client repositories using cross-repository context.
- Letting a coding agent query the Greptile knowledge base through MCP before making edits.
- Running a QA suite with TREX on a risky change, then escalating to Apex review when failures appear.
- Setting up a self-hosted enterprise deployment for a regulated codebase that cannot leave the network.

## Strengths

- Tiered review depth lets teams trade review cost against thoroughness on each PR.
- Cross-repository context is valuable for monorepos and multi-service products.
- The knowledge-base MCP exposes repository understanding to coding agents as well as reviewers.
- Enterprise deployment covers GitHub Enterprise Server, GitLab Self-Managed, Bitbucket Data Center, Gitea, and Perforce.

## Limitations / When NOT to Use

Self-serve plans are hosted SaaS, and self-hosting requires Enterprise. Pro charges $1 per credit with no seat fee, which is convenient for small teams but can become expensive when many PRs use Plus or Apex depth; Core limits the included unlimited Lite reviews to one developer. The 100 free credits last only two weeks, and ongoing free access is limited to qualified open-source projects. Review quality depends on repository indexing and custom context quality, and there is no published independent accuracy benchmark in the fetched pricing material.

## Integration Patterns

- Set Auto review mode for routine PRs and require Apex or TREX for paths covering authentication, payments, or migrations.
- Connect Jira, Linear, and Notion so reviewers see the task context beside the code.
- Expose the knowledge-base MCP to coding agents and keep its indexed context fresh after large refactors.
- On Enterprise, use SSO/SAML and directory provisioning before rolling out to large teams.

## Resources

- [Greptile pricing](https://www.greptile.com/pricing)
- [Greptile documentation](https://www.greptile.com/docs/introduction)
- [Greptile homepage](https://www.greptile.com/)

## Buzz & Reception

Greptile publishes special programmes for open-source projects and pre-Series A startups on its pricing page. SiliconANGLE's coverage is about the company and funding, not review accuracy; no independent benchmark of its review accuracy was found in this pass.
