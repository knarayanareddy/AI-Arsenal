---
id: zerogravity
name: zerogravity
type: tool
job:
  - production-serving
description: "MIT-licensed Rust inference stack with an OpenAI-compatible server, live-programmable kernels and MCP-based inspection"
url: https://github.com/abird-ai/zerogravity
cost_model: open-source
pricing_detail: "Free and open source under MIT; no paid tier is listed, and users pay for hardware and model weights."
tags: [inference, local, efficiency, routing, mcp, openai, new-arrival]
maturity: alpha
stack: [rust]
free_tier: true
free_tier_limits: "Full source is free under MIT; no hosted free tier or paid plan is listed."
self_hostable: true
open_source: true
source_url: https://github.com/abird-ai/zerogravity
docs_url: https://github.com/abird-ai/zerogravity/tree/main/docs
github_url: https://github.com/abird-ai/zerogravity
alternatives:
  - vllm-tool
  - llama-cpp
  - sglang-tool
integrates_with: []
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Ambitious live-programmable stack and recent dev releases, but the SDK and live-programming API are previews and model support is narrow."
status: active
phase: serving-and-deployment
audience:
  - prototype
  - research
best_when:
  - "You want to experiment with a native Rust inference stack where scheduling, kernels, memory tiers and batching are programmable through a service API."
  - "An agent or engineer needs to inspect, measure and adjust an inference stack through MCP while keeping revisions and benchmarks on record."
avoid_when:
  - "You need a stable production server with a broad model matrix; supported public text generation is limited to several Qwen models and an SDK preview."
  - "You expect a mature plugin ecosystem or a managed service; zerogravity is an MIT research-oriented project with dev releases and no paid support tier."
buzz_sources:
  - source: hackernews
    url: https://news.ycombinator.com/item?id=50867179
    date: '2026-12-12'
    description: "Show HN post for zerogravity drew 5 points on 2026-12-12."
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: README/docs and MIT licence; repo created 2026-10-12, pushed 2026-12-26, 8 stars; dev releases 2026-12-20 through 2026-12-26; HN item 50867179 (5 points, 2026-12-12). SDK/live API marked preview; no hands-on test."
---

## Overview

zerogravity is a MIT-licensed Rust inference stack that aims to make every layer of inference programmable at runtime: model definitions, kernels, placement, memory tiers, scheduling and caching. It appeared on GitHub in October 2026 and showed a public update in December: a Show HN post on 2026-12-12, followed by dev releases on 2026-12-20 through 2026-12-26. The README describes a service that can run embedded or attach to an existing process, with CLI, TUI, web UI, Rust SDK and MCP interfaces sharing one set of native operations.

The project is not just a model runner. It treats a running inference service as a set of revisions that an engineer or agent can inspect, benchmark and adapt within budgets. That ambition is ahead of the implementation: the README marks the Service/Client SDK and live-programming examples as previews, and the public model support list is short.

## Why It's in the Arsenal

Local and single-node serving tools usually expose configuration flags, not a programmable runtime. zerogravity is worth tracking because it applies the "infrastructure as code" idea to inference internals: kernels, placement, cache tiers and scheduling become objects with revisions and measurements, and an MCP server lets an agent participate in the loop. For teams exploring self-tuning inference or agent-managed serving experiments, that is a different design point from vLLM, SGLang or llama.cpp.

The Show HN post and the December dev releases make it a timely entry. The narrow model matrix and preview APIs make it a watching entry rather than a production recommendation.

## Key Features

- Native Rust inference with no Python inference engine in the serving path.
- OpenAI-compatible API server, CLI, TUI and web UI over the same operations.
- Rust SDK and MCP interface for inspection and live-programming workflows.
- Support for original BF16 checkpoints and GGUF files on listed CPU, ROCm, CUDA and Vulkan paths.
- Controllable layers for model pipelines, kernels, device placement, VRAM/UMA/RAM/SSD residency and scheduling.
- Concurrent models and requests, batching, speculation, fairness and latency budgets in the target architecture.
- Prefix reuse and configurable cache providers; paged session growth and checkpoints are listed as design goals.
- A separate companion project, AW, that handles agent context and tools and can select zerogravity as an inference target.

## Architecture / How It Works

zerogravity describes a service that owns lifecycle and revisions and an execution fabric that owns scheduling, session state, physical resources and device completion. CLI, TUI, web UI, SDK and MCP are front ends over the same native operations. Model definitions are source-bound: Hugging Face safetensors or GGUF checkpoints feed a model definition that lowers into native operators and optional compiled providers. Compute, weights, private session state and shared caches have separate placement, and execution providers include CPU, ROCm/HIP, CUDA and Vulkan.

The public implementation status is narrower than the architecture diagram. Native Rust inference, model acquisition, CLI, TUI, web, OpenAI-compatible serving, the Rust SDK and MCP are available on supported paths, but advanced live-programming examples are previews. Published text generation covers Qwen3.5 0.8B/2B BF16 on ROCm and CUDA and Qwen3.8 27B on ROCm, with selected Qwen3.5 GGUF files on CPU and listed GPU paths. The README says CPU previews include Qwen4-35B-A3B Q4/Q8 generation, but those paths do not yet have public `run` or `serve` routes.

## Getting Started

The README's quickstart installs the CLI and runs a supported GGUF model:

```bash
curl -fsSL https://raw.githubusercontent.com/abird-ai/zerogravity/main/install.sh | sh

# Requires Qwen3.5 0.8B or 2B GGUF with matching config.json
# and tokenizer.json alongside it.
zerogravity run ./model.gguf "Explain Rust ownership." --backend cpu
zerogravity inspect ./model.gguf
```

Alternatively, start the interactive interface or serve through the OpenAI-compatible API; see `docs/CLI.md` and `docs/OPENAI.md` in the repository. The install script defaults to the `dev` channel, while `main` is described as stable. Windows users have a PowerShell install script. Because the API and live-programming examples are previews, pin a release tag or commit SHA for reproducible tests.

## Use Cases

1. **Agent-managed serving experiments**: an agent uses MCP to inspect model latency and memory, propose a scheduling or cache change, and compare the new revision against the old one.
2. **Rust-native local inference**: a developer runs a quantized Qwen model on a workstation through the CLI or web UI without installing Python or a separate serving framework.
3. **Kernel and placement research**: a researcher varies execution mappings, residency tiers or batch policy within one service instead of forking a framework.
4. **Benchmark harness for serving ideas**: a team records revisions, workloads and measurements to evaluate whether batching or speculation changes help a specific model.

## Strengths

The project takes an unusually deep approach to programmability: the same operations are exposed across CLI, TUI, web, SDK and MCP, and revisions are intended to preserve the measurements behind each change. The native Rust core avoids a Python serving layer, and the README is candid about what is working versus what is still target architecture. Early benchmarks show competitive output throughput on some ROCm workloads, and the code is MIT-licensed with an explicit AI-assistance disclosure and roadmap. The separation between zerogravity and the AW agent layer is also clean: each component can be used on its own.

## Limitations / When NOT to Use

This is an early alpha project: the README says the SDK and live-programming examples are previews that do not yet run against the current SDK, and several roadmap items remain open. Public model support is limited to a handful of Qwen models, with deeper quantization and broader modality support in progress. Benchmarks on the repository cover short prompts and small request counts, and the project reports that quantized ROCm prefill still trails llama.cpp on tested Qwen3.5 files. Distributed inference is deferred, and Linux ROCm is the first performance target; CUDA and Vulkan paths are less mature. The repository had 8 stars on 2026-12-28 and relies on dev releases, so there is no production support or long-term stability guarantee. The code was built with extensive AI assistance, which the README discloses. No hands-on run was performed for this entry.

## Integration Patterns

For application traffic, use the OpenAI-compatible server documented in `docs/OPENAI.md` and pin a specific model and executable version. For agent workflows, connect the MCP server and scope it to read-only inspection first; grant change permissions only when the agent can compare against a baseline and roll back a revision. Keep model files and tokenizer/config files together in a cache directory, and record the backend, GPU/driver versions and prompt length because throughput varies by workload. Run zerogravity alongside a mature engine such as vLLM or llama.cpp during evaluation rather than making it the only serving path, and retain the benchmark traces so a revision can be compared later.

## Resources

- [GitHub repository](https://github.com/abird-ai/zerogravity)
- [Documentation directory](https://github.com/abird-ai/zerogravity/tree/main/docs)
- [CLI guide](https://github.com/abird-ai/zerogravity/blob/main/docs/CLI.md)
- [OpenAI-compatible API guide](https://github.com/abird-ai/zerogravity/blob/main/docs/OPENAI.md)
- [Models and support status](https://github.com/abird-ai/zerogravity/blob/main/docs/MODELS.md)
- [Show HN discussion](https://news.ycombinator.com/item?id=50867179)

## Buzz & Reception

A Show HN post titled "Zerogravity: An inference stack your agents can program live in Rust" drew 5 points on 2026-12-12. The repository published dev releases from 2026-12-20 through 2026-12-26 and had 8 stars on 2026-12-28. No independent benchmark or production report was identified.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
