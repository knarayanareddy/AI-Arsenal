---
id: tinygrad
name: tinygrad
version_tracked: null
artifact_type: framework
category: llms
subcategory: frameworks
description: "Compact Python deep learning stack with autograd, a hackable IR and compiler, and backends for many accelerators"
github_url: "https://github.com/tinygrad/tinygrad"
license: MIT
primary_language: Python
org_or_maintainer: "tiny corp"
tags: [inference, training, self-hosted, efficiency, local]
maturity: beta
cost_model: open-source
github_stars: 34331
github_stars_last_30d: 13
trending_score: 31
last_commit: "2026-12-28"
docs_url: "https://docs.tinygrad.org/"
demo_url: null
paper_url: null
paper_id: null
phase: framework
domain: [general-purpose, language, vision]
relation_to_stack: [build-on-top, study-and-reference]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "Small, hackable deep learning stack spanning tensors, autograd, IR lowering, kernel fusion and accelerator runtimes"
best_for:
  - "You want to read and modify the whole deep learning stack, including tensor autograd, IR lowering and code generation, without a multi-million-line framework."
  - "You need one small tensor library that runs on CUDA, AMD, Metal, OpenCL, WebGPU, CPU and other accelerators with a custom kernel path."
avoid_if:
  - "You need a broad pretrained-model and high-level layer ecosystem with production support contracts; PyTorch and JAX have far more ready components."
  - "Your team requires a stable API or full vmap and pmap-style functional transforms today; tinygrad is research-oriented and its README notes fewer transforms than JAX."
upstream_dependencies: []
downstream_consumers: []
alternatives: [burn, candle, jax-ml-jax]
integrates_with: []
corresponding_tool_entry: null
added_date: "2026-12-26"
added_by: repo-maintainer
buzz_sources: []
featured: false
status: active
enrichment_status: reviewed
last_reviewed: '2026-12-26'
reviewed_by: ai-assisted
enrichment_notes: "Reviewed 2026-12-26. Official repo/docs and ungh metadata (34,318 stars; pushed 2026-12-26; MIT); LinuxLinks overview (https://www.linuxlinks.com/tinygrad-compact-end-to-end-deep-learning-stack). Confirms lazy tensors, IR compiler, JIT execution and multiple backends; small hackable stack with fewer transforms than mainstream frameworks. No accelerator run."
---

## Overview

tinygrad is an end-to-end deep learning stack kept deliberately small. It includes a tensor library with autograd for model training, a neural-network and optimizer layer, an intermediate representation that fuses and lowers operations, a compiler for device kernels, and a JIT that captures and replays graphs. The project is maintained by tiny corp and compares itself to the space between PyTorch and micrograd.

## Why it's in the Arsenal

Most practitioners use a framework without seeing where a matmul becomes a kernel. tinygrad is valuable because that whole path is visible and editable in a compact codebase. It is also a serious multi-accelerator runtime used for experimental and edge work. Cataloguing it gives readers a reference for compiler-first design and a lightweight alternative when PyTorch's footprint is the wrong fit.

## Architecture

Tensor operations are lazy: expressions build a graph instead of executing immediately, and `realize()` triggers lowering. During lowering, tinygrad fuses elementwise work into kernels and sends them through its IR and compiler. `TinyJit` captures a sequence of realised kernels and replays them on later calls. The high-level API mirrors familiar concepts: `Tensor`, `nn` layers, an `optim` package and ordinary Python training loops. The runtime supports OpenCL, CPU, Metal, CUDA, AMD, NV, QCOM and WebGPU backends, and the README notes that adding an accelerator requires implementing only about 25 low-level operations. Compared with JAX, README acknowledges fewer functional transforms such as full `vmap` or `pmap`, while the compiler and IR remain easier to inspect.

## Ecosystem Position

tinygrad competes with Burn and Candle as a lightweight alternative to PyTorch and JAX, and with larger compiler stacks such as TVM. Burn offers a higher-level Rust framework with backends selected at runtime; Candle is a Rust inference-focused library; tinygrad is Python-first and makes the compiler itself the centre of the project. It overlaps with PyTorch's Tensor API and training-loop style, but trades ecosystem breadth for readability and a small kernel surface. It is complementary to JAX-style research when you want to inspect lowering rather than rely on XLA.

## Getting Started

```bash
git clone https://github.com/tinygrad/tinygrad.git
cd tinygrad
python3 -m pip install -e .
```

README recommends installing from source. Run the tinygrad CPU or accelerator self-checks, then try the MNIST example and set `DEBUG=3` or `DEBUG=4` to see the fused kernel and generated code.

## Key Use Cases

1. **Kernel and compiler learning**: inspect how a tensor expression is fused, lowered and executed on a chosen device without reading millions of lines.
2. **New accelerator bring-up**: implement roughly 25 low-level operations to make a new hardware target usable with the tensor and neural-network layer.
3. **Edge or experimental inference**: run small models where a minimal runtime and explicit backend control matter more than PyTorch model coverage.
4. **Backend comparison**: switch device runtimes with the same model code and inspect generated kernels when diagnosing performance.

## Strengths

- The full stack is small enough to audit and modify, from autograd through IR to kernel code.
- Lazy evaluation and kernel fusion are built into the default execution model rather than added by a separate compiler pass.
- Supports a wide set of accelerator APIs and keeps the custom-backend contract small.
- TinyJit offers graph capture without a large serving stack.

## Limitations

- The ecosystem of ready-made models, layers and integrations is far smaller than PyTorch's, so non-trivial projects still write more code.
- README explicitly notes fewer functional transforms than JAX; teams dependent on `vmap`, `pmap` or a broad transform library need another framework.
- Backend maturity varies by accelerator, and generated-kernel behaviour can change between releases; pin a commit for reproducible performance work.
- The project is research-oriented and this review did not build tinygrad or measure any kernel performance.

## Relation to the Arsenal

tinygrad is a framework-phase entry alongside Burn, Candle and JAX. Choose it when transparency of the compiler and a small accelerator runtime are the goal; choose Burn for Rust-native training and deployment, Candle for Rust inference, and PyTorch or JAX for a mature model and library ecosystem. It is an especially useful reference entry for compiler and kernel work.

## Resources

- [GitHub repository](https://github.com/tinygrad/tinygrad)
- [tinygrad documentation](https://docs.tinygrad.org/)
- [tiny corp](https://tinygrad.org)
