---
id: sim
name: Sim
type: tool
job:
  - orchestration
  - prototyping
  - deployment
description: "Open-source workflow-to-agent platform with 280+ integrations, durable execution, knowledge graph and cloud or self-hosted surfaces"
url: "https://www.simstudio.ai/"
cost_model: freemium
pricing_detail: "Open-source self-hosted core is free under Apache-2.0; Sim Cloud Free is $0 with 1,000 one-time credits (own provider keys); Pro $25/user/month ($21 annual, 6,000 credits) and Max $100/user/month; Enterprise custom."
tags:
  - agents
  - orchestration
  - self-hosted
  - cloud
  - mcp
maturity: production
stack:
  - typescript
free_tier: true
free_tier_limits: "Sim Cloud Free includes 1,000 one-time credits, one workspace and every integration using your own model keys; self-hosted core is free under Apache-2.0."
self_hostable: true
open_source: true
source_url: "https://github.com/simstudioai/sim"
docs_url: "https://docs.sim.ai/"
github_url: "https://github.com/simstudioai/sim"
alternatives:
  - n8n
  - gumloop
  - activepieces
integrates_with:
  - langchain-tool
  - mcp-toolbox
  - openai-agents-python
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Open-source background agents with durable execution and 280+ integrations suit self-hosting teams; hosted plans run from a credit-limited Free tier to Pro at $25/user/month."
status: active
phase: orchestration
audience:
  - prototype
  - production
best_when:
  - "You want to self-host an Apache-2.0 workflow and agent builder with durable execution and many pre-built integrations"
  - "Your team needs to turn recurring company processes into background agents that can run through the Sim desktop, cloud or MCP surfaces"
avoid_when:
  - "You need Sim-hosted models or hosted Chat on a free plan; the Free plan runs on your own provider keys and self-hosted Chat needs a Sim Cloud key"
  - "You need only a lightweight code library and no visual workspace, knowledge graph or agent maintenance layer"
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: simstudio.ai pricing/docs and simstudioai/sim repo (Apache-2.0 core; enterprise code separately licensed). Independent: RankAgents review (https://rankagents.app/blog/sim-review) checked self-hosting, local model servers and the cloud-hosted Chat dependency. No hands-on run."
buzz_sources: []
---

## Overview

Sim is a platform for turning company workflows into background agents. Users map processes in a work map or knowledge graph, connect tools from a catalog of more than 280 integrations, and deploy agents through Sim Cloud, the Sim desktop app, an MCP endpoint or a CLI. The core codebase is open source under Apache-2.0 (enterprise features sit under a separate licence), so teams can self-host the workspace and durable execution engine instead of buying the hosted plan.

## Why It's in the Arsenal

Sim occupies an unusual point between no-code workflow tools and code-first agent frameworks. It keeps a visual builder and a hosted cloud, but ships an Apache-2.0 repository and describes durable execution behind the agents. That makes it a direct comparison for Activepieces and Gumloop, which also combine workflows and agents, and for self-hosted automation tools such as n8n. Its recent framing around maintaining and repairing agents makes it worth tracking as the product evolves beyond simple flow building.

## Key Features

- Visual workflow and agent builder with a knowledge graph of company processes.
- Catalog of more than 280 integrations for connecting business systems.
- Durable execution so long-running agents can survive interruptions.
- Multiple surfaces: Sim Cloud, desktop app, MCP endpoint and CLI.
- Monitoring and automatic agent maintenance on the hosted product.

## Architecture / How It Works

A workflow is composed of blocks that may call integrations, manipulate data, query a model or hand work to an agent. Sim stores the process map and connections, then executes runs through its durable workflow engine, checkpointing progress so long-running tasks can resume. Agents are built from those workflows and can be maintained by the platform as integrations or instructions change. Self-hosted deployments run the same components in the operator's environment, including the database and execution workers, while Sim Cloud adds multi-user workspaces, credits and enterprise controls.

## Getting Started

For a quick evaluation, create a workflow with a single trigger and one integration, then test it in the editor before adding an agent step. Teams that intend to self-host should start from the GitHub repository and follow the deployment documentation so OAuth callbacks and storage are configured inside their own environment. On Sim Cloud, the Free plan gives 1,000 one-time credits with your own model keys; paid plans start on Pro.

## Use Cases

1. Operations teams automate recurring exceptions such as supplier lead-time checks or purchase approvals.
2. Finance teams turn month-end close steps into background agents with human checkpoints.
3. IT teams map access-request handling and route unusual cases to a person.
4. Engineering teams install the self-hosted edition to keep workflow data inside their own network.

## Strengths

- Apache-2.0 licensing plus a real self-hosting path provide an exit from the hosted service.
- A knowledge graph and process map help keep many related workflows organised.
- Durable execution addresses long-running background agents that outlive a single request.
- The integration catalog is broad enough for cross-functional operations work.

## Limitations / When NOT to Use

- The Free plan is a one-time 1,000-credit allowance on your own provider keys; Sim-hosted models and hosted Chat need a paid plan.
- The product narrative has shifted toward company process automation, which is less relevant to pure developer SDK users.
- Self-hosting requires operating a database, workers and upgrade process.
- Advanced multi-user governance and credit terms should be confirmed with sales for Enterprise deployments.

## Integration Patterns

Connect SaaS systems through native integrations, and expose internal services as HTTP steps or MCP tools. Use the MCP surface to let external assistants trigger approved Sim workflows rather than exposing raw credentials. Keep long-running tasks in durable steps and design compensations for external writes. When self-hosting, place the workspace behind your identity provider and back up the database before upgrades.

## Resources

- [Sim](https://www.simstudio.ai/)
- [Documentation](https://docs.sim.ai/)
- [Pricing](https://www.simstudio.ai/pricing)
- [GitHub repository](https://github.com/simstudioai/sim)

## Buzz & Reception

Independent review: [RankAgents](https://rankagents.app/blog/sim-review). Product and pricing facts come from Sim's website, documentation and repository; no self-hosted deployment was run.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
