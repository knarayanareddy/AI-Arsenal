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

- [Agent Leak Scanner](./agent-leak-scan.md)
- [Dash0 AI Observability](./dash0-ai-observability.md)
- [fast-prompt-guard](./fast-prompt-guard.md)
- [Patchbay](./patchbay.md)
- [PingAlert Agent Guard](./pingalert-agent-guard.md)
- [Pydantic Logfire](./pydantic-logfire.md)
- [raven-1](./raven-1.md)
- [Testkube](./testkube.md)
- [traceroot](./traceroot.md)
- [Cekura](./cekura.md)

### Most Popular

_No star-tracked entries yet._

### Browse All

- [Agent Leak Scanner](./agent-leak-scan.md) — Client-side Python CLI and browser workbench that scans Cursor, Claude Code, Codex and Windsurf transcripts for leaked secrets
- [Agentic Security](./agentic-security.md) — Open-source scanner and fuzzer that probes LLM endpoints with multimodal, multi-step jailbreak and reinforcement-learning attack suites
- [AgentOps](./agentops.md) — Python SDK and open-source dashboard for tracing agent runs, LLM cost, session replays and evals across CrewAI, LangGraph, Autogen and the OpenAI Agents SDK
- [AI Infra Guard](./ai-infra-guard.md) — Tencent Zhuque Lab's full-stack red-teaming platform covering agent, skill, MCP, AI-infrastructure and jailbreak scanning in one deployable product
- [Arize AX](./arize-ax.md) — Managed agent observability and evaluation platform with issue detection, experiments and managed agents
- [Astra Autonomous Pentest](./astra-autonomous-pentest.md) — Continuous AI-powered penetration testing for applications, APIs, and cloud infrastructure
- [Cekura](./cekura.md) — Voice AI evaluation and monitoring platform with simulated call testing, benchmarks, and production call scoring
- [Code Arena](./code-arena.md) — Benchmark and compare AI coding models by having them build apps side by side, with community votes feeding public leaderboards
- [Conan](./conan.md) — Native macOS live HUD that wraps Claude Code sessions, surfacing prompts, tool calls, skills and token usage
- [Confident AI](./confident-ai.md) — LLM evaluation and observability platform built around the open-source DeepEval framework
- [Coval](./coval.md) — Simulation, evaluation and observability platform specialized for voice and chat AI agents
- [Dash0 AI Observability](./dash0-ai-observability.md) — OpenTelemetry-native AI observability in Dash0 that maps agents, models and MCP tools, replays conversations and runs LLM-judge evals
- [Datadog LLM Observability](./datadog-llm-observability.md) — Datadog module for tracing, monitoring and evaluating LLM and agent calls beside infrastructure telemetry
- [Deepchecks](./deepchecks.md) — Testing-first validation for ML models and LLM apps: prebuilt check suites from data integrity to LLM quality
- [Enkrypt AI](./enkrypt-ai.md) — AI security platform with agent guardrails, red teaming, MCP scanning and policy enforcement
- [EvalScope](./evalscope.md) — ModelScope framework for LLM, VLM, AIGC, agent evaluation, stress testing, and reports
- [Evidently](./evidently.md) — Open-source evaluation and monitoring for ML and LLM systems: 100+ metrics from data drift to LLM-as-judge
- [fast-prompt-guard](./fast-prompt-guard.md) — Pure TypeScript prompt-injection detector that scores English prompts and tool output in-process for browsers, edge workers and Node.js
- [Fiddler AI](./fiddler-ai.md) — AI observability and security platform with real-time guardrails, custom evaluators, and agent and model monitoring
- [FuzzyAI](./fuzzyai.md) — CyberArk toolkit for automated LLM API fuzzing and jailbreak testing
- [Galileo](./galileo.md) — Commercial LLM evaluation and observability platform with research-backed, label-free metrics for hallucination, factuality, and guardrails
- [Galtea](./galtea.md) — Evaluation platform for AI products with specifications, synthetic datasets, metrics, and red-team tests
- [garak (NVIDIA)](./garak.md) — NVIDIA's open LLM vulnerability scanner — nmap for language models, probing deployed systems for jailbreaks, prompt injection, leakage, and toxic generation
- [Giskard](./giskard.md) — Testing platform for evaluating and scanning ML and LLM applications
- [Giskard OSS](./giskard-oss.md) — Open-source evaluation and red-team testing library for LLM agents, RAG systems, and model behavior
- [Guardrails AI](./guardrails-ai.md) — A framework for validating, correcting, and constraining LLM outputs
- [NVIDIA NeMo Gym](./gym.md) — Evaluate and improve LLMs and autonomous agents using scalable Gym-compatible reinforcement learning environments and benchmarks
- [HoneyHive](./honeyhive.md) — Agent observability platform with OpenTelemetry tracing, online and offline evals, prompt management, and datasets
- [Humanloop](./humanloop.md) — A platform for prompt management, evaluation, and product feedback workflows
- [Inspect (UK AI Safety Institute)](./inspect-ai.md) — The UK AI Safety Institute's evaluation framework — a Python-first way to build agentic, tool-using, and graded evals with a built-in log viewer
- [Inspect Petri](./inspect-petri.md) — An Inspect AI auditing agent for probing alignment failures, reward hacking, and unsafe model behavior
- [Judgment](./judgeval.md) — Monitoring and evaluation platform for long-horizon agents with trace search and offline testing
- [Check Point AI Agent Security (Lakera Guard)](./lakera-guard.md) — Runtime guardrails and agent risk assessment for prompt attacks, data leakage and off-policy tool behavior
- [Laminar](./laminar.md) — OpenTelemetry-based tracing, evaluation, datasets, and monitoring for LLM and agent applications
- [LangSmith](./langsmith.md) — A managed platform for tracing, evaluating, and monitoring LangChain applications
- [LangWatch](./langwatch.md) — Open-source LLM observability and evaluation platform — OpenTelemetry-based tracing plus online/offline evals and datasets, self-hostable or cloud
- [Latitude](./latitude.md) — Agent observability workspace that finds behavior signals in sessions and turns them into evals
- [Llama Guard](./llamaguard.md) — Meta safety model family for classifying and moderating LLM inputs and outputs
- [LLM Guard](./llm-guard.md) — Open-source security toolkit of input/output scanners for LLM interactions — prompt injection, PII, toxicity, and more
- [LM Evaluation Harness (EleutherAI)](./lm-evaluation-harness.md) — The de facto standard benchmark harness for language models — hundreds of academic tasks behind one CLI, and the backend of the Open LLM Leaderboard
- [Malm](./malm.md) — Open-source evals that run real tasks against a CLI or MCP server with Claude Code, Codex, or OpenCode
- [Monako Glass](./monako-glass.md) — AI-output visualization tool with dynamic Pulse Rings (unverified; monako.ai now sells Monako Glass Linux smart glasses)
- [NeMo Guardrails](./nemo-guardrails.md) — NVIDIA framework for adding programmable guardrails to LLM applications
- [nvidia_gpu_exporter](./nvidia-gpu-exporter.md) — NVIDIA GPU exporter for Prometheus capable of querying metrics via nvidia-smi CLI execution or direct NVML C-Go bindings
- [OpenAI Evals](./openai-evals.md) — An open-source framework for evaluating language model behavior
- [OpenGuardrails](./openguardrails.md) — Open-source guardrail gateway with permissions, sandboxes and an optional hosted policy judge model
- [OpenJudge](./openjudge.md) — AgentScope framework for reusable LLM graders, benchmark-backed evaluation, and judge-model training
- [Patchbay](./patchbay.md) — Local dashboard that maps Claude Code, Codex and OpenCode sessions, subagents, tool calls and waits in real time
- [PingAlert Agent Guard](./pingalert-agent-guard.md) — Self-hosted open-source control plane that gates agent tool and MCP calls with OPA policy, approvals, kill switches and tamper-evident audit logs
- [PromptArmor](./promptarmor.md) — AI security platform for assessing and monitoring prompt injection, data exfiltration and vendor AI risk
- [promptfoo](./promptfoo.md) — An open-source CLI and platform for prompt and LLM regression testing
- [ProofAgent](./proofagent.md) — Agent guardrails and multi-turn adversarial evaluation platform with an open-source testing harness
- [Provael](./provael.md) — Open-source red-team CLI with paid independent assessments for AI policy and embodied-agent safety
- [Pydantic Logfire](./pydantic-logfire.md) — OpenTelemetry-native observability platform with agent views, LLM traces, SQL queries and a free 10M-record monthly tier
- [PyRIT](./pyrit.md) — Microsoft's Python Risk Identification Toolkit for red-teaming generative AI systems, born from its AI Red Team
- [Ragas](./ragas.md) — Evaluation framework for LLM apps: reference-free RAG metrics, synthetic test-set generation and judge pipelines that plug into existing observability stacks
- [raven-1](./raven-1.md) — LangChain trajectory model that answers up to 10 typed evaluation questions about long agent trajectories and returns evidence spans
- [Rebuff](./rebuff.md) — Prompt injection detection and guardrail toolkit for LLM applications
- [Roark](./roark.md) — Voice and chat AI quality platform for simulated calls, production call monitoring, and audio-native scoring
- [SkillSpector](./skillspector.md) — Security scanner from NVIDIA that detects vulnerabilities and malicious patterns in AI agent skills
- [Spotlight by Backplanes](./spotlight-by-backplanes.md) — Session reports for Claude Code and Codex that show what the coding agent built, what to fix, and where tokens went
- [Superlog](./superlog.md) — AI telemetry analysis that scans logs, finds production issues alerts miss, and posts findings with root cause to Slack
- [Testkube](./testkube.md) — Kubernetes testing platform whose 2.16 release adds LLM-judge evals for AI agent answers, MCP identity, skills and A2A testing
- [traceroot](./traceroot.md) — Open-source AI agent improvement platform that traces runs, groups LLM-judge findings into signals and verifies fixes with evals
- [TruLens](./trulens.md) — An evaluation and tracking toolkit for LLM and RAG applications
- [UltraEval-Audio](./ultraeval-audio.md) — OpenBMB framework for evaluating ASR, TTS, audio codec, and audio-language models
- [UpTrain](./uptrain.md) — Open-source LLM evaluation toolkit with 20+ prebuilt checks for RAG quality, safety, and conversation metrics
- [UQLM](./uqlm.md) — Python uncertainty-quantification library for detecting unreliable LLM responses
- [Vijil](./vijil.md) — Agent trust platform with inventory, adversarial testing, runtime guardrails, and signed evidence for policies
- [Weights & Biases Weave](./wandb-weave.md) — An observability and evaluation toolkit for AI applications from Weights & Biases
