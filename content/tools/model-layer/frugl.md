---
id: frugl
name: frugl
type: tool
job:
  - fine-tuning
description: "MIT-licensed compiler and language that trains and runs small LLMs on laptops, planning memory before training and targeting C, CUDA and Metal"
url: https://ambujone.github.io/frugl/
cost_model: open-source
pricing_detail: "MIT-licensed local tool; free to install and run. No hosted paid tier; hardware and energy costs are yours."
tags: [fine-tuning, local, training, inference]
maturity: experimental
stack: [rust]
free_tier: true
free_tier_limits: "Open-source local use is free; hardware and energy costs are yours."
self_hostable: true
open_source: true
source_url: https://github.com/ambujone/frugl
docs_url: https://github.com/ambujone/frugl/blob/main/docs/guide.md
github_url: https://github.com/ambujone/frugl
alternatives: [mlx-lm, unsloth, axolotl]
integrates_with: []
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: watching
verdict_rationale: "New compiler-based trainer that promises laptop fine-tuning with pre-flight memory planning; claims are maker-run and the project is still early."
status: active
phase: model-layer
audience: [prototype, research]
best_when:
  - "You want to fine-tune a small task-specific model on a laptop or Apple silicon machine and know whether it fits memory before training starts."
  - "You prefer a local compiler that emits C, CUDA and Metal over a cloud training service or a full PyTorch training stack."
avoid_when:
  - "You need large-model or distributed training, stable APIs, or independent benchmarks before committing a production pipeline."
  - "Your team requires a managed service with SLAs, or you cannot test generated native builds on your target hardware."
version_tracked: "0.5.15"
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: repo (MIT, created 2026-12-04, pushed 2026-12-28, 20 stars), docs site, Fresh Weights launch 2026-12-11, Show HN 2026-12-23. Compiler emits C/CUDA/Metal and plans buffers before training; README reports 467/500 review labels and 154/187 receipts. Maker-run tests; no independent reproduction."
corresponding_project_entry: null
buzz_sources: []
---

> **TL;DR:** frugl is a Rust-based programming language and compiler that trains and runs small LLMs locally, emitting C, CUDA and Metal and planning GPU memory before the run. It is an early, maker-benchmarked tool for laptop-scale fine-tuning, not a distributed training platform.

## Overview

frugl is an MIT-licensed local training tool from developer Ambuj A. It describes itself as a programming language and compiler for training LLMs: it checks shapes, plans every buffer before training begins, and compiles generated steps to C, CUDA or Metal. The README shows laptop workflows for sorting customer reviews, extracting receipt fields and answering support items, with installers for macOS, Linux and Windows.

The project's central promise is memory predictability. Instead of discovering halfway through a run that a model does not fit, frugl reports whether a workload fits the machine's memory budget and by how much. The repository was created on 2026-12-04, appeared on Fresh Weights on 2026-12-11, and was shared on Hacker News as a Show HN on 2026-12-23. It is still at version 0.5.15 and the project is early.

## Why It's in the Arsenal

Local fine-tuning tools in the catalog, such as MLX-LM, Unsloth and Axolotl, mostly wrap PyTorch, MLX or Hugging Face Transformers. frugl takes a different route: a small language, a compiler and generated native kernels. That makes it a useful comparison point for teams that want a single local executable workflow and want to reason about memory before committing GPU time.

The project also focuses on a concrete user outcome rather than a general training API. Its examples start with a CSV or JSONL file, create a training folder, train, score on held-out rows and predict new examples. For a developer who wants a classifier or extractor trained on a few dozen examples, that workflow is shorter than wiring a Hugging Face training script. The trade-off is that the project is new and its performance and quality claims come from its own tests.

## Key Features

- A small programming language and compiler for training and running LLMs locally.
- Static shape checks and buffer planning before a run, so the user learns whether a model fits before training starts.
- Code generation for C, CUDA and Metal, with installers for macOS, Linux and Windows.
- Task-oriented commands: `frugl new` creates a training folder from CSV or JSONL data, `frugl train` runs training, and `frugl predict` scores new examples.
- Example jobs for review labeling, receipt field extraction, support-ticket answers and spreadsheet-based questions.
- A browser demo and a local `frugl app` page for training on a spreadsheet with a few clicks.
- An included skill file so a coding agent can install and operate frugl from instructions.

## Architecture / How It Works

frugl compiles each training and inference step rather than interpreting a Python training loop. The compiler checks tensor shapes and plans memory buffers, then emits C, CUDA or Metal for the target machine. The README says the generated code is compiled with the local C compiler or runs on frugl's own runtime, and that the compiler reports memory fit before the run starts.

Task commands wrap the compiler in a workflow. `frugl new` takes a dataset and a job type such as `labels`, `fields` or `answers`, writes a configuration and prepares training and scoring steps. `frugl train` then learns on the prepared examples, and `frugl predict` applies the result to a new file. Because the generated artifact and runtime are local, the workflow does not require a hosted API or cloud GPU. The repository's benchmarks are maker-run on specified hardware, including a MacBook Air, a Tesla T4 and a browser demo; the README links to the tests and their raw answers.

## Getting Started

On macOS, install from the project's Homebrew tap, create a job from a CSV and run the three commands:

```bash
brew install ambujone/tap/frugl
curl -fLO https://ambujone.github.io/frugl/own-your-ai/reviews.csv
frugl new reviews.csv --job labels -o reviews
frugl train reviews
frugl predict reviews new.txt
```

For receipt field extraction, the README uses `frugl new receipts.csv --job fields --model Qwen/Qwen3-0.6B -o receipts`. Linux and Windows install steps are in the docs guide. Start with a small dataset and a held-out slice, inspect predictions on new examples, and check the generated build and memory plan for your machine before scaling the model or data.

## Use Cases

1. **Small classification jobs**: train a local model to sort reviews, tickets or messages into a few labels from a labelled CSV.
2. **Structured extraction**: teach a small model to pull receipt or document fields from examples and predict on new files.
3. **Private local experiments**: keep prompts, data and the trained model on a laptop or workstation without sending them to a hosted fine-tuning service.

## Strengths

- Memory planning before training is a practical feature that avoids wasting time on jobs that cannot fit the machine.
- Task-level commands make a first fine-tune much shorter than assembling a custom training script.
- Generated C, CUDA and Metal targets give the project a distinct implementation path from Python-based trainers.
- MIT license, local data storage and no required cloud account make it easy to inspect and run privately.

## Limitations / When NOT to Use

- The project is new and at version 0.5.15, with 20 GitHub stars on 2026-12-28. Interfaces and supported model paths may change.
- The quality and speed claims are maker-run. The README reports 467 of 500 review labels correct, 154 of 187 receipt answers fully right versus 87 with the best prompt, and a 4-6 minute MacBook Air training run; this entry found no independent reproduction.
- The documented examples focus on single-machine local training. For multi-GPU, distributed training or large foundation-model pretraining, use a framework built for that scale.
- Generated native code must match the user's hardware and toolchain. GPU or Metal compatibility and memory planning should be tested on the target machine before relying on a result.
- The project is not a managed service: there is no SLA, hosted support tier or shared training infrastructure.

## Integration Patterns

- Use frugl for small, local task models and keep a held-out evaluation file outside the training folder so quality is checked on unseen rows.
- Pair it with a coding agent through its included skill file when you want the agent to create, train and test a local model from a CSV or JSONL dataset.
- Compare with MLX-LM for Apple-silicon model support, Unsloth for single-GPU LoRA speed and Axolotl for configurable multi-GPU fine-tuning; choose frugl when local compilation and pre-run memory planning are the deciding features.
- Keep the generated model and training data in version control or a local backup so an upgrade can be rolled back.

## Resources

- [frugl home and browser demo](https://ambujone.github.io/frugl/)
- [frugl source code](https://github.com/ambujone/frugl)
- [Install and usage guide](https://github.com/ambujone/frugl/blob/main/docs/guide.md)
- [Review-label example](https://github.com/ambujone/frugl/blob/main/docs/own-your-ai.md)
- [Receipt extraction results](https://ambujone.github.io/frugl/receipts.html)

## Buzz & Reception

Fresh Weights listed frugl as a new launch on 2026-12-11, describing its compiler-based approach and pre-run memory planning. A Show HN post followed on 2026-12-23 with 2 points, and the repository had 20 stars on 2026-12-28. The launch coverage calls the project too early to judge for independent performance, noting that the claims come from the maker's runs. No third-party benchmark or hands-on review was found on 2026-12-28.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
