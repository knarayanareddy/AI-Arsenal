---
id: llamafactory
name: LLaMA-Factory
type: tool
job:
  - fine-tuning
description: Unified fine-tuning framework and UI for many LLMs and training methods
url: https://github.com/hiyouga/LlamaFactory
cost_model: open-source
pricing_detail: Open source or free to start
tags:
  - fine-tuning
  - llm
  - pytorch
maturity: production
stack:
  - python
free_tier: true
free_tier_limits: Free/open-source use or free tier; verify current limits before production
self_hostable: true
open_source: true
source_url: https://github.com/hiyouga/LlamaFactory
docs_url: https://github.com/hiyouga/LlamaFactory
github_url: https://github.com/hiyouga/LlamaFactory
alternatives:
  - axolotl
  - mlx-lm
  - peft
  - torchtune
  - unsloth
integrates_with: []
added_date: '2026-06-13'
last_reviewed: '2026-12-26'
added_by: maintainer
reviewed_by: ai-assisted
phase: model-layer
audience:
  - research
  - prototype
best_when:
  - You want a unified UI plus CLI to fine-tune a very wide range of open models without writing custom training code
  - You're prototyping and want to compare fine-tuning methods (LoRA, full, RLHF-style) quickly via the web UI
avoid_when:
  - You need a minimal, scriptable, CI-friendly fine-tuning pipeline (the broad UI surface adds overhead)
  - You require long-term, narrowly-scoped production training infra rather than a general-purpose toolkit
version_tracked: null
verdict: recommended
verdict_rationale: Useful option when it matches your stack, cost, and operational constraints
status: active
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26. Official: hiyouga/LlamaFactory repo (Web UI/CLI, broad model coverage, SFT/DPO/PPO). Independent: Fixstars hands-on Llama 4 Scout LoRA SFT with llamafactory-cli and DeepSpeed ZeRO-3 on 8x H100 (https://blog.us.fixstars.com/llama-4-scout-fine-tuning-and-performance-engineering). No hands-on run here."
---

> **TL;DR:** the fine-tuning entry for LLaMA-Factory. Unified fine-tuning framework and UI for many LLMs and training methods — the deciding factor is operational cost and what you have to run, not the feature list.

## Overview

A unified fine-tuning framework with both a web UI and CLI, supporting a very broad set of open models and training methods so teams can experiment without building custom training scripts.

## Why It's in the Arsenal

The entry exists because LLaMA-Factory is a unified fine-tuning framework and UI for many LLMs and training methods. Read it beside `axolotl`, `mlx-lm`, `peft`: the choice between them is a deployment and cost decision before it is a capability one.

## Key Features

- Web UI for no-code fine-tuning experiments
- Broad model-family and training-method coverage
- Built-in evaluation and export tooling

## Architecture / How It Works

Training jobs are configured through the UI or CLI and dispatched to underlying Transformers/PEFT/DeepSpeed training loops, with results exportable as merged or adapter checkpoints.

## Getting Started

Install the Python package and its runtime dependencies first, then make one call to confirm the credentials, network path and configuration are reachable before wiring LLaMA-Factory into anything else. The command below runs against the `fine-tuning` job and returns a result you can inspect directly.

```bash
pip install llamafactory
```

Follow the official documentation at https://github.com/hiyouga/LlamaFactory for the authentication and configuration options, because the defaults in the quickstart are the ones most likely to need changing for real traffic.

## Use Cases

1. **Integrating LLaMA-Factory**: the fine-tuning call is a dependency with its own failure modes, not a library call — settle timeout, retry and what happens when it is unavailable before the first request goes through.
2. **Validating the choice**: put LLaMA-Factory and its named alternatives on the same task with the same data, and record the number that would make you switch — that criterion, not the feature list, is the decision.
3. **Choosing between candidates**: LLaMA-Factory's comparison set is `axolotl`, `mlx-lm`, `peft`; the axis that separates them is what you operate, so answer that before reading the feature lists.

## Strengths

- Beyond the marketing, LLaMA-Factory's own notes are the useful part: training jobs are configured through the UI or CLI and dispatched to underlying Transformers/PEFT/DeepSpeed training loops, with results exportable as merged or adapter checkpoints.
- Against `axolotl`, `mlx-lm`, `peft`, `torchtune`, the difference is surface: one CLI and web UI cover SFT, DPO and PPO across 100+ model templates, where the others expose a narrower training API.
- LLaMA-Factory is a service call, so its failure surface is timeouts, quotas and key expiry rather than anything you can patch.
- What this entry cannot give you is measured behaviour: measure LLaMA-Factory's latency and its error rate under a degraded upstream before it carries production traffic.

## Limitations / When NOT to Use

- It is a training tool you run on your own hardware, so VRAM sets the model size, and the web UI hides configuration that still has to be understood for multi-GPU runs.
- Documentation for LLaMA-Factory describes capability, not behaviour at your request shape; latency, concurrency and failure handling are the parts you must measure yourself.
- Where LLaMA-Factory overlaps `axolotl`, `mlx-lm`, `peft`, choosing on feature lists alone is the mistake; the deciding axis is operational.

## Integration Patterns

- *Wiring*: adopt LLaMA-Factory as a Python dependency or sidecar service against the `fine-tuning` job.  Wire it behind a thin adapter so the rest of your system depends on your interface rather than on this tool's API surface, which keeps a swap or a rollback cheap.
- *Alternatives*: `axolotl`, `mlx-lm`, `peft`, `torchtune` solve the same job in this phase. The decision between them is usually deployment model and operational cost rather than feature list, so compare what each one asks you to run: a managed service you pay per call, a self-hosted process you operate, or a library you embed in your own service.
- *Deployment and cost*: The Apache/MIT licence means there is no per-seat or per-call charge to design around; budget for the hosting instead.
- *Before production*: measure latency and error rate at your real traffic shape, set an explicit timeout and retry policy on every call, and decide what happens when the dependency is unavailable — a cached response, a degraded answer, or a hard failure. Add the calls to your tracing so the cost of this integration is visible next to the rest of the request.

## Resources

- [Primary site](https://github.com/hiyouga/LlamaFactory)
- [Documentation](https://github.com/hiyouga/LlamaFactory)
- [Source](https://github.com/hiyouga/LlamaFactory)

## Buzz & Reception

- [Fixstars' hands-on engineering post](https://blog.us.fixstars.com/llama-4-scout-fine-tuning-and-performance-engineering) fine-tuned Llama 4 Scout with LLaMA-Factory's YAML config and llamafactory-cli, using DeepSpeed ZeRO-3 on eight H100 GPUs.

---
*Last reviewed: 2026-12-26 by @repo-maintainer*

