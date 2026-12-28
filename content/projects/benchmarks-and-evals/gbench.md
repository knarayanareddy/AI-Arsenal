---
id: gbench
name: gBench
version_tracked: null
artifact_type: framework
category: evaluation
subcategory: evaluation
description: "Gemma and open-model benchmark harness covering serving performance, academic evals, golden smoke tests, and agentic quality"
github_url: "https://github.com/google-deepmind/gbench"
license: Apache-2.0
primary_language: Python
org_or_maintainer: Google DeepMind
tags: [evaluation, benchmark, inference, multimodal, agents]
maturity: beta
cost_model: open-source
github_stars: 362
github_stars_last_30d: 2
trending_score: 28
last_commit: "2026-12-27"
docs_url: "https://google-deepmind.github.io/gbench/"
demo_url: null
paper_url: null
paper_id: null
phase: benchmark-and-eval
domain: [language, vision, audio, multimodal]
relation_to_stack: [study-and-reference, build-on-top]
health_signals: [org-backed, research-origin]
ecosystem_role:
  - "A Google DeepMind benchmark harness for open models that combines serving-performance measurement with academic suites, deterministic smoke checks, and an agentic quality tier."
best_for:
  - "You serve open models with vLLM, Ollama, or another OpenAI-compatible endpoint and want serving throughput, latency, repeatability, and capability results from one tool."
  - "You need a fast deterministic Golden Set or a broad academic suite to check a Gemma or open-weight model before release."
  - "You want performance views such as speculative decoding acceptance, stress sweeps, and distributed gBench runs alongside capability evals."
avoid_if:
  - "You only have closed API models and no local or OpenAI-compatible endpoint to measure; gBench is built around open-model serving and model discovery."
  - "You need a neutral third-party leaderboard; this is a Google DeepMind harness for open models, including Gemma-centric quality suites."
  - "You need a stable long-term benchmark with fixed scoring; gBench and its pinned suites are young and versioned."
upstream_dependencies: []
downstream_consumers: []
alternatives: [inspect-evals, vlmevalkit, lmms-eval]
integrates_with: [vllm, ollama]
corresponding_tool_entry: null
enrichment_status: 'reviewed'
enrichment_notes: "Reviewed 2026-12-26. Official: google-deepmind/gbench README and docs; serving performance, 86 academic suites, 16-case Golden Set, agent quality and OpenAI-compatible endpoints confirmed (360 stars, push 2026-12-26). Independent: SpringPrompt review (https://springprompt.com/blog/google-deepmind-gbench-review) confirms scope and judge-cascade limit. No gBench run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

gBench is an open-source benchmarking and evaluation suite from Google DeepMind for open large language models and vision-language models. It measures serving performance on the hardware it runs on and capability across three tiers: academic and domain eval suites, deterministic Golden Set smoke tests, and an agentic quality suite. It can start and stop a local vLLM server or point at any OpenAI-compatible `/v1` endpoint, with validation noted for vLLM and Ollama.

## Why it's in the Arsenal

Most evaluation tools measure either model quality or serving latency, not both in a reproducible harness. gBench combines performance campaigns, repeatability statistics, speculative-decoding analysis, distributed sharding, and capability suites. That is useful for release readiness of open-weight models, where serving efficiency and quality both matter. It also adds a serving-focused perspective to a benchmark-and-eval phase that is otherwise dominated by task accuracy. The tradeoff is scope: it is built around open-model endpoints and includes Gemma-centric scenarios, so it is not a neutral cross-vendor leaderboard.

## Architecture

gBench reads model properties from a Hugging Face `config.json`, suggests GPU tiers, and runs workload campaigns with repeated iterations. It reports mean, median, standard deviation, and P50, P95, and P99 latency, and checks coefficient of variation against a configurable limit. Performance features include an open-loop Poisson stress sweep and speculative-decoding or multi-token-prediction measurements that report acceptance length and speedup against an autoregressive baseline. Capability is split into `--evals` academic and domain suites, `--golden-only` deterministic checks, and `--quality-only` agentic quality scenarios run in a local sandbox. The tool also provides remote-endpoint mode, sharded and merged runs, a local web UI (`gbench-web`), a read-only MCP server, and a CLI container; the README lists Kubernetes deployment as roadmap.

## Ecosystem Position

gBench overlaps with [Inspect Evals](./inspect-evals.md) for prebuilt capability and safety tasks, with [VLMEvalKit](./vlmevalkit.md) and [lmms-eval](./lmms-eval.md) for multimodal evaluation, and with serving benchmarks that focus only on performance. Its differentiator is the integration of serving performance, repeatability, speculative decoding, and capability tiers in one harness. It complements [vLLM](../inference-engines/vllm.md) and [Ollama](../inference-engines/ollama.md), which it can benchmark as endpoints. Compared with a leaderboard, gBench produces local results tied to a specific endpoint, hardware configuration, and pinned suite set, which is more useful for release engineering than for public ranking.

## Getting Started

Install the base package in a Python 3.11+ environment; the README notes that the base package supports laptops and remote endpoints such as Ollama, with optional extras for other suites. A quick local performance smoke test can auto-start a local vLLM server:

```bash
python3 -m venv venv && source venv/bin/activate
pip install gbench
gbench --models google/gemma-4-E4B-it --num-gpus 1 --preset quick
```

Use `--remote-endpoint` for an existing OpenAI-compatible server, `--evals all` for academic suites, `--golden-only` for deterministic checks, and `--quality-only` for the agentic quality tier. Check the documentation for suite-specific dependencies.

## Key Use Cases

1. **Open-model release checks**: run capability suites and serving-performance campaigns before publishing a model or serving stack.
2. **Endpoint comparison**: compare vLLM and Ollama or two GPU tiers on the same workload and repeatability settings.
3. **Speculative decoding evaluation**: measure acceptance length and paired speedup for draft-based decoding against a baseline.
4. **Serving regression detection**: use the Golden Set and quick presets in CI or before a release to catch obvious API, chat-template, or tool-calling regressions.

## Strengths

- Combines serving-performance measurement with three capability tiers in one open-source harness.
- Works with local vLLM or any OpenAI-compatible `/v1` endpoint and documents remote-endpoint mode.
- Reports repeatability statistics and supports stress sweeps, sharding, and speculative-decoding comparisons.
- Provides a web UI, read-only MCP server, and CLI container for different workflows.
- Apache-2.0, backed by Google DeepMind, with published docs and a pinned-suite approach.

## Limitations

- The harness uses pinned suites and endpoint setups; confirm the suite pins and compatibility with your current vLLM or Ollama version before comparing runs across dates.
- It is an open-model and Gemma-centric harness from a model vendor; results should be paired with independent or third-party evaluations for procurement decisions.
- Some suites pull third-party datasets with their own licenses, including gated or non-commercial terms that govern use of scores.
- Kubernetes deployment is still listed as roadmap; current deployment modes are CLI, local UI, container, and Cloud Run.
- The project is young and suite/scenario counts may change; record gBench version and suite IDs with any score.

## Relation to the Arsenal

gBench is the open-model serving-and-capability harness alongside [Inspect Evals](./inspect-evals.md), [VLMEvalKit](./vlmevalkit.md), and [lmms-eval](./lmms-eval.md). It benchmarks endpoints such as [vLLM](../inference-engines/vllm.md) and [Ollama](../inference-engines/ollama.md), and its speculative-decoding measurements connect to [DeepInfer](../inference-engines/deepinfer.md) and other inference-engine work in this catalog.

## Resources

- [GitHub repository](https://github.com/google-deepmind/gbench)
- [gBench documentation](https://google-deepmind.github.io/gbench/)
- [gBench CLI reference](https://github.com/google-deepmind/gbench/blob/main/docs/cli-reference.md)
- [gBench Golden Set](https://github.com/google-deepmind/gbench/blob/main/docs/golden-set.md)

---
*Last reviewed: 2026-12-26 by @repo-maintainer — enrichment_status: reviewed*
