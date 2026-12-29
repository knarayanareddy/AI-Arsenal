---
id: "cost-open-source"
title: "Tools by Cost — Open Source"
entry_type: "guide"
section: "tools"
description: "Tools in the Arsenal filtered by Cost facet Open Source, with an auto-generated routing table that keeps this page current"
tags:
  - llm
  - data
added_date: "2026-07-07"
last_reviewed: "2026-12-27"
added_by: "maintainer"
status: "active"
---

## Overview

The shortlist of tooling you can adopt without a licence fee or a per-seat charge, filtered so every entry is installable, self-hostable or permissively licensed. The point of grouping by cost is that it forces the comparison to include what replaces the fee: the hosting, the on-call, and the patching that a licence does not charge you for.

## Why It's in the Arsenal

A licence fee is the easiest cost to see and the least important one. Grouping by cost model forces the harder question into the open: what does adopting this cost once the licence is free, and who absorbs that. It is also where the copyleft question gets asked early, because an AGPL dependency discovered after you have built on it is expensive to unwind.

## Key Features

- Every entry here is permissively licensed or self-hostable, with the specific licence named in the entry rather than assumed.
- Adoption cost is stated as infrastructure plus maintenance time, because that is what replaces the zero licence fee.
- Copyleft options are separated from permissive ones, since the obligations differ sharply and AGPL reaches network-served use.

## Architecture / How It Works

Each entry records the licence explicitly rather than inferring it from a repository badge, because permissive and copyleft obligations differ sharply and AGPL reaches network-served use. The page is regenerated from the tool frontmatter facets, so a new tool with a permissive licence appears here without anyone editing this text.

## Getting Started

Pick a tool from the table below and validate it with a small proof of concept before adoption.

## Use Cases

1. **Scenario**: you want tooling with no licence cost or seat count and need to know what operating cost replaces it.
2. **Scenario**: you are comparing a permissive-licence option against a paid one and need to know where the hidden cost lands.
3. **Scenario**: you are deciding whether a permissive licence is compatible with your product's distribution model.

## Strengths

- Groups by licence family rather than by price, because the obligations are what actually constrain a product.
- Surfaces the operating cost that replaces the licence fee, which is the comparison people skip.
- Makes the single-maintainer risk visible, since a permissive licence says nothing about durability.

## Limitations / When NOT to Use

- Licence cost is not total cost: a permissive project you must host, secure, patch and upgrade can exceed a paid service over its lifetime.
- "Open source" covers permissive and copyleft; the obligations differ sharply, and AGPL in particular reaches network-served use.
- Maintenance risk is real and unevenly distributed: a permissively licensed project with one maintainer is a dependency with a bus factor of one.

## Integration Patterns

- Link a permissively licensed tool here from an entry that ships inside a commercial product, so the obligation is checked at the point of adoption.
- When a licence changes (a re-licence to AGPL, for instance), update this page and every entry affected.

## Resources

- Linked tool entries in the table below carry the authoritative detail

## Buzz & Reception

This page is a maintained routing surface; the tool table below is auto-refreshed and is not a popularity ranking.

<!-- AUTO-GENERATED TOOL TABLE BELOW — do not edit -->
| Tool | Phase | Jobs | Cost model | Free tier | Self-hostable | Open source | Stack | Verdict |
|---|---|---|---|---|---|---|---|---|
| [Hugging Face Accelerate](../model-layer/accelerate.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | recommended |
| [AdalFlow](../dx-and-tooling/adalflow.md) | dx and tooling | prototyping, prompt-management | open-source | Yes | Yes | Yes | python | watching |
| [Agent Skills (Addy Osmani)](../dx-and-tooling/addyosmani-agent-skills.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | polyglot | recommended |
| [ADK for Go (Agent Development Kit)](../orchestration/adk-go.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | go | recommended |
| [ADK for Java (Agent Development Kit)](../orchestration/adk-java.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | java | recommended |
| [Google ADK (Agent Development Kit)](../orchestration/adk-python.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | recommended |
| [Agency Swarm](../orchestration/agency-swarm.md) | orchestration | orchestration, prototyping | open-source | Yes | Yes | Yes | python | solid-choice |
| [Agent Reach](../data-ingestion/agent-reach.md) | data ingestion | web-scraping | open-source | Yes | Yes | Yes | python | watching |
| [Agentic Security](../evaluation-and-observability/agentic-security.md) | evaluation and observability | security-and-guardrails, evaluation | open-source | Yes | Yes | Yes | python | solid-choice |
| [agenticSeek](../orchestration/agenticseek-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | watching |
| [Agents-Anywhere](../orchestration/agents-anywhere.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | typescript | watching |
| [Agnes Harness Post-Training Workbench](../model-layer/agnes-harness-posttrain.md) | model layer | fine-tuning, evaluation | open-source | Yes | Yes | Yes | typescript | watching |
| [Agno](../orchestration/agno.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | watching |
| [AI Engineering From Scratch](../dx-and-tooling/ai-engineering-from-scratch.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python, rust, typescript | recommended |
| [Agent Router (formerly Envoy AI Gateway)](../serving-and-deployment/ai-gateway.md) | serving and deployment | production-serving, deployment | open-source | Yes | Yes | Yes | go | recommended |
| [AI Infra Guard](../evaluation-and-observability/ai-infra-guard.md) | evaluation and observability | security-and-guardrails, evaluation | open-source | Yes | Yes | Yes | python | use-with-caution |
| [Aider](../dx-and-tooling/aider.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python | recommended |
| [Airbyte](../data-ingestion/airbyte.md) | data ingestion | data-labeling, web-scraping | open-source | Yes | Yes | Yes | java, python | solid-choice |
| [Apache Airflow](../orchestration/airflow.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | recommended |
| [Hugging Face AI Sheets](../data-ingestion/aisheets.md) | data ingestion | data-labeling, prototyping | open-source | Yes | Yes | Yes | typescript | watching |
| [ante](../orchestration/ante.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | rust | recommended |
| [any-agent](../orchestration/any-agent.md) | orchestration | orchestration, evaluation | open-source | Yes | Yes | Yes | python | solid-choice |
| [any-llm](../orchestration/any-llm.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | solid-choice |
| [AnythingLLM](../orchestration/anything-llm-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | typescript | best-in-class |
| [Apache APISIX AI Gateway](../serving-and-deployment/apache-apisix-ai-gateway.md) | serving and deployment | production-serving, deployment, orchestration | open-source | Yes | Yes | Yes | polyglot | solid-choice |
| [Argilla](../data-ingestion/argilla.md) | data ingestion | data-labeling, evaluation | open-source | Yes | Yes | Yes | python | recommended |
| [Atomic Agent](../orchestration/atomic-agent-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | typescript | solid-choice |
| [AutoGPT](../orchestration/autogpt-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | solid-choice |
| [awesome-ai-apps](../dx-and-tooling/awesome-ai-apps.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python | recommended |
| [Awesome-AITools](../dx-and-tooling/awesome-aitools.md) | dx and tooling | prototyping | open-source | Yes | No | Yes | polyglot | solid-choice |
| [awesome-llm-agents](../orchestration/awesome-llm-agents.md) | orchestration | prototyping | open-source | Yes | No | Yes | python | solid-choice |
| [awesome-opensource-ai](../dx-and-tooling/awesome-opensource-ai.md) | dx and tooling | model-registry | open-source | Yes | No | Yes | polyglot | recommended |
| [awesome-prompts](../orchestration/awesome-prompts.md) | orchestration | prototyping | open-source | Yes | Yes | Yes | python | recommended |
| [Axolotl](../model-layer/axolotl.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | recommended |
| [AxonHub](../serving-and-deployment/axonhub.md) | serving and deployment | deployment | open-source | Yes | Yes | Yes | go | solid-choice |
| [BAML](../dx-and-tooling/baml.md) | dx and tooling | structured-output | open-source | Yes | Yes | Yes | python, typescript | recommended |
| [BeeAI Framework](../orchestration/beeai-framework.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python, typescript | recommended |
| [bitsandbytes](../model-layer/bitsandbytes.md) | model layer | fine-tuning, production-serving | open-source | Yes | Yes | Yes | python | recommended |
| [Browserbase](../data-ingestion/browserbase.md) | data ingestion | web-scraping | open-source | Yes | No | No | typescript | watching |
| [Buncha.ai](../serving-and-deployment/buncha-ai.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python | watching |
| [Chainlit](../dx-and-tooling/chainlit.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python, typescript | use-with-caution |
| [Chrome DevTools MCP](../dx-and-tooling/chrome-devtools-mcp.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | typescript | recommended |
| [Cline](../dx-and-tooling/cline.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | typescript | recommended |
| [Code2Prompt](../dx-and-tooling/code2prompt.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | rust, python | solid-choice |
| [Codebase Memory MCP](../dx-and-tooling/codebase-memory-mcp.md) | dx and tooling | memory-management | open-source | Yes | Yes | Yes | cpp | use-with-caution |
| [Cog (Replicate)](../serving-and-deployment/cog.md) | serving and deployment | deployment | open-source | Yes | Yes | Yes | python, go | solid-choice |
| [commonly](../orchestration/commonly.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | typescript | watching |
| [CopilotKit](../dx-and-tooling/copilotkit-tool.md) | dx and tooling | orchestration | open-source | Yes | Yes | Yes | typescript | best-in-class |
| [Corsair](../dx-and-tooling/corsair.md) | dx and tooling | orchestration, security-and-guardrails | open-source | Yes | Yes | Yes | typescript | recommended |
| [Crawl4AI](../data-ingestion/crawl4ai-tool.md) | data ingestion | web-scraping | open-source | Yes | Yes | Yes | python | recommended |
| [CSGHub](../serving-and-deployment/csghub.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | typescript, go, python | recommended |
| [CubeSandbox](../serving-and-deployment/cubesandbox.md) | serving and deployment | deployment, security-and-guardrails | open-source | Yes | Yes | Yes | rust | watching |
| [DB-GPT](../orchestration/db-gpt.md) | orchestration | orchestration, structured-output, vector-search | open-source | Yes | Yes | Yes | python | recommended |
| [dbhub](../dx-and-tooling/dbhub.md) | dx and tooling | production-serving | open-source | Yes | Yes | Yes | typescript | recommended |
| [DBOS](../orchestration/dbos.md) | orchestration | orchestration, deployment | open-source | Yes | Yes | Yes | polyglot | solid-choice |
| [DeepSpeed](../model-layer/deepspeed.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python, cpp | recommended |
| [dlt](../data-ingestion/dlt.md) | data ingestion | data-labeling | open-source | Yes | Yes | Yes | python | recommended |
| [DocETL](../data-ingestion/docetl.md) | data ingestion | orchestration | open-source | Yes | Yes | Yes | python | watching |
| [Docker MCP Gateway](../serving-and-deployment/docker-mcp-gateway.md) | serving and deployment | deployment, production-serving | open-source | Yes | Yes | Yes | go | recommended |
| [DocNano](../data-ingestion/docnano.md) | data ingestion | web-scraping, structured-output | open-source | Yes | Yes | Yes | python, typescript | watching |
| [DocsGPT](../orchestration/docsgpt.md) | orchestration | orchestration, vector-search | open-source | Yes | Yes | Yes | python, typescript | solid-choice |
| [DocVortex](../data-ingestion/docvortex.md) | data ingestion | web-scraping, structured-output | open-source | Yes | Yes | Yes | python, rust | solid-choice |
| [dstack](../serving-and-deployment/dstack.md) | serving and deployment | production-serving, deployment, orchestration | open-source | Yes | Yes | Yes | python | solid-choice |
| [DVC](../model-layer/dvc.md) | model layer | model-registry | open-source | Yes | Yes | Yes | python | recommended |
| [EvalScope](../evaluation-and-observability/evalscope.md) | evaluation and observability | evaluation | open-source | Yes | Yes | Yes | python | recommended |
| [Extruct](../data-ingestion/extruct.md) | data ingestion | web-scraping, structured-output | open-source | Yes | Yes | Yes | python | watching |
| [FAISS](../data-ingestion/faiss.md) | data ingestion | vector-search | open-source | Yes | Yes | Yes | cpp, python | best-in-class |
| [fast-prompt-guard](../evaluation-and-observability/fast-prompt-guard.md) | evaluation and observability | security-and-guardrails | open-source | Yes | Yes | Yes | typescript | watching |
| [FastAPI](../serving-and-deployment/fastapi.md) | serving and deployment | prototyping, production-serving | open-source | Yes | Yes | Yes | python | recommended |
| [FastEmbed](../model-layer/fastembed.md) | model layer | vector-search | open-source | Yes | Yes | Yes | python | recommended |
| [Ferro Labs Model Catalog](../model-layer/ferro-model-catalog.md) | model layer | model-registry | open-source | Yes | Yes | Yes | go | watching |
| [Flowise](../orchestration/flowise.md) | orchestration | orchestration, prototyping | open-source | Yes | Yes | Yes | typescript | use-with-caution |
| [frugl](../model-layer/frugl.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | rust | watching |
| [FuzzyAI](../evaluation-and-observability/fuzzyai.md) | evaluation and observability | security-and-guardrails, evaluation | open-source | Yes | Yes | Yes | polyglot | use-with-caution |
| [garak (NVIDIA)](../evaluation-and-observability/garak.md) | evaluation and observability | security-and-guardrails, evaluation | open-source | Yes | Yes | Yes | python | recommended |
| [GenAI Agents Repository](../orchestration/genai-agents.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | recommended |
| [Firebase Genkit](../orchestration/genkit-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | typescript, go, python | recommended |
| [Giskard](../evaluation-and-observability/giskard.md) | evaluation and observability | evaluation, security-and-guardrails | open-source | Yes | Yes | Yes | python | recommended |
| [Giskard OSS](../evaluation-and-observability/giskard-oss.md) | evaluation and observability | evaluation, security-and-guardrails, monitoring | open-source | No | Yes | Yes | python | watching |
| [Gitingest](../data-ingestion/gitingest.md) | data ingestion | web-scraping, prototyping | open-source | Yes | Yes | Yes | python | solid-choice |
| [Goose](../dx-and-tooling/goose.md) | dx and tooling | prototyping, orchestration | open-source | Yes | Yes | Yes | rust | recommended |
| [gptme](../dx-and-tooling/gptme.md) | dx and tooling | prototyping, orchestration | open-source | Yes | Yes | Yes | python | recommended |
| [GPUStack](../serving-and-deployment/gpustack.md) | serving and deployment | deployment | open-source | Yes | Yes | Yes | python | recommended |
| [Gradio](../dx-and-tooling/gradio.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python | recommended |
| [Graphify](../dx-and-tooling/graphify.md) | dx and tooling | memory-management | open-source | Yes | Yes | Yes | python | watching |
| [Great Expectations (GX Core)](../data-ingestion/great-expectations.md) | data ingestion | orchestration | open-source | Yes | Yes | Yes | python | recommended |
| [Guidance](../model-layer/guidance.md) | model layer | structured-output | open-source | Yes | Yes | Yes | python | recommended |
| [NVIDIA NeMo Gym](../evaluation-and-observability/gym.md) | evaluation and observability | evaluation | open-source | Yes | Yes | Yes | python | recommended |
| [Harness SDK](../orchestration/harness-sdk.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python, typescript | recommended |
| [Haystack](../orchestration/haystack-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | best-in-class |
| [headroom](../dx-and-tooling/headroom.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python | recommended |
| [Higress AI Gateway](../serving-and-deployment/higress-ai-gateway.md) | serving and deployment | production-serving, deployment, orchestration | open-source | Yes | Yes | Yes | polyglot | solid-choice |
| [Xinference](../serving-and-deployment/inference.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python | recommended |
| [inference-optimisation-skill](../serving-and-deployment/inference-optimisation-skill.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python | recommended |
| [InferGround](../serving-and-deployment/inferground.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | rust, cpp | solid-choice |
| [Infinity Embedding Server](../serving-and-deployment/infinity-embedding-server.md) | serving and deployment | production-serving, vector-search | open-source | Yes | Yes | Yes | rust, python | solid-choice |
| [Inspect (UK AI Safety Institute)](../evaluation-and-observability/inspect-ai.md) | evaluation and observability | evaluation | open-source | Yes | Yes | Yes | python | recommended |
| [Inspect Petri](../evaluation-and-observability/inspect-petri.md) | evaluation and observability | evaluation, security-and-guardrails | open-source | Yes | Yes | Yes | python | watching |
| [Instructor](../dx-and-tooling/instructor.md) | dx and tooling | structured-output | open-source | Yes | Yes | Yes | python, typescript | best-in-class |
| [Isolyn](../serving-and-deployment/isolyn.md) | serving and deployment | deployment, security-and-guardrails | open-source | Yes | Yes | Yes | rust | watching |
| [Jan](../dx-and-tooling/jan.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | typescript, rust | solid-choice |
| [KiroCrew](../dx-and-tooling/kirocrew.md) | dx and tooling | orchestration, prototyping | open-source | Yes | Yes | Yes | python | watching |
| [Konyok](../serving-and-deployment/konyok.md) | serving and deployment | production-serving, prototyping | open-source | Yes | Yes | Yes | rust | watching |
| [Koog](../orchestration/koog.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | kotlin | use-with-caution |
| [KServe](../serving-and-deployment/kserve.md) | serving and deployment | production-serving, deployment | open-source | Yes | Yes | Yes | go, python | solid-choice |
| [KubeAI](../serving-and-deployment/kubeai.md) | serving and deployment | deployment, production-serving | open-source | Yes | Yes | Yes | go | solid-choice |
| [Laminar](../evaluation-and-observability/laminar.md) | evaluation and observability | tracing, monitoring, evaluation | open-source | Yes | Yes | Yes | typescript, python | solid-choice |
| [LangChain](../orchestration/langchain-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python, typescript | best-in-class |
| [Langflow](../orchestration/langflow.md) | orchestration | orchestration, prototyping | open-source | Yes | Yes | Yes | python, typescript | solid-choice |
| [LangGraph](../orchestration/langgraph-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | best-in-class |
| [Langroid](../orchestration/langroid.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | recommended |
| [LangWatch](../evaluation-and-observability/langwatch.md) | evaluation and observability | evaluation, tracing | open-source | Yes | Yes | Yes | python, typescript | solid-choice |
| [Letta](../orchestration/letta.md) | orchestration | memory-management | open-source | Yes | Yes | Yes | python | recommended |
| [Liger Kernel](../model-layer/liger-kernel.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | recommended |
| [LiteLLM](../serving-and-deployment/litellm.md) | serving and deployment | production-serving, prompt-management | open-source | Yes | Yes | Yes | python | recommended |
| [LlamaIndex](../orchestration/llama-index.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python, typescript | best-in-class |
| [LLaMA-Factory](../model-layer/llamafactory.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | recommended |
| [Llama Guard](../evaluation-and-observability/llamaguard.md) | evaluation and observability | security-and-guardrails | open-source | Yes | Yes | Yes | python | recommended |
| [llm-d](../serving-and-deployment/llm-d-tool.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python, go | recommended |
| [LLM Guard](../evaluation-and-observability/llm-guard.md) | evaluation and observability | security-and-guardrails | open-source | Yes | Yes | Yes | python | use-with-caution |
| [llmfit](../model-layer/llmfit.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | rust | recommended |
| [LLM Gateway](../serving-and-deployment/llmgateway.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | typescript | solid-choice |
| [LM Evaluation Harness (EleutherAI)](../evaluation-and-observability/lm-evaluation-harness.md) | evaluation and observability | evaluation | open-source | Yes | Yes | Yes | python | best-in-class |
| [LM Format Enforcer](../model-layer/lm-format-enforcer.md) | model layer | structured-output | open-source | Yes | Yes | Yes | python | solid-choice |
| [LMCache](../serving-and-deployment/lmcache.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python, cpp | recommended |
| [LocalAI](../serving-and-deployment/localai-tool.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | go, cpp | recommended |
| [LoRAX](../serving-and-deployment/lorax.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python, rust | use-with-caution |
| [Malm](../evaluation-and-observability/malm.md) | evaluation and observability | evaluation | open-source | Yes | Yes | Yes | typescript | watching |
| [marimo](../dx-and-tooling/marimo.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python | recommended |
| [MarkItDown](../data-ingestion/markitdown.md) | data ingestion | web-scraping, data-labeling | open-source | Yes | Yes | Yes | python | solid-choice |
| [Marvin](../model-layer/marvin.md) | model layer | structured-output, orchestration | open-source | Yes | Yes | Yes | python | solid-choice |
| [Mastra](../orchestration/mastra-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | typescript | recommended |
| [MCP Console](../data-ingestion/mcp-console.md) | data ingestion | data-labeling, prototyping | open-source | Yes | Yes | Yes | rust | watching |
| [MCP Context Forge](../serving-and-deployment/mcp-context-forge.md) | serving and deployment | production-serving, orchestration, monitoring, security-and-guardrails | open-source | Yes | Yes | Yes | python | recommended |
| [mcp-toolbox](../orchestration/mcp-toolbox.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | go | recommended |
| [mcp-use](../dx-and-tooling/mcp-use.md) | dx and tooling | prototyping, orchestration | open-source | Yes | Yes | Yes | typescript | solid-choice |
| [Megatron-LM](../model-layer/megatron-lm.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | solid-choice |
| [Meltano](../data-ingestion/meltano.md) | data ingestion | web-scraping | open-source | Yes | Yes | Yes | python | solid-choice |
| [Memori](../orchestration/memori.md) | orchestration | memory-management, orchestration | open-source | Yes | Yes | Yes | python | solid-choice |
| [Memoriq](../orchestration/memoriq.md) | orchestration | memory-management | open-source | Yes | Yes | Yes | typescript | watching |
| [Mesh-LLM](../serving-and-deployment/mesh-llm.md) | serving and deployment | deployment | open-source | Yes | Yes | Yes | rust | watching |
| [Mesop](../dx-and-tooling/mesop.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python | deprecated |
| [Metaflow](../orchestration/metaflow-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | best-in-class |
| [MiMo Code](../dx-and-tooling/mimo-code.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | typescript | solid-choice |
| [MinerU](../data-ingestion/mineru.md) | data ingestion | data-labeling | open-source | Yes | Yes | Yes | python | recommended |
| [Mirascope](../orchestration/mirascope.md) | orchestration | orchestration, structured-output | open-source | Yes | Yes | Yes | python | solid-choice |
| [Miser](../serving-and-deployment/miser.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | rust | watching |
| [ml-engineering](../dx-and-tooling/ml-engineering.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python | best-in-class |
| [MLflow](../model-layer/mlflow.md) | model layer | model-registry | open-source | Yes | Yes | Yes | python | recommended |
| [MLServer](../serving-and-deployment/mlserver.md) | serving and deployment | production-serving, deployment | open-source | Yes | Yes | Yes | python | solid-choice |
| [MLX-LM](../model-layer/mlx-lm.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | recommended |
| [mlx-serve](../serving-and-deployment/mlx-serve.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | zig, swift | recommended |
| [Mooncake](../serving-and-deployment/mooncake.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | cpp, python | recommended |
| [Muxlio](../orchestration/muxlio.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | go, typescript | watching |
| [NeMo Guardrails](../evaluation-and-observability/nemo-guardrails.md) | evaluation and observability | security-and-guardrails | open-source | Yes | Yes | Yes | python | recommended |
| [NeptuneMemory](../orchestration/neptunememory.md) | orchestration | memory-management, orchestration | open-source | No | Yes | Yes | python | solid-choice |
| [Neuron AI](../orchestration/neuron-ai.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | php | recommended |
| [Nod](../orchestration/nod.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | typescript | watching |
| [nvidia_gpu_exporter](../evaluation-and-observability/nvidia-gpu-exporter.md) | evaluation and observability | monitoring | open-source | Yes | Yes | Yes | go | recommended |
| [OCRd](../data-ingestion/ocrd.md) | data ingestion | web-scraping | open-source | Yes | Yes | Yes | python | watching |
| [olmOCR](../data-ingestion/olmocr.md) | data ingestion | data-labeling | open-source | Yes | Yes | Yes | python | recommended |
| [Omnigent](../orchestration/omnigent-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | recommended |
| [oneDNN](../model-layer/onednn.md) | model layer | fine-tuning, production-serving | open-source | Yes | Yes | Yes | cpp | best-in-class |
| [Open Notebook](../dx-and-tooling/open-notebook.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python, typescript | solid-choice |
| [Open-SWE](../orchestration/open-swe.md) | orchestration | orchestration, evaluation | open-source | Yes | Yes | Yes | python | solid-choice |
| [Open WebUI](../dx-and-tooling/open-webui.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python, typescript | best-in-class |
| [OpenAgents](../orchestration/openagents.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | typescript | watching |
| [openai-agents-python](../orchestration/openai-agents-python.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | recommended |
| [OpenAI Evals](../evaluation-and-observability/openai-evals.md) | evaluation and observability | evaluation | open-source | Yes | Yes | Yes | python | solid-choice |
| [OpenDataLoader PDF Accessure](../data-ingestion/opendataloader-accessure.md) | data ingestion | structured-output | open-source | Yes | Yes | Yes | java | watching |
| [OpenJudge](../evaluation-and-observability/openjudge.md) | evaluation and observability | evaluation | open-source | Yes | Yes | Yes | python | solid-choice |
| [OpenLLM](../serving-and-deployment/openllm.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python | solid-choice |
| [OpenPipe ART](../model-layer/openpipe-art.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | recommended |
| [OpenSearch](../data-ingestion/opensearch.md) | data ingestion | vector-search | open-source | Yes | Yes | Yes | java, polyglot | recommended |
| [OpenUI](../dx-and-tooling/openui.md) | dx and tooling | prototyping, structured-output | open-source | Yes | Yes | Yes | python, typescript | solid-choice |
| [OpenVINO Model Server (OVMS)](../serving-and-deployment/openvino-model-server.md) | serving and deployment | production-serving, deployment | open-source | Yes | Yes | Yes | cpp | solid-choice |
| [optillm](../serving-and-deployment/optillm.md) | serving and deployment | orchestration | open-source | Yes | Yes | Yes | python | solid-choice |
| [Orca](../dx-and-tooling/orca.md) | dx and tooling | orchestration | open-source | Yes | Yes | Yes | typescript | watching |
| [Orkas](../orchestration/orkas.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | typescript | solid-choice |
| [Oumi](../model-layer/oumi-tool.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | recommended |
| [Outlines](../model-layer/outlines.md) | model layer | structured-output | open-source | Yes | Yes | Yes | python | recommended |
| [PageIndex](../orchestration/pageindex-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | recommended |
| [Partite Mesh](../orchestration/partite-mesh.md) | orchestration | orchestration, deployment | open-source | Yes | Yes | Yes | go | watching |
| [Patchbay](../evaluation-and-observability/patchbay.md) | evaluation and observability | tracing, monitoring | open-source | Yes | Yes | Yes | polyglot | watching |
| [PEFT](../model-layer/peft.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | recommended |
| [PingAlert Agent Guard](../evaluation-and-observability/pingalert-agent-guard.md) | evaluation and observability | security-and-guardrails, orchestration | open-source | Yes | Yes | Yes | go, python, typescript | watching |
| [Playwright](../data-ingestion/playwright.md) | data ingestion | web-scraping | open-source | Yes | Yes | Yes | typescript, python | recommended |
| [POML](../dx-and-tooling/poml.md) | dx and tooling | prompt-management, structured-output | open-source | Yes | Yes | Yes | typescript, python | solid-choice |
| [PraisonAI](../orchestration/praisonai-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | recommended |
| [PromptBranch](../dx-and-tooling/promptbranch.md) | dx and tooling | prompt-management, evaluation | open-source | Yes | Yes | Yes | typescript | watching |
| [Prompt flow (Microsoft)](../orchestration/promptflow.md) | orchestration | orchestration, evaluation | open-source | Yes | Yes | Yes | python | solid-choice |
| [promptfoo](../evaluation-and-observability/promptfoo.md) | evaluation and observability | evaluation | open-source | Yes | Yes | Yes | typescript | recommended |
| [PromptKit](../dx-and-tooling/promptkit.md) | dx and tooling | prompt-management | open-source | Yes | Yes | Yes | typescript | watching |
| [PromptPro](../dx-and-tooling/promptpro.md) | dx and tooling | prompt-management | open-source | Yes | Yes | Yes | typescript, rust | watching |
| [Prompty](../dx-and-tooling/prompty.md) | dx and tooling | prompt-management, evaluation, prototyping | open-source | Yes | Yes | Yes | typescript, python | solid-choice |
| [Puppeteer](../data-ingestion/puppeteer.md) | data ingestion | web-scraping | open-source | Yes | Yes | Yes | typescript | recommended |
| [Pydantic AI](../orchestration/pydantic-ai-tool.md) | orchestration | structured-output, orchestration | open-source | Yes | Yes | Yes | python | recommended |
| [PyRIT](../evaluation-and-observability/pyrit.md) | evaluation and observability | security-and-guardrails, evaluation | open-source | Yes | Yes | Yes | python | recommended |
| [PyTorch Lightning](../model-layer/pytorch-lightning.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | recommended |
| [QuCelerate AI Gateway](../serving-and-deployment/qucelerate-ai-gateway.md) | serving and deployment | production-serving, deployment | open-source | Yes | Yes | Yes | rust | watching |
| [Qwen Code](../dx-and-tooling/qwen-code.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | typescript | solid-choice |
| [Ragas](../evaluation-and-observability/ragas.md) | evaluation and observability | evaluation | open-source | Yes | Yes | Yes | python | recommended |
| [RAGatouille](../data-ingestion/ragatouille.md) | data ingestion | vector-search | open-source | Yes | Yes | Yes | python | watching |
| [RamaLama](../serving-and-deployment/ramalama.md) | serving and deployment | production-serving, deployment, prototyping | open-source | Yes | Yes | Yes | python | solid-choice |
| [Ray](../serving-and-deployment/ray.md) | serving and deployment | production-serving, orchestration, fine-tuning | open-source | Yes | Yes | Yes | python | recommended |
| [Ray Serve](../serving-and-deployment/ray-serve.md) | serving and deployment | production-serving, deployment | open-source | Yes | Yes | Yes | python | recommended |
| [Rebuff](../evaluation-and-observability/rebuff.md) | evaluation and observability | security-and-guardrails | open-source | Yes | Yes | Yes | python, typescript | use-with-caution |
| [Recursi](../dx-and-tooling/recursi.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | typescript | deprecated |
| [REEF](../orchestration/reef.md) | orchestration | fine-tuning, orchestration | open-source | Yes | Yes | Yes | python | watching |
| [Repomix](../dx-and-tooling/repomix.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | typescript | recommended |
| [Rogue](../model-layer/roguelm.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | use-with-caution |
| [rowboat](../orchestration/rowboat.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | typescript | recommended |
| [rtk](../dx-and-tooling/rtk.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | rust | recommended |
| [rtp-llm](../serving-and-deployment/rtp-llm.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python, cpp | recommended |
| [RubyLLM](../orchestration/ruby-llm.md) | orchestration | orchestration, structured-output | open-source | Yes | Yes | Yes | ruby | recommended |
| [RunAnywhere SDKs](../serving-and-deployment/runanywhere-sdks.md) | serving and deployment | deployment | open-source | Yes | Yes | Yes | cpp | solid-choice |
| [Ruskin](../model-layer/ruskin.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | watching |
| [ScrapeGraphAI](../data-ingestion/scrapegraphai.md) | data ingestion | web-scraping | open-source | Yes | Yes | Yes | python | recommended |
| [Screenpipe](../data-ingestion/screenpipe.md) | data ingestion | memory-management | open-source | Yes | Yes | Yes | rust | solid-choice |
| [Scuro](../serving-and-deployment/scuro.md) | serving and deployment | deployment, security-and-guardrails | open-source | Yes | Yes | Yes | go | watching |
| [SearXNG](../data-ingestion/searxng.md) | data ingestion | web-scraping | open-source | Yes | Yes | Yes | python | recommended |
| [semantic-router](../serving-and-deployment/semantic-router-tool.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | go, python | recommended |
| [Sentence Transformers](../model-layer/sentence-transformers.md) | model layer | fine-tuning, vector-search | open-source | Yes | Yes | Yes | python | best-in-class |
| [Serena](../dx-and-tooling/serena.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python | solid-choice |
| [serviette](../orchestration/serviette.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python, rust | recommended |
| [SGLang](../serving-and-deployment/sglang-tool.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python, cpp | best-in-class |
| [Superlinked Inference Engine (SIE)](../serving-and-deployment/sie-tool.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python | recommended |
| [SkillSpector](../evaluation-and-observability/skillspector.md) | evaluation and observability | security-and-guardrails | open-source | Yes | Yes | Yes | python | watching |
| [SkyPilot](../serving-and-deployment/skypilot.md) | serving and deployment | deployment, fine-tuning | open-source | Yes | Yes | Yes | python | recommended |
| [Strands Agents SDK](../orchestration/strands-agents.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | watching |
| [Superlog](../evaluation-and-observability/superlog.md) | evaluation and observability | monitoring, tracing | open-source | Yes | Yes | Yes | typescript | watching |
| [Superpowers](../dx-and-tooling/superpowers.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | polyglot | recommended |
| [Tabby](../dx-and-tooling/tabby-ml.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | rust | solid-choice |
| [Taste Lab](../data-ingestion/taste-lab.md) | data ingestion | web-scraping | open-source | Yes | Yes | Yes | python | watching |
| [TencentDB Agent Memory](../dx-and-tooling/tencentdb-agent-memory.md) | dx and tooling | memory-management | open-source | Yes | Yes | Yes | typescript | watching |
| [Text Embeddings Inference (TEI)](../serving-and-deployment/text-embeddings-inference.md) | serving and deployment | production-serving, vector-search | open-source | Yes | Yes | Yes | rust | recommended |
| [ToolHive](../serving-and-deployment/toolhive.md) | serving and deployment | security-and-guardrails, deployment | open-source | No | Yes | Yes | go | watching |
| [torchtune](../model-layer/torchtune.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | deprecated |
| [Trafilatura](../data-ingestion/trafilatura.md) | data ingestion | web-scraping | open-source | Yes | Yes | Yes | python | recommended |
| [TRAWL](../data-ingestion/trawl.md) | data ingestion | web-scraping | open-source | Yes | Yes | Yes | typescript | solid-choice |
| [NVIDIA Dynamo-Triton (formerly Triton Inference Server)](../serving-and-deployment/triton-inference-server.md) | serving and deployment | production-serving, deployment | open-source | Yes | Yes | Yes | cpp, python | recommended |
| [TRL](../model-layer/trl.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | best-in-class |
| [trnrt](../serving-and-deployment/trnrt.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python, cpp | watching |
| [TruLens](../evaluation-and-observability/trulens.md) | evaluation and observability | evaluation, tracing | open-source | Yes | Yes | Yes | python | recommended |
| [turbovec](../data-ingestion/turbovec.md) | data ingestion | vector-search | open-source | Yes | Yes | Yes | rust, python | solid-choice |
| [txtai](../orchestration/txtai-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | solid-choice |
| [UltraEval-Audio](../evaluation-and-observability/ultraeval-audio.md) | evaluation and observability | evaluation | open-source | Yes | Yes | Yes | python | solid-choice |
| [Unsloth](../model-layer/unsloth.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | recommended |
| [UpTrain](../evaluation-and-observability/uptrain.md) | evaluation and observability | evaluation | open-source | Yes | Yes | Yes | python | use-with-caution |
| [UQLM](../evaluation-and-observability/uqlm.md) | evaluation and observability | evaluation | open-source | Yes | Yes | Yes | python | solid-choice |
| [uzu](../serving-and-deployment/uzu.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | rust, cpp | watching |
| [Vaani](../dx-and-tooling/vaani.md) | dx and tooling | structured-output | open-source | Yes | Yes | Yes | typescript | watching |
| [Vespa](../data-ingestion/vespa.md) | data ingestion | vector-search | open-source | Yes | Yes | Yes | java, cpp | solid-choice |
| [VISTLabel](../data-ingestion/vistlabel.md) | data ingestion | data-labeling | open-source | Yes | Yes | Yes | python | watching |
| [vLLM Ascend Plugin](../serving-and-deployment/vllm-ascend.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python, cpp | recommended |
| [vLLM](../serving-and-deployment/vllm-tool.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python, cpp | best-in-class |
| [VoltAgent](../orchestration/voltagent.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | typescript | solid-choice |
| [Webxtract](../data-ingestion/webxtract.md) | data ingestion | web-scraping, structured-output | open-source | Yes | Yes | Yes | typescript | watching |
| [XGrammar](../model-layer/xgrammar.md) | model layer | structured-output | open-source | Yes | Yes | Yes | python, cpp | recommended |
| [zerogravity](../serving-and-deployment/zerogravity.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | rust | watching |
| [zerostack](../dx-and-tooling/zerostack.md) | dx and tooling | orchestration | open-source | Yes | Yes | Yes | rust | watching |
