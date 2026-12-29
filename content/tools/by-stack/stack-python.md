---
id: "stack-python"
title: "Tools by Stack — Python"
entry_type: "guide"
section: "tools"
description: "Tools in the Arsenal filtered by Stack facet Python, with an auto-generated routing table that keeps this page current"
tags:
  - llm
  - data
added_date: "2026-07-07"
last_reviewed: "2026-12-27"
added_by: "maintainer"
status: "active"
---

## Overview

The shortlist for a Python codebase, filtered to options that install into an existing Python environment. The defining constraint is the dependency tree rather than capability: two packages that are individually good can conflict transitively, and you find out at install time.

## Why It's in the Arsenal

The language of your codebase eliminates most candidates before any feature comparison happens, and what survives has to survive the dependency tree as well. Grouping by stack makes that first elimination visible, and keeps the compiled-extension versus pure-Python distinction from being discovered at deploy time.

## Key Features

- Every entry is installable in an existing Python environment, with the install channel named.
- Dependency-tree risk is stated per entry, since it is the failure mode that surfaces at deploy time.
- Pure-Python and compiled-extension options are distinguished, because they upgrade differently.

## Architecture / How It Works

Each entry records its install channel and whether it ships compiled extensions, because those two facts determine deployment and upgrade behaviour in a Python service. The page is generated from the stack frontmatter facet, so a tool that changes its supported Python versions is reflected once, in its own entry.

## Getting Started

Pick a tool from the table below and validate it with a small proof of concept before adoption.

## Use Cases

1. **Scenario**: you are picking tooling for a Python service and need the shortlist filtered to packages you can actually depend on.
2. **Scenario**: you are choosing between a library and a hosted API and want the deployment difference stated for a Python codebase specifically.
3. **Scenario**: you are consolidating several Python tools and need to know which ones share a dependency tree you can maintain.

## Strengths

- Filters to options installable in an existing Python environment, which is the constraint that actually eliminates candidates.
- Surfaces the dependency-tree risk, since two individually good packages can conflict transitively.
- Distinguishes pure-Python from compiled-extension options, which have different deployment and upgrade behaviour.

## Limitations / When NOT to Use

- Python's package ecosystem means the dependency tree is the real risk: two tools that are fine alone can conflict transitively, and the conflict surfaces at install time rather than at design time.
- GIL-bound CPU work in a Python service constrains concurrency architecture, which makes some frameworks a better fit than others for the same job.
- A library that is pure Python and one that ships compiled extensions have very different deployment and upgrade characteristics.

## Integration Patterns

- Link a stack-specific tool here from a build example in that language so the example's dependencies stay traceable.
- When a package drops a Python version, update this page and the affected entries together.

## Resources

- Linked tool entries in the table below carry the authoritative detail

## Buzz & Reception

This page is a maintained routing surface; the tool table below is auto-refreshed and is not a popularity ranking.

<!-- AUTO-GENERATED TOOL TABLE BELOW — do not edit -->
| Tool | Phase | Jobs | Cost model | Free tier | Self-hostable | Open source | Stack | Verdict |
|---|---|---|---|---|---|---|---|---|
| [Hugging Face Accelerate](../model-layer/accelerate.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | recommended |
| [AdalFlow](../dx-and-tooling/adalflow.md) | dx and tooling | prototyping, prompt-management | open-source | Yes | Yes | Yes | python | watching |
| [Google ADK (Agent Development Kit)](../orchestration/adk-python.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | recommended |
| [Agency Swarm](../orchestration/agency-swarm.md) | orchestration | orchestration, prototyping | open-source | Yes | Yes | Yes | python | solid-choice |
| [Agent Browser Shield](../data-ingestion/agent-browser-shield.md) | data ingestion | security-and-guardrails, web-scraping | freemium | Yes | Yes | No | python | watching |
| [Agent Leak Scanner](../evaluation-and-observability/agent-leak-scan.md) | evaluation and observability | security-and-guardrails | freemium | Yes | Yes | Yes | python | watching |
| [Agent Reach](../data-ingestion/agent-reach.md) | data ingestion | web-scraping | open-source | Yes | Yes | Yes | python | watching |
| [Agentic Security](../evaluation-and-observability/agentic-security.md) | evaluation and observability | security-and-guardrails, evaluation | open-source | Yes | Yes | Yes | python | solid-choice |
| [agenticSeek](../orchestration/agenticseek-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | watching |
| [AgentOps](../evaluation-and-observability/agentops.md) | evaluation and observability | tracing, monitoring, evaluation | freemium | Yes | Yes | Yes | python | watching |
| [Agno](../orchestration/agno.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | watching |
| [AGNT.Hub](../orchestration/agnt-hub.md) | orchestration | orchestration, security-and-guardrails | freemium | Yes | No | No | python | watching |
| [AI Engineering From Scratch](../dx-and-tooling/ai-engineering-from-scratch.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python, rust, typescript | recommended |
| [AI Infra Guard](../evaluation-and-observability/ai-infra-guard.md) | evaluation and observability | security-and-guardrails, evaluation | open-source | Yes | Yes | Yes | python | use-with-caution |
| [AI21 Platform](../model-layer/ai21-platform.md) | model layer | fine-tuning, evaluation | paid | No | No | No | python | solid-choice |
| [Aider](../dx-and-tooling/aider.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python | recommended |
| [Airbyte](../data-ingestion/airbyte.md) | data ingestion | data-labeling, web-scraping | open-source | Yes | Yes | Yes | java, python | solid-choice |
| [Apache Airflow](../orchestration/airflow.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | recommended |
| [Anthropic API](../model-layer/anthropic-api.md) | model layer | production-serving, prototyping, structured-output | usage-based | No | No | No | python, typescript, polyglot | recommended |
| [any-agent](../orchestration/any-agent.md) | orchestration | orchestration, evaluation | open-source | Yes | Yes | Yes | python | solid-choice |
| [any-llm](../orchestration/any-llm.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | solid-choice |
| [Anyscale](../serving-and-deployment/anyscale.md) | serving and deployment | deployment, production-serving | usage-based | Yes | No | No | python | solid-choice |
| [Applied Compute Data Engine](../model-layer/applied-compute-data-engine.md) | model layer | fine-tuning, data-labeling | paid | No | No | No | python | watching |
| [Arcade](../orchestration/arcade-ai.md) | orchestration | orchestration, security-and-guardrails | freemium | Yes | Yes | No | python, typescript | solid-choice |
| [Argilla](../data-ingestion/argilla.md) | data ingestion | data-labeling, evaluation | open-source | Yes | Yes | Yes | python | recommended |
| [Astra Autonomous Pentest](../evaluation-and-observability/astra-autonomous-pentest.md) | evaluation and observability | security-and-guardrails, evaluation | paid | No | No | No | python | watching |
| [AutoGPT](../orchestration/autogpt-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | solid-choice |
| [awesome-ai-apps](../dx-and-tooling/awesome-ai-apps.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python | recommended |
| [awesome-llm-agents](../orchestration/awesome-llm-agents.md) | orchestration | prototyping | open-source | Yes | No | Yes | python | solid-choice |
| [awesome-prompts](../orchestration/awesome-prompts.md) | orchestration | prototyping | open-source | Yes | Yes | Yes | python | recommended |
| [Axolotl](../model-layer/axolotl.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | recommended |
| [BAML](../dx-and-tooling/baml.md) | dx and tooling | structured-output | open-source | Yes | Yes | Yes | python, typescript | recommended |
| [Baseten](../serving-and-deployment/baseten.md) | serving and deployment | production-serving, deployment | usage-based | No | No | No | python | recommended |
| [Beam](../serving-and-deployment/beam-cloud.md) | serving and deployment | production-serving, deployment, orchestration | usage-based | No | Yes | No | python, typescript | solid-choice |
| [BeeAI Framework](../orchestration/beeai-framework.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python, typescript | recommended |
| [BentoML](../serving-and-deployment/bentoml.md) | serving and deployment | deployment, production-serving | freemium | Yes | Yes | Yes | python | recommended |
| [bitsandbytes](../model-layer/bitsandbytes.md) | model layer | fine-tuning, production-serving | open-source | Yes | Yes | Yes | python | recommended |
| [Browserless](../data-ingestion/browserless.md) | data ingestion | web-scraping | freemium | Yes | Yes | No | typescript, python, polyglot | solid-choice |
| [Buncha.ai](../serving-and-deployment/buncha-ai.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python | watching |
| [Cekura](../evaluation-and-observability/cekura.md) | evaluation and observability | evaluation, monitoring | usage-based | Yes | Yes | No | python | solid-choice |
| [Cerebras Inference](../model-layer/cerebras-inference.md) | model layer | production-serving | usage-based | Yes | No | No | python, polyglot | watching |
| [Cerebrium](../serving-and-deployment/cerebrium.md) | serving and deployment | production-serving, deployment | usage-based | Yes | No | No | python | use-with-caution |
| [Chainlit](../dx-and-tooling/chainlit.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python, typescript | use-with-caution |
| [ClearML](../model-layer/clearml.md) | model layer | model-registry, orchestration | freemium | Yes | Yes | Yes | python | solid-choice |
| [Cloudskill](../orchestration/cloudskill.md) | orchestration | orchestration, prompt-management | paid | No | No | No | python | watching |
| [Code Arena](../evaluation-and-observability/code-arena.md) | evaluation and observability | evaluation | freemium | Yes | No | No | python | watching |
| [Code2Prompt](../dx-and-tooling/code2prompt.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | rust, python | solid-choice |
| [Cog (Replicate)](../serving-and-deployment/cog.md) | serving and deployment | deployment | open-source | Yes | Yes | Yes | python, go | solid-choice |
| [Cohere](../model-layer/cohere.md) | model layer | production-serving | usage-based | Yes | Yes | No | python, polyglot | solid-choice |
| [Composio](../orchestration/composio.md) | orchestration | orchestration | freemium | Yes | No | Yes | python, typescript | watching |
| [Crawl4AI](../data-ingestion/crawl4ai-tool.md) | data ingestion | web-scraping | open-source | Yes | Yes | Yes | python | recommended |
| [CSGHub](../serving-and-deployment/csghub.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | typescript, go, python | recommended |
| [Dagster](../orchestration/dagster.md) | orchestration | orchestration | freemium | Yes | Yes | Yes | python | recommended |
| [DB-GPT](../orchestration/db-gpt.md) | orchestration | orchestration, structured-output, vector-search | open-source | Yes | Yes | Yes | python | recommended |
| [Deepchecks](../evaluation-and-observability/deepchecks.md) | evaluation and observability | evaluation, monitoring | freemium | Yes | Yes | Yes | python | solid-choice |
| [DeepSeek API](../model-layer/deepseek-api.md) | model layer | production-serving, prototyping | usage-based | No | No | No | python, polyglot | solid-choice |
| [DeepSpeed](../model-layer/deepspeed.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python, cpp | recommended |
| [dlt](../data-ingestion/dlt.md) | data ingestion | data-labeling | open-source | Yes | Yes | Yes | python | recommended |
| [DocETL](../data-ingestion/docetl.md) | data ingestion | orchestration | open-source | Yes | Yes | Yes | python | watching |
| [DocNano](../data-ingestion/docnano.md) | data ingestion | web-scraping, structured-output | open-source | Yes | Yes | Yes | python, typescript | watching |
| [DocsGPT](../orchestration/docsgpt.md) | orchestration | orchestration, vector-search | open-source | Yes | Yes | Yes | python, typescript | solid-choice |
| [DocVortex](../data-ingestion/docvortex.md) | data ingestion | web-scraping, structured-output | open-source | Yes | Yes | Yes | python, rust | solid-choice |
| [dstack](../serving-and-deployment/dstack.md) | serving and deployment | production-serving, deployment, orchestration | open-source | Yes | Yes | Yes | python | solid-choice |
| [DVC](../model-layer/dvc.md) | model layer | model-registry | open-source | Yes | Yes | Yes | python | recommended |
| [E2B](../orchestration/e2b.md) | orchestration | orchestration | usage-based | Yes | Yes | Yes | typescript, python, go | recommended |
| [Empromptu AI](../orchestration/empromptu-ai.md) | orchestration | orchestration, deployment | freemium | Yes | No | No | python | watching |
| [EvalScope](../evaluation-and-observability/evalscope.md) | evaluation and observability | evaluation | open-source | Yes | Yes | Yes | python | recommended |
| [Evidently](../evaluation-and-observability/evidently.md) | evaluation and observability | evaluation, monitoring | freemium | Yes | Yes | Yes | python | recommended |
| [Exa](../data-ingestion/exa.md) | data ingestion | web-scraping | usage-based | Yes | No | No | python | recommended |
| [Extruct](../data-ingestion/extruct.md) | data ingestion | web-scraping, structured-output | open-source | Yes | Yes | Yes | python | watching |
| [FAISS](../data-ingestion/faiss.md) | data ingestion | vector-search | open-source | Yes | Yes | Yes | cpp, python | best-in-class |
| [fal](../serving-and-deployment/fal-ai.md) | serving and deployment | production-serving, deployment | usage-based | No | No | No | python, typescript | solid-choice |
| [FastAPI](../serving-and-deployment/fastapi.md) | serving and deployment | prototyping, production-serving | open-source | Yes | Yes | Yes | python | recommended |
| [FastEmbed](../model-layer/fastembed.md) | model layer | vector-search | open-source | Yes | Yes | Yes | python | recommended |
| [Fiddler AI](../evaluation-and-observability/fiddler-ai.md) | evaluation and observability | evaluation, monitoring, security-and-guardrails | freemium | Yes | Yes | No | python | solid-choice |
| [FiftyOne](../data-ingestion/fiftyone.md) | data ingestion | data-labeling, evaluation, vector-search | freemium | Yes | Yes | Yes | python | recommended |
| [Fireworks AI](../serving-and-deployment/fireworks-ai.md) | serving and deployment | production-serving | usage-based | No | No | No | python, typescript | solid-choice |
| [Galileo](../evaluation-and-observability/galileo.md) | evaluation and observability | evaluation, monitoring | freemium | Yes | No | No | python | solid-choice |
| [Galtea](../evaluation-and-observability/galtea.md) | evaluation and observability | evaluation, monitoring, security-and-guardrails | freemium | Yes | Yes | No | python | watching |
| [garak (NVIDIA)](../evaluation-and-observability/garak.md) | evaluation and observability | security-and-guardrails, evaluation | open-source | Yes | Yes | Yes | python | recommended |
| [Gemini API](../model-layer/gemini-api.md) | model layer | production-serving, prototyping, structured-output | usage-based | Yes | No | No | python, typescript, java, go | recommended |
| [GenAI Agents Repository](../orchestration/genai-agents.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | recommended |
| [Firebase Genkit](../orchestration/genkit-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | typescript, go, python | recommended |
| [Giskard](../evaluation-and-observability/giskard.md) | evaluation and observability | evaluation, security-and-guardrails | open-source | Yes | Yes | Yes | python | recommended |
| [Giskard OSS](../evaluation-and-observability/giskard-oss.md) | evaluation and observability | evaluation, security-and-guardrails, monitoring | open-source | No | Yes | Yes | python | watching |
| [GitHub Copilot](../dx-and-tooling/github-copilot.md) | dx and tooling | prototyping | freemium | Yes | No | No | typescript, python, polyglot | solid-choice |
| [Gitingest](../data-ingestion/gitingest.md) | data ingestion | web-scraping, prototyping | open-source | Yes | Yes | Yes | python | solid-choice |
| [GMI Cloud](../serving-and-deployment/gmi-cloud.md) | serving and deployment | production-serving, deployment | usage-based | No | No | No | python | solid-choice |
| [Google Pomelli](../dx-and-tooling/google-pomelli-2-0.md) | dx and tooling | prototyping | freemium | Yes | No | No | python | watching |
| [gptme](../dx-and-tooling/gptme.md) | dx and tooling | prototyping, orchestration | open-source | Yes | Yes | Yes | python | recommended |
| [GPUStack](../serving-and-deployment/gpustack.md) | serving and deployment | deployment | open-source | Yes | Yes | Yes | python | recommended |
| [Gradio](../dx-and-tooling/gradio.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python | recommended |
| [Graphify](../dx-and-tooling/graphify.md) | dx and tooling | memory-management | open-source | Yes | Yes | Yes | python | watching |
| [Great Expectations (GX Core)](../data-ingestion/great-expectations.md) | data ingestion | orchestration | open-source | Yes | Yes | Yes | python | recommended |
| [Groq](../model-layer/groq.md) | model layer | production-serving | usage-based | Yes | No | No | python, polyglot | recommended |
| [Guardrails AI](../evaluation-and-observability/guardrails-ai.md) | evaluation and observability | security-and-guardrails, structured-output | freemium | Yes | Yes | Yes | python | recommended |
| [Guidance](../model-layer/guidance.md) | model layer | structured-output | open-source | Yes | Yes | Yes | python | recommended |
| [NVIDIA NeMo Gym](../evaluation-and-observability/gym.md) | evaluation and observability | evaluation | open-source | Yes | Yes | Yes | python | recommended |
| [Harness SDK](../orchestration/harness-sdk.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python, typescript | recommended |
| [Hatchet](../orchestration/hatchet.md) | orchestration | orchestration, deployment | freemium | Yes | Yes | Yes | go, python, typescript | solid-choice |
| [Haystack](../orchestration/haystack-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | best-in-class |
| [headroom](../dx-and-tooling/headroom.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python | recommended |
| [Hugging Face Inference Endpoints](../serving-and-deployment/hf-inference-endpoints.md) | serving and deployment | deployment, production-serving | usage-based | Yes | No | No | python, typescript | recommended |
| [Honcho](../orchestration/honcho.md) | orchestration | memory-management, orchestration | freemium | Yes | Yes | Yes | python, typescript | solid-choice |
| [Honen](../dx-and-tooling/honen.md) | dx and tooling | structured-output | paid | No | No | No | python | watching |
| [HoneyHive](../evaluation-and-observability/honeyhive.md) | evaluation and observability | evaluation, tracing, monitoring | freemium | Yes | Yes | No | python, typescript | solid-choice |
| [Hugging Face Hub](../model-layer/hugging-face-hub.md) | model layer | model-registry | freemium | Yes | No | No | python | best-in-class |
| [Humanloop](../evaluation-and-observability/humanloop.md) | evaluation and observability | prompt-management, evaluation | paid | No | No | No | python, typescript | solid-choice |
| [Hyperbrowser](../data-ingestion/hyperbrowser.md) | data ingestion | web-scraping | usage-based | Yes | No | No | python, typescript | solid-choice |
| [Ideogram](../model-layer/ideogram.md) | model layer | production-serving | freemium | Yes | No | No | python | watching |
| [Ideogram AI](../model-layer/ideogram-ai.md) | model layer | production-serving | freemium | Yes | No | No | python | watching |
| [Xinference](../serving-and-deployment/inference.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python | recommended |
| [inference-optimisation-skill](../serving-and-deployment/inference-optimisation-skill.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python | recommended |
| [Inferless](../serving-and-deployment/inferless.md) | serving and deployment | production-serving, deployment | usage-based | Yes | No | No | python | solid-choice |
| [Infinity Embedding Server](../serving-and-deployment/infinity-embedding-server.md) | serving and deployment | production-serving, vector-search | open-source | Yes | Yes | Yes | rust, python | solid-choice |
| [Inngest](../orchestration/inngest.md) | orchestration | orchestration, deployment | freemium | Yes | Yes | No | typescript, python, go | solid-choice |
| [Inspect (UK AI Safety Institute)](../evaluation-and-observability/inspect-ai.md) | evaluation and observability | evaluation | open-source | Yes | Yes | Yes | python | recommended |
| [Inspect Petri](../evaluation-and-observability/inspect-petri.md) | evaluation and observability | evaluation, security-and-guardrails | open-source | Yes | Yes | Yes | python | watching |
| [Instructor](../dx-and-tooling/instructor.md) | dx and tooling | structured-output | open-source | Yes | Yes | Yes | python, typescript | best-in-class |
| [Judgment](../evaluation-and-observability/judgeval.md) | evaluation and observability | evaluation, tracing, monitoring | freemium | Yes | No | No | python, typescript | solid-choice |
| [Kimi K2.5](../model-layer/kimi-k2-5.md) | model layer | production-serving, orchestration | freemium | Yes | No | No | python | watching |
| [KiroCrew](../dx-and-tooling/kirocrew.md) | dx and tooling | orchestration, prototyping | open-source | Yes | Yes | Yes | python | watching |
| [KServe](../serving-and-deployment/kserve.md) | serving and deployment | production-serving, deployment | open-source | Yes | Yes | Yes | go, python | solid-choice |
| [Label Studio](../data-ingestion/label-studio.md) | data ingestion | data-labeling | freemium | Yes | Yes | Yes | python | recommended |
| [Lamatic](../orchestration/lamatic.md) | orchestration | orchestration, prototyping | freemium | Yes | Yes | No | typescript, python, go | solid-choice |
| [Laminar](../evaluation-and-observability/laminar.md) | evaluation and observability | tracing, monitoring, evaluation | open-source | Yes | Yes | Yes | typescript, python | solid-choice |
| [LangChain](../orchestration/langchain-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python, typescript | best-in-class |
| [Langflow](../orchestration/langflow.md) | orchestration | orchestration, prototyping | open-source | Yes | Yes | Yes | python, typescript | solid-choice |
| [Langfuse Prompts](../dx-and-tooling/langfuse-prompts.md) | dx and tooling | prompt-management | freemium | Yes | Yes | Yes | python, typescript | recommended |
| [LangGraph](../orchestration/langgraph-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | best-in-class |
| [Langroid](../orchestration/langroid.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | recommended |
| [LangSmith](../evaluation-and-observability/langsmith.md) | evaluation and observability | evaluation, tracing, monitoring | freemium | Yes | No | No | python, typescript | recommended |
| [LangSmith Hub](../dx-and-tooling/langsmith-hub.md) | dx and tooling | prompt-management | freemium | Yes | No | No | python, typescript | recommended |
| [LangWatch](../evaluation-and-observability/langwatch.md) | evaluation and observability | evaluation, tracing | open-source | Yes | Yes | Yes | python, typescript | solid-choice |
| [Letta](../orchestration/letta.md) | orchestration | memory-management | open-source | Yes | Yes | Yes | python | recommended |
| [Liger Kernel](../model-layer/liger-kernel.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | recommended |
| [LiteLLM](../serving-and-deployment/litellm.md) | serving and deployment | production-serving, prompt-management | open-source | Yes | Yes | Yes | python | recommended |
| [LlamaIndex](../orchestration/llama-index.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python, typescript | best-in-class |
| [LLaMA-Factory](../model-layer/llamafactory.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | recommended |
| [Llama Guard](../evaluation-and-observability/llamaguard.md) | evaluation and observability | security-and-guardrails | open-source | Yes | Yes | Yes | python | recommended |
| [llm-d](../serving-and-deployment/llm-d-tool.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python, go | recommended |
| [LLM Guard](../evaluation-and-observability/llm-guard.md) | evaluation and observability | security-and-guardrails | open-source | Yes | Yes | Yes | python | use-with-caution |
| [LM Evaluation Harness (EleutherAI)](../evaluation-and-observability/lm-evaluation-harness.md) | evaluation and observability | evaluation | open-source | Yes | Yes | Yes | python | best-in-class |
| [LM Format Enforcer](../model-layer/lm-format-enforcer.md) | model layer | structured-output | open-source | Yes | Yes | Yes | python | solid-choice |
| [LMCache](../serving-and-deployment/lmcache.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python, cpp | recommended |
| [LoRAX](../serving-and-deployment/lorax.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python, rust | use-with-caution |
| [Manus](../orchestration/manus.md) | orchestration | prototyping, orchestration | freemium | Yes | No | No | python | watching |
| [marimo](../dx-and-tooling/marimo.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python | recommended |
| [MarkItDown](../data-ingestion/markitdown.md) | data ingestion | web-scraping, data-labeling | open-source | Yes | Yes | Yes | python | solid-choice |
| [Marqo](../data-ingestion/marqo.md) | data ingestion | vector-search | freemium | Yes | Yes | Yes | python | solid-choice |
| [Marvin](../model-layer/marvin.md) | model layer | structured-output, orchestration | open-source | Yes | Yes | Yes | python | solid-choice |
| [MCP Context Forge](../serving-and-deployment/mcp-context-forge.md) | serving and deployment | production-serving, orchestration, monitoring, security-and-guardrails | open-source | Yes | Yes | Yes | python | recommended |
| [Megatron-LM](../model-layer/megatron-lm.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | solid-choice |
| [Meltano](../data-ingestion/meltano.md) | data ingestion | web-scraping | open-source | Yes | Yes | Yes | python | solid-choice |
| [Mem0](../orchestration/mem0.md) | orchestration | memory-management | freemium | Yes | Yes | Yes | python, typescript | recommended |
| [Memori](../orchestration/memori.md) | orchestration | memory-management, orchestration | open-source | Yes | Yes | Yes | python | solid-choice |
| [Mesop](../dx-and-tooling/mesop.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python | deprecated |
| [Metaflow](../orchestration/metaflow-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | best-in-class |
| [MinerU](../data-ingestion/mineru.md) | data ingestion | data-labeling | open-source | Yes | Yes | Yes | python | recommended |
| [Mirascope](../orchestration/mirascope.md) | orchestration | orchestration, structured-output | open-source | Yes | Yes | Yes | python | solid-choice |
| [Mistral AI](../model-layer/mistral-ai.md) | model layer | production-serving, prototyping | usage-based | No | No | No | python, typescript, polyglot | solid-choice |
| [Mixedbread](../data-ingestion/mixedbread.md) | data ingestion | vector-search, memory-management | usage-based | Yes | No | No | python, typescript | solid-choice |
| [ml-engineering](../dx-and-tooling/ml-engineering.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python | best-in-class |
| [MLflow](../model-layer/mlflow.md) | model layer | model-registry | open-source | Yes | Yes | Yes | python | recommended |
| [MLServer](../serving-and-deployment/mlserver.md) | serving and deployment | production-serving, deployment | open-source | Yes | Yes | Yes | python | solid-choice |
| [MLX-LM](../model-layer/mlx-lm.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | recommended |
| [Modal](../serving-and-deployment/modal.md) | serving and deployment | deployment, production-serving | usage-based | No | No | No | python | recommended |
| [Monako Glass](../evaluation-and-observability/monako-glass.md) | evaluation and observability | monitoring, evaluation | paid | No | No | No | python | deprecated |
| [Mooncake](../serving-and-deployment/mooncake.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | cpp, python | recommended |
| [Nebius Token Factory](../model-layer/nebius.md) | model layer | production-serving, fine-tuning | usage-based | Yes | No | No | python, polyglot | solid-choice |
| [NeMo Guardrails](../evaluation-and-observability/nemo-guardrails.md) | evaluation and observability | security-and-guardrails | open-source | Yes | Yes | Yes | python | recommended |
| [NeptuneMemory](../orchestration/neptunememory.md) | orchestration | memory-management, orchestration | open-source | No | Yes | Yes | python | solid-choice |
| [Nomic Atlas](../data-ingestion/nomic-atlas.md) | data ingestion | data-labeling | usage-based | Yes | No | No | python | solid-choice |
| [NVIDIA NIM](../serving-and-deployment/nvidia-nim.md) | serving and deployment | production-serving, deployment | paid | Yes | Yes | No | python, cpp | solid-choice |
| [OCRd](../data-ingestion/ocrd.md) | data ingestion | web-scraping | open-source | Yes | Yes | Yes | python | watching |
| [Extend OfficeKit](../data-ingestion/officekit.md) | data ingestion | web-scraping, structured-output | freemium | Yes | Yes | Yes | typescript, rust, python | watching |
| [olmOCR](../data-ingestion/olmocr.md) | data ingestion | data-labeling | open-source | Yes | Yes | Yes | python | recommended |
| [Omnigent](../orchestration/omnigent-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | recommended |
| [Open Notebook](../dx-and-tooling/open-notebook.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python, typescript | solid-choice |
| [Open-SWE](../orchestration/open-swe.md) | orchestration | orchestration, evaluation | open-source | Yes | Yes | Yes | python | solid-choice |
| [Open WebUI](../dx-and-tooling/open-webui.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python, typescript | best-in-class |
| [OpenAI Agents API](../orchestration/openai-agents-api.md) | orchestration | orchestration, deployment | usage-based | No | No | No | python, typescript | watching |
| [openai-agents-python](../orchestration/openai-agents-python.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | recommended |
| [OpenAI API](../model-layer/openai-api.md) | model layer | production-serving, prototyping, structured-output | usage-based | No | No | No | python, typescript, polyglot | recommended |
| [OpenAI Evals](../evaluation-and-observability/openai-evals.md) | evaluation and observability | evaluation | open-source | Yes | Yes | Yes | python | solid-choice |
| [OpenJudge](../evaluation-and-observability/openjudge.md) | evaluation and observability | evaluation | open-source | Yes | Yes | Yes | python | solid-choice |
| [OpenLLM](../serving-and-deployment/openllm.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python | solid-choice |
| [OpenPipe ART](../model-layer/openpipe-art.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | recommended |
| [OpenRouter](../model-layer/openrouter.md) | model layer | production-serving, prototyping | usage-based | Yes | No | No | typescript, python, polyglot | recommended |
| [OpenUI](../dx-and-tooling/openui.md) | dx and tooling | prototyping, structured-output | open-source | Yes | Yes | Yes | python, typescript | solid-choice |
| [optillm](../serving-and-deployment/optillm.md) | serving and deployment | orchestration | open-source | Yes | Yes | Yes | python | solid-choice |
| [OrchestraML](../orchestration/orchestraml.md) | orchestration | orchestration, fine-tuning | freemium | Yes | No | No | python | watching |
| [Oumi](../model-layer/oumi-tool.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | recommended |
| [Outlines](../model-layer/outlines.md) | model layer | structured-output | open-source | Yes | Yes | Yes | python | recommended |
| [PageIndex](../orchestration/pageindex-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | recommended |
| [PEFT](../model-layer/peft.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | recommended |
| [Pinecone](../data-ingestion/pinecone.md) | data ingestion | vector-search | freemium | Yes | No | No | python, typescript | recommended |
| [PingAlert Agent Guard](../evaluation-and-observability/pingalert-agent-guard.md) | evaluation and observability | security-and-guardrails, orchestration | open-source | Yes | Yes | Yes | go, python, typescript | watching |
| [Playwright](../data-ingestion/playwright.md) | data ingestion | web-scraping | open-source | Yes | Yes | Yes | typescript, python | recommended |
| [POML](../dx-and-tooling/poml.md) | dx and tooling | prompt-management, structured-output | open-source | Yes | Yes | Yes | typescript, python | solid-choice |
| [Portkey](../serving-and-deployment/portkey.md) | serving and deployment | prompt-management, monitoring | freemium | Yes | Yes | Yes | python, typescript | recommended |
| [PraisonAI](../orchestration/praisonai-tool.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | recommended |
| [Prefect](../orchestration/prefect.md) | orchestration | orchestration | freemium | Yes | Yes | Yes | python | recommended |
| [Prime Intellect](../model-layer/prime-intellect.md) | model layer | fine-tuning, deployment, evaluation | usage-based | No | No | No | python | solid-choice |
| [Prodigy](../data-ingestion/prodigy.md) | data ingestion | data-labeling | paid | No | Yes | No | python | recommended |
| [Prompt flow (Microsoft)](../orchestration/promptflow.md) | orchestration | orchestration, evaluation | open-source | Yes | Yes | Yes | python | solid-choice |
| [PromptLayer](../dx-and-tooling/promptlayer.md) | dx and tooling | prompt-management | freemium | No | No | No | python, typescript | deprecated |
| [Prompty](../dx-and-tooling/prompty.md) | dx and tooling | prompt-management, evaluation, prototyping | open-source | Yes | Yes | Yes | typescript, python | solid-choice |
| [ProofAgent](../evaluation-and-observability/proofagent.md) | evaluation and observability | evaluation, security-and-guardrails, monitoring | freemium | Yes | Yes | No | python | watching |
| [Provael](../evaluation-and-observability/provael.md) | evaluation and observability | security-and-guardrails, evaluation | freemium | Yes | Yes | Yes | python | solid-choice |
| [Pydantic AI](../orchestration/pydantic-ai-tool.md) | orchestration | structured-output, orchestration | open-source | Yes | Yes | Yes | python | recommended |
| [Pydantic Logfire](../evaluation-and-observability/pydantic-logfire.md) | evaluation and observability | tracing, monitoring, evaluation | freemium | Yes | Yes | No | python, typescript | solid-choice |
| [PyRIT](../evaluation-and-observability/pyrit.md) | evaluation and observability | security-and-guardrails, evaluation | open-source | Yes | Yes | Yes | python | recommended |
| [PyTorch Lightning](../model-layer/pytorch-lightning.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | recommended |
| [Qwen 3](../model-layer/qwen-3.md) | model layer | production-serving | freemium | Yes | No | No | python | watching |
| [Ragas](../evaluation-and-observability/ragas.md) | evaluation and observability | evaluation | open-source | Yes | Yes | Yes | python | recommended |
| [RAGatouille](../data-ingestion/ragatouille.md) | data ingestion | vector-search | open-source | Yes | Yes | Yes | python | watching |
| [RamaLama](../serving-and-deployment/ramalama.md) | serving and deployment | production-serving, deployment, prototyping | open-source | Yes | Yes | Yes | python | solid-choice |
| [Ray](../serving-and-deployment/ray.md) | serving and deployment | production-serving, orchestration, fine-tuning | open-source | Yes | Yes | Yes | python | recommended |
| [Ray Serve](../serving-and-deployment/ray-serve.md) | serving and deployment | production-serving, deployment | open-source | Yes | Yes | Yes | python | recommended |
| [Rebuff](../evaluation-and-observability/rebuff.md) | evaluation and observability | security-and-guardrails | open-source | Yes | Yes | Yes | python, typescript | use-with-caution |
| [Reducto](../data-ingestion/reducto.md) | data ingestion | structured-output | usage-based | Yes | No | No | python | solid-choice |
| [REEF](../orchestration/reef.md) | orchestration | fine-tuning, orchestration | open-source | Yes | Yes | Yes | python | watching |
| [Replicate](../serving-and-deployment/replicate.md) | serving and deployment | deployment, production-serving | usage-based | No | No | No | python, typescript | solid-choice |
| [Roark](../evaluation-and-observability/roark.md) | evaluation and observability | evaluation, monitoring | usage-based | Yes | No | No | typescript, python | solid-choice |
| [Rogue](../model-layer/roguelm.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | use-with-caution |
| [rtp-llm](../serving-and-deployment/rtp-llm.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python, cpp | recommended |
| [RunPod](../serving-and-deployment/runpod.md) | serving and deployment | production-serving, deployment, fine-tuning | usage-based | No | No | No | python, polyglot | solid-choice |
| [Ruskin](../model-layer/ruskin.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | watching |
| [Scalekit AgentKit](../orchestration/scalekit.md) | orchestration | orchestration, security-and-guardrails | freemium | Yes | Yes | No | python, typescript | solid-choice |
| [ScrapeGraphAI](../data-ingestion/scrapegraphai.md) | data ingestion | web-scraping | open-source | Yes | Yes | Yes | python | recommended |
| [ScrapingBee](../data-ingestion/scrapingbee.md) | data ingestion | web-scraping | usage-based | Yes | No | No | python, polyglot | solid-choice |
| [SearXNG](../data-ingestion/searxng.md) | data ingestion | web-scraping | open-source | Yes | Yes | Yes | python | recommended |
| [SeaTicket](../orchestration/seaticket.md) | orchestration | orchestration | freemium | Yes | Yes | Yes | python | watching |
| [semantic-router](../serving-and-deployment/semantic-router-tool.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | go, python | recommended |
| [Sentence Transformers](../model-layer/sentence-transformers.md) | model layer | fine-tuning, vector-search | open-source | Yes | Yes | Yes | python | best-in-class |
| [Serena](../dx-and-tooling/serena.md) | dx and tooling | prototyping | open-source | Yes | Yes | Yes | python | solid-choice |
| [serviette](../orchestration/serviette.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python, rust | recommended |
| [SGLang](../serving-and-deployment/sglang-tool.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python, cpp | best-in-class |
| [ShellMate](../dx-and-tooling/shellmate.md) | dx and tooling | production-serving | freemium | Yes | No | No | python | watching |
| [Superlinked Inference Engine (SIE)](../serving-and-deployment/sie-tool.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python | recommended |
| [SkillSpector](../evaluation-and-observability/skillspector.md) | evaluation and observability | security-and-guardrails | open-source | Yes | Yes | Yes | python | watching |
| [SkyPilot](../serving-and-deployment/skypilot.md) | serving and deployment | deployment, fine-tuning | open-source | Yes | Yes | Yes | python | recommended |
| [Spotlight by Backplanes](../evaluation-and-observability/spotlight-by-backplanes.md) | evaluation and observability | tracing, monitoring | freemium | Yes | No | No | python | watching |
| [Steel](../data-ingestion/steel.md) | data ingestion | web-scraping | usage-based | Yes | Yes | Yes | typescript, python | solid-choice |
| [Strands Agents SDK](../orchestration/strands-agents.md) | orchestration | orchestration | open-source | Yes | Yes | Yes | python | watching |
| [Streamlit](../dx-and-tooling/streamlit.md) | dx and tooling | prototyping | freemium | Yes | Yes | Yes | python | recommended |
| [Taste Lab](../data-ingestion/taste-lab.md) | data ingestion | web-scraping | open-source | Yes | Yes | Yes | python | watching |
| [Tavily](../data-ingestion/tavily.md) | data ingestion | web-scraping | freemium | Yes | No | No | python | recommended |
| [Tinker](../model-layer/tinker.md) | model layer | fine-tuning | usage-based | Yes | No | No | python | solid-choice |
| [Together AI](../model-layer/together-ai.md) | model layer | production-serving, fine-tuning | usage-based | Yes | No | No | python, polyglot | recommended |
| [torchtune](../model-layer/torchtune.md) | model layer | fine-tuning | open-source | Yes | Yes | Yes | python | deprecated |
| [traceroot](../evaluation-and-observability/traceroot.md) | evaluation and observability | tracing, monitoring, evaluation | freemium | Yes | Yes | Yes | python, typescript | solid-choice |
| [Trafilatura](../data-ingestion/trafilatura.md) | data ingestion | web-scraping | open-source | Yes | Yes | Yes | python | recommended |
| [Trigger.dev](../orchestration/trigger-dev.md) | orchestration | orchestration, deployment | freemium | Yes | Yes | Yes | typescript, python | solid-choice |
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
| [Valyu](../data-ingestion/valyu.md) | data ingestion | web-scraping | usage-based | Yes | No | No | python, typescript, go, rust | solid-choice |
| [Vellum](../dx-and-tooling/vellum.md) | dx and tooling | prompt-management, evaluation | freemium | Yes | No | No | python | solid-choice |
| [Vercel Workflows](../orchestration/vercel-workflows.md) | orchestration | orchestration, deployment | usage-based | Yes | No | No | typescript, python | solid-choice |
| [Vijil](../evaluation-and-observability/vijil.md) | evaluation and observability | evaluation, security-and-guardrails, monitoring | freemium | Yes | No | No | python | solid-choice |
| [VISTLabel](../data-ingestion/vistlabel.md) | data ingestion | data-labeling | open-source | Yes | Yes | Yes | python | watching |
| [vLLM Ascend Plugin](../serving-and-deployment/vllm-ascend.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python, cpp | recommended |
| [vLLM](../serving-and-deployment/vllm-tool.md) | serving and deployment | production-serving | open-source | Yes | Yes | Yes | python, cpp | best-in-class |
| [Voyage AI](../model-layer/voyage-ai.md) | model layer | production-serving | usage-based | Yes | No | No | python, polyglot | recommended |
| [Weights & Biases Weave](../evaluation-and-observability/wandb-weave.md) | evaluation and observability | tracing, evaluation | freemium | Yes | No | No | python | solid-choice |
| [Weights & Biases](../model-layer/weights-biases.md) | model layer | model-registry, evaluation | freemium | Yes | Yes | No | python | recommended |
| [Windmill](../orchestration/windmill.md) | orchestration | orchestration, deployment | freemium | Yes | Yes | Yes | python, typescript, go | solid-choice |
| [xAI API](../model-layer/xai.md) | model layer | production-serving, prototyping | usage-based | No | No | No | python, typescript, polyglot | solid-choice |
| [XGrammar](../model-layer/xgrammar.md) | model layer | structured-output | open-source | Yes | Yes | Yes | python, cpp | recommended |
| [ZenML](../orchestration/zenml.md) | orchestration | orchestration | freemium | Yes | Yes | Yes | python | recommended |
| [Zep](../orchestration/zep.md) | orchestration | memory-management | usage-based | Yes | Yes | Yes | python, typescript | recommended |
| [Zyte](../data-ingestion/zyte.md) | data ingestion | web-scraping | usage-based | Yes | No | No | python, polyglot | recommended |
