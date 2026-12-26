---
id: qoder
name: Qoder
type: tool
job:
  - prototyping
description: Agentic coding platform with credit-based plans, repo wiki, cloud agents and bring-your-own-key free tier
url: https://qoder.com
cost_model: freemium
pricing_detail: Free with 2-week Pro trial (300 credits); Lite $10/mo (1,000 credits); Pro $20/mo (2,000); Pro+ $60/mo (6,000); Ultra $200/mo (20,000); Teams $40/seat/mo (3,000 credits).
tags:
  - code-gen
  - cloud
maturity: production
stack:
  - polyglot
free_tier: true
free_tier_limits: Free plan has limited completions and user messages, basic models and BYOK, plus a one-time two-week Pro trial with 300 credits.
self_hostable: false
open_source: false
source_url: null
docs_url: https://docs.qoder.com
github_url: null
alternatives:
  - cursor
  - windsurf
  - claude-code
  - trae
integrates_with:
  - github-copilot
  - claude-code
added_date: '2026-12-25'
last_reviewed: '2026-12-25'
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: Clear credit tiers and free BYOK make it worth testing; credit expiry and model access differences between plans require usage monitoring.
status: active
phase: dx-and-tooling
audience:
  - prototype
  - production
best_when:
  - You want a credit-based agentic coding platform with a free BYOK tier and a two-week Pro trial to compare model quality.
  - You need repo wiki and cloud-agent features with predictable monthly credit quotas from $10 to $200.
avoid_when:
  - You want generous pay-as-you-go with rollover credits, because plan credits expire at the end of each billing period and do not roll over.
  - You require an open-source or self-hosted AI coding platform, since Qoder is a proprietary hosted product.
version_tracked: null
enrichment_status: reviewed
enrichment_notes: |-
  Verified against docs.qoder.com pricing and independent hands-on Second Talent review (https://www.secondtalent.com/resources/qoder-ai-review, 2026-12-09). Free trial 300 credits; Lite $10/1,000; Pro $20/2,000; Ultra $200/20,000; credits expire; BYOK free. No hands-on test here.

  Promoted to reviewed on 2026-12-26; batch report: docs/reports/draft-promotion-2026-12-26-projects-tools.md
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Qoder is an agentic coding platform from Alibaba with individual plans priced in monthly credits. Its free tier allows limited use and bring-your-own key, while Lite through Ultra plans provision 1,000 to 20,000 credits and access to fuller model lineups. Documented capabilities include repo wiki and cloud agents.

## Why It's in the Arsenal

Qoder packages agentic coding features behind credit quotas that are easier to compare across tiers than per-token bills. A free BYOK level and a two-week Pro trial let teams evaluate the workflow before paying for model credits.

## Key Features

- Agentic coding with chat, ask and agent modes.
- Repo Wiki that documents repository knowledge for the agent.
- Cloud Agents for offloading work to hosted environments.
- Monthly credits on Lite, Pro, Pro+ and Ultra plans with full agent features.
- Free plan with limited basic models, BYOK and a two-week Pro trial with 300 credits.

## Architecture / How It Works

The Qoder client sends prompts and repository context to hosted model services. Agent tasks consume credits based on the selected model and task complexity; each plan defines a monthly credit allotment and a model lineup. Repo Wiki indexes the codebase into structured documentation the agent can reference, and Cloud Agents run tasks in Qoder's hosted environment rather than the local machine. Credits reset at the start of each billing period and do not roll over.

## Getting Started

Create a Qoder account and start with the free tier and two-week Pro trial. Connect a small repository, try a simple agent task and inspect Repo Wiki output. If the workflow fits, choose a paid plan based on expected credit consumption; buy credit packs only when you understand usage, since unused plan credits expire monthly.

## Use Cases

- Individual developers who want agentic code editing plus repo documentation within a monthly credit budget.
- Teams comparing Lite, Pro and Pro+ models on real repositories during the trial.
- Offloading isolated coding tasks to cloud agents while keeping the primary editor local.

## Strengths

- Free BYOK tier and two-week Pro trial lower the cost of evaluation.
- Repo Wiki and Cloud Agents are included across paid tiers.
- Credit tiers scale predictably from $10 to $200 per month.
- Team plan adds pooled seats with included credits.

## Limitations / When NOT to Use

Plan credits expire at the end of each billing period and do not roll over, so unused capacity is lost. The Free plan is limited to basic models and limited user messages, and full model access starts on higher-paid tiers. Credit consumption varies by model, which makes exact monthly output hard to predict without usage data. Qoder is a proprietary hosted platform, so source, model, data-handling and self-hosting controls are limited. Prices and promotional credit offers can change.

## Integration Patterns

- Track credit consumption by task type and model during the trial before selecting a plan.
- Use BYOK on the free tier for sensitive experiments where provider billing stays separate.
- Keep Repo Wiki updated after large refactors so agent answers stay aligned with the codebase.
- Use cloud agents for isolated tasks and reserve local editing for work that needs full workspace access.

## Resources

- [Qoder pricing documentation](https://docs.qoder.com/account/pricing)
- [Qoder documentation](https://docs.qoder.com)
- [Qoder Lite announcement](https://qoder.com/blog/qoder-lite)

## Buzz & Reception


Second Talent ran seven hands-on coding tests on Qoder on 2026-12-09, reporting that its Agent mode passed six outright and handled most of the seventh. Qoder's pricing and docs remain the official source; no hands-on test was run for this entry.

