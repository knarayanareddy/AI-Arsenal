---
id: inference-optimisation-skill
name: inference-optimisation-skill
type: tool
job:
  - production-serving
description: Agent skill for hill-climbing local LLM serving speed (decode, speculative decoding, prefill, KV, startup, TTFT) on any hardware and quantization
url: https://github.com/sybil-solutions/inference-optimisation-skill
cost_model: open-source
pricing_detail: Free and open-source under the MIT License.
tags:
  - agents
  - benchmark
  - code-gen
  - inference
  - llm
  - efficiency
maturity: alpha
stack:
  - python
free_tier: true
self_hostable: true
open_source: true
added_date: '2026-11-22'
last_reviewed: '2026-12-26'
added_by: repo-maintainer
reviewed_by: ai-assisted
verdict: recommended
verdict_rationale: Fills a critical gap in autonomous infrastructure engineering by converting high-dimensional LLM inference hyperparameter tuning into an iterative, programmatic agent workflow.
status: active
phase: serving-and-deployment
audience:
  - prototype
  - research
best_when:
  - Automating hardware-tailored engine tuning (batch size, KV cache memory allocation, speculative draft model pairing, chunked prefill size) across local runtime engines like vLLM, SGLang, or llama.cpp.
avoid_when:
  - Using black-box managed API endpoints (e.g., OpenAI API, Anthropic API) where internal inference engine runtime flags and kernel configurations are inaccessible.
github_url: https://github.com/sybil-solutions/inference-optimisation-skill
docs_url: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: sybil-solutions/inference-optimisation-skill README and SKILL.md. Independent: al-engr.com review and test, 2026-11-21 (https://al-engr.com/inference-optimisation-skill-review.html), confirms ceiling-first method and control runs; found scripts rough and sent fixes back."
---

## Overview

The `inference-optimisation-skill` repository provides an agentic control framework designed to systematically explore and tune local LLM inference serving parameters. Operating as a domain-specific capability for coding agents (such as Claude Code), it automates the benchmark-evaluate-adjust feedback loop across heterogeneous hardware profiles, quantizations, and serving runtimes including vLLM, SGLang, llama.cpp, and Text Generation Inference (TGI).

By decoupling optimization heuristics from static scripts, the skill allows developer agents to profile target workloads under realistic concurrency distributions, trade off memory footprint against latency constraints, and adapt engine configurations dynamically when switching deployment hardware or quantization schemes (e.g., FP8, INT4, AWQ, GGUF).

## Why It's in the Arsenal

LLM serving engines like vLLM and SGLang expose dozens of interrelated CLI arguments and kernel configurations. Finding the global optimum for a specific GPU topology (e.g., dual RTX 4090 vs. 8x H100) and quantization level via manual sweep is inefficient. This tool embeds system-level inference knowledge directly into agent workflows, enabling automated empirical discovery of optimal configurations.

Unlike static grid-search scripts, the agent skill handles failure recovery during configuration search—gracefully catching out-of-memory (OOM) errors, CUDA driver faults, and model loading race conditions. It records failed parameter states as constraints, steering subsequent exploration away from unstable hardware boundaries while maximizing throughput and minimizing TTFT.

## Key Features

Automated Hill-Climbing Optimization: Iteratively benchmarks model configurations using real-time feedback to maximize tokens-per-second while keeping latency within user-defined bounds.

Multi-Engine Target Support: Orchestrates runtime parameter surfaces across vLLM, SGLang, Ollama, TGI, and llama.cpp runtimes.

Speculative Decoding Profiling: Measures effective token acceptance rates for draft/target model pairings and automatically adjusts draft step counts (`--num-speculative-tokens`) to ensure net latency gain.

Memory & KV Cache Tuning: Sweeps `--gpu-memory-utilization`, `--max-num-seqs`, and `--max-model-len` to prevent OOM events under high concurrency while preserving context length.

Structured Metric Reporting: Generates detailed comparative telemetry tracking TTFT (p50/p99), inter-token latency, throughput (tokens/sec), and maximum memory usage per parameter configuration.

## Architecture / How It Works

The system frames inference optimization as a search-based hill-climbing problem across high-dimensional config spaces. It programmatically manipulates flags governing Time to First Token (TTFT), inter-token latency (ITL), decode throughput, KV-cache page size, chunked prefill thresholds, tensor/pipeline parallelism, and speculative decoding draft-model acceptance rates. By executing empirical load tests on target hardware, the skill records runtime telemetry and iterates until performance metrics converge to localized optima.

## Getting Started

inference-optimisation-skill is developed at https://github.com/sybil-solutions/inference-optimisation-skill. No separate documentation site is recorded for this entry yet — the repository README is the entry point. The recorded implementation stack is python; follow the upstream project's own installation instructions for your platform, then adopt it alongside the rest of your Serving & Deployment tooling.


## Use Cases

1. **Scenario**: work that hinges on automated Hill-Climbing Optimization — Iteratively benchmarks model configurations using real-time feedback to maximize tokens-per-second while keeping latency within user-defined bounds.
2. **Scenario**: work that hinges on multi-Engine Target Support — Orchestrates runtime parameter surfaces across vLLM, SGLang, Ollama, TGI, and llama.
3. **Scenario**: work that hinges on speculative Decoding Profiling — Measures effective token acceptance rates for draft/target model pairings and automatically adjusts draft step counts (`--num-speculative-tokens`) to ensure net latency gain.
4. **Scenario**: work that hinges on memory & KV Cache Tuning — Sweeps `--gpu-memory-utilization`, `--max-num-seqs`, and `--max-model-len` to prevent OOM events under high concurrency while preserving context length.


## Strengths

On the recorded stack (python), the concrete case for adopting it is:

Fills a critical gap in autonomous infrastructure engineering by converting high-dimensional LLM inference hyperparameter tuning into an iterative, programmatic agent workflow.


## Limitations / When NOT to Use

High Compute Overhead During Sweeps: Running exhaustive empirical benchmark loops requires significant dedicated GPU time and can saturate compute resources during the search phase.

Agent Context Sensitivity: Performance depends on the execution environment and base LLM agent's capability to correctly parse benchmark telemetry logs and adjust engine flags logically.

Local Hardware Bound: Optimization results are coupled to the specific host hardware, driver version, and backend container environment, requiring re-execution when infrastructure scales or migrates.

## Integration Patterns

inference-optimisation-skill sits at the Serving & Deployment layer of an AI stack, where its primary job is to production-serving. It exposes its native API/SDK surface for wiring into surrounding systems, and the implementation is primarily python.

No vendor-specific ecosystem ties are recorded for inference-optimisation-skill yet — see this entry's tags for its general surface.

Pair it with the alternatives and dependencies recorded on this entry when composing a full stack; inference-optimisation-skill's own best-fit and avoid-fit conditions are stated under Use Cases and Limitations above.


## Resources

- [inference-optimisation-skill](https://github.com/sybil-solutions/inference-optimisation-skill)


## Buzz & Reception

al-engr.com read every file, ran the scripts and one experiment (2026-11-21), praising the ceiling-first method and control-run discipline while calling the scripts a first draft ([al-engr.com](https://al-engr.com/inference-optimisation-skill-review.html)).

---
*Last reviewed: 2026-12-26 by ai-assisted editorial pipeline*
