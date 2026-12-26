---
id: microsoft-copilot-studio
name: Microsoft Copilot Studio
type: tool
job:
  - orchestration
  - deployment
description: "Low-code Microsoft platform for building custom agents and workflows with generative orchestration and multi-agent handoffs"
url: "https://www.microsoft.com/en-us/copilot/products/copilot-studio"
cost_model: usage-based
pricing_detail: "Pay-as-you-go Copilot Credits with an Azure subscription; tenant licence includes 25,000-credit packs at $200 per pack/month. Free trial cannot publish agents."
tags:
  - agents
  - orchestration
  - cloud
  - mcp
  - guardrails
  - tool-use
maturity: production
stack:
  - polyglot
free_tier: false
free_tier_limits: null
self_hostable: false
open_source: false
source_url: "https://www.microsoft.com/en-us/copilot/pricing/copilot-studio"
docs_url: "https://learn.microsoft.com/en-us/microsoft-copilot-studio/"
github_url: null
alternatives:
  - azure-ai-foundry-agent-service
  - salesforce-agentforce
  - watsonx-orchestrate
integrates_with:
  - mcp-toolbox
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: solid-choice
verdict_rationale: "Generative orchestration and Microsoft 365 channels fit organisations already in the Power Platform; credit metering, tenant licensing and low-code limits make it a poor fit for code-first teams."
status: active
phase: orchestration
audience:
  - prototype
  - production
best_when:
  - "An organisation on Microsoft 365 wants employees to build agents that use Teams, SharePoint, Dataverse and business connectors"
  - "A team needs a low-code agent that chooses among topics, tools, knowledge sources and child agents with generative orchestration"
avoid_when:
  - "You need a free production tier or a self-hosted runtime outside Azure and Microsoft 365"
  - "Your engineers want to own the agent loop in code with open-source libraries, custom tracing and portable deployment"
version_tracked: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: Microsoft Learn, product and pricing pages: $200 per 25,000 credits ($250 for new purchases from 2027-01-01), pay-as-you-go, trial cannot publish. Independent: Deployment Labs licensing guide (https://deploymentlabs.ai/articles/microsoft-copilot-studio) confirms credit-pack terms and Microsoft 365 Copilot licence route. No hands-on run."
buzz_sources: []
---

## Overview

Microsoft Copilot Studio is a low-code platform for creating custom agents, workflows and apps inside the Microsoft ecosystem. Its generative orchestration mode uses an LLM planning layer to interpret a user's intent, choose among topics, tools, knowledge sources and child agents, and assemble a multi-step plan. Agents can be published to Teams, websites, apps and other channels, with governance inherited from Power Platform and Microsoft 365 administration.

## Why It's in the Arsenal

Copilot Studio is the Microsoft counterpart to Salesforce Agentforce and IBM watsonx Orchestrate: an enterprise agent builder tied to a productivity and CRM estate rather than to a developer SDK. Its documentation is unusually explicit about orchestration modes, contrasting generative orchestration with classic trigger-phrase topics. That makes it a useful reference for readers comparing managed enterprise platforms with code-first orchestration frameworks in this catalogue.

## Key Features

- Generative orchestration that selects tools, knowledge, topics and child agents from descriptions.
- Classic orchestration for deterministic trigger-phrase conversations.
- Standard, Microsoft Copilot and Customer Conversation harnesses for different agent workloads.
- Multi-agent systems with inline child agents and connected agents.
- Connectors, REST APIs, MCP servers, event triggers and Microsoft Teams or web publishing.

## Architecture / How It Works

An agent combines instructions, knowledge sources, tools, topics and optional child or connected agents. In generative mode, the planner reads the last conversation turns and the descriptions of available capabilities, then selects and sequences them to answer a query or event. Classic mode instead matches user phrases to topic triggers and calls tools explicitly. Connected agents keep separate orchestration and permissions, so a parent agent delegates through a governed boundary. Copilot Credits meter answers, actions, grounding and tool use, and the tenant licence pools that capacity across agents.

## Getting Started

Start a trial with a work or school account, create one agent and test its tools and knowledge in the test chat. The trial cannot publish agents, so plan the paid tenant licence or pay-as-you-go meter before a pilot that involves real users. Keep the first agent to one domain and a small tool set, then add connected agents or autonomous triggers once permissions and escalation paths are clear.

## Use Cases

1. An IT helpdesk publishes a Teams agent that opens tickets, checks asset status and hands complex cases to a person.
2. An HR team builds an onboarding agent that answers policy questions and triggers approval workflows.
3. A customer-service team connects a web agent to case data and uses connected agents for billing questions.
4. An operations team uses event triggers to reconcile records and escalate duplicates for review.

## Strengths

- Deep integration with Teams, Microsoft 365, Dataverse and Power Platform connectors.
- Explicit choice between generative and classic orchestration for different risk levels.
- Connected agents allow domain separation with distinct permissions and orchestration.
- Native publishing channels and tenant governance reduce adoption friction.

## Limitations / When NOT to Use

- The trial cannot publish agents, and production use requires a paid tenant licence, Azure subscription or qualifying Microsoft 365 licence.
- Credit consumption varies by answer type, tool use and grounding, making costs hard to predict without monitoring.
- The platform is proprietary and hosted; source portability and self-hosting are not available.
- Low-code authoring and harness limits can constrain teams that need custom runtime behaviour or code-level tests.

## Integration Patterns

Use Dataverse and Power Platform connectors for Microsoft data, and MCP or REST APIs for external systems. Keep deterministic flows for record writes and use generative orchestration for triage and tool selection. Publish to Teams for internal agents and a website channel for external ones, and pair connected agents with least-privilege identities. Export telemetry to Microsoft Purview or your monitoring stack where governance requires it.

## Resources

- [Microsoft Copilot Studio](https://www.microsoft.com/en-us/copilot/products/copilot-studio)
- [Documentation](https://learn.microsoft.com/en-us/microsoft-copilot-studio/)
- [Pricing](https://www.microsoft.com/en-us/copilot/pricing/copilot-studio)
- [Generative orchestration guidance](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/generative-orchestration)

## Buzz & Reception

Independent review: [Deployment Labs](https://deploymentlabs.ai/articles/microsoft-copilot-studio). Pricing, trial terms and orchestration features come from Microsoft's pages and documentation read on that date; no tenant was configured and no cost measurement was performed.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
