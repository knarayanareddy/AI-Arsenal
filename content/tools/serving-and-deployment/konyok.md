---
id: konyok
name: Konyok
type: tool
job:
  - production-serving
  - prototyping
description: "Rust LLM inference engine for Apple silicon with an OpenAI-compatible server, continuous batching, MTP drafting and GGUF support"
url: https://oy-ai.dev/
cost_model: open-source
pricing_detail: "Free and open source under Apache-2.0; no paid tier is listed, and users pay for their own Mac and model weights."
tags: [inference, quantization, streaming, openai, local, new-arrival]
maturity: alpha
stack: [rust]
free_tier: true
free_tier_limits: "Full engine is free under Apache-2.0 for self-hosting on supported Macs; hardware and model weights are separate."
self_hostable: true
open_source: true
source_url: https://github.com/oy-ai/konyok
docs_url: https://github.com/oy-ai/konyok/tree/main/docs
github_url: https://github.com/oy-ai/konyok
alternatives:
  - mlx-serve
  - ramalama
  - llama-cpp
integrates_with: []
added_date: '2026-12-28'
last_reviewed: '2026-12-28'
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Fast Apple-silicon serving claims and a clean install path, but 0.1.0 is macOS-only and has no independent production reports yet."
status: active
phase: serving-and-deployment
audience:
  - prototype
  - production
best_when:
  - "You serve GGUF or safetensors models on an Apple-silicon Mac and want an OpenAI-compatible server with concurrent batching and MTP drafting."
  - "You want a Rust-native local engine that can load models directly from Hugging Face, Ollama or a URL and expose chat, embeddings and JSON-schema output."
avoid_when:
  - "Your inference fleet runs on Linux, NVIDIA CUDA, AMD Vulkan or Windows; those targets are experimental or unsupported in 0.1.0."
  - "You need a stable production server with fixed flags and broad model coverage; Konyok is early and says its config keys will change."
buzz_sources: []
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: README, docs and Apache-2.0 licence; repo created 2026-12-22, pushed 2026-12-27, 198 stars; v0.1.0 released 2026-12-27. Throughput figures are author-run on an M5 Ultra; no hands-on test."
---

## Overview

Konyok is a local LLM inference engine written in Rust for Apple-silicon Macs. Its repository appeared on 2026-12-22 and shipped v0.1.0 on 2026-12-27. The README makes a specific performance claim: on an M5 Ultra with Qwen4-35B-A3B, Konyok reached 1,036 tokens per second across 64 concurrent requests, against 492 for llama.cpp 1.2.0. It also publishes a long list of cases where it is slower, including small dense models and Vulkan.

The engine exposes an OpenAI-compatible HTTP server, pulls models from Hugging Face, Ollama or a URL, and supports GGUF and safetensors. It is positioned as a Mac-first local server rather than a cross-platform cluster runtime.

## Why It's in the Arsenal

The catalogue has MLX-derived servers such as mlx-serve and general local runtimes such as llama.cpp and Ramalama, but few Rust engines built specifically around Apple Metal and concurrent local serving. Konyok is worth tracking because it treats continuous batching, prompt caching and multi-token prediction as first-class parts of the server, and it publishes reproducible benchmark scripts and caveats instead of only headline throughput.

Its arrival also shows where local inference is moving: people want a drop-in OpenAI endpoint that can keep a Mac busy with several agent requests at once. Konyok fills that gap for the Apple-silicon audience, with a narrow hardware scope that is stated plainly.

## Key Features

- OpenAI-compatible server with chat completions, text completions, embeddings, streaming and JSON-schema output.
- Continuous batching and a prompt cache for concurrent requests.
- Multi-token prediction (MTP) drafts enabled by default on Metal when a model supports them.
- Model acquisition from Hugging Face, Ollama or a direct URL; GGUF and safetensors support.
- LoRA fine-tuning support.
- Pluggable models, formats and samplers, with new architectures added through a YAML file.
- Published benchmarks, model compatibility notes and a cookbook for coding-tool and remote-access setups.
- Signed macOS install script that installs under the user's home directory without `sudo`.

## Architecture / How It Works

Konyok is a Rust workspace built on CubeCL and Burn, with a native Metal backend for Apple GPUs. The server manages a slot pool and batches requests across concurrent streams; the README warns that above the default eight-slot limit the engine can miss its own accuracy target in one of four checks, so operators must raise slots deliberately and re-test. MTP drafting runs on Metal by default when the model has draft heads; the benchmark table shows both MTP and non-MTP runs. The prompt cache reduces repeated prefill across requests, and the model layer loads both GGUF and safetensors through pluggable format handlers.

The engine has native support for several model families, including Qwen4, Qwen3.x, Gemma 4, Bonsai and Dory, while DeepSeek-V4.1 and Hy4 are marked experimental. A plugin system lets new architectures start as YAML definitions instead of patching the core scheduler. The project warns that CUDA barely works, Vulkan and Windows are work in progress, and some tool-calling and vision paths work only with selected models.

## Getting Started

The README's quickstart installs the signed binary and serves a small GGUF model:

```bash
curl -fsSL https://oy-ai.dev/install.sh | sh
~/.local/bin/konyok serve hf:Qwen/Qwen3-0.6B-GGUF:Q8_0
```

Ask the server for a completion in a second terminal:

```bash
curl -s http://127.0.0.1:8080/v1/chat/completions \
  -H 'content-type: application/json' \
  -d '{"messages":[{"role":"user","content":"Write a haiku about Rust."}],"stream":false}'
```

For a real model, the README points to `hf:unsloth/Qwen3.6-35B-A3B-GGUF:UD-Q4_K_XL`. Building from source requires Xcode command-line tools and Rust, followed by `cargo build --release -p konyok --features metal-native`. The docs include a cookbook for connecting coding tools, setting a password and serving other devices.

## Use Cases

1. **Mac-hosted agent backend**: an agent loop sends several concurrent tool-call turns to a local Mac and benefits from continuous batching and a warm prompt cache.
2. **Local coding assistant**: a developer points an OpenAI-compatible coding client at `http://127.0.0.1:8080/v1` and runs a large GGUF model on an M-series machine.
3. **Throughput comparison on Apple hardware**: a platform team reproduces the published M5 Ultra benchmark with its own prompts before deciding whether to replace llama.cpp for a Mac-based pool.
4. **LoRA experiments**: a researcher tests a small fine-tune through the built-in LoRA path without adding a Python training or serving stack.

## Strengths

The project is unusually explicit about where it wins and loses. The README reports a concrete workload, model and hardware configuration, shows llama.cpp's best run, and lists slower cases such as small dense models and Vulkan. The install path is simple, and the API is compatible with common OpenAI clients. Native Rust plus Metal avoids a Python runtime, while plugin-based model definitions and YAML architecture files make it easier to add new checkpoints. The repository also ships documentation in several languages and a cookbook for practical local setups.

## Limitations / When NOT to Use

This is a 0.1.0 release created in December 2026, and the README says flags and configuration keys will change. macOS 15 or newer and Apple silicon are required for the supported path; Windows and Linux builds are experimental, CUDA barely works, and Vulkan is slower than llama.cpp. The engine uses more memory than llama.cpp, and the author notes that on M1-M4 Macs llama.cpp can be faster, especially with long contexts. Tool calls work only with some models, and pictures are experimental. The throughput and accuracy figures come from the project's own M5 Ultra runs, including a caveat that above 20 concurrent requests one of four accuracy checks can fail; this review did not reproduce them. The project is non-profit and has no commercial support tier.

## Integration Patterns

Use Konyok as a drop-in OpenAI-compatible backend: set the client base URL to `http://<host>:8080/v1`, choose a model pulled by the server, and let existing SDKs handle chat or embeddings. For coding agents, follow the cookbook to set a password and expose the server only on trusted networks or behind a reverse proxy. Pin `examples/serve.toml` settings per workload so slot counts, MTP drafts and cache sizes do not drift between machines. Because tool calling and vision are model-dependent, run a small compatibility check against the target checkpoint before deploying an agent. Pair Konyok with a higher-level router when one endpoint must span several Macs; the router can health-check and route across Konyok instances.

## Resources

- [Konyok product page](https://oy-ai.dev/)
- [GitHub repository](https://github.com/oy-ai/konyok)
- [Documentation directory](https://github.com/oy-ai/konyok/tree/main/docs)
- [Benchmarks and caveats](https://github.com/oy-ai/konyok/blob/main/docs/benchmarks.md)
- [Limits](https://github.com/oy-ai/konyok/blob/main/docs/limits.md)
- [v0.1.0 release](https://github.com/oy-ai/konyok/releases/tag/v0.1.0)

## Buzz & Reception

No Hacker News story was identified in the 2026-12-08 to 2026-12-28 window. The repository was created on 2026-12-22, reached 198 stars by 2026-12-28 and published v0.1.0 on 2026-12-27. The entry is based on the README and repository documentation; no benchmark was rerun.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
