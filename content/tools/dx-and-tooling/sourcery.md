---
id: sourcery
name: Sourcery
type: tool
job:
  - evaluation
  - security-and-guardrails
description: "AI code review and security scanning for GitHub, GitLab, and IDEs, with optional Sentry issue investigation and fixes"
url: "https://www.sourcery.ai/"
cost_model: freemium
pricing_detail: "Free for open-source projects; Pro $12/seat/mo, Team $24/seat/mo, Enterprise custom with self-hosting; production-issue fixing from $200/mo."
tags:
  - code-gen
  - evaluation
  - security
  - monitoring
free_tier: true
free_tier_limits: "Free for open-source projects with limited security scans for three repositories; the Production Issues free plan covers 20 Sentry issues per month."
maturity: production
stack:
  - polyglot
self_hostable: true
open_source: false
source_url: null
docs_url: "https://docs.sourcery.ai/"
github_url: null
alternatives:
  - coderabbit
  - greptile
  - graphite
  - bito
integrates_with: []
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Free open-source reviews and a clear per-seat ladder make it easy to start; deeper security scans and bring-your-own-LLM need the Team or Enterprise tier."
status: active
phase: dx-and-tooling
audience:
  - production
best_when:
  - "You maintain open-source or private repos and want AI review summaries, diagrams, and line-by-line feedback in GitHub, GitLab, or IDE."
  - "You want custom review rules and an optional path from Sentry production issues to AI-proposed fixes."
  - "You need a self-hosting option and bring-your-own-LLM control at the Enterprise or Team tier."
avoid_when:
  - "You need unlimited daily security scans on a low budget, because Pro scans 10 repos biweekly and daily scans start on Team."
  - "You want a multi-repository code graph or autonomous project agent, because Sourcery focuses on review, security, and issue fixes."
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against sourcery.ai/pricing, homepage and docs.sourcery.ai. Free OSS; Pro $12/seat/mo; Team $24/seat/mo with BYOK; Enterprise self-host; Sentry fixes free 20 issues/mo, Resilience Plus $200/mo. Independent: Martin Pitt test (https://piware.de/post/2025-05-09-sourcery) found many noise comments. No hands-on test."
corresponding_project_entry: null
---

## Overview

Sourcery provides AI code review and security scanning for pull requests and IDEs. Reviews include change summaries, diagrams, and line-by-line comments. A separate Production Issues product connects to Sentry, investigates errors, and proposes fixes. The company offers free access for open-source projects, per-seat Pro and Team plans, and custom Enterprise terms with self-hosting. Its review workflow combines line-by-line feedback, custom rules, and optional model-assisted production-error fixes.

## Why It's in the Arsenal

Sourcery is a lower-cost entry into AI review than many enterprise-focused competitors, with a free tier for open-source maintainers and a team tier that allows bring-your-own-LLM keys. Its Production Issues add-on is an unusual bridge from runtime errors back to code changes. Teams comparing review vendors can use Sourcery as the simplicity baseline: it is narrower than a full code graph or autonomous agent, but its pricing and deployment choices are easy to understand.

## Key Features

- AI code review for GitHub, GitLab, VS Code, and PyCharm.
- Change summaries and diagrams, line-by-line comments, and custom review rules.
- Security scanning: limited scans for 3 repos on open source, 10 repos biweekly on Pro, 200+ repos daily on Team.
- Repo analytics on Team and bring-your-own-LLM option.
- Production Issues from Sentry: free 20 issues per month, Resilience Plus $200 per month for up to 200 issues, Slack integration, and automated fixes.

## Architecture / How It Works

Sourcery connects to GitHub or GitLab as an app and to IDEs through extensions. Sourcery's app and IDE clients send PR events through its review API, which combines diff context with repository rules and prompts before sending them to third-party models. GitHub and GitLab pull requests get a summary and findings as comments, while security scans inspect repositories on a schedule determined by plan. The pricing FAQ states that code passes through Sourcery's servers to third-party LLM providers such as OpenAI, that Sourcery does not store code, and that providers do not train on it and keep data for no more than 30 days. The Team plan allows customers to supply their own LLM credentials. Production Issues polls Sentry, uses AI to investigate and propose a fix, and opens a pull request for review.

## Getting Started

Sign in with GitHub or GitLab and install the Sourcery app on a repository, or install the VS Code or PyCharm extension. Public repositories are reviewed for free; private repositories start a Pro trial. For issue-fix workflows, connect a Sentry project from the Production Issues product.

## Use Cases

- Reviewing pull requests in an open-source Python project at no cost.
- Giving a small team line-by-line AI review with custom rules for internal repositories.
- Running daily security scans across more than 200 repositories on the Team plan.
- Turning a recurring Sentry exception into a proposed fix pull request for review.

## Strengths

- Free for open-source projects with no seat requirement.
- Review summaries, diagrams, line-by-line comments, and security scanning live in one product.
- Team supports bring-your-own-LLM, useful for teams with existing model contracts.
- Self-hosting is available at Enterprise, and Sentry issue fixes are priced separately.

## Limitations / When NOT to Use

The free plan covers open-source projects only; private repositories need Pro at $12 per seat per month or higher. Security coverage is limited on Pro (10 repos, biweekly scans); daily scanning and 200+ repositories require Team at $24 per seat per month. Bring-your-own-LLM is Team-only, and self-hosting is Enterprise-only. Code passes through third-party LLM providers according to the vendor's privacy FAQ, which may not satisfy strict network-isolation requirements. Sourcery is a review and fix tool rather than a full autonomous coding agent or cross-repository knowledge graph.

## Integration Patterns

- Add custom review rules for repository conventions and error-prone patterns before rollout.
- On Team, configure BYOK and run daily security scans for production repositories.
- Connect Sentry to Production Issues and require a human review on every fix pull request.
- Use the VS Code or PyCharm extension to catch findings before a pull request is opened.
- For custom pipelines, trigger reviews from your CI workflow and keep review rules in version control.

## Resources

- [Sourcery pricing](https://www.sourcery.ai/pricing)
- [Sourcery documentation](https://docs.sourcery.ai/)
- [Sourcery homepage](https://www.sourcery.ai/)

## Buzz & Reception

Sourcery lists SOC 2 and GDPR compliance links and a trust center on its pricing page. Those are vendor-published; no independent third-party review was fetched for this draft on 2026-12-26.
