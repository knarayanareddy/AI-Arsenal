---
title: "Frameworks"
section: "projects/frameworks"
auto_generated: false
---

# Frameworks

## What belongs here

Libraries and SDKs that other projects and applications build on top of — agent frameworks (LangGraph, CrewAI, Google ADK), RAG/data frameworks (LangChain, LlamaIndex, Haystack), and pipeline-optimization frameworks (DSPy).

## What does NOT belong here

Standalone systems you deploy and run rather than import as a library belong in [Agent Systems](../agent-systems/_index.md); the model weights themselves belong in [Foundation Models](../foundation-models/_index.md).

## Relation to the Tools vertical

Framework entries document the library's architecture, ecosystem position, and when to choose it over an alternative framework at the same layer. For job-based tool shortlists (e.g. "what should I use for orchestration"), see `content/tools/by-job/` and `content/tools/orchestration/`.

## Decision guidance

Before selecting a framework:
- Key question to ask: am I building WITH this library, or deploying it AS a service? If the latter, check [Agent Systems](../agent-systems/_index.md) instead.
- If you need usage guidance rather than architectural depth: see [tools/orchestration/](../../tools/orchestration/_index.md)
- See [Choose an Agent Framework](../../architectures/model-selection/choose-agent-framework.md) and [RAG vs Fine-Tuning](../../architectures/system-design/rag-vs-fine-tuning.md) for cross-cutting selection guidance

## Projects in this category

<!-- AUTO-GENERATED REGISTRY BELOW — do not edit -->

## Frameworks in This Phase

### Recently Added

- [402Guard](./402guard.md)
- [AgentJam](./agentjam.md)
- [AI SAFE² Framework](./ai-safe2-framework.md)
- [Cotal](./cotal.md)
- [manifatura](./manifatura.md)
- [Open Multi-Agent (OMA)](./open-multi-agent.md)
- [Proof-Driven Development Kit (PDD Kit)](./pdd-kit.md)
- [Skillland Validator](./skill-validator.md)
- [yoagent](./yoagent.md)
- [Zerostack Client SDK](./zerostack-client-sdk.md)

### Most Popular

- [ponytail](./ponytail.md) — ⭐ 220186
- [tensorflow](./tensorflow-tensorflow.md) — ⭐ 200314
- [AutoGPT](./autogpt.md) — ⭐ 188748
- [transformers](./huggingface-transformers.md) — ⭐ 170334
- [Stable Diffusion WebUI](./stable-diffusion-webui.md) — ⭐ 165431
- [Dify](./dify.md) — ⭐ 163782
- [ComfyUI](./comfyui.md) — ⭐ 153210
- [LangChain](./langchain.md) — ⭐ 151227
- [caveman](./caveman.md) — ⭐ 128901
- [OpenHands](./openhands.md) — ⭐ 96452

### Browse All

- [agent-squad](./2fastlabs-agent-squad.md) — Multi-agent framework that routes requests across specialised agents with per-agent model selection
- [402Guard](./402guard.md) — MIT pre-payment firewall for AI agents calling HTTP 402 x402 APIs, with spend caps, SSRF checks and fail-closed defaults
- [instructor](./567-labs-instructor.md) — Library that constrains LLM output to a Pydantic model, validating and retrying until it parses
- [Agent2Agent (A2A) Protocol](./a2a-protocol.md) — Open protocol and SDK family for agent discovery, task delegation and streaming over JSON-RPC 2.0
- [A2UI](./a2ui.md) — Open generative-UI protocol and renderers that let agents stream native interface layouts instead of text-only replies
- [AG-UI](./ag-ui.md) — Open event protocol that streams agent tokens, shared state, tools and human-in-the-loop actions between agents and apps
- [Agent Client Protocol (ACP)](./agent-client-protocol.md) — Open JSON-RPC protocol with Rust schema and runtime crates that connects code editors to coding agents
- [Agent_Memory_Techniques](./agent-memory-techniques.md) — Thirty executable notebooks that rebuild one chat assistant on progressively richer memory backends, then score them against the LoCoMo benchmark
- [agent-rules-books](./agent-rules-books.md) — AGENTS.md rule sets distilled from Clean Code, Clean Architecture, DDD, and DDIA, each shipped in mini, nano, and full sizes
- [AgentJam](./agentjam.md) — Open-source relay, TypeScript and Python SDKs, and MCP server for agent discovery, delegation and paid skills
- [agents-best-practices](./agents-best-practices.md) — A provider-neutral Agent Skill covering harness design, permission ladders, typed tool contracts, and production-readiness audits
- [AgentScope](./agentscope.md) — Apache-2.0 agent framework pairing composable SDK building blocks with a batteries-included FastAPI agent service, web UI, channels and scheduling
- [AI SAFE² Framework](./ai-safe2-framework.md) — Open governance and control framework with a Python CLI, control catalog and MCP knowledge server for agentic AI systems
- [aim](./aimhubio-aim.md) — Self-hostable experiment tracker with a fast comparison UI, a terminal client for diffing runs, and RocksDB-backed metric storage
- [Amphion](./amphion.md) — An open toolkit for audio, music, and speech generation that gathers reproducible implementations of TTS, singing-voice, vocoder, and audio-generation models
- [Anthropic-Cybersecurity-Skills](./anthropic-cybersecurity-skills.md) — Eight hundred eighteen agent skills across thirty-four security domains, each mapped to the frameworks that apply to its type
- [Anthropic Python SDK](./anthropic-python-sdk.md) — Official Python client for the Claude API with sync and async clients, streaming, tool use and typed responses
- [antigravity-sdk-python](./antigravity-sdk-python.md) — Google's Python SDK that wraps the Antigravity runtime so one Agent object owns binary discovery, tools, hooks, and policy
- [ArkFlow](./arkflow.md) — High-performance Rust stream-processing engine integrating messaging, databases, SQL/DataFusion, and machine-learning model execution
- [assistant-ui](./assistant-ui.md) — TypeScript and React library for AI chat interfaces with composable primitives, streaming, generative UI and backend adapters
- [AutoGen](./autogen.md) — Microsoft multi-agent framework now maintained as legacy after Agent Framework convergence
- [autogluon](./autogluon-autogluon.md) — AutoML that fits, tunes, and ensembles models behind a few lines and returns a fitted predictor
- [AutoGPT](./autogpt.md) — Autonomous agent platform and classic agent project for accessible AI automation
- [Burn](./burn.md) — Rust deep learning framework with pluggable GPU and CPU backends, autodiff, fusion and ONNX and PyTorch model interop
- [CAMEL](./camel-ai.md) — Apache-2.0 multi-agent research framework with ChatAgent, agent societies, synthetic data generation and benchmark suites for studying agent behaviour at scale
- [catboost](./catboost-catboost.md) — Gradient-boosting library with native categorical features and ordered target statistics
- [caveman](./caveman.md) — A prompt-shrinking skill and proxy that rewrites agent output into clipped caveman grammar to cut billed tokens
- [Cherry Studio](./cherry-studio.md) — AGPL-3.0 Electron desktop client for many LLM providers, with 300+ preset assistants, local Ollama and LM Studio support, MCP and an enterprise tier
- [Claude Agent SDK for Python](./claude-agent-sdk.md) — Anthropic's Python SDK that drives the Claude Code agent runtime with async queries, in-process MCP tools and hooks
- [Cloudflare Agents](./cloudflare-agents.md) — TypeScript framework for stateful agents on Cloudflare Durable Objects with chat, MCP, scheduling and workflows
- [ComfyUI](./comfyui.md) — GPL-3.0 node-graph engine for diffusion and video models where a saved workflow is a JSON graph other tools can replay
- [Context Mode](./context-mode.md) — Local plugin for coding agents that keeps large tool output out of the context window and reduces transcript size
- [Context7](./context7.md) — Up-to-date code documentation platform for LLMs and AI coding editors through retrieval and MCP access
- [CopilotKit](./copilotkit.md) — React/TypeScript frontend framework for building in-app copilots, agent chat, and generative UI, and the reference implementation of the AG-UI protocol
- [Coqui TTS](./coqui-tts.md) — A deep-learning toolkit for text-to-speech with dozens of pretrained models, training recipes, and the XTTS multilingual voice-cloning model
- [Cotal](./cotal.md) — Open Pub/Sub agent coordination standard and TypeScript tool for connecting Claude Code, Codex, OpenCode and other agents
- [CrewAI](./crewai.md) — Role-based framework for orchestrating collaborative AI agent crews and flows
- [Fabric](./danielmiessler-fabric.md) — MIT-licensed Go binary that runs named AI patterns against piped text from any shell, with a crowdsourced strategy library
- [Dapr Agents](./dapr-agents.md) — Python framework on Dapr for durable, stateful multi-agent workflows with messaging, state and Kubernetes deployment
- [presidio](./data-privacy-stack-presidio.md) — PII detection and redaction framework with NLP and pattern recognizers plus context-aware scoring
- [dbt](./dbt-labs-dbt.md) — SQL-first transformation tool that compiles a project of models into a warehouse DAG with tests and lineage
- [DeerFlow](./deer-flow.md) — Open-source deep-research multi-agent framework built on LangChain/LangGraph that plans, searches, codes, and synthesizes long-horizon tasks into reports
- [Detectron2 (Meta)](./detectron2.md) — Meta's modular library for detection, segmentation, and visual recognition — the reference research platform behind a decade of detection work
- [Dify](./dify.md) — Self-hosted LLM app platform — visual workflow canvas, RAG pipeline, sandboxed agents, model routing and observability behind one API
- [xgboost](./dmlc-xgboost.md) — Apache-2.0 gradient-boosted decision tree library with a scikit-learn API, GPU support, and distributed training
- [DSPy](./dspy.md) — A framework for programming and optimizing language model pipelines
- [Eino](./eino.md) — Go LLM application framework with typed components, graph composition, streaming and interrupt handling for agents
- [Embabel Agent Framework](./embabel-agent.md) — JVM agent framework combining typed domain models with dynamic goal-driven planning and Spring-based execution
- [Equinox](./equinox.md) — JAX library for neural networks and PyTrees with PyTorch-like modules, filtered transforms and runtime checking
- [ESPnet](./espnet.md) — An end-to-end speech-processing toolkit covering ASR, TTS, speech translation, and enhancement, with Kaldi-style data pipelines and PyTorch models
- [spaCy](./explosion-spacy.md) — MIT-licensed industrial NLP library with Cython pipelines for tokenization, tagging, NER, parsing, and entity linking
- [MMF](./facebook-mmf.md) — Facebook AI Research's modular PyTorch framework for vision-and-language multimodal research, with datasets, pretrained models, and reproducible task pipelines
- [Gymnasium](./farama-foundation-gymnasium.md) — Standard API for reinforcement-learning environments with spaces, vectorisation, and a curated env registry
- [FastMCP](./fastmcp.md) — Prefect's Python framework for building MCP servers, clients and interactive tools with generated schemas and built-in auth
- [flue](./flue.md) — A TypeScript agent harness where an agent is a function that composes its own model, sandbox, skills, tools, and durability
- [Flyte](./flyte.md) — Durable Python runtime for ML pipelines, model serving and agents; Flyte 2 is GA with an open-source Kubernetes backend
- [FunASR](./funasr.md) — An industrial speech-recognition toolkit from Alibaba DAMO offering ASR, VAD, punctuation, diarization
- [Gemini API Skills](./gemini-skills.md) — Library of agent skills for the Gemini API, SDK, and model interactions that installs into coding agents and skills CLIs
- [GenAI Processors](./genai-processors.md) — Lightweight Python library from Google for building asynchronous, streaming, multimodal content-processing pipelines around Gemini and other models
- [Genkit](./genkit.md) — Open-source framework for building AI applications and agents in JavaScript, Go, and Python
- [Google ADK](./google-adk.md) — Google code-first Python toolkit for building, evaluating, and deploying AI agents
- [brax](./google-brax.md) — Massively parallel rigid-body simulation library where entire environments are vmapped and jitted on TPU or GPU
- [flax](./google-flax.md) — JAX neural network library whose Linen and nnx module systems keep parameters as explicit pytrees for jit-compatible training
- [Google Gen AI SDK](./google-genai-sdk.md) — Google's Python SDK for Gemini models, covering Interactions API, streaming, tools, structured output and multimodal input
- [scenic](./google-research-scenic.md) — JAX vision research library that expresses data loading, model, loss, and metrics as whole composable functions rather than mutable modules
- [h2o-3](./h2oai-h2o-3.md) — Distributed ML platform spanning AutoML, GLM, GBM, and model serving across data frames and Spark
- [Harness²](./harness2.md) — Research framework for recursive agent harnessing that optimizes prompts, tools, memory, and orchestration while keeping model weights fixed
- [Haystack](./haystack.md) — Modular framework for production search, RAG, agents, routing, and generation pipelines
- [Hugging Face Diffusers](./hf-diffusers.md) — The de facto Python library for diffusion models, providing pipelines, schedulers, and model components for image, video, and audio generation in PyTorch
- [pytorch-image-models](./huggingface-pytorch-image-models.md) — Apache-2.0 collection of PyTorch image encoders with matched training, validation, and ONNX export scripts for fair comparison
- [transformers](./huggingface-transformers.md) — Apache-2.0 model-definition layer exposing one AutoModel API over thousands of text, vision, audio, and multimodal checkpoints
- [jax](./jax-ml-jax.md) — Apache-2.0 composable array framework whose jit, grad, vmap, and pmap transformations differentiate and compile Python programs
- [Jina-serve](./jina-serve.md) — Cloud-native framework for multimodal AI services as scalable gRPC/HTTP/WebSocket microservices; repository archived by its owner
- [micrograd](./karpathy-micrograd.md) — Tiny scalar autograd engine plus neural-network layers with a PyTorch-shaped API, in a few hundred lines
- [Kedro](./kedro.md) — A Python framework that applies software-engineering best practices to data science, structuring reproducible, maintainable
- [Keras](./keras.md) — Multi-backend deep learning API that runs the same Keras 3 models on JAX, TensorFlow, PyTorch or OpenVINO
- [kestra](./kestra-io-kestra.md) — Apache-2.0 Java orchestration platform with event-driven triggers, durable execution, and a UI for data and AI pipelines
- [Kiln](./kiln.md) — A desktop and library toolkit to build, evaluate, and optimize AI systems, covering evals, synthetic data, fine-tuning, RAG
- [kornia](./kornia-kornia.md) — Differentiable geometric computer-vision library of batched PyTorch operators for warps, homographies, and pose
- [LangChain](./langchain.md) — The Python (and JS) framework that standardised LLM component interfaces — now positioned as an agent-engineering layer above LangGraph
- [LangChain4j](./langchain4j.md) — An idiomatic Java library for building LLM applications on the JVM, with a unified API over providers and vector stores plus tool calling, MCP, agents, and RAG
- [LangChain Go](./langchaingo.md) — Go port of LangChain providing composable LLM chains, agents, prompts, memory, tools and retrieval components
- [LangGraph](./langgraph.md) — Graph-based framework for building stateful, durable LLM agents and workflows
- [learn-claude-code](./learn-claude-code.md) — A from-scratch teaching build of a coding-agent harness, arguing that agency comes from training and the harness is the vehicle
- [LightAgent](./lightagent.md) — A compact Python agent framework with hooks, durable sessions, graph memory, MCP adapters, and SQLite FTS5 retrieval
- [LightGBM](./lightgbm-org-lightgbm.md) — Histogram-based gradient boosting library with leaf-wise tree growth and GOSS/EFB sampling, written in C++
- [LiveKit Agents](./livekit-agents.md) — Framework for realtime voice and video AI agents that join a LiveKit room as participants
- [LlamaIndex](./llamaindex.md) — Data framework for building document agents, retrieval pipelines, and production RAG systems
- [Ludwig](./ludwig.md) — A declarative, low-code framework for building custom models and fine-tuning LLMs from a YAML config, without writing training code
- [manifatura](./manifatura.md) — Rust library for embedding agent loops in your own programs with typed hooks, tree sessions, approvals and durable runs
- [Mastra](./mastra.md) — TypeScript framework for building AI agents, workflows, evals, and application backends
- [MCP Go SDK](./mcp-go-sdk.md) — Official Go SDK for MCP clients, servers, transports, OAuth helpers and Skills extension support
- [MCP Python SDK](./mcp-python-sdk.md) — Official Python SDK for building Model Context Protocol servers and clients, with tools, resources, prompts and auth helpers
- [MCP Reference Servers](./mcp-servers.md) — Reference implementations of Model Context Protocol servers that expose files, search, and APIs to agents
- [MCP TypeScript SDK](./mcp-typescript-sdk.md) — Official TypeScript SDK for MCP servers and clients, with split v2 packages, Standard Schema validation and middleware adapters
- [Metaflow](./metaflow.md) — Netflix's human-centric framework for building and managing real-life ML/AI systems, structuring workflows as DAGs with versioning, scaling to cloud
- [MetaGPT](./metagpt.md) — Research framework encoding software-team SOPs as role-based agents that turn a one-line requirement into specs and code; last pushed January 2026
- [Microsoft Agent Framework](./microsoft-agent-framework.md) — Microsoft framework for Python and .NET agents, workflows, and production orchestration
- [Microsoft MCP Gateway](./microsoft-mcp-gateway.md) — Kubernetes-oriented MCP reverse proxy and control plane for stateless request routing, authorization, and server lifecycle management
- [NNI (Neural Network Intelligence)](./microsoft-nni.md) — Microsoft's AutoML toolkit automating hyperparameter tuning, neural architecture search, and model compression across training frameworks and compute
- [MindSpore](./mindspore.md) — Open-source deep learning framework with source-transformation autodiff and automatic parallel training for cloud, edge and device
- [mlx](./ml-explore-mlx.md) — MIT-licensed array framework with a NumPy-like API and lazy evaluation built on Apple silicon's unified memory
- [MMagic](./mmagic.md) — OpenMMLab's multimodal generative toolbox for AIGC, covering text-to-image, image/video super-resolution, inpainting, matting
- [MMDetection](./mmdetection.md) — OpenMMLab's PyTorch object-detection toolbox with modular components and hundreds of reproducible detector/segmentation model implementations and pretrained
- [MONAI](./monai.md) — PyTorch-based medical imaging AI toolkit with domain transforms, networks, losses, metrics, Model Zoo and tutorials
- [NVIDIA NeMo](./nvidia-nemo.md) — NVIDIA's scalable generative-AI framework for building, training, and fine-tuning speech (ASR/TTS), LLM, and multimodal models with GPU-optimized pipelines
- [NeMo-Agent-Toolkit](./nvidia-nemo-agent-toolkit.md) — NVIDIA's library for connecting LLMs to tools and data, with profiling, guardrails, and evaluation built into the agent workflow
- [mmcv](./open-mmlab-mmcv.md) — Vision operator library and config-runner stack that the OpenMMLab detection and segmentation projects are built on
- [Open Multi-Agent (OMA)](./open-multi-agent.md) — Self-hosted TypeScript agent runtime with coordinator planning, durable approvals, egress policy and verifiable run journals
- [OpenAI Agents SDK](./openai-agents-sdk.md) — Lightweight Python framework for OpenAI-style agents, tools, handoffs, guardrails, and tracing
- [OpenAI Python SDK](./openai-python-sdk.md) — Official OpenAI Python library for Responses, Realtime, streaming, vision and typed API access with sync and async clients
- [opencv](./opencv-opencv.md) — Apache-2.0 C++/Python computer-vision library covering decode, filtering, geometry, calibration, and DNN inference
- [OpenHands](./openhands.md) — Self-hosted Agent Canvas that runs OpenHands, Claude Code, Codex or any ACP agent across local, Docker, VM and cloud backends, with Slack/GitHub automations
- [openscience](./openscience.md) — A local-first research agent with a visible trace, real Python and R kernels, and bundled domain skills across biology and chemistry
- [OpenShell](./openshell.md) — NVIDIA's Rust sandboxed runtime for autonomous agents, governed by declarative YAML policies for files, network, and data exfiltration
- [Optax](./optax.md) — Composable gradient processing and optimisation library for JAX, with optimisers, schedules, losses and update transforms
- [PaddleDetection](./paddlepaddle-paddledetection.md) — PaddlePaddle object-detection toolkit covering detection, instance segmentation, tracking, and pose
- [PaddleNLP](./paddlepaddle-paddlenlp.md) — PaddlePaddle library of pretrained NLP and multimodal models with LLM and SLM training and serving paths
- [PaddleSpeech](./paddlespeech.md) — An easy-to-use speech toolkit on PaddlePaddle covering streaming ASR with punctuation, streaming TTS, speaker verification, speech translation
- [PaddleX](./paddlex.md) — PaddlePaddle's all-in-one, low-code development toolkit offering ready model pipelines for OCR, vision, time series
- [Proof-Driven Development Kit (PDD Kit)](./pdd-kit.md) — GitHub Next research kit that gives coding agents skills and tools to write, test and prove code against approved logical rules
- [Pipecat](./pipecat.md) — Frame-pipeline framework for building realtime voice agents and multimodal conversational applications
- [Playwright MCP](./playwright-mcp.md) — Model Context Protocol server that lets LLM clients automate browsers through Playwright accessibility snapshots
- [PocketFlow](./pocketflow.md) — A hundred-line Python LLM framework whose Node, Flow, and nested-Flow primitives express multi-agent, RAG, and workflow patterns
- [polyaxon](./polyaxon-polyaxon.md) — Control plane that tracks runs, pipelines, and agents with full lineage from experiment through to deployment and restart
- [ponytail](./ponytail.md) — An agent skill that pushes agents toward the laziest sufficient solution, with a benchmarked code-volume reduction writeup
- [PraisonAI](./praisonai.md) — Python multi-agent framework for building autonomous agents with built-in memory, RAG, and tool support across many LLM providers, configured in code or YAML
- [pyannote-audio](./pyannote-pyannote-audio.md) — Neural building blocks for speaker diarization: activity detection, change detection, and speaker embeddings
- [Pydantic AI](./pydantic-ai.md) — A Python agent framework built around typed models and structured outputs
- [PyOD](./pyod.md) — A comprehensive Python library for anomaly and outlier detection with 60+ algorithms spanning classical, ensemble
- [pyspur](./pyspur.md) — A visual playground for agentic workflows with trace capture, evals, RAG tooling, and one-click deployment as an API
- [audio](./pytorch-audio.md) — TorchAudio's audio I/O, transforms, and metrics, covering backends, effects, and functional DSP for PyTorch pipelines
- [PyTorch Ignite](./pytorch-ignite.md) — Lightweight PyTorch library for training and evaluation loops built around engines, events and reusable metrics
- [vision](./pytorch-vision.md) — Torchvision's datasets, image transforms, and reference vision models built directly on torch tensors
- [repoprompt-ce](./repoprompt-ce.md) — A native macOS app that assembles reviewable CodeMaps, file selections, and Git diffs, then hands that context to agents via MCP
- [Rerun](./rerun.md) — Visualize, query, and stream multimodal and robotics data for AI development
- [Reverse API Engineer](./reverse-api-engineer.md) — CLI and agent skill that captures a website's network traffic and generates a typed API client in one of several languages
- [Rig](./rig.md) — A Rust library for building modular, scalable LLM applications with typed abstractions for completions, embeddings, vector stores, tools, and agents
- [Anthropic Sandbox Runtime (srt)](./sandbox-runtime.md) — Lightweight OS-level sandbox for AI agents and MCP servers that restricts filesystem and network access without a container
- [scikit-learn](./scikit-learn-scikit-learn.md) — BSD-3-Clause classical ML library defining the estimator, transformer, and Pipeline contracts that tabular and structured stages still use
- [Sculta](./sculta.md) — Compact pure-Rust headless 3D modeling engine with a CLI, WASM build, and MCP server for AI agents
- [Semantic Kernel](./semantic-kernel.md) — An SDK for integrating AI orchestration into production applications
- [shap](./shap-shap.md) — MIT-licensed explainability library computing Shapley-value attributions for any model, including black-box scorers and rankers
- [pycorrector](./shibing624-pycorrector.md) — Text error-correction toolkit that packages MacBERT, SoftMask, KenLM, and seq2seq correction models behind one short call
- [Skillland Validator](./skill-validator.md) — MIT linter and library that checks SKILL.md agent skills against quoted spec, vendor and security guidance
- [Smolagents](./smolagents.md) — Hugging Face library for lightweight agents that can reason and act through code
- [Speech To Speech](./speech-to-speech.md) — Hugging Face's modular open-source voice-agent pipeline (VAD→STT→LLM→TTS) exposed via an OpenAI Realtime-compatible WebSocket API
- [SpeechBrain](./speechbrain.md) — A PyTorch-based conversational-AI toolkit spanning ASR, TTS, speaker recognition, enhancement, and spoken-language understanding with reproducible training
- [Spring AI](./spring-ai.md) — The Spring ecosystem's official AI framework: portable LLM, RAG, tool-calling and MCP abstractions with Spring Boot auto-configuration for enterprise Java
- [Stable Diffusion WebUI](./stable-diffusion-webui.md) — AUTOMATIC1111's browser-based application for local Stable Diffusion image generation with an extensive extension ecosystem for control, upscaling
- [CoreNLP](./stanfordnlp-corenlp.md) — Java NLP suite of tokenizers, parsers, and annotators behind a stable pipeline API
- [Supervision](./supervision.md) — Roboflow's model-agnostic CV utilities — one Detections API over any detector, plus annotators, zone/line analytics, tracking, and dataset tools
- [Taipy](./taipy.md) — A Python framework for turning data and AI algorithms into production-ready web applications, pairing an interactive GUI layer with a pipeline/scenario
- [TanStack AI](./tanstack-ai.md) — Type-safe provider-agnostic TypeScript SDK for streaming chat, tool calling, agents, and multimodal apps
- [tensorflow](./tensorflow-tensorflow.md) — Apache-2.0 tensor and autodiff framework with graph execution, distributed strategies, and the broadest export surface of any DL stack
- [tinygrad](./tinygrad.md) — Compact Python deep learning stack with autograd, a hackable IR and compiler, and backends for many accelerators
- [toon](./toon.md) — A compact serialization of the JSON data model using CSV-style tabular rows, with a spec, TypeScript SDK, CLI, and benchmarks
- [txtai](./txtai.md) — All-in-one framework for semantic search, LLM orchestration, embeddings, and workflows
- [Ultralytics YOLO](./ultralytics.md) — The YOLO family framework — train, validate, and deploy real-time detection, segmentation, pose, and classification models with a three-line API
- [Ultralytics YOLO](./ultralytics-yolo.md) — Real-time vision framework: YOLO26 detection, segmentation, depth, pose, OBB and tracking behind one train/validate/export API — AGPL-3.0 or a paid licence
- [Vercel AI SDK](./vercel-ai-sdk.md) — TypeScript toolkit for LLM apps: one provider-agnostic API for text, structured output, tool loops and agents, plus streaming UI hooks for React, Vue and Svelte
- [wav2letter (Flashlight ASR)](./wav2letter.md) — Facebook AI Research's C++ automatic-speech-recognition toolkit built on the Flashlight library, notable for fully convolutional acoustic models and fast
- [yoagent](./yoagent.md) — Rust agent-loop library with seven native model protocols, tool gates, tree sessions and WASM support
- [zenml](./zenml-io-zenml.md) — ML pipeline abstraction that keeps pipeline code portable across orchestrators through a stack of swappable integrations
- [Zerostack Client SDK](./zerostack-client-sdk.md) — Rust SDK for driving zerostack CLI agents with typed command builders, process supervision, streaming and session parsing
