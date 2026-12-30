---
id: ruskin
name: Ruskin
type: tool
job:
  - fine-tuning
description: "QLoRA trainer that streams 35B–397B mixture-of-experts models from GGUF on a 6–8 GB GPU using GPU, RAM, page cache and NVMe tiers"
url: https://github.com/williamkgmartin/ruskin
cost_model: open-source
pricing_detail: "MIT-licensed; free to self-host on local hardware. No hosted service or paid tier listed."
tags: [fine-tuning, training, quantization, local]
maturity: experimental
stack: [python]
free_tier: true
free_tier_limits: "Open-source local use is free; GPU, RAM and NVMe costs are yours."
self_hostable: true
open_source: true
source_url: https://github.com/williamkgmartin/ruskin
docs_url: https://github.com/williamkgmartin/ruskin
github_url: https://github.com/williamkgmartin/ruskin
alternatives: [unsloth, axolotl, mlx-lm]
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "Early MIT toolkit for QLoRA on large MoE models with tiered expert streaming; its headline speed claim is unverified and the repository is new."
status: active
phase: model-layer
audience: [research]
best_when:
  - "You have one NVIDIA GPU with 6–8 GB of VRAM, substantial system RAM and NVMe storage, and want to test QLoRA on a 35B–397B mixture-of-experts model."
  - "You want to start from GGUF-quantized base weights and export standard GGUF LoRA adapters for llama.cpp or RuskInfer."
avoid_when:
  - "You need production-grade training, multi-GPU scaling or stable APIs; Ruskin is a new research tool."
  - "You are on macOS or a CPU-only machine, or your model is not supported by the documented GGUF and architecture path."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: repo (MIT, created 2026-12-05, pushed 2026-12-23, 18 stars), README and Show HN 2026-12-23. Direct-GGUF QLoRA trainer for MoE models; frozen weights dequantize on demand; streams experts across VRAM, pinned RAM, page cache and NVMe; exports safetensors and GGUF LoRA adapters. Headline speed maker-run; no independent test."
corresponding_project_entry: null
buzz_sources: []
---

> **TL;DR:** Ruskin trades speed for reach: it dequantizes GGUF experts on demand and moves cold ones to system RAM or disk so a single small GPU can train adapters on very large MoE models. Expect research-grade tooling and unverified maker benchmarks.

## Overview

Ruskin is a direct-GGUF QLoRA trainer for mixture-of-experts language models. The README lists Qwen4-35B-A3B, Inkling 2 Mini, Qwen3.8-Flash-Next and Qwen3.5-397B-A17B as targets. The frozen base weights remain in their GGUF quantization, such as 3-bit or 4-bit formats, and dequantize on the GPU on demand for BF16 matrix multiplications while only the LoRA adapters are trained.

The repository was created on 2026-12-05 and was shared as a Show HN on 2026-12-23, where the author described fine-tuning a 397B mixture-of-experts model on an 8 GB laptop GPU with tiered expert streaming. The project is MIT-licensed and at an early stage, with 18 stars on 2026-12-28. It profiles hardware before planning a run and exports both `adapter.safetensors` and GGUF LoRA adapters.

## Why It's in the Arsenal

Fine-tuning large mixture-of-experts models usually assumes enough VRAM to hold the active weights and optimizer state. Ruskin explores a different memory hierarchy: keep most of the model quantized, dequantize tiles on demand, and stream cold experts from cheaper RAM, page cache or NVMe storage. That makes it relevant to the consumer-GPU and local-first part of the model layer.

The tool is also a concrete example of the IO plumbing needed for tiered training. It uses `io_uring` and `O_DIRECT`, benchmarks PCIe and disk speed, reads Linux cgroup memory limits, and tunes a plan before training. Readers comparing it with Unsloth, Axolotl or MLX-LM should treat those as different trade-offs: Ruskin focuses on extreme model-to-VRAM ratios through streaming, while the others focus on kernel speed, configuration breadth or Apple silicon integration.

## Key Features

- Direct-GGUF QLoRA training for mixture-of-experts models without first converting the base weights to BF16.
- Frozen base weights stay quantized and dequantize on demand for matmuls; only LoRA adapters are trained.
- Automatic hardware profiling for GPU, memory, cgroup limits, PCIe bandwidth and disk speed.
- Expert streaming across GPU VRAM, pinned RAM, page cache and NVMe using `io_uring` and `O_DIRECT`, with Python fallbacks when native helpers are absent.
- Saves `adapter.safetensors` and exports standard GGUF LoRA adapters for RuskInfer and upstream `llama.cpp`.
- Optional extras for serving, Hugging Face dataset loading and Weights & Biases logging.
- Colab notebooks for a free T4 or an L4, plus a Docker Compose setup and a doctor command.

## Architecture / How It Works

Ruskin starts from a GGUF checkpoint and a data file. The planner measures GPU memory, available system memory including cgroup limits, PCIe bandwidth and disk speed, then chooses a plan that keeps hot expert weights in VRAM while streaming other experts from pinned RAM, the page cache or NVMe. The base weights remain quantized and are dequantized on the GPU only for the active matmul; LoRA adapters sit in the normal training path.

The README recommends starting with `ruskin doctor` to verify the GPU, driver, compiler, `io_uring`, `O_DIRECT`, cgroup RAM and disk, then `ruskin bench` to measure hardware and `ruskin plan` to inspect a standard or fast plan for a model. Training data can be JSONL, Parquet or a Hugging Face dataset reference. Trained adapters can be loaded by RuskInfer or converted for `llama.cpp` with `llama-server --lora`. The README notes that CUDA 12.x drivers may need a specific PyTorch wheel, and that WSL2 users should raise the default memory cap and keep model files on the Linux filesystem for full NVMe throughput.

## Getting Started

Ruskin requires Linux or WSL2, Python 3.11 or newer, an NVIDIA GPU from Turing through Blackwell with at least 6–8 GB of VRAM, and recent PyTorch, Triton and Transformers versions. Install from PyPI with `pip install ruskin`, or clone the repository and install in editable mode. Check the machine and inspect a plan before launching a real job:

```bash
ruskin doctor
ruskin bench
ruskin plan unsloth/Qwen4-35B-A3B-GGUF:UD-IQ4_XS
```

For a Docker or cloud GPU run, the repository includes a `compose.yaml` and a sample training command with `ruskin train --model ... --data ... --preset fast --out ...`. Start with a small JSONL file and a short run, confirm loss and adapter export, and then move to the full dataset.

## Use Cases

1. **Single-GPU MoE experiments**: test whether a large mixture-of-experts model can be fine-tuned on one consumer GPU with NVMe-backed expert streaming.
2. **Local adapter training**: train a LoRA adapter on private data and export it for `llama.cpp` serving on the same or another machine.
3. **Research reproduction**: compare streaming plans, quantizations and presets on hardware such as a free Colab T4 or an 8 GB laptop GPU.

## Strengths

- Addresses a real constraint: training adapters on models much larger than the available VRAM.
- Uses standard GGUF base files and exports GGUF LoRA adapters that work with `llama.cpp`.
- Hardware checks and pre-run planning expose memory and IO assumptions instead of failing midway through a run.
- MIT license and local execution make it easy to inspect and experiment with.

## Limitations / When NOT to Use

- The repository is new and at a research-tool stage, with 18 stars on 2026-12-28; APIs, presets and supported model paths may change.
- The headline 121 tokens-per-second figure on a 397B MoE with an 8 GB GPU is the author's run. This entry found no independent benchmark or reproduction on 2026-12-28.
- It is Linux or WSL2 only and depends on NVIDIA CUDA, specific PyTorch wheels and optional native helpers. Older drivers, unusual filesystems and missing kernel headers need the documented fallbacks.
- Streaming from NVMe makes disk speed central to throughput. A fast GPU with a slow disk or insufficient RAM may not see the claimed gains.
- It is a trainer, not a serving stack; the companion RuskInfer and `llama.cpp` are separate steps, and production monitoring, checkpoint management and multi-node scheduling are not included.

## Integration Patterns

- Use Ruskin to train adapters when VRAM is the binding constraint, then evaluate the exported adapter in `llama.cpp` on the same held-out task before deploying.
- Keep base GGUF files on local NVMe and data on fast storage; verify the plan with `ruskin doctor` and `ruskin bench` after any hardware or driver change.
- Combine it with Weights & Biases through its optional extra for experiment tracking, and with a separate evaluation harness to check that a lower memory footprint has not degraded the task.
- Choose Unsloth or Axolotl when the model fits in VRAM and you want a mature ecosystem; choose MLX-LM for Apple silicon.

## Resources

- [Ruskin repository](https://github.com/williamkgmartin/ruskin)
- [Ruskin README and commands](https://github.com/williamkgmartin/ruskin#quickstart)
- [Free T4 Colab notebook](https://colab.research.google.com/github/williamkgmartin/ruskin/blob/main/notebooks/colab_t4_train.ipynb)
- [Show HN discussion](https://news.ycombinator.com/item?id=51023925)

## Buzz & Reception

The Show HN post on 2026-12-23 had 4 points and one comment. Independent HN Showcase coverage highlighted the tiered expert streaming and the export of GGUF LoRA adapters, while flagging that headline benchmarks such as 121 tokens per second on 8 GB are unverified in the README and that model names are hard to confirm. The repository had 18 stars on 2026-12-28. No independent reproduction was found.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
