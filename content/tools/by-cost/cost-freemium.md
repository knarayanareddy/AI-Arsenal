---
id: "cost-freemium"
title: "Tools by Cost — Freemium"
entry_type: "guide"
section: "tools"
description: "Tools in the Arsenal filtered by Cost facet Freemium, with an auto-generated routing table that keeps this page current"
tags:
  - llm
  - data
added_date: "2026-07-07"
last_reviewed: "2026-12-27"
added_by: "maintainer"
status: "active"
---

## Overview

The shortlist of tooling with a free tier, grouped because the free tier is usually the first thing a team evaluates and the least reliable thing to plan around. Entries here are grouped by what the free tier actually gets you, and by the point at which the free-to-paid step becomes expensive enough to reconsider the architecture.

## Why It's in the Arsenal

Free tiers are the most common first contact with a tool and the least reliable basis for a plan, because the limits are rarely contractual and the migration off them is rarely graceful. Grouping by cost model makes the free-to-paid step explicit, which is the point at which a prototype architecture starts costing more than the tool did.

## Key Features

- Every entry documents what the free tier includes, because the limit that matters is rarely the headline number.
- The point at which the free-to-paid step is large enough to change your architecture is called out per entry.
- Data retention and handling on the free tier are treated as adoption blockers, not as footnotes.

## Architecture / How It Works

Each entry records what the free tier includes and where the free-to-paid step lands, because those two facts are what determine whether the tier is a trial or an operating model. The page is generated from the cost-model and free-tier frontmatter facets, so the limit information is as current as the tool entries themselves.

## Getting Started

Pick a tool from the table below and validate it with a small proof of concept before adoption.

## Use Cases

1. **Scenario**: you want to prototype on a free tier and need to know which limits you will actually hit first.
2. **Scenario**: you are deciding whether a free tier is a viable long-term operating model or only a trial.
3. **Scenario**: you need to know whether a free tier's data handling and retention meet your compliance requirements.

## Strengths

- Separates the trial benefit from a sustainable operating model, which are different things with the same price.
- Makes retention and data handling a first-class consideration, since a free tier often fails compliance before it fails on cost.
- Notes where the free-to-paid step is large, which is where free-tier-led architecture decisions go wrong.

## Limitations / When NOT to Use

- Free-tier limits change without notice and are rarely documented as a contract, so a plan built on one is a plan with an external dependency.
- The jump from free to paid is often a large price step, so the free tier may not lead to the paid tier at a useful point.
- Free tiers frequently differ in more than price — retention, rate limits, feature gating — and the differences are what break the migration.

## Integration Patterns

- Link a free-tier tool here from an entry whose free limits affect the design, particularly where rate limits shape the architecture.
- Keep the free-tier limits current: they change without notice and stale limits here become stale assumptions in product design.

## Resources

- Linked tool entries in the table below carry the authoritative detail

## Buzz & Reception

This page is a maintained routing surface; the tool table below is auto-refreshed and is not a popularity ranking.

<!-- AUTO-GENERATED TOOL TABLE BELOW — do not edit -->
| Tool | Phase | Jobs | Cost model | Free tier | Self-hostable | Open source | Stack | Verdict |
|---|---|---|---|---|---|---|---|---|
| [Activepieces](../orchestration/activepieces.md) | orchestration | orchestration, prototyping | freemium | Yes | Yes | Yes | typescript | solid-choice |
| [Agent Browser Shield](../data-ingestion/agent-browser-shield.md) | data ingestion | security-and-guardrails, web-scraping | freemium | Yes | Yes | No | python | watching |
| [Agent Leak Scanner](../evaluation-and-observability/agent-leak-scan.md) | evaluation and observability | security-and-guardrails | freemium | Yes | Yes | Yes | python | watching |
| [agentgateway](../serving-and-deployment/agentgateway.md) | serving and deployment | production-serving, deployment | freemium | Yes | Yes | Yes | rust | recommended |
| [AgentOps](../evaluation-and-observability/agentops.md) | evaluation and observability | tracing, monitoring, evaluation | freemium | Yes | Yes | Yes | python | watching |
| [AGNT.Hub](../orchestration/agnt-hub.md) | orchestration | orchestration, security-and-guardrails | freemium | Yes | No | No | python | watching |
| [Amp](../dx-and-tooling/amp.md) | dx and tooling | prototyping, orchestration | freemium | Yes | No | No | typescript | solid-choice |
| [Apify](../data-ingestion/apify.md) | data ingestion | web-scraping, data-labeling | freemium | Yes | No | No | polyglot | solid-choice |
| [Arcade](../orchestration/arcade-ai.md) | orchestration | orchestration, security-and-guardrails | freemium | Yes | Yes | No | python, typescript | solid-choice |
| [Arize AX](../evaluation-and-observability/arize-ax.md) | evaluation and observability | evaluation, tracing, monitoring | freemium | Yes | Yes | No | polyglot | solid-choice |
| [Beam AI](../orchestration/beam-ai.md) | orchestration | orchestration, deployment | freemium | Yes | Yes | No | typescript | solid-choice |
| [BentoML](../serving-and-deployment/bentoml.md) | serving and deployment | deployment, production-serving | freemium | Yes | Yes | Yes | python | recommended |
| [Bifrost](../serving-and-deployment/bifrost.md) | serving and deployment | production-serving, deployment | freemium | Yes | Yes | Yes | go | solid-choice |
| [Browserless](../data-ingestion/browserless.md) | data ingestion | web-scraping | freemium | Yes | Yes | No | typescript, python, polyglot | solid-choice |
| [Camunda](../orchestration/camunda.md) | orchestration | orchestration, deployment | freemium | Yes | Yes | No | java | solid-choice |
| [Chord](../orchestration/chord.md) | orchestration | orchestration | freemium | Yes | No | No | polyglot | watching |
| [Vesta Player (formerly Claude Artifact Player)](../dx-and-tooling/claude-artifact-player.md) | dx and tooling | structured-output | freemium | Yes | No | No | typescript | watching |
| [ClearML](../model-layer/clearml.md) | model layer | model-registry, orchestration | freemium | Yes | Yes | Yes | python | solid-choice |
| [Cloudflare AI Gateway](../serving-and-deployment/cloudflare-ai-gateway.md) | serving and deployment | production-serving, deployment, monitoring | freemium | Yes | No | No | typescript | recommended |
| [Cloudflare AI Search](../data-ingestion/cloudflare-ai-search.md) | data ingestion | vector-search, web-scraping | freemium | Yes | No | No | typescript | solid-choice |
| [Cloudflare Workflows](../orchestration/cloudflare-workflows.md) | orchestration | orchestration, deployment | freemium | Yes | No | No | typescript | solid-choice |
| [Code Arena](../evaluation-and-observability/code-arena.md) | evaluation and observability | evaluation | freemium | Yes | No | No | python | watching |
| [CodeRabbit](../dx-and-tooling/coderabbit.md) | dx and tooling | evaluation, monitoring | freemium | Yes | No | No | polyglot | solid-choice |
| [Codex Plugin for Claude Code](../dx-and-tooling/codex-plugin-cc.md) | dx and tooling | prototyping | freemium | Yes | No | Yes | typescript | recommended |
| [Composio](../orchestration/composio.md) | orchestration | orchestration | freemium | Yes | No | Yes | python, typescript | watching |
| [Confident AI](../evaluation-and-observability/confident-ai.md) | evaluation and observability | evaluation, monitoring | freemium | Yes | No | No | polyglot | solid-choice |
| [Continue](../dx-and-tooling/continue-dev.md) | dx and tooling | prototyping | freemium | Yes | Yes | Yes | typescript | deprecated |
| [Coze](../orchestration/coze.md) | orchestration | orchestration, prototyping | freemium | Yes | Yes | Yes | typescript | solid-choice |
| [Crush](../dx-and-tooling/crush.md) | dx and tooling | prototyping | freemium | Yes | Yes | No | go | solid-choice |
| [Cursor](../dx-and-tooling/cursor.md) | dx and tooling | prototyping | freemium | Yes | No | No | typescript | recommended |
| [Dagster](../orchestration/dagster.md) | orchestration | orchestration | freemium | Yes | Yes | Yes | python | recommended |
| [Deepchecks](../evaluation-and-observability/deepchecks.md) | evaluation and observability | evaluation, monitoring | freemium | Yes | Yes | Yes | python | solid-choice |
| [Devin](../dx-and-tooling/devin.md) | dx and tooling | prototyping | freemium | Yes | No | No | polyglot | solid-choice |
| [Dockazor](../orchestration/dockazor.md) | orchestration | orchestration | freemium | Yes | No | No | swift | solid-choice |
| [Dropstone 3](../dx-and-tooling/dropstone-3.md) | dx and tooling | orchestration, prototyping | freemium | Yes | No | No | typescript | watching |
| [Dust](../orchestration/dust.md) | orchestration | orchestration, vector-search | freemium | Yes | No | No | typescript | solid-choice |
| [Elasticsearch](../data-ingestion/elasticsearch.md) | data ingestion | vector-search | freemium | Yes | Yes | Yes | java | solid-choice |
| [Empromptu AI](../orchestration/empromptu-ai.md) | orchestration | orchestration, deployment | freemium | Yes | No | No | python | watching |
| [Enkrypt AI](../evaluation-and-observability/enkrypt-ai.md) | evaluation and observability | security-and-guardrails, evaluation, monitoring | freemium | Yes | Yes | No | polyglot | solid-choice |
| [Evidently](../evaluation-and-observability/evidently.md) | evaluation and observability | evaluation, monitoring | freemium | Yes | Yes | Yes | python | recommended |
| [Factory](../dx-and-tooling/factory.md) | dx and tooling | prototyping, orchestration | freemium | Yes | No | No | typescript | solid-choice |
| [Fiddler AI](../evaluation-and-observability/fiddler-ai.md) | evaluation and observability | evaluation, monitoring, security-and-guardrails | freemium | Yes | Yes | No | python | solid-choice |
| [FiftyOne](../data-ingestion/fiftyone.md) | data ingestion | data-labeling, evaluation, vector-search | freemium | Yes | Yes | Yes | python | recommended |
| [Firecrawl](../data-ingestion/firecrawl-tool.md) | data ingestion | web-scraping | freemium | Yes | Yes | Yes | typescript | recommended |
| [Galileo](../evaluation-and-observability/galileo.md) | evaluation and observability | evaluation, monitoring | freemium | Yes | No | No | python | solid-choice |
| [Galtea](../evaluation-and-observability/galtea.md) | evaluation and observability | evaluation, monitoring, security-and-guardrails | freemium | Yes | Yes | No | python | watching |
| [GitHub Copilot](../dx-and-tooling/github-copilot.md) | dx and tooling | prototyping | freemium | Yes | No | No | typescript, python, polyglot | solid-choice |
| [Google Pomelli](../dx-and-tooling/google-pomelli-2-0.md) | dx and tooling | prototyping | freemium | Yes | No | No | python | watching |
| [Graphite](../dx-and-tooling/graphite.md) | dx and tooling | evaluation, monitoring | freemium | Yes | No | No | polyglot | solid-choice |
| [Greptile](../dx-and-tooling/greptile.md) | dx and tooling | evaluation, monitoring | freemium | Yes | Yes | No | polyglot | solid-choice |
| [Guardrails AI](../evaluation-and-observability/guardrails-ai.md) | evaluation and observability | security-and-guardrails, structured-output | freemium | Yes | Yes | Yes | python | recommended |
| [Gumloop](../orchestration/gumloop.md) | orchestration | orchestration, prototyping | freemium | Yes | No | No | typescript | solid-choice |
| [Hatchet](../orchestration/hatchet.md) | orchestration | orchestration, deployment | freemium | Yes | Yes | Yes | go, python, typescript | solid-choice |
| [Honcho](../orchestration/honcho.md) | orchestration | memory-management, orchestration | freemium | Yes | Yes | Yes | python, typescript | solid-choice |
| [HoneyHive](../evaluation-and-observability/honeyhive.md) | evaluation and observability | evaluation, tracing, monitoring | freemium | Yes | Yes | No | python, typescript | solid-choice |
| [Hugging Face Hub](../model-layer/hugging-face-hub.md) | model layer | model-registry | freemium | Yes | No | No | python | best-in-class |
| [Ideogram](../model-layer/ideogram.md) | model layer | production-serving | freemium | Yes | No | No | python | watching |
| [Ideogram AI](../model-layer/ideogram-ai.md) | model layer | production-serving | freemium | Yes | No | No | python | watching |
| [Inngest](../orchestration/inngest.md) | orchestration | orchestration, deployment | freemium | Yes | Yes | No | typescript, python, go | solid-choice |
| [Jina AI Reader](../data-ingestion/jina-reader.md) | data ingestion | web-scraping | freemium | Yes | No | No | polyglot | recommended |
| [Judgment](../evaluation-and-observability/judgeval.md) | evaluation and observability | evaluation, tracing, monitoring | freemium | Yes | No | No | python, typescript | solid-choice |
| [Jules](../dx-and-tooling/jules.md) | dx and tooling | prototyping | freemium | Yes | No | No | polyglot | solid-choice |
| [Junie](../dx-and-tooling/junie.md) | dx and tooling | prototyping | freemium | Yes | No | No | polyglot | solid-choice |
| [Kimi K2.5](../model-layer/kimi-k2-5.md) | model layer | production-serving, orchestration | freemium | Yes | No | No | python | watching |
| [Kiro](../dx-and-tooling/kiro.md) | dx and tooling | prototyping | freemium | Yes | No | No | polyglot | solid-choice |
| [Label Studio](../data-ingestion/label-studio.md) | data ingestion | data-labeling | freemium | Yes | Yes | Yes | python | recommended |
| [Lamatic](../orchestration/lamatic.md) | orchestration | orchestration, prototyping | freemium | Yes | Yes | No | typescript, python, go | solid-choice |
| [Langfuse Prompts](../dx-and-tooling/langfuse-prompts.md) | dx and tooling | prompt-management | freemium | Yes | Yes | Yes | python, typescript | recommended |
| [LangSmith](../evaluation-and-observability/langsmith.md) | evaluation and observability | evaluation, tracing, monitoring | freemium | Yes | No | No | python, typescript | recommended |
| [LangSmith Hub](../dx-and-tooling/langsmith-hub.md) | dx and tooling | prompt-management | freemium | Yes | No | No | python, typescript | recommended |
| [Latitude](../evaluation-and-observability/latitude.md) | evaluation and observability | evaluation, tracing, monitoring | freemium | Yes | Yes | Yes | typescript | solid-choice |
| [Lindy](../orchestration/lindy.md) | orchestration | orchestration, prototyping | freemium | Yes | No | No | typescript | solid-choice |
| [LM Studio](../dx-and-tooling/lm-studio.md) | dx and tooling | prototyping | freemium | Yes | Yes | No | typescript, cpp | recommended |
| [Make](../orchestration/make.md) | orchestration | orchestration, prototyping | freemium | Yes | No | No | typescript | solid-choice |
| [Manus](../orchestration/manus.md) | orchestration | prototyping, orchestration | freemium | Yes | No | No | python | watching |
| [Marqo](../data-ingestion/marqo.md) | data ingestion | vector-search | freemium | Yes | Yes | Yes | python | solid-choice |
| [Meilisearch](../data-ingestion/meilisearch.md) | data ingestion | vector-search | freemium | Yes | Yes | Yes | rust | recommended |
| [Mem0](../orchestration/mem0.md) | orchestration | memory-management | freemium | Yes | Yes | Yes | python, typescript | recommended |
| [Multica](../orchestration/multica.md) | orchestration | orchestration, monitoring | freemium | Yes | Yes | No | go | solid-choice |
| [Obot](../serving-and-deployment/obot.md) | serving and deployment | deployment, orchestration, security-and-guardrails | freemium | Yes | Yes | Yes | go | solid-choice |
| [OCR Arena](../data-ingestion/ocr-arena.md) | data ingestion | evaluation, web-scraping | freemium | Yes | No | No | typescript | solid-choice |
| [Octen](../data-ingestion/octen.md) | data ingestion | web-scraping | freemium | Yes | No | No | polyglot | solid-choice |
| [Extend OfficeKit](../data-ingestion/officekit.md) | data ingestion | web-scraping, structured-output | freemium | Yes | Yes | Yes | typescript, rust, python | watching |
| [OpenGuardrails](../evaluation-and-observability/openguardrails.md) | evaluation and observability | security-and-guardrails, evaluation | freemium | Yes | Yes | Yes | polyglot | solid-choice |
| [OpenNöe](../orchestration/opennoe.md) | orchestration | memory-management, orchestration | freemium | Yes | No | No | polyglot | watching |
| [OpenWork](../orchestration/openwork.md) | orchestration | orchestration, deployment | freemium | Yes | Yes | Yes | typescript | solid-choice |
| [OrchestraML](../orchestration/orchestraml.md) | orchestration | orchestration, fine-tuning | freemium | Yes | No | No | python | watching |
| [Pinecone](../data-ingestion/pinecone.md) | data ingestion | vector-search | freemium | Yes | No | No | python, typescript | recommended |
| [Pipedream Connect](../orchestration/pipedream-connect.md) | orchestration | orchestration, deployment | freemium | Yes | No | No | polyglot | solid-choice |
| [Portkey](../serving-and-deployment/portkey.md) | serving and deployment | prompt-management, monitoring | freemium | Yes | Yes | Yes | python, typescript | recommended |
| [Prefect](../orchestration/prefect.md) | orchestration | orchestration | freemium | Yes | Yes | Yes | python | recommended |
| [PromptLayer](../dx-and-tooling/promptlayer.md) | dx and tooling | prompt-management | freemium | No | No | No | python, typescript | deprecated |
| [ProofAgent](../evaluation-and-observability/proofagent.md) | evaluation and observability | evaluation, security-and-guardrails, monitoring | freemium | Yes | Yes | No | python | watching |
| [Provael](../evaluation-and-observability/provael.md) | evaluation and observability | security-and-guardrails, evaluation | freemium | Yes | Yes | Yes | python | solid-choice |
| [Pydantic Logfire](../evaluation-and-observability/pydantic-logfire.md) | evaluation and observability | tracing, monitoring, evaluation | freemium | Yes | Yes | No | python, typescript | solid-choice |
| [Qoder](../dx-and-tooling/qoder.md) | dx and tooling | prototyping | freemium | Yes | No | No | polyglot | solid-choice |
| [Qovery](../serving-and-deployment/qovery.md) | serving and deployment | production-serving, deployment, orchestration | freemium | Yes | No | No | polyglot | solid-choice |
| [Qursor](../dx-and-tooling/qursor.md) | dx and tooling | structured-output | freemium | Yes | No | No | typescript | watching |
| [Qwen 3](../model-layer/qwen-3.md) | model layer | production-serving | freemium | Yes | No | No | python | watching |
| [Restate](../orchestration/restate.md) | orchestration | orchestration, deployment | freemium | Yes | Yes | No | rust, typescript, java | solid-choice |
| [Scalekit AgentKit](../orchestration/scalekit.md) | orchestration | orchestration, security-and-guardrails | freemium | Yes | Yes | No | python, typescript | solid-choice |
| [SeaTicket](../orchestration/seaticket.md) | orchestration | orchestration | freemium | Yes | Yes | Yes | python | watching |
| [ShellMate](../dx-and-tooling/shellmate.md) | dx and tooling | production-serving | freemium | Yes | No | No | python | watching |
| [Sim](../orchestration/sim.md) | orchestration | orchestration, prototyping, deployment | freemium | Yes | Yes | Yes | typescript | solid-choice |
| [Sourcery](../dx-and-tooling/sourcery.md) | dx and tooling | evaluation, security-and-guardrails | freemium | Yes | Yes | No | polyglot | solid-choice |
| [Spotlight by Backplanes](../evaluation-and-observability/spotlight-by-backplanes.md) | evaluation and observability | tracing, monitoring | freemium | Yes | No | No | python | watching |
| [Stack AI](../orchestration/stack-ai.md) | orchestration | orchestration, deployment | freemium | Yes | Yes | No | typescript | solid-choice |
| [Streamlit](../dx-and-tooling/streamlit.md) | dx and tooling | prototyping | freemium | Yes | Yes | Yes | python | recommended |
| [Tabstack](../data-ingestion/tabstack.md) | data ingestion | web-scraping | freemium | Yes | Yes | Yes | typescript | watching |
| [Taskade](../orchestration/taskade.md) | orchestration | orchestration, prototyping | freemium | Yes | No | No | polyglot | solid-choice |
| [Tavily](../data-ingestion/tavily.md) | data ingestion | web-scraping | freemium | Yes | No | No | python | recommended |
| [Testkube](../evaluation-and-observability/testkube.md) | evaluation and observability | evaluation, monitoring | freemium | Yes | Yes | Yes | go | solid-choice |
| [traceroot](../evaluation-and-observability/traceroot.md) | evaluation and observability | tracing, monitoring, evaluation | freemium | Yes | Yes | Yes | python, typescript | solid-choice |
| [Trae](../dx-and-tooling/trae.md) | dx and tooling | prototyping | freemium | Yes | No | No | polyglot | solid-choice |
| [Tray.ai](../orchestration/tray-ai.md) | orchestration | orchestration, deployment | freemium | Yes | No | No | typescript | solid-choice |
| [Trigger.dev](../orchestration/trigger-dev.md) | orchestration | orchestration, deployment | freemium | Yes | Yes | Yes | typescript, python | solid-choice |
| [TrueFoundry MCP Gateway](../serving-and-deployment/truefoundry-mcp-gateway.md) | serving and deployment | deployment, production-serving, security-and-guardrails | freemium | Yes | Yes | No | polyglot | solid-choice |
| [Tyk AI Gateway](../serving-and-deployment/tyk-ai-gateway.md) | serving and deployment | production-serving, deployment, orchestration | freemium | Yes | Yes | Yes | go | solid-choice |
| [Typesense](../data-ingestion/typesense.md) | data ingestion | vector-search | freemium | Yes | Yes | Yes | cpp | solid-choice |
| [Vellum](../dx-and-tooling/vellum.md) | dx and tooling | prompt-management, evaluation | freemium | Yes | No | No | python | solid-choice |
| [Vercel](../serving-and-deployment/vercel.md) | serving and deployment | deployment, production-serving | freemium | Yes | No | No | typescript | best-in-class |
| [Vijil](../evaluation-and-observability/vijil.md) | evaluation and observability | evaluation, security-and-guardrails, monitoring | freemium | Yes | No | No | python | solid-choice |
| [Weights & Biases Weave](../evaluation-and-observability/wandb-weave.md) | evaluation and observability | tracing, evaluation | freemium | Yes | No | No | python | solid-choice |
| [Warp](../dx-and-tooling/warp.md) | dx and tooling | prototyping, orchestration | freemium | Yes | No | No | polyglot | solid-choice |
| [Weights & Biases](../model-layer/weights-biases.md) | model layer | model-registry, evaluation | freemium | Yes | Yes | No | python | recommended |
| [Windmill](../orchestration/windmill.md) | orchestration | orchestration, deployment | freemium | Yes | Yes | Yes | python, typescript, go | solid-choice |
| [Windsurf](../dx-and-tooling/windsurf.md) | dx and tooling | prototyping | freemium | Yes | No | No | typescript | solid-choice |
| [Zapier MCP](../orchestration/zapier-mcp.md) | orchestration | orchestration | freemium | Yes | No | No | polyglot | solid-choice |
| [Zed](../dx-and-tooling/zed.md) | dx and tooling | prototyping | freemium | Yes | Yes | Yes | rust | solid-choice |
| [ZenML](../orchestration/zenml.md) | orchestration | orchestration | freemium | Yes | Yes | Yes | python | recommended |
