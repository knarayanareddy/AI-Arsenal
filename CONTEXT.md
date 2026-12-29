# AI Arsenal — Dense Context Summary

Generated: 2026-12-29T02:27:56.189Z | Entries: 2482 | Schema version: 1.0.0

AI Arsenal is a Markdown-first, schema-enforced knowledge base for AI engineering. It is designed for humans browsing GitHub, LLMs ingesting context, autonomous agents routing to files, and future UI/API consumers.

## Counts

- Projects: 731
- Tools: 510
- Papers: 419
- Tips: 361
- People: 37
- Digests: 2
- Guides: 74
- Build examples: 11
- Architectures: 47
- Observability: 16
- Community: 33
- Benchmarks: 237
- Trending: 4

## Navigation

- Agent map: /AGENT.md
- Taxonomy: /TAXONOMY.md
- Data API: /data/index.json, all collection JSON files from scripts/utils/collections.js, and /data/search-index.json
- Architecture decisions: /content/architectures/{system-design,data-strategy,model-selection,serving-patterns,evaluation-strategy}/
- Reference stacks: /content/architectures/reference-stacks/
- Observability playbooks: /content/observability/{instrumentation,tracing,evaluation-quality,monitoring-alerting,cost-usage,privacy-governance,incident-response}/
- Community directory: /content/community/{forums,chat,newsletters,events,meetups,creators,datasets}/
- Tool jobs: /content/tools/by-job/
- Tool phases: /content/tools/data-ingestion/, /content/tools/model-layer/, /content/tools/orchestration/, /content/tools/serving-and-deployment/, /content/tools/evaluation-and-observability/, /content/tools/dx-and-tooling/
- Observability: /content/observability/
- Research papers: /content/research/{foundational,architectures,training-and-alignment,inference-and-efficiency,retrieval-and-memory,agents-and-reasoning,evaluation-and-safety,surveys}/
- Benchmarks: /content/benchmarks/{general-llm,code,retrieval-rag,agents,safety,multimodal,evaluation-methods}/
- Trending: /content/trending/{this-week,this-month,hall-of-fame,by-source}/

## Top Projects by Category

### agents
- OpenClaw (⭐396886, score:55) — Self-hosted personal AI agent that runs on your own hardware and reaches you through messaging channels you already use
- ECC (⭐329877, score:55) — MIT-licensed harness layer installing 68 agents, 286 skills, hooks, memory and AgentShield scanning into Claude Code, Codex and others
- DeepSeek Harness (⭐300835, score:55) — DeepSeek's open agent harness (dsh): every component — model adapter, tool registry, agent loop — is a replaceable plugin on the Cordis framework
- Hermes Agent (⭐271052, score:55) — Nous Research's self-improving personal agent with a TUI, messaging gateway, skill authoring and seven terminal backends
- opencode (⭐236615, score:55) — MIT-licensed terminal coding agent in TypeScript that edits files, runs shell commands, and exposes a client/server session protocol

### code-generation
- screenshot-to-code (⭐81946, score:55) — Converts screenshots, mockups, and Figma designs into working frontend code (HTML/Tailwind, React, Vue) using multimodal LLMs — with video-to-prototype support
- Open Code Review (⭐59305, score:55) — Alibaba's open-sourced code review CLI that pairs deterministic rules pipelines with an LLM agent emitting line-level review comments
- Continue (⭐36743, score:55) — Open-source coding agent shipped as a CLI, VS Code extension and JetBrains plugin, now frozen at a final 2.0.0 release
- Kilo Code (⭐28413, score:55) — IDE-based agentic coding platform shipped as a VS Code and JetBrains extension with a model-agnostic gateway
- PR-Agent (⭐17305, score:55) — Open-source pull-request reviewer that summarises, reviews, and suggests changes from the diff

### computer-vision
- PaddleOCR (⭐95033, score:55) — Baidu's OCR and document-parsing toolkit: PP-OCRv6 for 50-language text spotting and a 0.9B document VLM, with models small enough for edge deployment
- opencv (⭐92190, score:55) — Apache-2.0 C++/Python computer-vision library covering decode, filtering, geometry, calibration, and DNN inference
- Tesseract OCR (⭐78124, score:55) — The long-standing open-source OCR engine that recognizes text in 100+ languages using an LSTM line recognizer, widely used as the default OCR backend
- Ultralytics YOLO (⭐64564, score:55) — Real-time vision framework: YOLO26 detection, segmentation, depth, pose, OBB and tracking behind one train/validate/export API — AGPL-3.0 or a paid licence
- Supervision (⭐52316, score:55) — Roboflow's model-agnostic CV utilities — one Detections API over any detector, plus annotators, zone/line analytics, tracking, and dataset tools

### data-pipelines
- Scrapling (⭐110691, score:55) — BSD-3-Clause adaptive scraping framework that detects blocking, escalates to a stealth browser, and re-locates selectors when markup shifts
- ClickHouse (⭐51786, score:55) — Apache-2.0 columnar OLAP engine with vectorized execution, MergeTree storage, and sub-second scans over event and trace data
- DuckDB (⭐44491, score:55) — In-process analytical SQL engine that queries Parquet and CSV files directly from the FROM clause
- Marker (⭐41357, score:55) — Apache-2.0 document converter: model-based layout, tables and equations to Markdown/JSON across PDF, Office, HTML and EPUB, with optional LLM hybrid mode
- Polars (⭐40915, score:55) — A fast, multi-threaded DataFrame library in Rust with a lazy query optimizer and Arrow memory model, a high-performance alternative to pandas for AI/ML data

### evaluation
- scikit-learn (⭐68724, score:55) — BSD-3-Clause classical ML library defining the estimator, transformer, and Pipeline contracts that tabular and structured stages still use
- AiSOC (⭐9668, score:55) — A Docker Compose security operations center that normalizes telemetry, runs a rule library, and audits LLM triage step by step
- VulnClaw (⭐4120, score:55) — An autonomous penetration-testing CLI that runs recon, discovery, exploitation, and reporting from natural language with evidence-gated output
- SWE-bench (⭐6378, score:47) — Real GitHub issues paired with hidden fail-to-pass and pass-to-pass test suites, and the harness that turns a patch into a resolution rate
- Gymnasium (⭐12954, score:41) — Standard API for reinforcement-learning environments with spaces, vectorisation, and a curated env registry

### llms
- ponytail (⭐220186, score:55) — An agent skill that pushes agents toward the laziest sufficient solution, with a benchmarked code-volume reduction writeup
- tensorflow (⭐200314, score:55) — Apache-2.0 tensor and autodiff framework with graph execution, distributed strategies, and the broadest export surface of any DL stack
- Ollama (⭐191515, score:55) — Local runtime for downloading, running, and serving open-weight models on developer machines
- transformers (⭐170334, score:55) — Apache-2.0 model-definition layer exposing one AutoModel API over thousands of text, vision, audio, and multimodal checkpoints
- llama.cpp (⭐140827, score:55) — C/C++ inference engine for GGUF models on CPUs, consumer GPUs and Apple silicon, with a unified \`llama\` CLI and OpenAI-compatible server

### multimodal
- Stable Diffusion WebUI (⭐165431, score:55) — AUTOMATIC1111's browser-based application for local Stable Diffusion image generation with an extensive extension ecosystem for control, upscaling
- ComfyUI (⭐153210, score:55) — GPL-3.0 node-graph engine for diffusion and video models where a saved workflow is a JSON graph other tools can replay
- Fooocus (⭐54157, score:55) — GPL-3.0 minimal UI over SDXL and Flux that reduces image generation to prompt, style, aspect ratio, and advanced knobs
- Hugging Face Diffusers (⭐35201, score:55) — The de facto Python library for diffusion models, providing pipelines, schedulers, and model components for image, video, and audio generation in PyTorch
- Open-Sora (⭐29984, score:55) — Open-source text/image-to-video generation model and training pipeline from HPC-AI Tech, aiming for an accessible reproduction of Sora-style video synthesis

### observability
- Langfuse (⭐39106, score:55) — Open-source LLM observability platform for traces, evals, prompts, metrics, and datasets
- Opik (⭐23608, score:55) — Open-source Comet platform for LLM tracing, evaluation, prompt optimization, and dashboards
- DeepEval (⭐20509, score:55) — A pytest-shaped evaluation framework for LLM apps, with RAG, agent-trajectory and multimodal metrics in one Apache-2.0 Python library
- Phoenix (⭐12825, score:55) — Arize Phoenix open-source observability and evaluation platform for LLM, RAG, and agent systems
- Rerun (⭐11987, score:55) — Visualize, query, and stream multimodal and robotics data for AI development

### rag
- Firecrawl (⭐224332, score:55) — Web data API with search, scrape, crawl and map endpoints, AGPL-licensed and also sold as a hosted service
- RAGFlow (⭐95923, score:55) — Open-source RAG engine combining document understanding, retrieval, and agent capabilities
- Crawl4AI (⭐89474, score:55) — Open-source crawler that turns any page into LLM-ready Markdown, runnable locally or through a hosted API with MCP
- Docling (⭐72473, score:55) — IBM-originated document parser producing a unified DoclingDocument with layout, tables, formulas and OCR
- TrendRadar (⭐64832, score:55) — A self-hosted trend and news aggregator with AI filtering, translation, push delivery to chat platforms, and an MCP server

### tooling
- Supabase (⭐115921, score:55) — Open-source backend platform: Postgres database, auth, storage, and realtime APIs
- MCP Reference Servers (⭐93214, score:55) — Reference implementations of Model Context Protocol servers that expose files, search, and APIs to agents
- Context7 (⭐66305, score:55) — Up-to-date code documentation platform for LLMs and AI coding editors through retrieval and MCP access
- Cherry Studio (⭐54843, score:55) — AGPL-3.0 Electron desktop client for many LLM providers, with 300+ preset assistants, local Ollama and LM Studio support, MCP and an enterprise tier
- SillyTavern (⭐36694, score:55) — Local LLM front end unifying text, image and TTS backends with lorebooks, Visual Novel mode and a large extension ecosystem

### voice-audio
- Whisper (⭐115772, score:55) — OpenAI's open-source speech recognition model: robust multilingual transcription and translation trained on 680k hours of audio
- whisper.cpp (⭐56499, score:55) — A dependency-free C/C++ port of OpenAI's Whisper that runs speech-to-text on CPU and consumer hardware via the ggml/GGUF tensor library
- VoxCPM (⭐44726, score:55) — A tokenizer-free text-to-speech model that generates speech in a continuous acoustic space for multilingual synthesis, creative voice design
- Handy (⭐43992, score:55) — MIT-licensed Rust desktop app for fully offline Whisper-family speech-to-text, built as a Tauri v2 native client
- Fish Speech (⭐34368, score:55) — An open text-to-speech model family using a dual autoregressive transformer over grouped audio tokens with the Firefly neural codec for fast

## Top Tools by Job

### data-labeling
- Airbyte — Open-source ELT platform with a 700+ connector catalogue for moving data from APIs, databases, files and warehouses into destinations
- Apify — Web scraping and automation platform with ready-made Actors, datasets, proxies and an MCP server
- Applied Compute Data Engine — Early-access AC2 tool that uses isolated agent swarms to turn enterprise data and traces into graded RL training tasks and graders
- Argilla — Human feedback and dataset curation UI in maintenance mode, with script-defined annotation and evaluation workflows
- dlt — Python ELT library that turns APIs, files and databases into declarative pipelines with schema inference

### deployment
- Agent Router (formerly Envoy AI Gateway) — Envoy Gateway-based control plane giving every model and tool one OpenAI-compatible endpoint, with credentials, routing, quotas and failover held centrally
- agentgateway — Rust proxy that routes LLM, MCP and A2A traffic through one self-hosted or Kubernetes gateway
- Amazon Bedrock AgentCore Gateway — AWS managed gateway that turns APIs, Lambda functions and services into MCP tools for agents
- Anyscale — Managed platform from the creators of Ray for running distributed AI workloads — training, batch inference, and serving — on autoscaling Ray clusters
- Apache APISIX AI Gateway — Apache-2.0 API gateway with AI plugins for multi-provider proxying, token limits, prompt controls and observability

### evaluation
- Agentic Security — Open-source scanner and fuzzer that probes LLM endpoints with multimodal, multi-step jailbreak and reinforcement-learning attack suites
- AgentOps — Python SDK and open-source dashboard for tracing agent runs, LLM cost, session replays and evals across CrewAI, LangGraph, Autogen and the OpenAI Agents SDK
- Agnes Harness Post-Training Workbench — Open-source Agnes Harness plugin for approved SFT, CPT, DPO, GRPO and SWE-RL training, evaluation, and hosted or local deployment
- AI Infra Guard — Tencent Zhuque Lab's full-stack red-teaming platform covering agent, skill, MCP, AI-infrastructure and jailbreak scanning in one deployable product
- AI21 Platform — Post-training platform where AI21 researchers and customer engineers build evals, tune weights and harness, then hand off the recipe

### fine-tuning
- Agnes Harness Post-Training Workbench — Open-source Agnes Harness plugin for approved SFT, CPT, DPO, GRPO and SWE-RL training, evaluation, and hosted or local deployment
- AI21 Platform — Post-training platform where AI21 researchers and customer engineers build evals, tune weights and harness, then hand off the recipe
- Applied Compute Data Engine — Early-access AC2 tool that uses isolated agent swarms to turn enterprise data and traces into graded RL training tasks and graders
- Axolotl — Configuration-driven fine-tuning framework for many open-weight LLM families
- bitsandbytes — PyTorch library for 8-bit optimizers, LLM.int8(), and 4-bit QLoRA quantization for inference and training

### memory-management
- Codebase Memory MCP — MCP server that indexes codebases into a persistent knowledge graph for fast agent code intelligence
- Graphify — Agent skill and CLI that maps a codebase into a queryable knowledge graph instead of a vector index
- Honcho — Open-source memory layer that models users, agents and sessions through background reasoning and a context API
- Letta — Stateful agent runtime that gives agents persistent memory and identity, distributed today as a letta-code CLI, App Server and SDK
- Mem0 — Memory layer for agents using add-only fact extraction with entity linking and fused multi-signal retrieval

### model-registry
- awesome-opensource-ai — Opinionated index of genuinely open-source AI models, serving engines, RAG frameworks and MLOps tooling
- ClearML — Open-source MLOps suite bundling experiment tracking, dataset versioning, remote execution, pipelines, orchestration, Triton-backed serving and fractional GPUs
- DVC — Git-native version control for datasets and models — pointer files in Git, content in a cache, and a pipeline graph that reproduces only what changed
- Ferro Labs Model Catalog — Open-source, auditable catalog of LLM pricing, capabilities, lifecycle and provider metadata for gateways, cost tracking and governance
- Hugging Face Hub — The default distribution platform for open models, datasets and demo Spaces — Git-backed repositories with LFS/Xet storage and a first-class Python client

### monitoring
- AgentOps — Python SDK and open-source dashboard for tracing agent runs, LLM cost, session replays and evals across CrewAI, LangGraph, Autogen and the OpenAI Agents SDK
- Arize AX — Managed agent observability and evaluation platform with issue detection, experiments and managed agents
- Bito — AI code review platform plus an AI model router for coding agents, with codebase context and spend analytics
- Cekura — Voice AI evaluation and monitoring platform with simulated call testing, benchmarks, and production call scoring
- Check Point AI Agent Security (Lakera Guard) — Runtime guardrails and agent risk assessment for prompt attacks, data leakage and off-policy tool behavior

### orchestration
- Activepieces — Open-source workspace for AI agents, flows, tables, chat and MCP tools with 770+ app integrations
- ADK for Go (Agent Development Kit) — Google's code-first Go toolkit for building, evaluating and deploying multi-agent systems
- ADK for Java (Agent Development Kit) — Google's code-first Java toolkit for multi-agent systems on the JVM, with typed tools and tracing
- Agency Swarm — Open-source Python framework for multi-agent orchestration built on the OpenAI Agents SDK and Responses API
- agenticSeek — Fully local autonomous AI agent alternative to proprietary platforms, combining local LLMs, headless web browsing, and code execution without external API depe…

### production-serving
- Agent Router (formerly Envoy AI Gateway) — Envoy Gateway-based control plane giving every model and tool one OpenAI-compatible endpoint, with credentials, routing, quotas and failover held centrally
- agentgateway — Rust proxy that routes LLM, MCP and A2A traffic through one self-hosted or Kubernetes gateway
- Amazon Bedrock AgentCore Gateway — AWS managed gateway that turns APIs, Lambda functions and services into MCP tools for agents
- Anthropic API — First-party Claude API with Messages, managed agents, tool use, MCP, structured outputs, and prompt caching
- Anyscale — Managed platform from the creators of Ray for running distributed AI workloads — training, batch inference, and serving — on autoscaling Ray clusters

### prompt-management
- AdalFlow — PyTorch-style library that makes LLM prompts differentiable parameters so RAG and agent pipelines can be auto-optimised rather than hand-prompted
- Cloudskill — Hosted catalogue that versions, reviews, distributes and audits AI agent skills across a team
- Humanloop — A platform for prompt management, evaluation, and product feedback workflows
- Langfuse Prompts — Prompt management and versioning workflows inside the Langfuse observability platform
- LangSmith Hub — LangSmith prompt and dataset workflows for LangChain and LangGraph applications

### prototyping
- Activepieces — Open-source workspace for AI agents, flows, tables, chat and MCP tools with 770+ app integrations
- AdalFlow — PyTorch-style library that makes LLM prompts differentiable parameters so RAG and agent pipelines can be auto-optimised rather than hand-prompted
- Agency Swarm — Open-source Python framework for multi-agent orchestration built on the OpenAI Agents SDK and Responses API
- Agent Skills (Addy Osmani) — Collection of 26 markdown SKILL.md skills and 10 lifecycle slash commands that install process gates into Claude Code, Cursor, Codex and 70+ agents
- AI Engineering From Scratch — Dependency-light implementations of transformers, agent loops, RAG and MCP servers written to be read and run

### security-and-guardrails
- Agent Browser Shield — Secure AI web browsing by cleaning content and masking PII during agent runs
- Agent Leak Scanner — Client-side Python CLI and browser workbench that scans Cursor, Claude Code, Codex and Windsurf transcripts for leaked secrets
- Agentic Security — Open-source scanner and fuzzer that probes LLM endpoints with multimodal, multi-step jailbreak and reinforcement-learning attack suites
- AGNT.Hub — Hosted platform for private cloud AI agents with installable skills, isolated VMs and approval queues
- AI Infra Guard — Tencent Zhuque Lab's full-stack red-teaming platform covering agent, skill, MCP, AI-infrastructure and jailbreak scanning in one deployable product

### structured-output
- Anthropic API — First-party Claude API with Messages, managed agents, tool use, MCP, structured outputs, and prompt caching
- BAML — DSL for LLM functions: define typed prompts/schemas in .baml files and generate type-safe clients with parsing that repairs malformed model output
- Basedash — AI-native platform for generating dashboards, reports, and insights from natural-language queries
- DB-GPT — Agentic data framework for private text-to-SQL, schema-linked RAG and multi-model serving
- DocNano — Apache-2.0 local document workbench, CLI, and MCP server that parses PDFs, images, and Office files on CPU with OCRia-nano

### tracing
- AgentOps — Python SDK and open-source dashboard for tracing agent runs, LLM cost, session replays and evals across CrewAI, LangGraph, Autogen and the OpenAI Agents SDK
- Arize AX — Managed agent observability and evaluation platform with issue detection, experiments and managed agents
- Conan — Native macOS live HUD that wraps Claude Code sessions, surfacing prompts, tool calls, skills and token usage
- Dash0 AI Observability — OpenTelemetry-native AI observability in Dash0 that maps agents, models and MCP tools, replays conversations and runs LLM-judge evals
- Datadog LLM Observability — Datadog module for tracing, monitoring and evaluating LLM and agent calls beside infrastructure telemetry

### vector-search
- Cloudflare AI Search — Managed search and retrieval service that ingests websites and D1 data for AI agents and apps
- DB-GPT — Agentic data framework for private text-to-SQL, schema-linked RAG and multi-model serving
- DocsGPT — Self-hostable RAG platform with ingestion workers, an agent builder and a ready-made chat UI
- Dust — Hosted team platform for agents over company data, with connectors, permission-aware retrieval and credit pricing
- Elasticsearch — Distributed search and analytics engine with a vector database, full-text search and near-real-time indexing

### web-scraping
- Agent Browser Shield — Secure AI web browsing by cleaning content and masking PII during agent runs
- Agent Reach — Open-source CLI that gives an agent read and search access to Twitter, Reddit, YouTube, Bilibili, Xiaohongshu and GitHub without paid APIs or per-site
- Airbyte — Open-source ELT platform with a 700+ connector catalogue for moving data from APIs, databases, files and warehouses into destinations
- Apify — Web scraping and automation platform with ready-made Actors, datasets, proxies and an MCP server
- Brave Search API — Independent web search API with an LLM Context endpoint and no dependency on Google or Bing

## Architecture Quick Refs

- Enterprise-Scale AI Stack vs Production RAG Stack: When Governance Overhead Is Justified
- Lean MVP Stack vs Production RAG Stack: Speed vs Durability Tradeoff
- Local-First Stack vs Cloud API Stack: Privacy and Cost Control vs Capability Ceiling
- Multi-Agent System Stack vs Single-Agent Loop: When Role Decomposition Is Worth It
- Production RAG Stack vs Lean MVP Stack: When Ingestion, Eval, and Observability Earn Their Cost
- Research Platform Stack vs Product Stack: Reproducibility vs Shipping Speed
- Sandboxed Computer-Use Agent Stack: Isolated Target, Policy Gate, Evidence Store, and Evaluator

## Architecture Decisions by Category

### data-strategy
- Agent Skill Storage: Prompt Libraries vs Scoped Procedural Memory vs Weight Distillation
- Choosing a Chunking Strategy: Fixed, Structure-Aware, Parent-Child, or Semantic
- Choosing an Embedding Model: Managed API, Open-Weight Self-Hosted, or Domain-Adapted
- Choosing a Reranking Strategy: Dense-Only, Cross-Encoder, or LLM Reranker
- Dense vs Sparse vs Hybrid Retrieval: How Should You Actually Find the Right Chunks?

### evaluation-strategy
- Agent Harness Evaluation: Model-Only Benchmarks vs Harness Differential Testing vs End-to-End Tasks
- Choosing an Evaluation Strategy: Golden Datasets, Model-Graded Evals, and Human Review
- Choosing an Observability Approach: Integration Model First, Feature List Second
- LLM-as-Judge vs Human Evaluation vs Reference-Based Metrics: How Should You Grade Outputs?
- Post-Training Regression Evaluation: Accuracy Re-run vs Continual Forgetting Suite vs Behavioral Canaries

### model-selection
- Agent Performance Investment: Bigger Base Model vs Harness Engineering vs Domain Post-Training
- Agent Refusal: Prompt Rules vs Calibrated Refusal Training vs Policy-Lease Abstention
- Choosing an Agent Framework: State Model, Language, and Provider Constraints
- Choosing a Model: Local vs Cloud, and Routing by Primary Need
- Self-Host Open Weights vs Hosted Model API: Who Should Run the GPU?

### reference-stacks
- Enterprise-Scale AI Stack vs Production RAG Stack: When Governance Overhead Is Justified
- Lean MVP Stack vs Production RAG Stack: Speed vs Durability Tradeoff
- Local-First Stack vs Cloud API Stack: Privacy and Cost Control vs Capability Ceiling
- Multi-Agent System Stack vs Single-Agent Loop: When Role Decomposition Is Worth It
- Production RAG Stack vs Lean MVP Stack: When Ingestion, Eval, and Observability Earn Their Cost

### serving-patterns
- Caching LLM Workloads: Provider Prompt Caching, Gateway Response Caching, Semantic Caching, and Prefix/KV Reuse
- Choosing a Deployment Target: Separating App Hosting From Model Serving
- Handling Provider Failures: Retry, Model/Provider Fallback, or a Managed Gateway
- Choosing a Quantization Strategy: How Low Can You Go Before Quality Breaks?
- Synchronous vs Streaming vs Asynchronous: How Should the Answer Reach the User?

### system-design
- Agent Execution Isolation: In-Process Tools vs Per-Task Container vs Disposable VM or External KVM Machine
- Agent Memory Deletion: Append-Only Log vs Dependency-Scoped Store vs Source Rebuild
- Agent State Handoff: Raw Transcript Replay vs Compact Summary vs Compiled Task State
- Where to Enforce Agent Tool Permissions: Prompt Rules vs Runtime Control vs Time-Bounded Leases
- Managing a Growing Context Window: Truncation, Summarization, or Retrieval Offload

## Observability Playbooks by Category

### cost-usage
- Attribute Every LLM Call's Cost to a Feature, User, and Prompt Version, Not Just a Monthly Invoice Total
- Monitor Cache Hit Rate and Realized Token Savings Per Cache Layer, So a Silently Ineffective Cache Stops Costing You Money It Was Supposed to Save

### evaluation-quality
- Gate Prompt, Model, and Retriever Changes on a Versioned Eval Dataset Before They Ship
- Monitor Guardrail Trip Rate as a First-Class Quality Signal, Because a Guardrail That Never Fires and One That Fires Constantly Are Both Broken
- Monitor Retrieval Quality Continuously with Reference-Free Signals, Not Just Offline Benchmarks

### incident-response
- Triage, Kill-Switch, and Postmortem Runbook for Agent Loops, RAG Regressions, and Cost Blowouts
- Runbook: Detect and Fail Over a Model-Provider Outage in Minutes, Because Your Uptime Is Now Capped by a Dependency You Do Not Control

### instrumentation
- Capture Context-Window Utilization and Truncation on Every Call, So Silent Prompt Clipping Is Visible Before It Degrades Output
- Capture a Structured Event for Every LLM Call, Not Just an Access Log Line
- Capture Explicit and Implicit User Feedback as Structured Events Joined to Traces

### monitoring-alerting
- Alert on SLO Burn Rate, Not Raw Thresholds, for Latency, Cost, and Quality Regressions
- Define Streaming Latency SLOs on TTFT and Inter-Token Time, Not Total Request Duration
- Alert on Tool-Call Error and Retry Rate Per Tool, Because an Agent That Retries Around a Broken Tool Looks Healthy While Cost and Latency Climb

### privacy-governance
- Detect and Redact PII in Traces at the Gateway Boundary, Before It Reaches Any Store

### tracing
- Propagate a Single Trace Context Across Service Hops and Streaming Responses, So One User Request Is One Trace
- Trace Every Retrieval, Tool Call, and Agent Transition as a Child Span, Not Just the Final Answer

## Community Directory by Kind

### chat
- EleutherAI Discord
- GPU MODE Discord
- Hugging Face Discord
- LangChain Community Slack
- LlamaIndex Discord

### creator
- AssemblyAI (YouTube)
- DeepLearning.AI (YouTube)
- fast.ai
- Gradient Dissent (Weights & Biases)
- Hugging Face (YouTube)

### dataset
- Common Crawl
- FineWeb (Hugging Face)
- LAION (Large-scale Artificial Intelligence Open Network)

### event
- AI Engineer World's Fair
- NeurIPS (Conference on Neural Information Processing Systems)

### forum
- Hugging Face Forums
- LangChain Forum
- OpenAI Developer Community
- r/LocalLLaMA (Reddit)
- r/MachineLearning (Reddit)

### meetup
- AI Tinkerers

### newsletter
- AI Weekly — Ranks and explains AI developments using signals from what influential experts and organizations are reading and sharing
- Import AI (Jack Clark)
- Interconnects (Nathan Lambert)
- Last Week in AI
- Latent Space (Newsletter)

## Benchmark Catalog

- 3DGameAgentBench
- AAC-Bench
- AgencyBench
- Agent Security Bench (ASB)
- Agent-SafetyBench
- AgentBench
- AgentDojo
- AgentHarm
- AgentJudgeBench
- AgentWorld

## Trending Signals

- Source Feed: GitHub Trending
- AI Arsenal Hall of Fame
- This Week in AI Arsenal
- Source Feed: ToolRadar / Techpresso

## Decision Heuristics

- Need local/private LLMs? → inspect Ollama, llama.cpp, local-first stack, and choose-llm.
- Need fast inference at scale? → inspect vLLM, TGI, production-serving, and choose-deployment-target.
- Simple RAG? → inspect LlamaIndex, LangChain, Chroma, pgvector, and rag-vs-fine-tuning.
- Complex multi-step agents? → inspect LangGraph and choose-agent-framework.
- Tracing/observability? → inspect Langfuse, Phoenix, LangSmith, and observability overview.
- Evaluation before launch? → inspect DeepEval, RAGAS, promptfoo, evaluation pipelines, and choose-eval-framework.

## Must-Read Papers

- Optimizing Agentic Workflows using Meta-tools — Agent Workflow Optimization mines recurring tool-call sequences from traces and compiles them into deterministic composite meta-tools, cutting LLM calls by up to 11.9% and raising task success by up to 4.2 percentage points in the reported tests.
- HLA: Hadamard Linear Attention — Moves the nonlinearity of linear attention after query-key similarity, giving a higher-degree rational approximation to softmax without tensor reshaping; tested on a large video diffusion transformer.
- Atlas: Multi-Scale Attention Improves Long Context Image Modeling — Atlas uses multi-scale attention with O(log N) image scales and bidirectional cross-scale communication; at 1024px on high-res ImageNet-100 it reaches 91.04% while running 4.3x faster than ConvNeXt-B.
- Agent-ToM: Learning to Monitor Autonomous LLM Agents via Theory-of-Mind Reasoning — Agent-ToM monitors autonomous agents by inferring beliefs, intent hypotheses and deviations from task-consistent behaviour, using a two-call Reason-Verify-Refine pipeline and a persistent guardrail memory.
- GQA: Training Generalized Multi-Query Transformer Models from Multi-Head Checkpoints — Introduced grouped-query attention — sharing each key/value head across a group of query heads — cutting KV-cache memory several-fold with near-zero quality loss; now the default attention configuration in almost every open LLM
- Flamingo: a Visual Language Model for Few-Shot Learning — Bridged a frozen vision encoder and a frozen LLM with trainable cross-attention (Perceiver Resampler + gated cross-attention), enabling few-shot vision-language tasks from interleaved image-text prompts — the template most modern VLMs follow.
- RepeatMem: Scope-Aware Retrieval for Scope-Complete Queries in Long-Horizon Agent Memory — RepeatMem precomputes query-independent key-to-session access paths for agent memory, then compiles each query into a Boolean selection program to improve scope-complete retrieval without full-scan cost.
- One Label to Identify, Not to Supervise: Escaping Majority Lock-in in Label-Free Self-Improvement — A single label can identify which candidate procedure is correct and then supply the reward for every problem, escaping systematic majority lock-in that label-free self-training cannot repair.
- Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection — Trains an LM to emit reflection tokens deciding when to retrieve and whether retrieved passages support its output — making retrieval adaptive and self-critiqued instead of always-on, and improving factuality over standard RAG
- K9-Bench: Evaluating Multimodal LLMs on Canine-Centric Videos — A 5,000-pair question set over 907 home dog videos, built to test long-horizon reasoning about canine actions and interactions.

## High-Impact Tips

- Add a Dry-Run Mode to Agent Write Tools
- Add A Max Step Budget To Every Agent Loop
- Keep the Smallest Failing Prompt for Every Recurring Issue
- Add an Eval Harness Before Refactoring Prompts or Retrieval Logic
- Add Hybrid Search for Exact-Match Terms
- Add Explicit Timeout, Retry, and Fallback Behavior to Every Provider Call
- Add Unanswerable Cases to Eval Sets
- Alarm on Agent Sessions That Never Reach a Terminal State
- Alarm on Empty and Unparseable Responses
- Flag Reasoning Traces Truncated Before the Answer
