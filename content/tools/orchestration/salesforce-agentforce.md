---
id: salesforce-agentforce
name: Salesforce Agentforce
type: tool
job:
  - orchestration
  - deployment
description: "Salesforce platform for building, deploying and metering AI agents with Agent Script, CRM actions and Flex Credits"
url: "https://www.salesforce.com/agentforce/"
cost_model: usage-based
pricing_detail: "Flex Credits: $500 per 100,000 credits, with 20 credits per standard action (about $0.10); conversations $2 each; Salesforce Foundations includes starter credits for eligible CRM editions."
tags:
  - agents
  - orchestration
  - cloud
  - tool-use
  - guardrails
maturity: production
stack:
  - polyglot
free_tier: true
free_tier_limits: "Salesforce Foundations is $0 and includes Agentforce Builder and 100,000 Flex Credits for Enterprise Edition and above; a qualifying Salesforce CRM edition is required."
self_hostable: false
open_source: false
source_url: "https://www.salesforce.com/agentforce/pricing/"
docs_url: "https://help.salesforce.com/s/articleView?id=ai.agentforce.htm&type=5"
github_url: null
alternatives:
  - microsoft-copilot-studio
  - watsonx-orchestrate
  - relevance-ai
integrates_with: []
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: "Agent Script, CRM actions and deterministic subagent routing fit Salesforce customers; value depends on an existing CRM licence and Flex Credit modelling, and the platform is closed and hosted."
status: active
phase: orchestration
audience:
  - production
best_when:
  - "A Salesforce customer wants agents that take CRM actions and follow business rules through Flow, Apex and Data Cloud"
  - "A team needs a mix of natural-language instructions and deterministic transitions, actions and routing in the same agent"
avoid_when:
  - "You are not a Salesforce customer or do not need CRM-grounded agents; the licence and consumption overhead outweigh the value"
  - "You want an open-source runtime, self-hosting or a low-cost sandbox with no CRM edition requirements"
version_tracked: null
enrichment_status: draft
enrichment_notes: "Fetched Salesforce Agentforce product, pricing and help documentation on 2026-12-26; developer guide details read via search results. Pricing page lists Flex Credits at $500 per 100,000 with 20 credits per action ($0.10) and $2 per conversation; Salesforce Foundations is $0 with 100,000 Flex Credits for Enterprise Edition and above. No hands-on run."
buzz_sources: []
---

## Overview

Salesforce Agentforce is a platform for building and running AI agents inside Salesforce. Agents can use CRM data, Flows, Apex actions and Data Cloud grounding, and can be built with Agentforce Builder or expressed in Agent Script, which combines natural-language instructions with deterministic expressions for conditions, transitions, variables and action sequencing. Usage is sold through Flex Credits or conversation pricing, and Salesforce Foundations provides a $0 entry point with starter credits for eligible CRM editions.

## Why It's in the Arsenal

Agentforce is the CRM-native counterpart to Microsoft Copilot Studio and IBM watsonx Orchestrate. Its most interesting engineering feature for this catalogue is Agent Script: a model where natural language handles conversation and LLM reasoning, while expressions control routing, action order and business rules deterministically. That hybrid approach is useful to compare with pure prompt-driven agents and graph frameworks. The pricing model also matters: Flex Credits make each action a visible cost unit, while conversation pricing offers a simpler per-resolution alternative.

## Key Features

- Agentforce Builder for low-code and conversational agent creation.
- Agent Script for combining natural-language instructions with programmatic control flow.
- Subagents, actions, variables and transitions for predictable workflows.
- Agentforce DX, Salesforce CLI and a Python SDK for pro-code development and testing.
- Agent API and custom connections for embedding agents in external clients.
- Data Cloud grounding, Flow and CRM actions, plus human escalation utilities.

## Architecture / How It Works

All requests begin at the start_agent router, which uses subagent descriptions and instructions to select a specialist. Agent Script resolves a subagent's text instructions, variables and if/else logic into a prompt before the LLM reasons; transitions can hand control to another subagent and discard the previous prompt. Actions can call Flows, Apex or external services, while escalation utilities hand work to a person. Consumption is metered in Flex Credits, where a standard action uses 20 credits and voice or larger prompts consume different multipliers under the published rate card.

## Getting Started

Use Salesforce Foundations or a Developer Edition to create a small agent with one subagent, one prompt and one action against a sandbox record. Add deterministic conditions around the action, then test through Agentforce Builder and the Agent API. Before enabling customer-facing channels, model expected actions per conversation and compare Flex Credit pricing with conversation pricing. Use Agentforce DX to move agent definitions into source control and automated tests.

## Use Cases

1. A service team triages cases, retrieves order data and proposes resolutions with a human escalation path.
2. A sales team qualifies leads and drafts follow-up emails using CRM fields and Data Cloud signals.
3. A commerce support agent handles returns, checks entitlement and updates orders through authorised actions.
4. A developer embeds an Agentforce agent in a custom app through the Agent API and custom connections.

## Strengths

- Agent Script provides deterministic control over routing, sequencing and variables alongside LLM reasoning.
- Native CRM actions, Flows and Data Cloud grounding reduce integration work for Salesforce customers.
- Multiple pricing paths, Flex Credits and conversations, let buyers match cost to usage style.
- Pro-code tools, Agent API and Python SDK support source control and automated testing.

## Limitations / When NOT to Use

- Requires a qualifying Salesforce CRM edition and administration; the $0 Foundations layer is not standalone.
- Flex Credit consumption varies by action, prompt type and voice use, so forecasting needs real conversation data.
- The platform is proprietary and hosted, with no self-hosted runtime.
- Agent behaviour spans CRM metadata, Agent Script, Flows and model configuration, making end-to-end debugging complex.

## Integration Patterns

Keep business rules in Agent Script expressions and Flows rather than relying on prompt wording alone. Use subagents to separate domains with distinct permissions and action sets. Call external systems through custom connections or APIs and ground answers with Data Cloud. For customer-facing use, add escalation utilities and test high-risk paths through the Agent API before launch.

## Resources

- [Salesforce Agentforce](https://www.salesforce.com/agentforce/)
- [Pricing](https://www.salesforce.com/agentforce/pricing/)
- [Salesforce Help: Agentforce](https://help.salesforce.com/s/articleView?id=ai.agentforce.htm&type=5)
- [Salesforce Agentforce](https://www.salesforce.com/agentforce/)

## Buzz & Reception

No independent third-party review was identified as of 2026-12-26. Pricing and feature facts come from Salesforce's pages and developer documentation read on that date; no Salesforce org was configured and no credit consumption was measured.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*
