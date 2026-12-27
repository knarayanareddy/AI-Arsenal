---
id: coze
name: Coze
type: tool
job:
  - orchestration
  - prototyping
description: "ByteDance no-code platform for building collaborative AI bots and workflows with daily credit-based pricing"
url: "https://www.coze.com/"
cost_model: freemium
pricing_detail: "Free: 10 credits/day, 5 collaborators, 3 collaborative bots or workflows; Premium Lite $9/month, Premium $19/month, Premium Plus $39/month with a 3-day trial. Coze Studio is Apache-2.0 and self-hostable."
tags:
  - agents
  - orchestration
  - cloud
  - tool-use
maturity: production
stack:
  - typescript
free_tier: true
free_tier_limits: "10 credits per day, 5 collaborators and 3 collaborative bots or workflows; credits reset daily and model or plugin calls consume them at different rates."
self_hostable: true
open_source: true
source_url: "https://www.coze.com/premium"
docs_url: "https://docs.coze.com/"
github_url: "https://github.com/coze-dev/coze-studio"
alternatives:
  - flowise
  - langflow
  - n8n
integrates_with: []
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Low-cost entry and simple bot and workflow building suit prototypes and small teams; daily credit expiry, collaboration caps and hosted-edition limits make it a poor fit for production workloads."
status: active
phase: orchestration
audience:
  - prototype
  - production
best_when:
  - "A small team wants to assemble a chatbot or workflow in a browser and test model and plugin calls with free daily credits"
  - "You need shared bot or workflow editing for a few collaborators without running any infrastructure"
avoid_when:
  - "You need high-volume production traffic with predictable costs or a fully featured self-hosted platform, because Coze Studio lacks some hosted features"
  - "Your team needs versioned code, automated tests, custom tracing or an API-first orchestration runtime"
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: coze.com/premium and docs (Free 10 credits/day, 5 collaborators; Premium Lite $9, Premium $19, Plus $39/month). Independent: AI Agents UK review (https://aiagents.org.uk/coze-review) confirms the plans (facts checked 2026-10-16) and rates the hosted builder 3/5. No hands-on run."
buzz_sources: []
---

## Overview

Coze is a hosted, no-code platform from ByteDance for building AI bots and workflows in a browser. Users choose models, tools and plugins, collaborate on bots or workflows and consume daily credits as those capabilities run. The product is designed for quick creation and sharing: the Free tier allows a handful of collaborators and three collaborative bots or workflows, while paid Premium tiers raise daily credits and collaboration limits. ByteDance also open-sourced Coze Studio and Coze Loop under Apache-2.0 in July 2025, giving teams a self-hostable edition of the core builder.

## Why It's in the Arsenal

The catalogue already covers developer-oriented open-source builders such as Flowise and Langflow. Coze is a useful comparison because it is fully hosted, aimed at non-engineers and priced in daily credits rather than tokens or runs. It also demonstrates a very low entry price: a free tier with 10 credits per day and paid plans starting at $9 per month. For engineers, reading how credits expire and how models and plugins consume them is a practical lesson in consumer-grade agent pricing.

## Key Features

- Browser-based builder for collaborative AI bots and workflows.
- Daily credit allowance that pays for model calls and plugin use at per-call rates.
- Collaboration controls with tiered limits on collaborators and shared bots or workflows.
- Premium tiers that raise credits per day and collaboration capacity.
- Tools and plugin catalog exposed through the hosted builder.
- Self-hostable Coze Studio and Coze Loop editions under Apache-2.0 for teams that need local deployment.

## Architecture / How It Works

A bot or workflow is configured in the Coze web app with a model, instructions and any tools or plugins. When a user or collaborator runs it, each model call and plugin invocation deducts credits from that day's allowance according to the published rate for that model or tool. The platform executes model requests and tools on its own hosted infrastructure, so there is no runtime for the user to deploy. Collaboration is scoped by plan: the Free tier supports three collaborative bots or workflows and five collaborators, while Premium Plus supports unlimited collaborative bots or workflows and up to 100 collaborators.

## Getting Started

Create an account, start with a single bot that uses a low-cost model and test a prompt against a few sample inputs. Watch how quickly the 10 daily Free credits are consumed before adding plugins or more collaborators. Upgrade only when a workflow needs more daily credits or shared editing capacity; paid plans begin with a three-day trial and auto-renew monthly.

## Use Cases

1. A marketing team prototypes a brand-assistant bot and tests prompts and plugins before committing to development.
2. A small support team shares a workflow that classifies messages and drafts replies.
3. An individual developer experiments with agent-style bots and tool calls without setting up hosting.
4. A business team collaborates on a few internal bots with shared editing access.

## Strengths

- Very low barrier to entry: browser-based building and a free daily credit allowance.
- Pricing and credit consumption are published in model-specific terms.
- Collaboration features make it easy for non-engineers to share and edit bots.
- No infrastructure or deployment work is needed for basic use.

## Limitations / When NOT to Use

- Free credits reset daily and expire, so heavy prototyping quickly moves to paid plans.
- Model and plugin rates vary widely, making cost per conversation difficult to predict.
- The hosted platform is closed. ByteDance open-sourced Coze Studio and Coze Loop under Apache-2.0 in July 2025, but some hosted features remain commercial-only and the open-source project is a separate edition.
- It lacks the code-level debugging, tracing, version control and automated testing expected for production engineering.

## Integration Patterns

Use Coze for fast prototypes and internal bots, and move validated flows to a code-owned or self-hosted orchestration tool before high-volume production. Keep model choice and credit-heavy plugins to a minimum during tests. If a bot needs internal data, connect only the narrow tools it requires and review what collaborators can edit. Export the workflow requirements rather than relying on the hosted bot as the system of record.

## Resources

- [Coze](https://www.coze.com/)
- [Documentation](https://docs.coze.com/)
- [Premium pricing](https://www.coze.com/premium)
- [Coze Studio (Apache-2.0)](https://github.com/coze-dev/coze-studio)

## Buzz & Reception

[AI Agents UK](https://aiagents.org.uk/coze-review) published an independent documentation review on 2026-10-16, confirming the Free and Premium plan prices and rating the hosted builder 3/5 for a thinly vetted agent store; it did not test agents hands-on. ByteDance open-sourced Coze Studio and Coze Loop under Apache-2.0 on 2025-07-26, covered by [InfoQ](https://www.infoq.cn/news/A4iKxOQF5tFQ24IZedCL).

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
