---
id: inferground
name: InferGround
type: tool
job:
  - production-serving
description: "Rust and CUDA inference engine specialized per model and GPU, building one binary for 8x NVIDIA B200 serving"
url: https://inferground.ai/
cost_model: open-source
pricing_detail: "Apache-2.0 engine is free to self-host; paid production subscriptions and custom model or device adaptation are sold separately."
tags: [inference, batching, caching, efficiency, openai, anthropic, new-arrival]
maturity: beta
stack: [rust, cpp]
free_tier: true
free_tier_limits: "Full engine is free under Apache-2.0; there is no hosted free tier, while enterprise production subscriptions are optional."
self_hostable: true
open_source: true
source_url: https://github.com/InferGround/inferground
docs_url: https://github.com/InferGround/inferground/tree/main/docs/en
github_url: https://github.com/InferGround/inferground
alternatives:
  - vllm-tool
  - sglang-tool
  - triton-inference-server
integrates_with: []
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
reviewed_by: null
verdict: solid-choice
verdict_rationale: "Strong fit for teams serving supported models on 8x B200 that want a single Rust binary; the narrow hardware and model matrix limits wider use."
status: active
phase: serving-and-deployment
audience:
  - production
  - research
best_when:
  - "You serve one of the supported language or video models on a single 8x NVIDIA B200 node and want a compiled binary with the serving configuration built in."
  - "You want an Apache-2.0 engine with OpenAI and Anthropic-compatible endpoints, Prometheus metrics and a small, model-specific code path rather than a broad framework."
avoid_when:
  - "Your hardware is anything other than 8x NVIDIA B200 on one node; the first release supports only that profile and lists more device work as future."
  - "You need a wide model catalogue or a managed service with SLAs; InferGround builds one model x device binary at a time and enterprise support is a separate contract."
buzz_sources: []
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: README/docs, Apache-2.0 licence; repo created 2026-11-27, pushed 2026-12-27, 502 stars; releases 2026.12.14 through 2026.12.29 (2026-12-28) in window. Benchmarks are author-run on 8x B200; no hands-on test."
---

## Overview

InferGround is an open-source LLM inference engine written in Rust and CUDA for single-node NVIDIA Blackwell servers. Its central design choice is to compile one binary for one model on one hardware profile, with the official serving configuration baked in. The first release targets an 8x NVIDIA B200 node and supports GLM-5.3, DeepSeek-V4-Pro, DeepSeek-V4.1-Flash, Hy4, MiniMax-H3, MiMo-V2.6-Flash, Hy4-Flash and GLM-5.3-Flash.

The project appeared in late November 2026 and shipped weekly releases through December, including a 2026.12.28 release with new Flash models and a 2026.12.29 security release published on 2026-12-28. It sits in the same conversation as vLLM, SGLang and TensorRT-LLM, but takes the opposite approach to shared model abstractions: every model-device pair gets its own code path.

## Why It's in the Arsenal

Most serving engines optimise for broad model and hardware coverage through shared kernels and abstractions. InferGround's model x device build model is a useful counterpoint: each device layer can use the chip's own libraries, and a change for one model does not force a re-test of every other model-device combination. For teams running a small set of large models on B200 capacity, that can mean a simpler binary and a focused tuning surface.

Its December releases make it timely. The project reached 502 GitHub stars by 2026-12-28, added two new Flash models in 2026.12.28, and published a security advisory and corrected long-context numbers in 2026.12.29. The entry is marked as a draft because the performance claims are author-run and the supported matrix is narrow.

## Key Features

- Single Rust binary that starts a front-end server and one worker process per GPU, with no Python interpreter in the serving path.
- OpenAI-compatible `/v1/chat/completions`, `/v1/completions` and `/v1/models`, plus Anthropic `/v1/messages` and tokenize/detokenize endpoints.
- Streaming with usage, sampling controls, tool-call and reasoning parsing, and structured-output constraints.
- Cross-request cache framework with prefix index, host-memory tier and disk tier; defaults vary by model.
- Prometheus metrics, health checks and a bounded queue with overload control.
- Multi-GPU parallelism, speculative decoding, in-house scheduling and batching in Rust, with device kernels isolated per model and device.
- Build-time model and hardware selection through `./build.sh --model <name> --hw b200x8`.
- Published performance method, reproducible testkit and per-model performance reports.

## Architecture / How It Works

InferGround separates a shared serving layer from a per-model device layer. The serving layer handles HTTP protocols, tokenization, chat templates, parsing, structured output and the cross-request cache framework; it contains no device code. Each model directory under `models/` holds its device layers, kernels and memory layout, selected at build time. This is why the project says a new device can be added by writing a device layer and a vendor integration without touching the API layer.

The front-end process launches one worker per GPU from the same binary. Requests enter a queue, are batched and scheduled by the Rust engine, and run through kernels that may reuse mature open-source implementations on B200 for attention, MoE, GEMM and communication. The README is explicit that this kernel reuse is a first-release choice rather than an architectural dependency, and that host-side scheduling, caching, speculation and sampling are InferGround's own Rust code. Because every commit on `main` is a release, the project ships tested binaries weekly rather than maintaining long-lived release branches.

## Getting Started

The official quickstart builds for one model and one hardware profile, then serves it:

```bash
# About 5-10 minutes of compiling on a 32-thread host
# plus 2.7-4.7 GB of downloads the first time.
./build.sh --model glm53 --hw b200x8

./target/release/inferground serve \
  --model-path /path/to/GLM-5.3 \
  --port 30000

curl http://127.0.0.1:30000/v1/chat/completions \
  -H 'Content-Type: application/json' \
  -d '{"model":"glm-5.3","messages":[{"role":"user","content":"Hello"}]}'
```

Requirements include one node with 8x NVIDIA B200, CUDA 13.0 and Rust 1.98.1. Model weights are downloaded separately from Hugging Face or other official sources and remain under their own licences. Check the 2026.12.29 security release notes before running an older build.

## Use Cases

1. **Single-node B200 serving**: a lab or inference provider serves GLM-5.3 or DeepSeek-V4.1-Flash on one 8x B200 node and wants a compiled binary with an OpenAI-compatible endpoint.
2. **Serving mixed text and video models**: a team adds MiniMax-H3 video generation alongside language models on the same hardware profile through the same build-and-serve pattern.
3. **Reproducing throughput claims**: an infrastructure team runs the included testkit and published method to compare InferGround with vLLM, SGLang or TensorRT-LLM on identical prompts.
4. **Vendor device adaptation**: a hardware vendor can add a device layer while reusing the shared serving layer and API surface.

## Strengths

The model-device isolation is the strongest idea: a bug fix or optimisation for one model on one GPU family does not require re-validating every other combination. The single-binary design removes Python from the serving path, and the API covers both OpenAI and Anthropic client shapes. Documentation is detailed, with build guides, per-model quickstarts, a performance method and a testkit. The project also publishes limitations and corrections instead of hiding them; the 2026.12.29 release explicitly documents a long-context attention defect and a request-triggered server crash fixed in that build.

## Limitations / When NOT to Use

The first release supports only 8x NVIDIA B200 nodes, CUDA 13.0 and a short list of models; it is not a general-purpose serving engine for mixed fleets. Weekly releases mean rapid change, and the 2026.12.29 security advisory shows why operators need a fast upgrade path. Several supported weights carry non-Apache licences: Hy4 and Hy4-Flash use the Tencent Hy License 1.0, MiniMax-H3 uses a community licence with regional limits and commercial terms, and the engine does not distribute weights. Benchmarks such as 14,781 tokens per second for GLM-5.3-Flash are the project's own 8x B200 measurements, not independent results. Host prerequisites include the NVIDIA driver and a specific system Python library for some models. This review checked documentation and releases only; no build or GPU run was performed.

## Integration Patterns

Point OpenAI or Anthropic SDKs at the local server and select the model name embedded in the build. For load balancing, use the project's reference router or an external gateway that health-checks `/health` and reads `/metrics`; separate servers are independent builds, so a model alias must be pinned to a server built for that model. Keep weights and build artifacts versioned with the release tag, and subscribe to security advisories because older builds may contain availability bugs. When comparing against vLLM or SGLang, run the included testkit on the same node with the same prompts and report the protocol and release date, as the project's own performance pages do.

## Resources

- [InferGround website](https://inferground.ai/)
- [GitHub repository](https://github.com/InferGround/inferground)
- [English documentation](https://github.com/InferGround/inferground/tree/main/docs/en)
- [Performance page](https://inferground.ai/performance/)
- [2026.12.29 security release](https://github.com/InferGround/inferground/releases/tag/v2026.12.29)
- [Architecture overview](https://github.com/InferGround/inferground/blob/main/docs/en/architecture.md)

## Buzz & Reception

No Hacker News story was identified in the window. The repository reached 502 stars by 2026-12-28 and published releases on 2026-12-14, 2026-12-21, 2026-12-24 and 2026-12-28; the last is tagged 2026.12.29. The performance claims are author-reported and were not independently reproduced here.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
