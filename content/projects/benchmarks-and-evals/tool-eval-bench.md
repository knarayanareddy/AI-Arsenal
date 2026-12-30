---
id: tool-eval-bench
name: tool-eval-bench
version_tracked: "v3.3.0"
artifact_type: tool
category: evaluation
subcategory: evaluation
description: "Deterministic CLI benchmark for tool calling, KV-cache behavior, throughput, and quant drift across local and hosted LLM serving stacks"
github_url: "https://github.com/SeraphimSerapis/tool-eval-bench"
license: "MIT"
primary_language: Python
org_or_maintainer: "SeraphimSerapis"
tags: [evaluation, tool-use, benchmark, inference, quantization]
maturity: beta
cost_model: open-source
github_stars: 458
trending_score: 0
last_commit: "2026-12-25"
docs_url: "https://github.com/SeraphimSerapis/tool-eval-bench/tree/main/docs"
demo_url: null
paper_url: null
paper_id: null
phase: benchmark-and-eval
domain: [language, reasoning]
relation_to_stack: [deploy-as-is, build-on-top]
health_signals: [actively-maintained, community-driven]
ecosystem_role:
  - "Serving-stack diagnostic and deterministic tool-call benchmark that runs in the same CLI as KV-cache, throughput, and quantization probes."
best_for:
  - "You run vLLM, SGLang, llama.cpp, or another OpenAI-compatible server and need to verify tool-call parsing and chat templates before trusting agent results."
  - "You want to compare a quantized build with its source model on token-distribution drift, cache behavior, and tool-call scenarios under one deterministic seed."
  - "You are releasing a serving stack and need a fast doctor pass plus a repeatable 69-scenario smoke or full 116-scenario report."
avoid_if:
  - "You need to evaluate open-ended multi-agent planning or long-horizon computer use; the scenarios use one assistant conversation against deterministic mock tools."
  - "Your endpoint exposes no tool-call, logprob, or cache signals and you need the drift and serving probes; tool-call scoring still works, but the diagnostic surface is reduced."
  - "You expect a hosted leaderboard or cross-model ranking; the tool produces local reports and A/B cards, not a managed service."
upstream_dependencies: []
downstream_consumers: []
alternatives: [terminal-bench, inspect-evals]
integrates_with: []
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched GitHub README, docs, MIT LICENSE and release v3.3.0 (2026-12-14) on 2026-12-28; repo pushed 2026-12-25, 458 stars. Confirmed 69 standard plus 47 Hard Mode scenarios and serving probes; no local benchmark run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

`tool-eval-bench` is a Python CLI and PyPI package from SeraphimSerapis that checks whether an LLM serving stack handles tool calls, chat templates, KV prefix caching, throughput, and quantization drift. Its v3.3.0 release on 2026-12-14 added 47 opt-in Hard Mode scenarios, bringing the suite to 116 scenarios across 16 categories. It targets OpenAI-compatible `/v1/chat/completions` endpoints plus native Gemini and Anthropic Messages APIs.

## Why it's in the Arsenal

Agent reliability often fails at the serving boundary before the agent framework is involved: a model emits malformed tool markup, a server drops a tool call while streaming, or a quantized build drifts on structured prompts. Most evaluation suites either send requests to a hosted API or measure raw throughput, leaving the serving stack itself untested. `tool-eval-bench` makes those infrastructure checks part of the same repeatable CLI as the tool-call score, so a team can separate model failure from parser, template, or backend failure.

## Architecture

Each standard scenario (categories A-O) places one assistant conversation against deterministic mock tools with realistic payload noise, then scores 2 for pass, 1 for partial, or 0 for fail; the composite is earned points divided by maximum points, scaled to 100. Hard Mode (category P) adds 47 stateful, transactional, governance, and resource-budget scenarios, tagged across 19 capability categories. The `doctor` command combines endpoint reachability, wire-parsing checks, chat-template replay, KV prefix-cache and burst probes, and a 12-scenario canary. Separate `probe`, `drift`, and `perf` paths measure cache behavior, top-K forward KL and JSD drift on completion and logprob endpoints, and prefill/generation throughput; `matrix` sweeps temperatures, effort levels, or YAML-defined grids with Pass@k and Pass^k reporting. Completed runs write Markdown reports and a SQLite history under `data/benchmarks.sqlite`.

## Ecosystem Position

Compared with [Terminal-Bench](./terminal-bench.md) and [Harbor](./harbor.md), which run coding agents inside full container environments, `tool-eval-bench` isolates tool selection, parameter fidelity, and serving behavior behind mock tools and does not attempt long-horizon task completion. It sits closer to [Inspect Evals](./inspect-evals.md) in providing a reusable evaluation harness, but its differentiator is the serving stack diagnostics: template replay, SSE buffering, KV-cache probes, and quant drift. It is complementary to [AgentCompass](./agentcompass.md) rather than a replacement for agent-environment benchmarks, and its README positions it against BFCL, throughput tools, and PinchBench as a lighter local alternative.

## Getting Started

```bash
# Run the doctor without installing
uvx tool-eval-bench doctor --base-url http://localhost:8000

# Install with performance, web UI, and card extras
uv tool install 'tool-eval-bench[perf,web,card]'

# Run a 15-scenario smoke test, then the standard and Hard Mode suites
tool-eval-bench run --short --base-url http://localhost:8000
tool-eval-bench run --seed 42
tool-eval-bench run --seed 42 --hardmode
```

## Key Use Cases

1. **Serving-stack release gate**: run `doctor` and the 69-scenario standard suite against a candidate vLLM or SGLang build before switching production traffic.
2. **Quantization review**: compare an FP16 baseline and a quantized copy with `drift` to see whether token distributions move on JSON, tool-call, and turn-start prompts, not only on prose perplexity.
3. **Tool-calling regression debugging**: use the reported diagnostics for unparsed tool markup, loops, and answers trapped in reasoning to identify whether the server or the model template needs a fix.
4. **Backend A/B testing**: use `matrix` sweeps with fixed seeds and named providers to compare throughput, latency, cache hit behavior, and pass rates under the same configuration fingerprint.

## Strengths

- Deterministic mock tools make failures reproducible without third-party accounts or network dependencies for the core scenarios.
- One CLI covers tool-call quality, serving diagnostics, KV-cache behavior, quant drift, and throughput, which reduces tool switching during a release check.
- The scoring model includes safety caps, withholding when no scenarios are gradable, and comparability warnings tied to rubric versions and configuration fingerprints.
- Hard Mode adds stateful and governance scenarios while keeping them opt-in, so fast smoke runs remain short.

## Limitations

- The scenarios test single-turn or scripted assistant behavior in isolation; they do not measure multi-agent coordination, long-horizon planning, or recovery across open-ended tool ecosystems.
- Several probes require optional server capabilities such as logprobs, cache telemetry, or native APIs; unsupported features reduce coverage, and missing backend data can lower completion rates.
- The benchmark is maintained by an individual project rather than a standards body, so scenario coverage and rubric versions continue to change between releases.
- Local reports and SQLite artifacts are the primary output; there is no independent public leaderboard or third-party audit of the reported comparison claims.

## Relation to the Arsenal

`tool-eval-bench` belongs beside the execution benchmark projects in the evaluation phase. Use [Harbor](./harbor.md) or [Terminal-Bench](./terminal-bench.md) when the question is whether an agent can complete repository work in a container, and use this project when the question is whether the model and serving stack reliably emit and consume tool calls. [Inspect Evals](./inspect-evals.md) covers a broader task library, while [AgentCompass](./agentcompass.md) provides modular agent evaluation infrastructure.

## Resources

- [GitHub repository](https://github.com/SeraphimSerapis/tool-eval-bench)
- [Documentation directory](https://github.com/SeraphimSerapis/tool-eval-bench/tree/main/docs)
- [PyPI package](https://pypi.org/project/tool-eval-bench/)
- [v3.3.0 release](https://github.com/SeraphimSerapis/tool-eval-bench/releases/tag/v3.3.0)
- [Methodology](https://github.com/SeraphimSerapis/tool-eval-bench/blob/main/docs/methodology.md)

---
*Last reviewed: 2026-12-28 by @repo-maintainer — draft; source documents fetched 2026-12-28.*
