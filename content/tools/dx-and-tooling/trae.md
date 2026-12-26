---
id: "trae"
name: "Trae"
type: "tool"
job: ["prototyping"]
description: "AI IDE from ByteDance with agent mode, cloud tasks and dollar-usage quotas per plan"
url: "https://www.trae.ai"
cost_model: "freemium"
pricing_detail: "Free $0 (Auto mode only, limited usage, 5,000 autocompletes/mo, 2 cloud tasks); Lite $8/mo (selected countries); Pro $20/mo; Pro+ $60/mo; Ultra $200/mo."
tags: ["code-gen","cloud"]
maturity: "production"
stack: ["polyglot"]
free_tier: true
free_tier_limits: "Free: Auto mode only, limited monthly allowance, 5,000 autocompletes/month and 2 concurrent cloud tasks; paid plans add manual model choice and dollar usage quotas."
self_hostable: false
open_source: false
source_url: null
docs_url: "https://docs.trae.ai"
github_url: null
alternatives: ["cursor","windsurf","claude-code","github-copilot"]
integrates_with: ["github-copilot"]
added_date: "2026-12-25"
last_reviewed: "2026-12-25"
added_by: "repo-maintainer"
reviewed_by: null
verdict: "solid-choice"
verdict_rationale: "Competitively priced IDE with cloud tasks and a usable free tier; Auto-only free mode and regional Lite availability limit the entry path."
status: "active"
phase: "dx-and-tooling"
audience: ["prototype","production"]
best_when: ["You want an AI IDE with concurrent cloud tasks and a low-cost Pro plan, and you are comfortable with a hosted development environment.","A limited free tier with Auto model routing and 5,000 autocompletes is enough for evaluation before paying for manual model selection."]
avoid_when: ["You need manual model selection on a free or very cheap plan, because Trae's Free tier is Auto mode only and the $8 Lite tier is sold in selected countries.","You require a fully local or self-hosted coding assistant, since Trae is a proprietary hosted IDE product."]
version_tracked: null
enrichment_status: "draft"
enrichment_notes: "Verified against trae.ai/pricing/docs and independent Second Talent comparison (https://www.secondtalent.com/resources/trae-vs-qoder, 2026-12-09). Free Auto-only/limited/5,000 autocompletes/2 cloud tasks; Lite $8/mo selected countries; Pro $20; Pro+ $60; Ultra $200; SOLO on paid tiers. No hands-on test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Trae is an AI-native IDE from ByteDance. It combines code editing and autocomplete with an agent mode, a SOLO workflow on paid plans and cloud tasks that run in parallel. Plans use a dollar-denominated usage allowance plus seat tiers, with a free entry level that routes requests automatically.

## Why It's in the Arsenal

AI IDE pricing now spans generous free tiers to $200/month power plans. Trae is notable for explicit dollar usage quotas and concurrent cloud tasks at each price, making it easy to compare against Cursor and Windsurf for individual developers.

## Key Features

- AI IDE with chat, agent and SOLO workflows.
- Concurrent cloud tasks that run in Trae's hosted environment.
- Autocomplete with 5,000 completions/month on free and unlimited on paid plans.
- Dollar-denominated monthly usage quotas equal to plan price on paid tiers.
- Manual model selection on paid plans, Auto routing on free.

## Architecture / How It Works

Trae runs as a desktop IDE client that talks to ByteDance-hosted model services. The user's prompt or agent task is routed to a model, and the client executes file edits locally or dispatches work to a cloud task environment. Each model request consumes part of the plan's dollar usage balance based on token pricing; concurrent cloud tasks are limited by plan tier. Auto mode chooses models without exposing manual selection on the free tier.

## Getting Started

Download Trae from the official site and sign in, then try the free tier on a small repository to see Auto mode and autocomplete behavior. If you need manual model choice or more cloud concurrency, compare Pro ($20/month) against your expected dollar usage. Review data-handling settings before opening confidential repositories in cloud tasks.

## Use Cases

- Individual developers who want an agentic IDE with a low-cost Pro tier.
- Running a few concurrent cloud coding tasks without maintaining a separate remote dev environment.
- Trying multiple models manually on paid plans while tracking spend through the usage quota.

## Strengths

- Clear dollar usage quotas make model cost visible within each plan.
- Cloud tasks allow parallel work without local compute.
- Free tier includes 5,000 autocompletes and basic agent use.
- Multiple paid tiers from $20 to $200 fit different usage intensities.

## Limitations / When NOT to Use

The free plan is Auto mode only with limited usage and two concurrent cloud tasks; manual model selection requires a paid plan. The Lite plan at $8/month is available only in selected countries, so Pro is the lowest-priced paid tier listed for many regions. Trae is a proprietary hosted IDE with no self-hosted deployment, and cloud tasks send repository context to hosted environments. Plan usage is dollar-denominated and model prices vary, so heavy agent use consumes quotas faster than expected. Enterprise procurement goes through BytePlus.

## Integration Patterns

- Use the free tier for evaluation, then choose a plan based on monthly dollar-usage estimates rather than seat count alone.
- Keep tight repositories local and move only parallelizable tasks to cloud environments.
- Track usage balance during agent-heavy sprints to avoid exhausting quotas.
- Use enterprise procurement through BytePlus when data-handling or billing requirements exceed self-serve plans.

## Resources

- [Trae pricing](https://www.trae.ai/pricing?hl=en)
- [Trae documentation](https://docs.trae.ai)
- [Trae home](https://www.trae.ai)

## Buzz & Reception


Second Talent tested Trae 3.6.24 and Qoder on the same seven agent coding tasks on 2026-12-09; the two tied on correctness while differing in model access and plan structure. Trae's pricing and docs remain the official source; no hands-on test was run for this entry.

