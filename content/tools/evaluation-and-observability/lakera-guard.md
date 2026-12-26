---
id: "lakera-guard"
name: "Check Point AI Agent Security (Lakera Guard)"
type: "tool"
job: ["security-and-guardrails","evaluation","monitoring"]
description: "Runtime guardrails and agent risk assessment for prompt attacks, data leakage and off-policy tool behavior"
url: "https://docs.lakera.ai/guard"
cost_model: "paid"
pricing_detail: "Enterprise pricing through Check Point; public docs do not list a self-serve price."
tags: ["security","guardrails"]
maturity: "production"
stack: ["polyglot"]
free_tier: false
free_tier_limits: null
self_hostable: false
open_source: false
source_url: null
docs_url: "https://docs.lakera.ai/guard"
github_url: null
alternatives: ["llm-guard","nemo-guardrails","guardrails-ai","pyrit"]
integrates_with: ["litellm","portkey","langsmith"]
added_date: "2026-12-25"
last_reviewed: "2026-12-25"
added_by: "repo-maintainer"
reviewed_by: null
verdict: "solid-choice"
verdict_rationale: "Good fit for enterprises already doing Check Point security; self-serve testing and self-hosting are limited by its enterprise sales model."
status: "active"
phase: "evaluation-and-observability"
audience: ["production"]
best_when: ["You need agent discovery plus runtime protection for prompt attacks, data leakage, content violations and off-policy tool calls under one policy layer.","Your security team already uses Check Point and wants AI guardrails integrated into existing policy and risk processes."]
avoid_when: ["You want to evaluate or embed guardrails locally without an enterprise contract, because the docs list no self-serve pricing or self-hosted runtime.","Your only need is simple regex or schema validation, where an open-source guardrail library keeps latency and procurement overhead lower."]
version_tracked: null
enrichment_status: "draft"
enrichment_notes: "Verified against docs.lakera.ai/guard and third-party arXiv comparative evaluation (https://arxiv.org/html/2604.24826, 2026; Lakera Guard recall 95.3%). Check Point AI Agent Security covers agent discovery, risk assessment, Guard API runtime checks for tool calls, responses and descriptions. No hands-on test."
corresponding_project_entry: null
buzz_sources: []
---

## Overview

Check Point AI Agent Security, documented under the Lakera Guard docs, secures AI agents and applications through discovery, risk assessment and runtime guardrails. It inventories agents and connected MCP servers across supported platforms, rates their risk and provides a Guard API that inspects user inputs, model outputs and tool interactions for policy violations.

## Why It's in the Arsenal

Agent security is broader than filtering the user prompt: tool descriptions, tool responses and agent metadata can all carry attacks. Check Point's product covers that full interaction path and maps findings to recognized risk frameworks, which fits security teams that need an inventory and a runtime control together.

## Key Features

- Agent discovery across Bedrock and AgentCore, Google Cloud, Microsoft Copilot Studio, Salesforce Agentforce, n8n and Relevance AI.
- Risk assessment mapped to OWASP and MITRE ATLAS.
- Runtime Guard API for prompt attacks, data leakage, content violations and off-policy behavior.
- Coverage of tool calls, tool responses and tool descriptions in agent workflows.
- Prebuilt policy catalog plus custom policies.

## Architecture / How It Works

Connectors pull agent configurations, tools and MCP server relationships from supported platforms into an inventory. The risk engine scores each agent and explains contributing factors. At runtime, application code or a gateway sends the relevant text and metadata to the Guard API; configured policies classify it and return allow or block decisions. Teams can run the full AI Agent Security product or embed the runtime guardrail layer on its own.

## Getting Started

Engage Check Point for an evaluation and connect one agent platform so discovery can inventory agents and tools. Review the risk ratings and select a policy for the application or agent. Integrate the Guard API at the model and tool boundaries, then test prompt-injection and data-leakage cases before tuning thresholds for production.

## Use Cases

- Screening user inputs and model outputs in a customer-support assistant for prompt injection and sensitive data leakage.
- Auditing agents and MCP connections across several enterprise platforms before production rollout.
- Enforcing policy on tool calls and tool responses in an agent workflow that touches internal systems.

## Strengths

- Combines inventory, risk assessment and runtime guardrails rather than offering only a filter API.
- Inspects agent-specific surfaces such as tool descriptions and tool results.
- Framework mappings simplify security reporting and control mapping.
- Policies can be selected from a catalog or customized per application.

## Limitations / When NOT to Use

The product is enterprise-licensed through Check Point with no public self-serve price, so evaluation requires a sales conversation. The documentation carries the Check Point branding from the Lakera acquisition, and buyers should confirm product names, packaging and support terms. Runtime decisions depend on policy configuration and thresholds; overly broad rules block legitimate requests and overly narrow rules miss novel attacks. It is a hosted security layer, not an open-source library you can inspect and self-host, and it does not replace broader AI evaluation or application security testing.

## Integration Patterns

- Put the Guard API between the application and model provider, and add checks around tool execution where agents can take action.
- Sync discovered agent and tool inventory into the security team's asset register.
- Start in monitor-only mode to measure false positives before enforcing blocks on user traffic.
- Combine with gateway-level logging and red-team suites to verify that policy changes reduce real attack success.

## Resources

- [Check Point AI Agent Security / Guard documentation](https://docs.lakera.ai/guard)
- [Lakera Guard docs root](https://docs.lakera.ai)
- [Check Point AI security](https://www.checkpoint.com)

## Buzz & Reception


A third-party comparative guardrail study on arXiv reported Lakera Guard at 95.3% recall on blocked attacks and 87.3% true-negative rate on allowed prompts. Lakera's docs remain the official source for product scope; no hands-on test was run for this entry.

