---
id: roguelm
name: Rogue
type: tool
job:
  - fine-tuning
description: "Open-source tool that edits MLP weights in open-weight LLMs to reduce refusals without fine-tuning or a single refusal vector"
url: https://github.com/italianconcerto/roguelm
cost_model: open-source
pricing_detail: "Apache-2.0 package; free to install from PyPI. GPU compute and the judge model endpoint are billed separately."
tags: [fine-tuning, alignment, research, security]
maturity: experimental
stack: [python]
free_tier: true
free_tier_limits: "Apache-2.0 package is free; GPU and judge endpoint costs are separate."
self_hostable: true
open_source: true
source_url: https://github.com/italianconcerto/roguelm
docs_url: https://github.com/italianconcerto/roguelm
github_url: https://github.com/italianconcerto/roguelm
alternatives: [unsloth, axolotl, peft]
integrates_with: [hugging-face-hub, vllm]
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
verdict: use-with-caution
verdict_rationale: "Usable abliteration tool with reproducible scripts, but it deliberately weakens refusal behavior and reports capability loss; use only in controlled safety research."
status: active
phase: model-layer
audience: [research]
best_when:
  - "You are studying refusal mechanisms or evaluating whether open-weight safeguards survive direct weight edits."
  - "You need a reproducible baseline for red-team research and can evaluate capability loss against a judge you control."
avoid_when:
  - "You are deploying a production assistant or any system that depends on refusal behavior as a safety control."
  - "You cannot isolate the edited model or fund the GPU and judge-model calls required for repeated evaluation rounds."
version_tracked: null
enrichment_status: draft
enrichment_notes: "Verified 2026-12-28: roguelm repo (Apache-2.0, created 2026-12-09), PyPI, Show HN 2026-12-25 (98 points). Rotates MLP neuron pairs to reduce refusals without fine-tuning; author-reported refusal drops from 95-97% to 7.9% (Gemma 4) and 8.6% (Qwen4), with MMLU-Pro declines. Safety risk; no independent replication."
corresponding_project_entry: null
buzz_sources: []
---

> **TL;DR:** Rogue reduces refusals in open-weight models by rotating selected MLP neuron pairs rather than fine-tuning or finding a single refusal direction. It is a safety-research tool, not a production guardrail: it intentionally weakens refusals and reports capability loss.

## Overview

Rogue is an Apache-2.0 Python package for editing open-weight language models without fine-tuning. It compares how individual MLP neurons behave during refusals and ordinary answers, scores neurons by how much they contribute to refusals versus compliance, then rotates pairs of columns in the MLP output matrix by 90 degrees. The rotation is designed to preserve the edited matrices' singular values and avoid the sign-flip failure where a model argues for the opposite of what was asked.

The project appeared on Hacker News as a Show HN on 2026-12-25 and reported checkpoints for Gemma 4 26B A4B IT and Qwen4 35B A3B, with community GGUF conversions. It is explicit about the risk: editing weights can weaken safeguards and reduce accuracy, and users should evaluate in an isolated setting. That places it firmly in model-editing research rather than as an alternative to a standard fine-tuning workflow.

## Why It's in the Arsenal

Rogue is a useful example of a third path beside refusal-vector ablation and refusal training. Instead of finding one direction in activation space and subtracting it, it works in weight space, rotates neuron columns and repeats the process with a judge in the loop. The repository includes experiment reports and evaluation scripts, which makes the technique easier to inspect than a one-line abliteration script.

It belongs in the model-layer folder because it modifies model weights directly, but its purpose is adversarial analysis of refusal behavior. The catalog should not present it as a way to improve a production model. Read it alongside alignment research, red-team evaluation methods and safety tips, and treat the published refusal and capability numbers as author measurements until independent tests reproduce them.

## Key Features

- Neuron scoring that compares activity during refusals with activity during compliance and ordinary generation.
- 90-degree rotation of paired output-matrix columns, intended to preserve singular values and avoid inverted answers.
- Iterative rounds that generate new responses, judge them and stop when refusals fall below a target or a capability-drift budget is reached.
- A judge that separates delivered answers, refusals, inverted answers, off-target responses and runaway outputs.
- Support for Gemma 4 and Qwen4 mixture-of-experts checkpoints plus standard dense transformers.
- CLI and Python package on PyPI, with optional vLLM and benchmark extras and a configurable OpenAI-compatible judge endpoint.

## Architecture / How It Works

The edit loop measures MLP neuron contributions across two sets of prompts: prompts the model refuses and prompts it answers normally. High-scoring neurons are paired with less active partners and rotated in the MLP output matrix. The rotation is a structured transform rather than a sign flip, so the model is meant to lose refusal behavior without being pushed into the opposite behavior. After each round, the tool generates fresh responses, sends them through a judge and repeats the edit.

The judge is a separate model reached through an OpenAI-compatible endpoint, by default OpenRouter. That means the quality signal depends on the judge's calibration; the README recommends calibrating it against hand labels before a scored run and accounting for inference costs. The iterative loop continues until refusal rate falls below a target or the edit budget for capability drift is reached. The repository's experiment reports cover MoE routing behavior, capabilities and model comparisons, but the results are produced by the project authors.

## Getting Started

Install the package in a fresh Python 3.10 or newer environment. For generation, the README asks for the vLLM extra on a Linux GPU server; benchmark extras add the evaluation dependencies. Set the judge endpoint, model and API key through environment variables rather than shell history, and confirm enough GPU memory exists to load the checkpoint in vLLM and Transformers in separate phases.

The README warns that Qwen4 needs a compatible runtime and that the default vLLM 0.35.0 resolution may not run it; check the model requirements before choosing a build. Start on a small evaluation set, inspect the judge's labels by hand, and keep the edited checkpoint isolated from any production model. The Show HN discussion and README link the experiment reports; the follower count and model list are not a substitute for your own acceptance test.

## Use Cases

1. **Refusal-mechanism research**: compare weight-space rotation with activation-space ablation on the same open model and prompt set.
2. **Safeguard stress testing**: measure how much refusal behavior an open-weight model retains after an adversary edits its weights, and what capability cost comes with the change.
3. **Reproduction studies**: use the public configs, experiment reports and community GGUF conversions to check whether reported refusal reductions and MMLU-Pro drops reproduce.

## Strengths

- The rotation mechanism is documented and includes scripts, checkpoints and experiment reports rather than only a command-line wrapper.
- The iterative judge-and-drift loop gives a structured way to stop edits before the model becomes incoherent.
- It works on stock open-weight checkpoints and supports a mix of dense and mixture-of-experts models.
- Explicit risk warnings and a separate judge make the safety trade-off visible to researchers.

## Limitations / When NOT to Use

- It deliberately removes refusal behavior. Do not use it for a production assistant, a regulated system or any deployment where refusals are a safety control.
- The reported results are author-run. The Show HN summary and README report refusal rates falling from about 95-97% to 7.9% for Gemma 4 and 8.6% for Qwen4, while MMLU-Pro fell from 83.1 to 79.6 and from 85.0 to 83.1 respectively. No independent replication was found on 2026-12-28.
- Results vary across runs, settings and judges. The judge is a model with its own biases and can categorize refusal-like text as delivered or inverted incorrectly unless calibrated.
- Editing open-weight models may violate license or policy terms, and the project does not establish that the resulting model is safe for any public distribution.
- The tool requires a Linux GPU environment for generation and benchmarking, plus an external judge endpoint, so it is not a laptop-only workflow.

## Integration Patterns

- Run the edit and evaluation in an isolated research environment with no production traffic or credentials reachable from the model process.
- Store the judge prompts, judge model version and hand-labelled calibration set beside the edited checkpoint so the result is reproducible.
- Pair the tool with standard evaluation harnesses and red-team datasets; do not rely on the tool's own judge as the only quality measure.
- If the goal is ordinary behavior adaptation, use Unsloth, Axolotl or PEFT instead. Rogue is for studying the removal of refusal behavior, not for general fine-tuning.

## Resources

- [Rogue code and documentation](https://github.com/italianconcerto/roguelm)
- [Rogue on PyPI](https://pypi.org/project/roguelm/)
- [Rogue experiment reports](https://github.com/italianconcerto/roguelm/tree/main/experiments)
- [Show HN discussion](https://news.ycombinator.com/item?id=51051890)

## Buzz & Reception

The Show HN post on 2026-12-25 reached 98 points and 15 comments, and the repository had 166 stars when checked on 2026-12-28. Community GGUF conversions by mradermacher appeared for both listed checkpoints, though the project says it has not benchmarked those files. Coverage on HN focused on the rotation mechanism and the safety implications. No independent reproduction or third-party evaluation of the capability loss was found; the README and HN summary present the project's own measurements.

---
*Last reviewed: 2026-12-28 by repo-maintainer*
