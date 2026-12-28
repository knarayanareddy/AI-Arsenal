# AI Arsenal — Dense Context Summary

Generated: 2026-12-28T20:00:16.877Z | Entries: 2151 | Schema version: 1.0.0

AI Arsenal is a Markdown-first, schema-enforced knowledge base for AI engineering. It is designed for humans browsing GitHub, LLMs ingesting context, autonomous agents routing to files, and future UI/API consumers.

## Counts

- Projects: 669
- Tools: 459
- Papers: 294
- Tips: 337
- People: 25
- Digests: 2
- Guides: 60
- Build examples: 11
- Architectures: 29
- Observability: 16
- Community: 33
- Benchmarks: 212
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
- REA (⭐513933, score:70) — MCP server and agent skill pack that lets coding agents reverse engineer binaries, apps, games, and websites with evidence
- Paperclip (⭐124990, score:70) — Open-source control plane that organizes AI agents into roles, tasks, budgets, approvals and heartbeats
- T3 Code (⭐115355, score:70) — Open-source control plane that runs coding-agent CLIs locally and lets you supervise threads from desktop, web, or phone
- ARTEX (⭐56231, score:70) — Self-hosted multi-agent penetration-testing platform that binds every finding to assets and captured HTTP evidence
- Freefall (⭐46180, score:70) — Open-source voice and screen agent for desktop that streams audio and display context and can act through a fast decision model

### code-generation
- Reverse API Engineer (⭐14594, score:70) — CLI and agent skill that captures a website's network traffic and generates a typed API client in one of several languages
- Zword (⭐7107, score:70) — Reverse-engineering engine and MCP server for AI agents that decompiles binaries into typed C with byte-level evidence
- Open Code Review (⭐62216, score:55) — Alibaba's open-sourced code review CLI that pairs deterministic rules pipelines with an LLM agent emitting line-level review comments
- mini-swe-agent (⭐10973, score:51) — Deliberately minimal software-engineering agent: bash as the only tool, linear message history, stateless action execution
- PR-Agent (⭐17338, score:49) — Open-source pull-request reviewer that summarises, reviews, and suggests changes from the diff

### computer-vision
- Ultralytics YOLO (⭐64599, score:56) — Real-time vision framework: YOLO26 detection, segmentation, depth, pose, OBB and tracking behind one train/validate/export API — AGPL-3.0 or a paid licence
- PaddleOCR (⭐95098, score:55) — Baidu's OCR and document-parsing toolkit: PP-OCRv6 for 50-language text spotting and a 0.9B document VLM, with models small enough for edge deployment
- TRELLIS.2 (⭐14132, score:54) — Microsoft's 4B image-to-3D generative model using a field-free sparse-voxel representation and physically based materials
- Supervision (⭐52348, score:50) — Roboflow's model-agnostic CV utilities — one Detections API over any detector, plus annotators, zone/line analytics, tracking, and dataset tools
- opencv (⭐92235, score:43) — Apache-2.0 C++/Python computer-vision library covering decode, filtering, geometry, calibration, and DNN inference

### data-pipelines
- Scrapling (⭐110877, score:65) — BSD-3-Clause adaptive scraping framework that detects blocking, escalates to a stealth browser, and re-locates selectors when markup shifts
- DuckDB (⭐44570, score:55) — In-process analytical SQL engine that queries Parquet and CSV files directly from the FROM clause
- ClickHouse (⭐51814, score:48) — Apache-2.0 columnar OLAP engine with vectorized execution, MergeTree storage, and sub-second scans over event and trace data
- LangExtract (⭐40029, score:42) — Python library for grounded structured extraction from unstructured text with source spans and visualization
- cvat (⭐17380, score:32) — Web platform for annotating images, video, and 3D scenes with review workflows, consensus, and AI-assisted labeling

### evaluation
- Future AGI (⭐7369, score:70) — Open-source platform for tracing, evaluating, simulating, and improving AI agents with datasets, gateway, and guardrails
- scikit-learn (⭐68783, score:48) — BSD-3-Clause classical ML library defining the estimator, transformer, and Pipeline contracts that tabular and structured stages still use
- cve-mcp-server (⭐2211, score:47) — A FastMCP server exposing 28 security tools across 24 APIs behind one triage_cve call that computes a composite risk score
- Harbor (⭐8485, score:35) — Framework from the Terminal-Bench creators for running, building, and scaling agent benchmarks across local Docker and cloud sandboxes
- xgboost (⭐29264, score:31) — Apache-2.0 gradient-boosted decision tree library with a scikit-learn API, GPU support, and distributed training

### llms
- Basalt (⭐10718, score:70) — Local LLM inference engine for NVIDIA Blackwell GPUs with MoE expert offloading and OpenAI/Anthropic-compatible APIs
- transformers (⭐170463, score:65) — Apache-2.0 model-definition layer exposing one AutoModel API over thousands of text, vision, audio, and multimodal checkpoints
- minimind (⭐78009, score:65) — Apache-2.0 minimal LLM codebase that pretrains and instruction-tunes a 64M-parameter model on one consumer GPU in roughly two hours
- ponytail (⭐221088, score:55) — An agent skill that pushes agents toward the laziest sufficient solution, with a benchmarked code-volume reduction writeup
- Ollama (⭐191736, score:55) — Local runtime for downloading, running, and serving open-weight models on developer machines

### multimodal
- Sculta (⭐41127, score:70) — Compact pure-Rust headless 3D modeling engine with a CLI, WASM build, and MCP server for AI agents
- ComfyUI (⭐153611, score:65) — GPL-3.0 node-graph engine for diffusion and video models where a saved workflow is a JSON graph other tools can replay
- Hunyuan3D-2 (⭐16203, score:49) — Tencent's open model for generating high-resolution textured 3D assets from images or text using a two-stage shape-then-texture diffusion pipeline
- vLLM-Omni (⭐8660, score:41) — Framework for efficient inference with omni-modality models across text, vision, audio, and generation pipelines
- MiniMax H3 (⭐13045, score:34) — MiniMax's 33B omni-modal generative system for text, image, video, and audio understanding and stereo-audio video generation

### observability
- Langfuse (⭐39148, score:55) — Open-source LLM observability platform for traces, evals, prompts, metrics, and datasets
- DeepEval (⭐20529, score:40) — A pytest-shaped evaluation framework for LLM apps, with RAG, agent-trajectory and multimodal metrics in one Apache-2.0 Python library
- Phoenix (⭐12849, score:32) — Arize Phoenix open-source observability and evaluation platform for LLM, RAG, and agent systems
- Opik (⭐23738, score:25) — Open-source Comet platform for LLM tracing, evaluation, prompt optimization, and dashboards
- Rerun (⭐12060, score:21) — Visualize, query, and stream multimodal and robotics data for AI development

### rag
- Hindsight (⭐76882, score:68) — Agent memory system focused on learning from experience with retain, recall, and reflect operations and self-hosted or cloud modes
- Graphiti (⭐34000, score:65) — Framework for temporal knowledge graphs that track how facts change over time with provenance, incremental updates and hybrid retrieval
- Firecrawl (⭐224975, score:55) — Web data API with search, scrape, crawl and map endpoints, AGPL-licensed and also sold as a hosted service
- claude-mem (⭐124434, score:55) — Coding-agent memory plugin that records sessions, compresses them, and recalls relevant context in later sessions
- RAGFlow (⭐96221, score:55) — Open-source RAG engine combining document understanding, retrieval, and agent capabilities

### tooling
- Context Mode (⭐44999, score:70) — Local plugin for coding agents that keeps large tool output out of the context window and reduces transcript size
- MCP Reference Servers (⭐93271, score:63) — Reference implementations of Model Context Protocol servers that expose files, search, and APIs to agents
- Gemini API Skills (⭐8528, score:57) — Library of agent skills for the Gemini API, SDK, and model interactions that installs into coding agents and skills CLIs
- Supabase (⭐116560, score:55) — Open-source backend platform: Postgres database, auth, storage, and realtime APIs
- Context7 (⭐67076, score:55) — Up-to-date code documentation platform for LLMs and AI coding editors through retrieval and MCP access

### voice-audio
- TinyASR (⭐2904, score:70) — Lightweight multilingual ASR library and INT4 model collection for on-device, mobile, desktop, and WebAssembly speech recognition
- Whisper (⭐116674, score:65) — OpenAI's open-source speech recognition model: robust multilingual transcription and translation trained on 680k hours of audio
- Chatterbox (Resemble AI) (⭐29351, score:65) — Resemble AI's open-source zero-shot TTS family in sizes from 110M to 500M, covering CPU-real-time Nano, one-step Turbo and 23-language Multilingual V3
- WhisperX (⭐27247, score:65) — Whisper transcription with accurate word-level timestamps (forced phoneme alignment) and speaker diarization, at 70x-realtime batched throughput
- Pipecat (⭐18249, score:64) — Frame-pipeline framework for building realtime voice agents and multimodal conversational applications

## Top Tools by Job

### data-labeling
- Airbyte — Open-source ELT platform with a 700+ connector catalogue for moving data from APIs, databases, files and warehouses into destinations
- Apify — Web scraping and automation platform with ready-made Actors, datasets, proxies and an MCP server
- Argilla — Human feedback and dataset curation UI in maintenance mode, with script-defined annotation and evaluation workflows
- dlt — Python ELT library that turns APIs, files and databases into declarative pipelines with schema inference
- Extend — Document AI API for parsing, extracting and classifying PDFs and other business documents

### deployment
- Agent Router (formerly Envoy AI Gateway) — Envoy Gateway-based control plane giving every model and tool one OpenAI-compatible endpoint, with credentials, routing, quotas and failover held centrally
- agentgateway — Rust proxy that routes LLM, MCP and A2A traffic through one self-hosted or Kubernetes gateway
- Amazon Bedrock AgentCore Gateway — AWS managed gateway that turns APIs, Lambda functions and services into MCP tools for agents
- Anyscale — Managed platform from the creators of Ray for running distributed AI workloads — training, batch inference, and serving — on autoscaling Ray clusters
- Apache APISIX AI Gateway — Apache-2.0 API gateway with AI plugins for multi-provider proxying, token limits, prompt controls and observability

### evaluation
- Agentic Security — Open-source scanner and fuzzer that probes LLM endpoints with multimodal, multi-step jailbreak and reinforcement-learning attack suites
- AgentOps — Python SDK and open-source dashboard for tracing agent runs, LLM cost, session replays and evals across CrewAI, LangGraph, Autogen and the OpenAI Agents SDK
- AI Infra Guard — Tencent Zhuque Lab's full-stack red-teaming platform covering agent, skill, MCP, AI-infrastructure and jailbreak scanning in one deployable product
- any-agent — Mozilla AI's thin adapter layer that runs one agent interface across six different agent frameworks
- Argilla — Human feedback and dataset curation UI in maintenance mode, with script-defined annotation and evaluation workflows

### fine-tuning
- Axolotl — Configuration-driven fine-tuning framework for many open-weight LLM families
- bitsandbytes — PyTorch library for 8-bit optimizers, LLM.int8(), and 4-bit QLoRA quantization for inference and training
- DeepSpeed — Microsoft's distributed-training library: ZeRO sharding, offloading, and pipeline parallelism for training beyond single-GPU memory
- Hugging Face Accelerate — Thin PyTorch wrapper that runs an existing training loop on CPU, TPU, or single and multi-GPU with fp8, fp16 and bf16 mixed precision
- Liger Kernel — Fused Triton kernels for LLM training (RMSNorm, RoPE, SwiGLU, fused cross-entropy) that cut memory and raise throughput as near drop-in layer replacements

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
- Hugging Face Hub — The default distribution platform for open models, datasets and demo Spaces — Git-backed repositories with LFS/Xet storage and a first-class Python client
- MLflow — Open-source platform for experiment tracking, model registry, and ML lifecycle management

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
- Agentic Security — Open-source scanner and fuzzer that probes LLM endpoints with multimodal, multi-step jailbreak and reinforcement-learning attack suites
- AGNT.Hub — Hosted platform for private cloud AI agents with installable skills, isolated VMs and approval queues
- AI Infra Guard — Tencent Zhuque Lab's full-stack red-teaming platform covering agent, skill, MCP, AI-infrastructure and jailbreak scanning in one deployable product
- Amazon Bedrock AgentCore Gateway — AWS managed gateway that turns APIs, Lambda functions and services into MCP tools for agents

### structured-output
- Anthropic API — First-party Claude API with Messages, managed agents, tool use, MCP, structured outputs, and prompt caching
- BAML — DSL for LLM functions: define typed prompts/schemas in .baml files and generate type-safe clients with parsing that repairs malformed model output
- Basedash — AI-native platform for generating dashboards, reports, and insights from natural-language queries
- DB-GPT — Agentic data framework for private text-to-SQL, schema-linked RAG and multi-model serving
- Extend — Document AI API for parsing, extracting and classifying PDFs and other business documents

### tracing
- AgentOps — Python SDK and open-source dashboard for tracing agent runs, LLM cost, session replays and evals across CrewAI, LangGraph, Autogen and the OpenAI Agents SDK
- Arize AX — Managed agent observability and evaluation platform with issue detection, experiments and managed agents
- Conan — Native macOS live HUD that wraps Claude Code sessions, surfacing prompts, tool calls, skills and token usage
- Datadog LLM Observability — Datadog module for tracing, monitoring and evaluating LLM and agent calls beside infrastructure telemetry
- HoneyHive — Agent observability platform with OpenTelemetry tracing, online and offline evals, prompt management, and datasets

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

## Architecture Decisions by Category

### data-strategy
- Choosing a Chunking Strategy: Fixed, Structure-Aware, Parent-Child, or Semantic
- Choosing an Embedding Model: Managed API, Open-Weight Self-Hosted, or Domain-Adapted
- Choosing a Reranking Strategy: Dense-Only, Cross-Encoder, or LLM Reranker
- Dense vs Sparse vs Hybrid Retrieval: How Should You Actually Find the Right Chunks?
- Choosing Vector Storage: Postgres-Native, Embedded, Self-Hosted, or Managed

### evaluation-strategy
- Choosing an Evaluation Strategy: Golden Datasets, Model-Graded Evals, and Human Review
- Choosing an Observability Approach: Integration Model First, Feature List Second
- LLM-as-Judge vs Human Evaluation vs Reference-Based Metrics: How Should You Grade Outputs?

### model-selection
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
- Managing a Growing Context Window: Truncation, Summarization, or Retrieval Offload
- Layering LLM Guardrails: Prompt Hardening, Validation Frameworks, Classifier Screens, and Human Gates
- Choosing an Agent Memory Architecture: Session, Long-Term, and Semantic
- Getting Structured Output from LLMs: Prompt-and-Parse, Provider-Native, or Constrained Decoding
- RAG vs Fine-Tuning: Knowledge Injection vs Behavior Adaptation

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

- AgencyBench
- Agent Security Bench (ASB)
- Agent-SafetyBench
- AgentBench
- AgentDojo
- AgentHarm
- AgentJudgeBench
- AgentWorld
- AGIEval
- Aider Polyglot Coding Benchmark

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
- Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection — Trains an LM to emit reflection tokens deciding when to retrieve and whether retrieved passages support its output — making retrieval adaptive and self-critiqued instead of always-on, and improving factuality over standard RAG
- K9-Bench: Evaluating Multimodal LLMs on Canine-Centric Videos — A 5,000-pair question set over 907 home dog videos, built to test long-horizon reasoning about canine actions and interactions.
- Constitutional AI: Harmlessness from AI Feedback — Trained a harmless assistant using AI self-critique and AI-judged preferences instead of human harm labels -- consider RLAIF when human labeling of harmful content is a bottleneck, though no reference code exists to reproduce it directly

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
- Allowlist Tools Per Agent Role
