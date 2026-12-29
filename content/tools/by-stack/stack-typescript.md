---
id: "stack-typescript"
title: "Tools by Stack — Typescript"
entry_type: "guide"
section: "tools"
description: "Tools in the Arsenal filtered by Stack facet Typescript, with an auto-generated routing table that keeps this page current"
tags:
  - llm
  - data
added_date: "2026-07-07"
last_reviewed: "2026-12-27"
added_by: "maintainer"
status: "active"
---

## Overview

The shortlist for a TypeScript or Node codebase, filtered to what runs in the same runtime as your service. The defining constraint is that the calling language is fixed, which rules out Python-native tooling and makes edge and serverless limits part of the decision.

## Why It's in the Arsenal

Sharing a runtime with the service is usually worth more than a feature difference, because it removes a process boundary and a deployment artefact. Grouping by stack surfaces the constraint honestly, including the edge and serverless limits that rule out options a normal Node deployment would accept.

## Key Features

- Every entry runs in the same runtime as a Node service, so no second language enters the build.
- Edge and serverless compatibility is stated, since bundle-size and duration limits exclude options a normal deploy accepts.
- Client-library upgrade behaviour is flagged where an upstream API change can land in your application code unnoticed.

## Architecture / How It Works

Each entry records the runtime it requires and its edge compatibility, because those constraints eliminate options before any feature comparison. The page is generated from the stack and audience frontmatter facets, so a tool that changes runtime support is reflected in its entry.

## Getting Started

Pick a tool from the table below and validate it with a small proof of concept before adoption.

## Use Cases

1. **Scenario**: you are building a TypeScript service and need tooling that shares the runtime rather than crossing a process boundary.
2. **Scenario**: you are choosing between an npm library and a Python sidecar and want the operational difference for a Node deployment.
3. **Scenario**: you need streaming in a web or edge runtime and need to know which options are compatible with edge constraints.

## Strengths

- Filters to what runs in the same runtime as a Node service, avoiding a sidecar you did not ask for.
- Makes edge and serverless constraints visible, since bundle-size and duration limits rule out options a normal deploy accepts.
- Notes that provider type errors only surface at build time if the SDK tracks the change.

## Limitations / When NOT to Use

- TypeScript tooling runs wherever Node runs, which is the main argument for it and also the main constraint: native addons and CPU-bound work are awkward.
- Edge and serverless runtimes impose bundle-size and duration limits that quietly rule out options a normal Node deployment would accept.
- Types are generated at build time, so an API change in an upstream provider surfaces as a type error only if the SDK tracks it; otherwise it surfaces at runtime.

## Integration Patterns

- Link a TypeScript-native option here from any entry where the JS client is the documented path.
- When an SDK changes its streaming contract, flag it here as well as in the tool entry, because the upgrade lands in application code.

## Resources

- Linked tool entries in the table below carry the authoritative detail

## Buzz & Reception

This page is a maintained routing surface; the tool table below is auto-refreshed and is not a popularity ranking.

<!-- AUTO-GENERATED TOOL TABLE BELOW — do not edit -->
| Tool | Phase | Jobs | Cost model | Free tier | Self-hostable | Open source | Stack | Verdict |
|---|---|---|---|---|---|---|---|---|
| [Activepieces](../orchestration/activepieces.md) | orchestration | orchestration, prototyping | freemium | Yes | Yes | Yes | typescript | solid-choice |
| [Agents-Anywhere](../orchestration/agents-anywhere.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | typescript | watching |
| [Agnes Harness Post-Training Workbench](../model-layer/agnes-harness-posttrain.md) | model layer | fine-tuning, evaluation | open-source | Yes | Yes | Yes | typescript | watching |
| [AI Engineering From Scratch](../dx-and-tooling/ai-engineering-from-scratch.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python, rust, typescript | recommended |
| [Hugging Face AI Sheets](../data-ingestion/aisheets.md) | data ingestion | data-labeling, prototyping | open-source | Yes | Yes | Yes | typescript | watching |
| [Amp](../dx-and-tooling/amp.md) | dx and tooling | prototyping, orchestration | freemium | Yes | No | No | typescript | solid-choice |
| [Anthropic API](../model-layer/anthropic-api.md) | model layer | production-serving, prototyping, structured-output | usage-based | No | No | No | python, typescript, polyglot | recommended |
| [AnythingLLM](../orchestration/anything-llm-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | typescript | best-in-class |
| [Arcade](../orchestration/arcade-ai.md) | orchestration | orchestration, security-and-guardrails | freemium | Yes | Yes | No | python, typescript | solid-choice |
| [Atomic Agent](../orchestration/atomic-agent-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | typescript | solid-choice |
| [BAML](../dx-and-tooling/baml.md) | dx and tooling | structured-output | open-source | Yes | Yes | Yes | python, typescript | recommended |
| [Basedash](../dx-and-tooling/basedash.md) | dx and tooling | structured-output | paid | No | Yes | No | typescript | watching |
| [Beam AI](../orchestration/beam-ai.md) | orchestration | orchestration, deployment | freemium | Yes | Yes | No | typescript | solid-choice |
| [Beam](../serving-and-deployment/beam-cloud.md) | serving and deployment | production-serving, deployment, orchestration | usage-based | No | Yes | No | python, typescript | solid-choice |
| [BeeAI Framework](../orchestration/beeai-framework.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python, typescript | recommended |
| [Browserbase](../data-ingestion/browserbase.md) | data ingestion | web-scraping | open-source | Yes | No | No | typescript | watching |
| [Browserless](../data-ingestion/browserless.md) | data ingestion | web-scraping | freemium | Yes | Yes | No | typescript, python, polyglot | solid-choice |
| [Chainlit](../dx-and-tooling/chainlit.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python, typescript | use-with-caution |
| [Chrome DevTools MCP](../dx-and-tooling/chrome-devtools-mcp.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | typescript | recommended |
| [Vesta Player (formerly Claude Artifact Player)](../dx-and-tooling/claude-artifact-player.md) | dx and tooling | structured-output | freemium | Yes | No | No | typescript | watching |
| [Claude Code](../dx-and-tooling/claude-code.md) | dx and tooling | prototyping | usage-based | No | No | No | typescript | best-in-class |
| [Cline](../dx-and-tooling/cline.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | typescript | recommended |
| [Cloudflare AI Gateway](../serving-and-deployment/cloudflare-ai-gateway.md) | serving and deployment | production-serving, deployment, monitoring | freemium | Yes | No | No | typescript | recommended |
| [Cloudflare AI Search](../data-ingestion/cloudflare-ai-search.md) | data ingestion | vector-search, web-scraping | freemium | Yes | No | No | typescript | solid-choice |
| [Cloudflare Workers AI](../serving-and-deployment/cloudflare-workers-ai.md) | serving and deployment | production-serving | usage-based | Yes | No | No | typescript | solid-choice |
| [Cloudflare Workflows](../orchestration/cloudflare-workflows.md) | orchestration | orchestration, deployment | freemium | Yes | No | No | typescript | solid-choice |
| [Codex Plugin for Claude Code](../dx-and-tooling/codex-plugin-cc.md) | dx and tooling | prototyping | freemium | Yes | No | Yes | typescript | recommended |
| [commonly](../orchestration/commonly.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | typescript | watching |
| [Composio](../orchestration/composio.md) | orchestration | orchestration | freemium | Yes | No | Yes | python, typescript | watching |
| [Conan](../evaluation-and-observability/conan.md) | evaluation and observability | monitoring, tracing | paid | Yes | No | No | typescript | watching |
| [Continue](../dx-and-tooling/continue-dev.md) | dx and tooling | prototyping | freemium | Yes | Yes | Yes | typescript | deprecated |
| [CopilotKit](../dx-and-tooling/copilotkit-tool.md) | dx and tooling | orchestration | open-source | Yes | Yes | Yes | typescript | best-in-class |
| [Corsair](../dx-and-tooling/corsair.md) | dx and tooling | orchestration, security-and-guardrails | open-source | Yes | Yes | Yes | typescript | recommended |
| [Coze](../orchestration/coze.md) | orchestration | orchestration, prototyping | freemium | Yes | Yes | Yes | typescript | solid-choice |
| [CSGHub](../serving-and-deployment/csghub.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | typescript, go, python | recommended |
| [Cursor](../dx-and-tooling/cursor.md) | dx and tooling | prototyping | freemium | Yes | No | No | typescript | recommended |
| [dbhub](../dx-and-tooling/dbhub.md) | dx and tooling | production-serving | open-source | Yes | Yes | Yes | typescript | recommended |
| [DocNano](../data-ingestion/docnano.md) | data ingestion | web-scraping, structured-output | open-source | Yes | Yes | Yes | python, typescript | watching |
| [DocsGPT](../orchestration/docsgpt.md) | orchestration | orchestration, vector-search | open-source | Yes | Yes | Yes | python, typescript | solid-choice |
| [Dropstone 3](../dx-and-tooling/dropstone-3.md) | dx and tooling | orchestration, prototyping | freemium | Yes | No | No | typescript | watching |
| [Dust](../orchestration/dust.md) | orchestration | orchestration, vector-search | freemium | Yes | No | No | typescript | solid-choice |
| [E2B](../orchestration/e2b.md) | orchestration | orchestration | usage-based | Yes | Yes | Yes | typescript, python, go | recommended |
| [Factory](../dx-and-tooling/factory.md) | dx and tooling | prototyping, orchestration | freemium | Yes | No | No | typescript | solid-choice |
| [fal](../serving-and-deployment/fal-ai.md) | serving and deployment | production-serving, deployment | usage-based | No | No | No | python, typescript | solid-choice |
| [fast-prompt-guard](../evaluation-and-observability/fast-prompt-guard.md) | evaluation and observability | security-and-guardrails | open-source | Yes | Yes | Yes | typescript | watching |
| [Firecrawl](../data-ingestion/firecrawl-tool.md) | data ingestion | web-scraping | freemium | Yes | Yes | Yes | typescript | recommended |
| [Fireworks AI](../serving-and-deployment/fireworks-ai.md) | serving and deployment | production-serving | usage-based | No | No | No | python, typescript | solid-choice |
| [Flowise](../orchestration/flowise.md) | orchestration | orchestration, prototyping | open-source | Yes | Yes | Yes | typescript | use-with-caution |
| [Gemini API](../model-layer/gemini-api.md) | model layer | production-serving, prototyping, structured-output | usage-based | Yes | No | No | python, typescript, java, go | recommended |
| [Gemini CLI](../dx-and-tooling/gemini-cli.md) | dx and tooling | prototyping | usage-based | No | No | Yes | typescript | use-with-caution |
| [Firebase Genkit](../orchestration/genkit-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | typescript, go, python | recommended |
| [GitHub Copilot](../dx-and-tooling/github-copilot.md) | dx and tooling | prototyping | freemium | Yes | No | No | typescript, python, polyglot | solid-choice |
| [Gumloop](../orchestration/gumloop.md) | orchestration | orchestration, prototyping | freemium | Yes | No | No | typescript | solid-choice |
| [Harness SDK](../orchestration/harness-sdk.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python, typescript | recommended |
| [Hatchet](../orchestration/hatchet.md) | orchestration | orchestration, deployment | freemium | Yes | Yes | Yes | go, python, typescript | solid-choice |
| [Hugging Face Inference Endpoints](../serving-and-deployment/hf-inference-endpoints.md) | serving and deployment | deployment, production-serving | usage-based | Yes | No | No | python, typescript | recommended |
| [Honcho](../orchestration/honcho.md) | orchestration | memory-management, orchestration | freemium | Yes | Yes | Yes | python, typescript | solid-choice |
| [HoneyHive](../evaluation-and-observability/honeyhive.md) | evaluation and observability | evaluation, tracing, monitoring | freemium | Yes | Yes | No | python, typescript | solid-choice |
| [Humanloop](../evaluation-and-observability/humanloop.md) | evaluation and observability | prompt-management, evaluation | paid | No | No | No | python, typescript | solid-choice |
| [Hyperbrowser](../data-ingestion/hyperbrowser.md) | data ingestion | web-scraping | usage-based | Yes | No | No | python, typescript | solid-choice |
| [Inngest](../orchestration/inngest.md) | orchestration | orchestration, deployment | freemium | Yes | Yes | No | typescript, python, go | solid-choice |
| [Instructor](../dx-and-tooling/instructor.md) | dx and tooling | structured-output | open-source | Yes | Yes | Yes | python, typescript | best-in-class |
| [Jan](../dx-and-tooling/jan.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | typescript, rust | solid-choice |
| [Judgment](../evaluation-and-observability/judgeval.md) | evaluation and observability | evaluation, tracing, monitoring | freemium | Yes | No | No | python, typescript | solid-choice |
| [Kimi Code](../dx-and-tooling/kimi-code.md) | dx and tooling | prototyping | paid | No | No | Yes | typescript | solid-choice |
| [Lamatic](../orchestration/lamatic.md) | orchestration | orchestration, prototyping | freemium | Yes | Yes | No | typescript, python, go | solid-choice |
| [Laminar](../evaluation-and-observability/laminar.md) | evaluation and observability | tracing, monitoring, evaluation | open-source | Yes | Yes | Yes | typescript, python | solid-choice |
| [LangChain](../orchestration/langchain-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python, typescript | best-in-class |
| [Langflow](../orchestration/langflow.md) | orchestration | orchestration, prototyping | open-source | Yes | Yes | Yes | python, typescript | solid-choice |
| [Langfuse Prompts](../dx-and-tooling/langfuse-prompts.md) | dx and tooling | prompt-management | freemium | Yes | Yes | Yes | python, typescript | recommended |
| [LangSmith](../evaluation-and-observability/langsmith.md) | evaluation and observability | evaluation, tracing, monitoring | freemium | Yes | No | No | python, typescript | recommended |
| [LangSmith Hub](../dx-and-tooling/langsmith-hub.md) | dx and tooling | prompt-management | freemium | Yes | No | No | python, typescript | recommended |
| [LangWatch](../evaluation-and-observability/langwatch.md) | evaluation and observability | evaluation, tracing | open-source | Yes | Yes | Yes | python, typescript | solid-choice |
| [Latitude](../evaluation-and-observability/latitude.md) | evaluation and observability | evaluation, tracing, monitoring | freemium | Yes | Yes | Yes | typescript | solid-choice |
| [Lindy](../orchestration/lindy.md) | orchestration | orchestration, prototyping | freemium | Yes | No | No | typescript | solid-choice |
| [LlamaIndex](../orchestration/llama-index.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python, typescript | best-in-class |
| [LLM Gateway](../serving-and-deployment/llmgateway.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | typescript | solid-choice |
| [LM Studio](../dx-and-tooling/lm-studio.md) | dx and tooling | prototyping | freemium | Yes | Yes | No | typescript, cpp | recommended |
| [Make](../orchestration/make.md) | orchestration | orchestration, prototyping | freemium | Yes | No | No | typescript | solid-choice |
| [Malm](../evaluation-and-observability/malm.md) | evaluation and observability | evaluation | open-source | Yes | Yes | Yes | typescript | watching |
| [Mastra](../orchestration/mastra-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | typescript | recommended |
| [mcp-use](../dx-and-tooling/mcp-use.md) | dx and tooling | prototyping, orchestration | open-source | Yes | Yes | Yes | typescript | solid-choice |
| [Mem0](../orchestration/mem0.md) | orchestration | memory-management | freemium | Yes | Yes | Yes | python, typescript | recommended |
| [Memoriq](../orchestration/memoriq.md) | orchestration | memory-management | open-source | Yes | Yes | Yes | typescript | watching |
| [MiMo Code](../dx-and-tooling/mimo-code.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | typescript | solid-choice |
| [Mistral AI](../model-layer/mistral-ai.md) | model layer | production-serving, prototyping | usage-based | No | No | No | python, typescript, polyglot | solid-choice |
| [Mixedbread](../data-ingestion/mixedbread.md) | data ingestion | vector-search, memory-management | usage-based | Yes | No | No | python, typescript | solid-choice |
| [Muxlio](../orchestration/muxlio.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | go, typescript | watching |
| [n8n](../orchestration/n8n.md) | orchestration | orchestration, prototyping | self-hostable | Yes | Yes | Yes | typescript | recommended |
| [Nod](../orchestration/nod.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | typescript | watching |
| [OCR Arena](../data-ingestion/ocr-arena.md) | data ingestion | evaluation, web-scraping | freemium | Yes | No | No | typescript | solid-choice |
| [Extend OfficeKit](../data-ingestion/officekit.md) | data ingestion | web-scraping, structured-output | freemium | Yes | Yes | Yes | typescript, rust, python | watching |
| [Open Notebook](../dx-and-tooling/open-notebook.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python, typescript | solid-choice |
| [Open WebUI](../dx-and-tooling/open-webui.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python, typescript | best-in-class |
| [OpenAgents](../orchestration/openagents.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | typescript | watching |
| [OpenAI Agents API](../orchestration/openai-agents-api.md) | orchestration | orchestration, deployment | usage-based | No | No | No | python, typescript | watching |
| [OpenAI API](../model-layer/openai-api.md) | model layer | production-serving, prototyping, structured-output | usage-based | No | No | No | python, typescript, polyglot | recommended |
| [OpenPond](../model-layer/openpond.md) | model layer | fine-tuning, evaluation, deployment | usage-based | Yes | Yes | Yes | typescript | solid-choice |
| [OpenRouter](../model-layer/openrouter.md) | model layer | production-serving, prototyping | usage-based | Yes | No | No | typescript, python, polyglot | recommended |
| [OpenUI](../dx-and-tooling/openui.md) | dx and tooling | prototyping, structured-output | open-source | Yes | Yes | Yes | python, typescript | solid-choice |
| [OpenWork](../orchestration/openwork.md) | orchestration | orchestration, deployment | freemium | Yes | Yes | Yes | typescript | solid-choice |
| [Orca](../dx-and-tooling/orca.md) | dx and tooling | orchestration | open-source | Yes | Yes | Yes | typescript | watching |
| [Orkas](../orchestration/orkas.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | typescript | solid-choice |
| [Pinecone](../data-ingestion/pinecone.md) | data ingestion | vector-search | freemium | Yes | No | No | python, typescript | recommended |
| [PingAlert Agent Guard](../evaluation-and-observability/pingalert-agent-guard.md) | evaluation and observability | security-and-guardrails, orchestration | open-source | Yes | Yes | Yes | go, python, typescript | watching |
| [Playwright](../data-ingestion/playwright.md) | data ingestion | web-scraping | open-source | Yes | Yes | Yes | typescript, python | recommended |
| [POML](../dx-and-tooling/poml.md) | dx and tooling | prompt-management, structured-output | open-source | Yes | Yes | Yes | typescript, python | solid-choice |
| [Portkey](../serving-and-deployment/portkey.md) | serving and deployment | prompt-management, monitoring | freemium | Yes | Yes | Yes | python, typescript | recommended |
| [PromptBranch](../dx-and-tooling/promptbranch.md) | dx and tooling | prompt-management, evaluation | open-source | Yes | Yes | Yes | typescript | watching |
| [promptfoo](../evaluation-and-observability/promptfoo.md) | evaluation and observability | evaluation | open-source | Yes | Yes | Yes | typescript | recommended |
| [PromptKit](../dx-and-tooling/promptkit.md) | dx and tooling | prompt-management | open-source | Yes | Yes | Yes | typescript | watching |
| [PromptLayer](../dx-and-tooling/promptlayer.md) | dx and tooling | prompt-management | freemium | No | No | No | python, typescript | deprecated |
| [PromptPro](../dx-and-tooling/promptpro.md) | dx and tooling | prompt-management | open-source | Yes | Yes | Yes | typescript, rust | watching |
| [Prompty](../dx-and-tooling/prompty.md) | dx and tooling | prompt-management, evaluation, prototyping | open-source | Yes | Yes | Yes | typescript, python | solid-choice |
| [Puppeteer](../data-ingestion/puppeteer.md) | data ingestion | web-scraping | open-source | Yes | Yes | Yes | typescript | recommended |
| [Pydantic Logfire](../evaluation-and-observability/pydantic-logfire.md) | evaluation and observability | tracing, monitoring, evaluation | freemium | Yes | Yes | No | python, typescript | solid-choice |
| [Qursor](../dx-and-tooling/qursor.md) | dx and tooling | structured-output | freemium | Yes | No | No | typescript | watching |
| [Qwen Code](../dx-and-tooling/qwen-code.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | typescript | solid-choice |
| [Rebuff](../evaluation-and-observability/rebuff.md) | evaluation and observability | security-and-guardrails | open-source | Yes | Yes | Yes | python, typescript | use-with-caution |
| [Recursi](../dx-and-tooling/recursi.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | typescript | deprecated |
| [Relevance AI](../orchestration/relevance-ai.md) | orchestration | orchestration, prototyping | paid | No | No | No | typescript | solid-choice |
| [Replicate](../serving-and-deployment/replicate.md) | serving and deployment | deployment, production-serving | usage-based | No | No | No | python, typescript | solid-choice |
| [Repomix](../dx-and-tooling/repomix.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | typescript | recommended |
| [Restate](../orchestration/restate.md) | orchestration | orchestration, deployment | freemium | Yes | Yes | No | rust, typescript, java | solid-choice |
| [Retool Agents](../orchestration/retool-agents.md) | orchestration | orchestration, deployment | usage-based | Yes | Yes | No | typescript | solid-choice |
| [Roark](../evaluation-and-observability/roark.md) | evaluation and observability | evaluation, monitoring | usage-based | Yes | No | No | typescript, python | solid-choice |
| [rowboat](../orchestration/rowboat.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | typescript | recommended |
| [Scalekit AgentKit](../orchestration/scalekit.md) | orchestration | orchestration, security-and-guardrails | freemium | Yes | Yes | No | python, typescript | solid-choice |
| [Sim](../orchestration/sim.md) | orchestration | orchestration, prototyping, deployment | freemium | Yes | Yes | Yes | typescript | solid-choice |
| [Stack AI](../orchestration/stack-ai.md) | orchestration | orchestration, deployment | freemium | Yes | Yes | No | typescript | solid-choice |
| [Steel](../data-ingestion/steel.md) | data ingestion | web-scraping | usage-based | Yes | Yes | Yes | typescript, python | solid-choice |
| [Superlog](../evaluation-and-observability/superlog.md) | evaluation and observability | monitoring, tracing | open-source | Yes | Yes | Yes | typescript | watching |
| [Tabstack](../data-ingestion/tabstack.md) | data ingestion | web-scraping | freemium | Yes | Yes | Yes | typescript | watching |
| [TencentDB Agent Memory](../dx-and-tooling/tencentdb-agent-memory.md) | dx and tooling | memory-management | open-source | Yes | Yes | Yes | typescript | watching |
| [traceroot](../evaluation-and-observability/traceroot.md) | evaluation and observability | tracing, monitoring, evaluation | freemium | Yes | Yes | Yes | python, typescript | solid-choice |
| [TRAWL](../data-ingestion/trawl.md) | data ingestion | web-scraping | open-source | Yes | Yes | Yes | typescript | solid-choice |
| [Tray.ai](../orchestration/tray-ai.md) | orchestration | orchestration, deployment | freemium | Yes | No | No | typescript | solid-choice |
| [Trigger.dev](../orchestration/trigger-dev.md) | orchestration | orchestration, deployment | freemium | Yes | Yes | Yes | typescript, python | solid-choice |
| [unrefuse](../dx-and-tooling/unrefuse.md) | dx and tooling | orchestration | self-hostable | Yes | Yes | No | typescript | watching |
| [Vaani](../dx-and-tooling/vaani.md) | dx and tooling | structured-output | open-source | Yes | Yes | Yes | typescript | watching |
| [Valyu](../data-ingestion/valyu.md) | data ingestion | web-scraping | usage-based | Yes | No | No | python, typescript, go, rust | solid-choice |
| [Vercel](../serving-and-deployment/vercel.md) | serving and deployment | deployment, production-serving | freemium | Yes | No | No | typescript | best-in-class |
| [Vercel AI Gateway](../serving-and-deployment/vercel-ai-gateway.md) | serving and deployment | production-serving, deployment, orchestration | usage-based | Yes | No | No | typescript | solid-choice |
| [Vercel Workflows](../orchestration/vercel-workflows.md) | orchestration | orchestration, deployment | usage-based | Yes | No | No | typescript, python | solid-choice |
| [VoltAgent](../orchestration/voltagent.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | typescript | solid-choice |
| [Webxtract](../data-ingestion/webxtract.md) | data ingestion | web-scraping, structured-output | open-source | Yes | Yes | Yes | typescript | watching |
| [Windmill](../orchestration/windmill.md) | orchestration | orchestration, deployment | freemium | Yes | Yes | Yes | python, typescript, go | solid-choice |
| [Windsurf](../dx-and-tooling/windsurf.md) | dx and tooling | prototyping | freemium | Yes | No | No | typescript | solid-choice |
| [xAI API](../model-layer/xai.md) | model layer | production-serving, prototyping | usage-based | No | No | No | python, typescript, polyglot | solid-choice |
| [Xquik](../data-ingestion/xquik.md) | data ingestion | web-scraping | usage-based | No | No | No | typescript | use-with-caution |
| [Zep](../orchestration/zep.md) | orchestration | memory-management | usage-based | Yes | Yes | Yes | python, typescript | recommended |
