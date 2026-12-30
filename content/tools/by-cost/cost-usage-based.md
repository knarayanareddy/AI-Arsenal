---
id: "cost-usage-based"
title: "Tools by Cost — Usage Based"
entry_type: "guide"
section: "tools"
description: "Tools in the Arsenal filtered by Cost facet Usage Based, with an auto-generated routing table that keeps this page current"
tags:
  - llm
  - data
added_date: "2026-07-07"
last_reviewed: "2026-12-27"
added_by: "maintainer"
status: "active"
---

## Overview

The shortlist of usage-billed tooling, grouped because metering makes your workload an input to your bill. Retries, verbose prompts, long context and agent loops all multiply cost quietly, so the metering point is the fact that decides which optimisations are worth building.

## Why It's in the Arsenal

Usage pricing makes your workload an input to your bill, so the metering point decides which optimisations are worth building. Grouping by cost model keeps that visible during selection, at the point where caching and routing decisions are still cheap to make differently.

## Key Features

- Every entry states where metering happens, which is what determines which optimisation reduces the bill.
- Multipliers on spend — retries, long context, agent loops — are called out because they are where unexpected cost originates.
- Hard caps are described as service-level controls rather than cost controls, since they stop traffic to stop spend.

## Architecture / How It Works

Each entry records where metering happens, which is what determines which optimisation reduces the bill. The page is generated from the cost-model and pricing frontmatter facets, and the metering notes live in the tool entries so they are updated where the behaviour is described.

## Getting Started

Pick a tool from the table below and validate it with a small proof of concept before adoption.

## Use Cases

1. **Scenario**: your spend scales with usage and you need to model the bill before committing to an architecture.
2. **Scenario**: you want to know which usage-based options have a floor, a cap, or an egress charge that surprises people.
3. **Scenario**: you are designing for cost control and need to know where metering happens so you can reduce it.

## Strengths

- Makes the metering point visible, since that is what determines which optimisations reduce the bill.
- Treats retries and agent loops as cost multipliers, which is where unexpected spend comes from.
- Notes the bluntness of hard caps, which stop service rather than cost.

## Limitations / When NOT to Use

- Usage-based pricing makes your workload an input to your bill: retries, verbose prompts and agent loops all multiply cost quietly.
- Metering granularity differs per provider, so equivalent architectures can cost very different amounts.
- A hard spend cap is a blunt instrument: it stops spend by stopping service, which is rarely the behaviour you want in production.

## Integration Patterns

- Link a usage-based tool here from any entry whose request volume is user-driven rather than fixed.
- When a build example adds caching or routing for cost reasons, cross-reference the cost page so the rationale is recorded.

## Resources

- Linked tool entries in the table below carry the authoritative detail

## Buzz & Reception

This page is a maintained routing surface; the tool table below is auto-refreshed and is not a popularity ranking.

<!-- AUTO-GENERATED TOOL TABLE BELOW — do not edit -->
| Tool | Phase | Jobs | Cost model | Free tier | Self-hostable | Open source | Stack | Verdict |
|---|---|---|---|---|---|---|---|---|
| [Anthropic API](../model-layer/anthropic-api.md) | model layer | production-serving, prototyping, structured-output | usage-based | No | No | No | python, typescript, polyglot | recommended |
| [Anyscale](../serving-and-deployment/anyscale.md) | serving and deployment | deployment, production-serving | usage-based | Yes | No | No | python | solid-choice |
| [AWS Bedrock](../serving-and-deployment/aws-bedrock.md) | serving and deployment | deployment | usage-based | Yes | No | No | polyglot | recommended |
| [Microsoft Foundry Agent Service](../orchestration/azure-ai-foundry-agent-service.md) | orchestration | orchestration, deployment | usage-based | No | No | No | polyglot | solid-choice |
| [Azure AI Studio](../serving-and-deployment/azure-ai-studio.md) | serving and deployment | deployment | usage-based | Yes | No | No | polyglot | recommended |
| [Baseten](../serving-and-deployment/baseten.md) | serving and deployment | production-serving, deployment | usage-based | No | No | No | python | recommended |
| [Beam](../serving-and-deployment/beam-cloud.md) | serving and deployment | production-serving, deployment, orchestration | usage-based | No | Yes | No | python, typescript | solid-choice |
| [Amazon Bedrock AgentCore Gateway](../serving-and-deployment/bedrock-agentcore-gateway.md) | serving and deployment | deployment, production-serving, security-and-guardrails | usage-based | No | No | No | polyglot | solid-choice |
| [Brave Search API](../data-ingestion/brave-search-api.md) | data ingestion | web-scraping | usage-based | Yes | No | No | polyglot | recommended |
| [Bright Data](../data-ingestion/bright-data.md) | data ingestion | web-scraping | usage-based | Yes | No | No | polyglot | solid-choice |
| [Cekura](../evaluation-and-observability/cekura.md) | evaluation and observability | evaluation, monitoring | usage-based | Yes | Yes | No | python | solid-choice |
| [Cerebras Inference](../model-layer/cerebras-inference.md) | model layer | production-serving | usage-based | Yes | No | No | python, polyglot | watching |
| [Cerebrium](../serving-and-deployment/cerebrium.md) | serving and deployment | production-serving, deployment | usage-based | Yes | No | No | python | use-with-caution |
| [Chutes](../serving-and-deployment/chutes.md) | serving and deployment | production-serving, deployment | usage-based | No | No | No | polyglot | solid-choice |
| [Claude Code](../dx-and-tooling/claude-code.md) | dx and tooling | prototyping | usage-based | No | No | No | typescript | best-in-class |
| [Cloudflare Workers AI](../serving-and-deployment/cloudflare-workers-ai.md) | serving and deployment | production-serving | usage-based | Yes | No | No | typescript | solid-choice |
| [Cohere](../model-layer/cohere.md) | model layer | production-serving | usage-based | Yes | Yes | No | python, polyglot | solid-choice |
| [Coval](../evaluation-and-observability/coval.md) | evaluation and observability | evaluation, monitoring | usage-based | No | No | No | polyglot | solid-choice |
| [Dash0 AI Observability](../evaluation-and-observability/dash0-ai-observability.md) | evaluation and observability | tracing, monitoring, evaluation | usage-based | No | No | No | polyglot | solid-choice |
| [Datadog LLM Observability](../evaluation-and-observability/datadog-llm-observability.md) | evaluation and observability | tracing, monitoring, evaluation | usage-based | No | No | No | polyglot | solid-choice |
| [DeepInfra](../model-layer/deepinfra.md) | model layer | production-serving | usage-based | No | No | No | polyglot | solid-choice |
| [DeepSeek API](../model-layer/deepseek-api.md) | model layer | production-serving, prototyping | usage-based | No | No | No | python, polyglot | solid-choice |
| [E2B](../orchestration/e2b.md) | orchestration | orchestration | usage-based | Yes | Yes | Yes | typescript, python, go | recommended |
| [Exa](../data-ingestion/exa.md) | data ingestion | web-scraping | usage-based | Yes | No | No | python | recommended |
| [Extend](../data-ingestion/extend-ai.md) | data ingestion | data-labeling, structured-output | usage-based | Yes | No | No | polyglot | solid-choice |
| [fal](../serving-and-deployment/fal-ai.md) | serving and deployment | production-serving, deployment | usage-based | No | No | No | python, typescript | solid-choice |
| [Featherless AI](../model-layer/featherless-ai.md) | model layer | production-serving | usage-based | No | No | No | polyglot | watching |
| [Fireworks AI](../serving-and-deployment/fireworks-ai.md) | serving and deployment | production-serving | usage-based | No | No | No | python, typescript | solid-choice |
| [Fly.io](../serving-and-deployment/fly-io.md) | serving and deployment | deployment, production-serving | usage-based | Yes | No | No | polyglot | recommended |
| [Gemini API](../model-layer/gemini-api.md) | model layer | production-serving, prototyping, structured-output | usage-based | Yes | No | No | python, typescript, java, go | recommended |
| [Gemini CLI](../dx-and-tooling/gemini-cli.md) | dx and tooling | prototyping | usage-based | No | No | Yes | typescript | use-with-caution |
| [GMI Cloud](../serving-and-deployment/gmi-cloud.md) | serving and deployment | production-serving, deployment | usage-based | No | No | No | python | solid-choice |
| [Google Vertex AI (Gemini Enterprise Agent Platform)](../serving-and-deployment/google-vertex-ai.md) | serving and deployment | deployment | usage-based | Yes | No | No | polyglot | solid-choice |
| [Groq](../model-layer/groq.md) | model layer | production-serving | usage-based | Yes | No | No | python, polyglot | recommended |
| [Hugging Face Inference Endpoints](../serving-and-deployment/hf-inference-endpoints.md) | serving and deployment | deployment, production-serving | usage-based | Yes | No | No | python, typescript | recommended |
| [Hyperbrowser](../data-ingestion/hyperbrowser.md) | data ingestion | web-scraping | usage-based | Yes | No | No | python, typescript | solid-choice |
| [Inference Cooperative](../serving-and-deployment/inference-cooperative.md) | serving and deployment | production-serving | usage-based | No | No | No | polyglot | solid-choice |
| [Inferless](../serving-and-deployment/inferless.md) | serving and deployment | production-serving, deployment | usage-based | Yes | No | No | python | solid-choice |
| [Koyeb](../serving-and-deployment/koyeb.md) | serving and deployment | production-serving, deployment | usage-based | No | No | No | polyglot | solid-choice |
| [Kunavo](../serving-and-deployment/kunavo.md) | serving and deployment | production-serving, prototyping | usage-based | No | No | No | polyglot | watching |
| [Lambda](../serving-and-deployment/lambda-gpu-cloud.md) | serving and deployment | production-serving, deployment | usage-based | No | No | No | polyglot | solid-choice |
| [Linkup](../data-ingestion/linkup.md) | data ingestion | web-scraping | usage-based | Yes | Yes | No | polyglot | solid-choice |
| [Lumo API](../serving-and-deployment/lumo-api.md) | serving and deployment | production-serving, prototyping | usage-based | No | No | No | polyglot | solid-choice |
| [Microsoft Copilot Studio](../orchestration/microsoft-copilot-studio.md) | orchestration | orchestration, deployment | usage-based | No | No | No | polyglot | solid-choice |
| [Mistral AI](../model-layer/mistral-ai.md) | model layer | production-serving, prototyping | usage-based | No | No | No | python, typescript, polyglot | solid-choice |
| [Mixedbread](../data-ingestion/mixedbread.md) | data ingestion | vector-search, memory-management | usage-based | Yes | No | No | python, typescript | solid-choice |
| [Modal](../serving-and-deployment/modal.md) | serving and deployment | deployment, production-serving | usage-based | No | No | No | python | recommended |
| [Nebius Token Factory](../model-layer/nebius.md) | model layer | production-serving, fine-tuning | usage-based | Yes | No | No | python, polyglot | solid-choice |
| [Nimble](../data-ingestion/nimbleway.md) | data ingestion | web-scraping | usage-based | No | No | No | polyglot | solid-choice |
| [Nomic Atlas](../data-ingestion/nomic-atlas.md) | data ingestion | data-labeling | usage-based | Yes | No | No | python | solid-choice |
| [Northflank](../serving-and-deployment/northflank.md) | serving and deployment | production-serving, deployment | usage-based | Yes | No | No | polyglot | solid-choice |
| [Not Diamond](../serving-and-deployment/not-diamond.md) | serving and deployment | production-serving, orchestration | usage-based | No | No | No | polyglot | watching |
| [Novita AI](../model-layer/novita-ai.md) | model layer | production-serving | usage-based | No | No | No | polyglot | solid-choice |
| [OpenAI Agents API](../orchestration/openai-agents-api.md) | orchestration | orchestration, deployment | usage-based | No | No | No | python, typescript | watching |
| [OpenAI API](../model-layer/openai-api.md) | model layer | production-serving, prototyping, structured-output | usage-based | No | No | No | python, typescript, polyglot | recommended |
| [OpenAI Codex CLI](../dx-and-tooling/openai-codex-cli.md) | dx and tooling | prototyping | usage-based | No | No | Yes | rust | recommended |
| [OpenPond](../model-layer/openpond.md) | model layer | fine-tuning, evaluation, deployment | usage-based | Yes | Yes | Yes | typescript | solid-choice |
| [OpenRouter](../model-layer/openrouter.md) | model layer | production-serving, prototyping | usage-based | Yes | No | No | typescript, python, polyglot | recommended |
| [OVHcloud AI Endpoints](../serving-and-deployment/ovhcloud-ai-endpoints.md) | serving and deployment | production-serving, deployment | usage-based | Yes | No | No | polyglot | solid-choice |
| [Oxylabs](../data-ingestion/oxylabs.md) | data ingestion | web-scraping | usage-based | No | No | No | polyglot | solid-choice |
| [Parallel](../data-ingestion/parallel.md) | data ingestion | web-scraping | usage-based | Yes | No | No | polyglot | solid-choice |
| [Parasail](../serving-and-deployment/parasail.md) | serving and deployment | production-serving, deployment | usage-based | No | No | No | polyglot | solid-choice |
| [Porter](../serving-and-deployment/porter.md) | serving and deployment | production-serving, deployment | usage-based | No | No | No | polyglot | solid-choice |
| [Prime Intellect](../model-layer/prime-intellect.md) | model layer | fine-tuning, deployment, evaluation | usage-based | No | No | No | python | solid-choice |
| [Railway](../serving-and-deployment/railway.md) | serving and deployment | deployment, production-serving | usage-based | Yes | No | No | polyglot | recommended |
| [raven-1](../evaluation-and-observability/raven-1.md) | evaluation and observability | evaluation | usage-based | Yes | No | No | polyglot | watching |
| [Reducto](../data-ingestion/reducto.md) | data ingestion | structured-output | usage-based | Yes | No | No | python | solid-choice |
| [Replicate](../serving-and-deployment/replicate.md) | serving and deployment | deployment, production-serving | usage-based | No | No | No | python, typescript | solid-choice |
| [Requesty](../serving-and-deployment/requesty.md) | serving and deployment | production-serving, deployment, orchestration | usage-based | Yes | No | No | polyglot | solid-choice |
| [Retool Agents](../orchestration/retool-agents.md) | orchestration | orchestration, deployment | usage-based | Yes | Yes | No | typescript | solid-choice |
| [Roark](../evaluation-and-observability/roark.md) | evaluation and observability | evaluation, monitoring | usage-based | Yes | No | No | typescript, python | solid-choice |
| [RunPod](../serving-and-deployment/runpod.md) | serving and deployment | production-serving, deployment, fine-tuning | usage-based | No | No | No | python, polyglot | solid-choice |
| [SaladCloud](../serving-and-deployment/saladcloud.md) | serving and deployment | production-serving, deployment | usage-based | No | No | No | polyglot | solid-choice |
| [Salesforce Agentforce](../orchestration/salesforce-agentforce.md) | orchestration | orchestration, deployment | usage-based | Yes | No | No | polyglot | solid-choice |
| [SambaNova Cloud](../model-layer/sambanova-cloud.md) | model layer | production-serving | usage-based | Yes | No | No | polyglot | use-with-caution |
| [Scrapfly](../data-ingestion/scrapfly.md) | data ingestion | web-scraping | usage-based | Yes | No | No | polyglot | solid-choice |
| [ScrapingBee](../data-ingestion/scrapingbee.md) | data ingestion | web-scraping | usage-based | Yes | No | No | python, polyglot | solid-choice |
| [Serper](../data-ingestion/serper.md) | data ingestion | web-scraping | usage-based | Yes | No | No | polyglot | solid-choice |
| [Spider](../data-ingestion/spider.md) | data ingestion | web-scraping | usage-based | Yes | No | No | polyglot | solid-choice |
| [Steel](../data-ingestion/steel.md) | data ingestion | web-scraping | usage-based | Yes | Yes | Yes | typescript, python | solid-choice |
| [Tencent Cloud AI Gateway](../serving-and-deployment/tencent-cloud-ai-gateway.md) | serving and deployment | production-serving, deployment | usage-based | No | No | No | polyglot | solid-choice |
| [Tinker](../model-layer/tinker.md) | model layer | fine-tuning | usage-based | Yes | No | No | python | solid-choice |
| [Together AI](../model-layer/together-ai.md) | model layer | production-serving, fine-tuning | usage-based | Yes | No | No | python, polyglot | recommended |
| [Valyu](../data-ingestion/valyu.md) | data ingestion | web-scraping | usage-based | Yes | No | No | python, typescript, go, rust | solid-choice |
| [Vercel AI Gateway](../serving-and-deployment/vercel-ai-gateway.md) | serving and deployment | production-serving, deployment, orchestration | usage-based | Yes | No | No | typescript | solid-choice |
| [Vercel Workflows](../orchestration/vercel-workflows.md) | orchestration | orchestration, deployment | usage-based | Yes | No | No | typescript, python | solid-choice |
| [Vertex AI Agent Engine](../orchestration/vertex-ai-agent-engine.md) | orchestration | orchestration, deployment | usage-based | Yes | No | No | polyglot | solid-choice |
| [Voyage AI](../model-layer/voyage-ai.md) | model layer | production-serving | usage-based | Yes | No | No | python, polyglot | recommended |
| [xAI API](../model-layer/xai.md) | model layer | production-serving, prototyping | usage-based | No | No | No | python, typescript, polyglot | solid-choice |
| [XiuAI](../serving-and-deployment/xiurouter.md) | serving and deployment | production-serving, prototyping | usage-based | No | No | No | polyglot | watching |
| [Xquik](../data-ingestion/xquik.md) | data ingestion | web-scraping | usage-based | No | No | No | typescript | use-with-caution |
| [Zep](../orchestration/zep.md) | orchestration | memory-management | usage-based | Yes | Yes | Yes | python, typescript | recommended |
| [Zettabyte zSUITE](../serving-and-deployment/zettabyte.md) | serving and deployment | fine-tuning, deployment | usage-based | No | No | No | polyglot | solid-choice |
| [Zyte](../data-ingestion/zyte.md) | data ingestion | web-scraping | usage-based | Yes | No | No | python, polyglot | recommended |
