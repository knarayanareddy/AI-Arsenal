---
title: "Serving & Deployment Tools"
section: "tools/serving-and-deployment"
auto_generated: false
---

# Serving & Deployment Tools

## What belongs here

Inference servers, API gateways, containerization/scaling platforms, and hosting providers for AI workloads.

## What does NOT belong here

Agent logic belongs in Orchestration; model training belongs in Model Layer.

## Decision guidance

Before picking a tool in this phase, consider:

- See [Architecture Decision Trees](../../architectures/_index.md) for cross-cutting guidance.
- Key question to ask: Does this tool primarily get a model or app running and reachable in production?

<!-- AUTO-GENERATED REGISTRY BELOW — do not edit -->

## Serving And Deployment in This Phase

### Recently Added

- [Buncha.ai](./buncha-ai.md)
- [Inference Cooperative](./inference-cooperative.md)
- [InferGround](./inferground.md)
- [Isolyn](./isolyn.md)
- [Konyok](./konyok.md)
- [Lumo API](./lumo-api.md)
- [Miser](./miser.md)
- [QuCelerate AI Gateway](./qucelerate-ai-gateway.md)
- [Scuro](./scuro.md)
- [Tencent Cloud AI Gateway](./tencent-cloud-ai-gateway.md)

### Most Popular

_No star-tracked entries yet._

### Browse All

- [agentgateway](./agentgateway.md) — Rust proxy that routes LLM, MCP and A2A traffic through one self-hosted or Kubernetes gateway
- [Agent Router (formerly Envoy AI Gateway)](./ai-gateway.md) — Envoy Gateway-based control plane giving every model and tool one OpenAI-compatible endpoint, with credentials, routing, quotas and failover held centrally
- [Anyscale](./anyscale.md) — Managed platform from the creators of Ray for running distributed AI workloads — training, batch inference, and serving — on autoscaling Ray clusters
- [Apache APISIX AI Gateway](./apache-apisix-ai-gateway.md) — Apache-2.0 API gateway with AI plugins for multi-provider proxying, token limits, prompt controls and observability
- [AWS Bedrock](./aws-bedrock.md) — AWS managed service for accessing foundation models and building generative AI apps
- [AxonHub](./axonhub.md) — Go-based LLM gateway translating provider schemas, failing over automatically and metering spend per key
- [Azure AI Studio](./azure-ai-studio.md) — Microsoft Azure platform for building, evaluating, and deploying AI applications
- [Baseten](./baseten.md) — Managed platform to deploy and autoscale ML/LLM models in production, built on the open-source Truss packaging format with scale-to-zero
- [Beam](./beam-cloud.md) — Serverless GPU, sandbox and persistent VM platform for AI agents and inference, with BYOC and self-hosted options
- [Amazon Bedrock AgentCore Gateway](./bedrock-agentcore-gateway.md) — AWS managed gateway that turns APIs, Lambda functions and services into MCP tools for agents
- [BentoML](./bentoml.md) — A framework for packaging, deploying, and scaling AI model services
- [Bifrost](./bifrost.md) — Self-hosted Go AI gateway with provider routing, failover, semantic caching and MCP tool controls
- [Buncha.ai](./buncha-ai.md) — Self-hosted OpenAI- and Anthropic-compatible AI router for pooling local inference servers with priority queues and sharing
- [Cerebrium](./cerebrium.md) — Serverless GPU platform for real-time AI apps, with container or Python deploys, autoscaling and per-second billing
- [Chutes](./chutes.md) — Decentralized inference network for open models with OpenAI-compatible APIs, prepaid credits and TEE confidential compute
- [Cloudflare AI Gateway](./cloudflare-ai-gateway.md) — Cloudflare edge gateway with caching, rate limits, logging and guardrails for model API traffic
- [Cloudflare Workers AI](./cloudflare-workers-ai.md) — Serverless GPU inference on Cloudflare's global edge network, billed per request with zero infrastructure
- [Cog (Replicate)](./cog.md) — Replicate's open tool for packaging ML models into containers — declare Python/CUDA deps and a predict interface, get a served HTTP API with no Dockerfile
- [CSGHub](./csghub.md) — Open-source, self-hostable model registry and AI platform offering Git-based asset management, Hugging Face SDK interoperability, and end-to-end LLM finetuning…
- [CubeSandbox](./cubesandbox.md) — Self-hostable, hardware-isolated sandbox service for AI agent code execution with tens-of-milliseconds startup and an E2B-compatible API
- [Docker MCP Gateway](./docker-mcp-gateway.md) — Docker CLI and proxy that runs MCP servers in isolated containers with shared credentials and profiles
- [dstack](./dstack.md) — Open-source control plane for provisioning GPU fleets and running dev environments, tasks and services across clouds and Kubernetes
- [fal](./fal-ai.md) — Generative-media inference platform with 1,000+ model APIs and serverless GPU deployment for image, video, audio and 3D
- [FastAPI](./fastapi.md) — Async Python API framework over Starlette and Pydantic — typed request models, generated OpenAPI docs and streaming responses for LLM endpoints
- [Fireworks AI](./fireworks-ai.md) — A managed platform for fast inference and fine-tuning of open models
- [Fly.io](./fly-io.md) — Application hosting platform with global machines and GPU options for AI services
- [GMI Cloud](./gmi-cloud.md) — Dedicated NVIDIA GPU cloud with an OpenAI-compatible inference API for chat, vision, image, video and audio models
- [Google Vertex AI (Gemini Enterprise Agent Platform)](./google-vertex-ai.md) — Google Cloud's managed AI platform, now Gemini Enterprise Agent Platform: Gemini and Model Garden endpoints, training, pipelines and batch prediction
- [GPUStack](./gpustack.md) — Cluster manager that pools NVIDIA, AMD and Ascend GPUs and serves models through vLLM or SGLang
- [Hugging Face Inference Endpoints](./hf-inference-endpoints.md) — Managed Hugging Face service for deploying models as production inference endpoints
- [Higress AI Gateway](./higress-ai-gateway.md) — Open-source Envoy-based AI gateway for LLM APIs, MCP servers and Kubernetes inference workloads
- [Xinference](./inference.md) — Unified, distributed inference framework for running LLMs, image generation models, audio recognition, and multimodal architectures across heterogeneous backen…
- [Inference Cooperative](./inference-cooperative.md) — Member-governed inference co-op with an OpenAI-compatible API, a shared monthly usage credit and privacy-focused routing
- [inference-optimisation-skill](./inference-optimisation-skill.md) — Agent skill for hill-climbing local LLM serving speed (decode, speculative decoding, prefill, KV, startup, TTFT) on any hardware and quantization
- [InferGround](./inferground.md) — Rust and CUDA inference engine specialized per model and GPU, building one binary for 8x NVIDIA B200 serving
- [Inferless](./inferless.md) — Serverless GPU platform for deploying Hugging Face, Git or Docker models as autoscaling endpoints with per-second billing
- [Infinity Embedding Server](./infinity-embedding-server.md) — High-throughput serving engine for text and multimodal embeddings, reranking, classification and token-vector retrieval
- [Isolyn](./isolyn.md) — Rust execution engine that routes short-lived workloads to Wasmtime or gVisor under deny-by-default policy and resource limits
- [Kong AI Gateway](./kong-ai-gateway.md) — Konnect-managed gateway for LLM, MCP and A2A traffic with policy, token metering and self-hosted data planes
- [Konyok](./konyok.md) — Rust LLM inference engine for Apple silicon with an OpenAI-compatible server, continuous batching, MTP drafting and GGUF support
- [Koyeb](./koyeb.md) — Serverless cloud for apps, sandboxes and GPU inference, with per-second billing, global regions and scale-to-zero
- [KrakenD AI Gateway](./krakend-ai-gateway.md) — Commercially licensed AI add-on to KrakenD's stateless Go gateway, with LLM routing, prompt guards, token budgets and MCP
- [KServe](./kserve.md) — Kubernetes-native model-inference platform (CNCF) with serverless autoscaling and standardized inference protocol
- [KubeAI](./kubeai.md) — Kubernetes operator for serving LLMs and embeddings: an OpenAI-compatible endpoint with autoscaling (scale-from-zero) over vLLM/Ollama backends
- [Kunavo](./kunavo.md) — A prepaid API gateway for text and media models with separate usage records and monthly spending limits for each application key
- [Lambda](./lambda-gpu-cloud.md) — GPU cloud with on-demand NVIDIA instances, reserved 1-Click Clusters, Managed Kubernetes and Slurm for AI workloads
- [LiteLLM](./litellm.md) — A proxy and SDK for routing requests across many LLM providers
- [llm-d](./llm-d-tool.md) — High-performance inference routing and workload orchestration engine for large language models deployed on Kubernetes across heterogeneous GPU accelerators
- [LLM Gateway](./llmgateway.md) — Route, manage, and analyze your LLM requests across multiple providers with a unified API interface
- [LMCache](./lmcache.md) — KV cache layer that persists and shares prefix state across vLLM instances and storage tiers
- [LocalAI](./localai-tool.md) — LocalAI is an open-source, drop-in replacement REST API for OpenAI services. It supports multi-modal inference across LLMs, vision, voice synthesis, audio tran…
- [LoRAX](./lorax.md) — Archived multi-LoRA inference server that pioneered adapter multiplexing — read it as the reference design; serve adapters with vLLM or SGLang instead
- [Lumo API](./lumo-api.md) — Proton's OpenAI-compatible Lumo API for private inference with Lumo Lite and Max, tool calling, vision and streaming
- [MCP Context Forge](./mcp-context-forge.md) — IBM gateway and registry for MCP, A2A, REST, and gRPC services with discovery and governance
- [Mesh-LLM](./mesh-llm.md) — Rust inference fabric that pools heterogeneous machines into one OpenAI-compatible endpoint
- [Miser](./miser.md) — Rust AI gateway that classifies request complexity with TypeSafe Jev, routes OpenRouter calls by tier and adds DLP and caching
- [MLServer](./mlserver.md) — Python inference server implementing the KServe V2 protocol, with multi-model serving, adaptive batching and runtime plugins
- [mlx-serve](./mlx-serve.md) — High-performance inference server for Apple Silicon written in Zig with a Swift frontend, providing OpenAI and Anthropic API compatibility without Python runti…
- [Modal](./modal.md) — A serverless platform for deploying Python apps and GPU workloads
- [Mooncake](./mooncake.md) — KVCache-centric serving platform that separates prefill from decode and moves caches over RDMA
- [Northflank](./northflank.md) — PaaS for containers, jobs, databases and GPU workloads on managed cloud or bring-your-own-cloud clusters
- [Not Diamond](./not-diamond.md) — Intelligent model router for coding-agent sessions that picks a model and reasoning effort for each step
- [NVIDIA NIM](./nvidia-nim.md) — Prebuilt, optimized inference microservices: enterprise models packaged as containers with OpenAI-compatible APIs
- [Obot](./obot.md) — Open-source platform for governing MCP servers, LLM access, skills and device activity across AI clients
- [OpenLLM](./openllm.md) — BentoML's tool for running any open-source LLM as an OpenAI-compatible API with one command
- [OpenVINO Model Server (OVMS)](./openvino-model-server.md) — C++ inference server for OpenVINO models, serving generative AI and classic ML through OpenAI-compatible and KServe APIs
- [optillm](./optillm.md) — OpenAI-compatible proxy that applies search, sampling and multi-agent strategies behind a model name
- [OVHcloud AI Endpoints](./ovhcloud-ai-endpoints.md) — EU-hosted OpenAI-compatible API for 20+ open-weight text, audio, embedding and vision models with token-based billing
- [Parasail](./parasail.md) — GPU inference cloud for open-weight models with serverless, priority Elastic Endpoints and dedicated GPU instances
- [Porter](./porter.md) — Platform-as-a-service that runs applications in your own AWS, GCP or Azure account, with agent and MCP deployment support
- [Portkey](./portkey.md) — An AI gateway for routing, observability, guardrails, and prompt management
- [Qovery](./qovery.md) — Agentic DevOps platform that deploys applications and AI agents onto Kubernetes in your own cloud or on-premises
- [QuCelerate AI Gateway](./qucelerate-ai-gateway.md) — Self-hosted Rust AI gateway with provider routing, budgets, rate limits, tracing and an MCP gateway on PostgreSQL
- [Railway](./railway.md) — Developer-friendly cloud deployment platform for apps, workers, databases, and prototypes
- [RamaLama](./ramalama.md) — Containers-native CLI for pulling, isolating, and serving AI models on local systems
- [Ray](./ray.md) — Distributed compute engine for scaling Python and AI workloads — training, tuning, batch inference, and serving
- [Ray Serve](./ray-serve.md) — Scalable model-serving library on Ray for composing multi-model inference graphs in pure Python
- [Replicate](./replicate.md) — A hosted platform for running and deploying machine learning models via API
- [Requesty](./requesty.md) — Hosted OpenAI-compatible AI gateway with 600+ models, routing, caching, guardrails, MCP gateway and EU data residency
- [rtp-llm](./rtp-llm.md) — Alibaba's high-performance LLM inference engine supporting PagedAttention, multi-GPU tensor parallelism, and specialized low-latency serving for large language…
- [RunAnywhere SDKs](./runanywhere-sdks.md) — Cross-platform SDKs running LLMs, vision and speech models on device through one C++ core
- [RunPod](./runpod.md) — GPU cloud with per-second billing and a serverless tier purpose-built for inference endpoints
- [SaladCloud](./saladcloud.md) — Distributed cloud of consumer RTX GPUs for container workloads, with per-second billing and an OpenAI-compatible inference API
- [Scuro](./scuro.md) — Security-focused Linux microVM engine with policy routing, encrypted vaults, post-quantum channels and MCP access for agents
- [semantic-router](./semantic-router-tool.md) — An open, programmable decision layer for models and compute that routes prompts based on semantic intent, payload safety, and cluster latency metrics
- [SGLang](./sglang-tool.md) — SGLang is a high-performance serving framework for large language models and multimodal models, featuring RadixAttention for KV cache reuse, structured output…
- [Superlinked Inference Engine (SIE)](./sie-tool.md) — Open-source inference server and production cluster tailored for multi-modal embedding generation, late-interaction reranking (ColBERT), and sparse vector enco…
- [SkyPilot](./skypilot.md) — Run AI workloads on any cloud or Kubernetes with automatic cheapest-GPU selection, spot handling, and one YAML interface
- [Tencent Cloud AI Gateway](./tencent-cloud-ai-gateway.md) — Tencent Cloud's managed gateway for model routing, MCP tool access and governance across LLM and agent traffic
- [Text Embeddings Inference (TEI)](./text-embeddings-inference.md) — Hugging Face's Rust-based high-throughput inference server for embedding and reranker models
- [ToolHive](./toolhive.md) — Enterprise-oriented platform for running, isolating, and managing Model Context Protocol servers
- [NVIDIA Dynamo-Triton (formerly Triton Inference Server)](./triton-inference-server.md) — NVIDIA's Dynamo-Triton server (formerly Triton Inference Server) for TensorRT, PyTorch, ONNX and vLLM, with dynamic batching and ensembles
- [trnrt](./trnrt.md) — High-performance, open-source LLM inference engine optimized for AWS Trainium (Trn1/Trn2) chips, featuring NKI megakernels and long-context processing
- [TrueFoundry MCP Gateway](./truefoundry-mcp-gateway.md) — Managed or self-hosted enterprise MCP gateway with IdP federation, per-server RBAC and audit logging
- [Tyk AI Gateway](./tyk-ai-gateway.md) — Tyk AI Studio gateway with provider routing, token budgets, guardrails, MCP support and API-management controls
- [uzu](./uzu.md) — High-performance AI model inference engine written in Rust, leveraging Apple Metal hardware acceleration for low-latency LLM and text-to-speech execution
- [Vercel](./vercel.md) — Frontend cloud platform for deploying and scaling Next.js apps with edge functions
- [Vercel AI Gateway](./vercel-ai-gateway.md) — Vercel-managed gateway that gives apps and coding agents one API for many models with routing and observability
- [vLLM Ascend Plugin](./vllm-ascend.md) — Community-maintained hardware plugin integrating Huawei Ascend NPU architectures into the vLLM serving framework via CANN and Ascend PyTorch
- [vLLM](./vllm-tool.md) — A high-throughput and memory-efficient inference and serving engine for LLMs featuring PagedAttention and continuous batching
- [XiuAI](./xiurouter.md) — Hosted multi-model API service with OpenAI, Anthropic, and Gemini protocol routes plus scoped keys and usage records
- [zerogravity](./zerogravity.md) — MIT-licensed Rust inference stack with an OpenAI-compatible server, live-programmable kernels and MCP-based inspection
- [Zettabyte zSUITE](./zettabyte.md) — Self-service NVIDIA H100 GPU cloud for training, fine-tuning and serving LLMs, billed by the GPU-hour with on-demand and reserved capacity
