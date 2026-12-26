---
id: stack-ai
name: Stack AI
type: tool
job:
  - orchestration
  - deployment
description: "Enterprise agent factory for building, deploying and governing AI workflows across cloud, VPC or on-premise"
url: "https://www.stack-ai.com/"
cost_model: freemium
pricing_detail: "Free: 500 runs/month, 2 projects and 1 seat; Enterprise custom with SSO, dedicated infrastructure and on-prem or VPC deployment."
tags:
  - agents
  - orchestration
  - cloud
  - self-hosted
  - evaluation
maturity: production
stack:
  - typescript
free_tier: true
free_tier_limits: "500 runs/month, two projects, one seat and community support; self-hosted enterprise deployment is not included on the free plan."
self_hostable: true
open_source: false
source_url: "https://www.stack-ai.com/pricing"
docs_url: "https://docs.stackai.com/"
github_url: null
alternatives:
  - beam-ai
  - relevance-ai
  - dust
integrates_with:
  - langchain-tool
  - openai-agents-python
  - vertex-ai-agent-engine
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Deployment flexibility across cloud, VPC and on-premise fits regulated enterprises; the self-serve free tier is thin and the vendor's acquisition by Asana adds ownership uncertainty."
status: active
phase: orchestration
audience:
  - production
best_when:
  - "An IT team must deploy agents inside its own cloud account, VPC or on-premise environment with audit logs and human review"
  - "You want a visual agent workflow builder that is model-agnostic and supports a full development lifecycle with templates"
avoid_when:
  - "You need a generous self-serve trial or transparent published pricing before a sales conversation"
  - "You require an open-source runtime or community-maintained codebase rather than a vendor-managed enterprise platform"
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: stack-ai.com pricing/docs; Free 500 runs/mo, Enterprise custom; Asana acquisition noted. Independent: Reviews Now three-agent test (https://review-now.com/ai-agent-builders/stack-ai) scored 38/60 correct runs and long build times. No hands-on run."
buzz_sources: []
---

## Overview

Stack AI is an enterprise platform for building, deploying and governing AI agents and workflows. Teams assemble agents and agentic workflows from a visual builder, connect data sources and tools, choose a model per task and insert human review at critical decision points. The product is positioned around deployment flexibility: a managed cloud, a customer VPC or a fully on-premise installation, with governance controls layered over the lifecycle from prototype to operation.

## Why It's in the Arsenal

Many agent builders in this catalogue assume the vendor hosts everything. Stack AI is a reference for the regulated-enterprise deployment model: the same workflow can run as a managed service, inside a VPC or on-premise, and the vendor's documentation includes an enterprise CLI for managing the deployment on customer infrastructure. That makes it a useful comparison with Beam AI and Relevance AI, which offer similar workflow surfaces but differ in hosting and pricing. The public site also states that Asana has acquired Stack AI, a fact buyers should weigh when planning a multi-year commitment.

## Key Features

- Visual agent and workflow builder with templates and a library of data loaders.
- Human-in-the-loop review steps for critical workflow decisions.
- Model-agnostic routing so different steps can use different LLMs.
- Multi-tenant, VPC and on-premise deployment options for Enterprise customers.
- Security and governance features including audit logs and access controls.

## Architecture / How It Works

A Stack AI workflow is a graph of steps: input and data loaders, transformations, LLM prompts or agents, tool calls, conditional branches and human approval nodes. Each step declares its inputs, outputs and model provider, and the runtime passes structured values between steps. For hosted deployments, Stack AI manages the service, schedulers and storage; for self-hosted deployments, the enterprise CLI provisions and maintains the platform's service components inside the customer environment. Workflows can be exposed through chat UIs, APIs or embeds, and execution traces record run state for debugging and governance.

## Getting Started

On the free plan, create one workflow with a single data source and one model step, then test with a small set of inputs. Add human review where outputs become actions. Before production, decide which deployment mode meets your data policy and request an enterprise trial, because VPC, on-premise, SSO and dedicated infrastructure are not part of the free tier. Validate that the data loaders and model endpoints you need are reachable from the chosen network.

## Use Cases

1. A bank builds a document-review workflow that extracts terms, checks policy and routes exceptions to an analyst.
2. An IT service desk deploys an internal assistant over runbooks and ticket history with approval before changes.
3. A healthcare operations team runs an intake workflow inside its VPC so patient data never leaves its environment.
4. A shared services team prototypes a procurement workflow, then provisions an on-premise deployment for production.

## Strengths

- Deployment choice goes beyond hosted SaaS to VPC and on-premise with an enterprise deployment CLI.
- Human review is a native step, which suits workflows where an LLM cannot take the final action alone.
- Model-agnostic steps let teams balance cost and quality per task instead of choosing one provider globally.
- Governance and audit capabilities are bundled into the enterprise tier.

## Limitations / When NOT to Use

- The self-serve Free plan offers only 500 runs per month and two projects, which is small for real validation.
- Paid self-serve pricing is not published; enterprise buyers must go through sales and custom contracts.
- The company's acquisition by Asana creates roadmap and packaging uncertainty that should be checked during procurement.
- The platform is proprietary, and on-premise operations become the customer's responsibility.

## Integration Patterns

Use native loaders for common document stores and SaaS apps, and HTTP or API steps for internal services. Put human approval nodes before actions that write to systems of record. Where an agent already exists in code, invoke it as a tool or API step rather than recreating its logic. For customer-hosted deployments, connect the enterprise CLI to your infrastructure pipeline and test upgrades in a staging environment first.

## Resources

- [Stack AI](https://www.stack-ai.com/)
- [Documentation](https://docs.stackai.com/)
- [Pricing](https://www.stack-ai.com/pricing)
- [Enterprise CLI documentation](https://docs.stackai.com/)

## Buzz & Reception

Independent review: [Reviews Now](https://review-now.com/ai-agent-builders/stack-ai). The vendor's homepage, pricing page and documentation were read on that date; the acquisition note comes from the vendor banner, and no hands-on deployment was performed.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
