---
id: azure-ai-foundry-agent-service
name: Microsoft Foundry Agent Service
type: tool
job:
  - orchestration
  - deployment
description: "Managed Azure runtime for prompt agents, workflows and hosted agents built with open-source frameworks"
url: "https://azure.microsoft.com/en-us/products/ai-foundry/agent-service"
cost_model: usage-based
pricing_detail: "Prompt agents have no agent surcharge; hosted agents bill per vCPU-hour and GiB-hour of container compute; model tokens and tools bill separately."
tags:
  - agents
  - orchestration
  - cloud
  - evaluation
  - tool-use
  - mcp
maturity: production
stack:
  - polyglot
free_tier: false
free_tier_limits: null
self_hostable: false
open_source: false
source_url: "https://azure.microsoft.com/en-us/pricing/details/foundry-agent-service"
docs_url: "https://learn.microsoft.com/en-us/azure/foundry/agents/overview"
github_url: null
alternatives:
  - microsoft-copilot-studio
  - vertex-ai-agent-engine
  - watsonx-orchestrate
integrates_with:
  - microsoft-agent-framework
  - langgraph-tool
  - openai-agents-python
  - mcp-toolbox
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Hosted agents let Azure teams run LangGraph or Microsoft Agent Framework agents on managed infrastructure; costs span compute, models, tools and storage meters and require active cost governance."
status: active
phase: orchestration
audience:
  - production
best_when:
  - "An Azure team wants to host agents built with Microsoft Agent Framework, LangGraph or other open-source frameworks on managed infrastructure"
  - "You need prompt agents, tools, identity and observability inside the same Azure governance boundary as the rest of your data"
avoid_when:
  - "You need a standalone agent builder with a simple flat price; billing spans model, compute, tools and supporting resources"
  - "You must run the agent platform itself outside Azure or without an Azure subscription"
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: Azure Foundry Agent Service product, pricing and Microsoft Learn overview (prompt agents no surcharge; hosted agents bill compute). Independent: Armature analysis (https://armature.tech/library/do-coding-agents-recommend-azure-ai-foundry-agent-service) found 1% choice share in 681 sessions. No hands-on run."
buzz_sources: []
---

## Overview

Microsoft Foundry Agent Service is the managed agent runtime in Microsoft Foundry. It supports Foundry-native prompt agents built on the Responses API, workflows, and hosted agents created with external open-source frameworks such as Microsoft Agent Framework and LangGraph. Hosted agents run in customer-dedicated containers managed by Foundry, with scaling, observability, security and governance built around them.

## Why It's in the Arsenal

Foundry Agent Service matters because it takes an open-framework position inside a major cloud: instead of requiring agents to be written in a proprietary builder, it can host agents built with LangGraph or Microsoft Agent Framework. That contrasts with Copilot Studio, which is low-code and Microsoft 365-centric, and with Vertex AI Agent Engine, which centres on Google's ADK. The billing model is also a useful example of multi-meter cloud pricing, where a single agent run draws on model tokens, container compute, tools and dependent Azure services.

## Key Features

- Foundry-native prompt agents built on the Responses API.
- Hosted agents running containers built with Microsoft Agent Framework, LangGraph and other frameworks.
- Managed scaling, observability, identity and governance for hosted agents.
- Built-in tools including file search, code interpreter, web search and MCP connections.
- Option to run hosted agents on customer-managed Azure Kubernetes Service clusters.

## Architecture / How It Works

The service separates the agent definition from its execution environment. A prompt agent is evaluated directly against model deployments with tools attached. A hosted agent packages the framework application into a container image; Foundry provisions a session, runs the container and streams events back to the caller, while session compute is metered by CPU and memory. Model calls, file-search storage, code-interpreter sessions and web-search transactions are metered separately. AKS-hosted deployments keep containers on the customer's cluster, with the service providing orchestration and governance.

## Getting Started

Choose the agent type first: a prompt agent for a short tool-using assistant, or a hosted agent for a LangGraph or Agent Framework application that already runs locally. Deploy the agent through the Foundry portal or APIs, attach only the tools it needs and test in a non-production project. Enable cost analysis before load testing because session compute and tool meters are separate from token spend. Confirm the region supports hosted agents before designing a multi-region rollout.

## Use Cases

1. A team hosts an existing LangGraph research agent without rewriting it for a proprietary runtime.
2. A product group runs a prompt agent over Azure AI Search and SharePoint content with managed identity.
3. A platform team deploys a long-running coding or data agent in Foundry-managed containers with session isolation.
4. An enterprise runs hosted agents on its own AKS clusters for network and compliance reasons.

## Strengths

- Supports open-source frameworks as first-class hosted agents instead of only a proprietary builder.
- Integrates with Azure identity, governance, monitoring and cost management.
- Tooling covers file search, code execution, web search and MCP in one service.
- Managed session isolation and scaling remove infrastructure work for framework-based agents.

## Limitations / When NOT to Use

- Costs are distributed across several meters, so showback and budget alarms are necessary from the start.
- There is no permanent free tier; experimentation depends on an Azure subscription and available credits.
- The platform is proprietary and hosted, with no self-hosted edition of the service itself.
- Hosted agents are region-limited and require container packaging and framework-specific debugging skills.

## Integration Patterns

Package each hosted agent as a container with a health check and explicit session limits. Use managed identity to reach Azure AI Search, storage and other resources, and keep tool credentials out of agent code. Stream events to the application over the supported APIs, and send traces and metrics to Application Insights or your existing observability stack. Put an API gateway in front of production agents for rate limits and tenant routing.

## Resources

- [Foundry Agent Service](https://azure.microsoft.com/en-us/products/ai-foundry/agent-service)
- [Documentation](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)
- [Pricing](https://azure.microsoft.com/en-us/pricing/details/foundry-agent-service)
- [Hosted agents concepts](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agents)

## Buzz & Reception

Independent analysis: [Armature](https://armature.tech/library/do-coding-agents-recommend-azure-ai-foundry-agent-service) measured 1% choice share across 681 judged agent-framework sessions. Pricing and capability facts come from Microsoft's product, pricing and documentation pages read on that date; no hosted agent was deployed and no cost data was measured.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
