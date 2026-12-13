---
title: "Evaluation & Observability Tools"
section: "tools/evaluation-and-observability"
auto_generated: false
---

# Evaluation & Observability Tools

## What belongs here

Evaluation frameworks, tracing, monitoring, security/guardrail scanning, drift detection, and logging.

## What does NOT belong here

Data labeling for training data belongs in Data Ingestion; this phase is about judging behavior after the fact.

## Decision guidance

Before picking a tool in this phase, consider:

- See [Architecture Decision Trees](../../architectures/_index.md) for cross-cutting guidance.
- Key question to ask: Does this tool tell you whether your AI system is working correctly, safely, or efficiently?

<!-- AUTO-GENERATED REGISTRY BELOW — do not edit -->

## Evaluation And Observability in This Phase

### Recently Added

- [nvidia_gpu_exporter](./nvidia-gpu-exporter.md)
- [NVIDIA NeMo Gym](./gym.md)
- [Agentic Security](./agentic-security.md)
- [AI Infra Guard](./ai-infra-guard.md)
- [EvalScope](./evalscope.md)
- [FuzzyAI](./fuzzyai.md)
- [Inspect Petri](./inspect-petri.md)
- [Laminar](./laminar.md)
- [OpenJudge](./openjudge.md)
- [UltraEval-Audio](./ultraeval-audio.md)

### Most Popular

_No star-tracked entries yet._

### Browse All

- [Agentic Security](./agentic-security.md) — Open-source scanner and fuzzer that probes LLM endpoints with multimodal, multi-step jailbreak and reinforcement-learning attack suites
- [AgentOps](./agentops.md) — Python SDK and MIT-licensed dashboard for tracing agent runs, LLM cost, session replays and evals across CrewAI, LangGraph, Autogen and the OpenAI Agents SDK
- [AI Infra Guard](./ai-infra-guard.md) — Tencent Zhuque Lab's full-stack red-teaming platform covering agent, skill, MCP, AI-infrastructure and jailbreak scanning in one deployable product
- [Astra Autonomous Pentest](./astra-autonomous-pentest.md) — Continuous AI-powered penetration testing for applications, APIs, and cloud infrastructure
- [Code Arena](./code-arena.md) — Benchmark and compare AI models in a competitive coding environment
- [Conan](./conan.md) — Live HUD for monitoring and interacting with AI agent sessions on macOS
- [Deepchecks](./deepchecks.md) — Testing-first validation for ML models and LLM apps: prebuilt check suites from data integrity to LLM quality
- [EvalScope](./evalscope.md) — ModelScope framework for LLM, VLM, AIGC, agent evaluation, stress testing, and reports
- [Evidently](./evidently.md) — Open-source evaluation and monitoring for ML and LLM systems: 100+ metrics from data drift to LLM-as-judge
- [FuzzyAI](./fuzzyai.md) — CyberArk toolkit for automated LLM API fuzzing and jailbreak testing
- [Galileo](./galileo.md) — Commercial LLM evaluation and observability platform with research-backed, label-free metrics for hallucination, factuality, and guardrails
- [garak (NVIDIA)](./garak.md) — NVIDIA's open LLM vulnerability scanner — nmap for language models, probing deployed systems for jailbreaks, prompt injection, leakage, and toxic generation
- [Giskard](./giskard.md) — Testing platform for evaluating and scanning ML and LLM applications
- [Giskard OSS](./giskard-oss.md) — Open-source evaluation and red-team testing library for LLM agents, RAG systems, and model behavior
- [Guardrails AI](./guardrails-ai.md) — A framework for validating, correcting, and constraining LLM outputs
- [NVIDIA NeMo Gym](./gym.md) — Evaluate and improve LLMs and autonomous agents using scalable Gym-compatible reinforcement learning environments and benchmarks
- [Humanloop](./humanloop.md) — A platform for prompt management, evaluation, and product feedback workflows
- [Inspect (UK AI Safety Institute)](./inspect-ai.md) — The UK AI Safety Institute's evaluation framework — a Python-first way to build agentic, tool-using, and graded evals with a built-in log viewer
- [Inspect Petri](./inspect-petri.md) — An Inspect AI auditing agent for probing alignment failures, reward hacking, and unsafe model behavior
- [Laminar](./laminar.md) — OpenTelemetry-based tracing, evaluation, datasets, and monitoring for LLM and agent applications
- [LangSmith](./langsmith.md) — A managed platform for tracing, evaluating, and monitoring LangChain applications
- [LangWatch](./langwatch.md) — Open-source LLM observability and evaluation platform — OpenTelemetry-based tracing plus online/offline evals and datasets, self-hostable or cloud
- [Llama Guard](./llamaguard.md) — Meta safety model family for classifying and moderating LLM inputs and outputs
- [LLM Guard](./llm-guard.md) — Open-source security toolkit of input/output scanners for LLM interactions — prompt injection, PII, toxicity, and more
- [LM Evaluation Harness (EleutherAI)](./lm-evaluation-harness.md) — The de facto standard benchmark harness for language models — hundreds of academic tasks behind one CLI, and the backend of the Open LLM Leaderboard
- [Monako Glass](./monako-glass.md) — Visualize and understand AI model outputs with dynamic Pulse Rings and overlays
- [NeMo Guardrails](./nemo-guardrails.md) — NVIDIA framework for adding programmable guardrails to LLM applications
- [nvidia_gpu_exporter](./nvidia-gpu-exporter.md) — NVIDIA GPU exporter for Prometheus capable of querying metrics via nvidia-smi CLI execution or direct NVML C-Go bindings
- [OpenAI Evals](./openai-evals.md) — An open-source framework for evaluating language model behavior
- [OpenJudge](./openjudge.md) — AgentScope framework for reusable LLM graders, benchmark-backed evaluation, and judge-model training
- [promptfoo](./promptfoo.md) — An open-source CLI and platform for prompt and LLM regression testing
- [PyRIT](./pyrit.md) — Microsoft's Python Risk Identification Toolkit for red-teaming generative AI systems, born from its AI Red Team
- [Ragas](./ragas.md) — Evaluation framework for LLM apps: reference-free RAG metrics, synthetic test-set generation and judge pipelines that plug into existing observability stacks
- [Rebuff](./rebuff.md) — Prompt injection detection and guardrail toolkit for LLM applications
- [SkillSpector](./skillspector.md) — Security scanner from NVIDIA that detects vulnerabilities and malicious patterns in AI agent skills
- [Spotlight by Backplanes](./spotlight-by-backplanes.md) — Understand, improve, and track AI agent sessions with observability tooling
- [Superlog](./superlog.md) — Real-time log aggregation platform designed for serverless debugging
- [TruLens](./trulens.md) — An evaluation and tracking toolkit for LLM and RAG applications
- [UltraEval-Audio](./ultraeval-audio.md) — OpenBMB framework for evaluating ASR, TTS, audio codec, and audio-language models
- [UpTrain](./uptrain.md) — Open-source LLM evaluation toolkit with 20+ prebuilt checks for RAG quality, safety, and conversation metrics
- [UQLM](./uqlm.md) — Python uncertainty-quantification library for detecting unreliable LLM responses
- [Weights & Biases Weave](./wandb-weave.md) — An observability and evaluation toolkit for AI applications from Weights & Biases
