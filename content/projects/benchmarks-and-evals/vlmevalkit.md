---
id: vlmevalkit
name: VLMEvalKit
version_tracked: null
artifact_type: framework
category: evaluation
subcategory: evaluation
description: "Open-source evaluation toolkit for vision-language models with one-command benchmark runs and exact or LLM-extracted scoring"
github_url: "https://github.com/open-compass/VLMEvalKit"
license: Apache-2.0
primary_language: Python
org_or_maintainer: OpenCompass
tags: [evaluation, multimodal, vision, benchmark]
maturity: beta
cost_model: open-source
github_stars: 4527
github_stars_last_30d: 0
trending_score: 30
last_commit: "2026-12-28"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
phase: benchmark-and-eval
domain: [multimodal, vision, audio]
relation_to_stack: [build-on-top, study-and-reference]
health_signals: [actively-maintained, org-backed, community-driven]
ecosystem_role:
  - "A unified harness for large vision-language models that runs dozens of image, video, and audio benchmarks from one command and normalises generation-based scoring."
best_for:
  - "You need to compare several open or API vision-language models across many image, video, or audio benchmarks without wiring each dataset and scorer yourself."
  - "You want generation-based evaluation with exact matching or LLM-based answer extraction and a single prompt template across models."
  - "You want to run distributed evaluation on local vLLM or LMDeploy backends for large vision-language checkpoints."
avoid_if:
  - "You are evaluating text-only models; this toolkit targets multimodal models and benchmarks."
  - "You need a score that exactly reproduces a paper's protocol; the README warns that generation-based evaluation and a shared prompt template can differ from benchmark-specific methods such as PPL scoring."
  - "You depend on an OpenAI judge model that is being retired; the README notes several gpt-4o and gpt-4.1 judge IDs shut down on 2027-01-14, after which the default judge changes and scores may not be comparable."
upstream_dependencies: [lmdeploy, vllm]
downstream_consumers: []
alternatives: [lmms-eval, evalscope]
integrates_with: [lmdeploy, vllm]
corresponding_tool_entry: null
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against open-compass/VLMEvalKit README, Quickstart, license and metadata (4,528 stars; push 2026-12-25). Tool paper: ACM MM 2024 https://dl.acm.org/doi/10.1145/3664647.3685520 Independent: NeurIPS 2026 workshop audit paper https://arxiv.org/abs/2610.13548 builds an audit layer on VLMEvalKit. No benchmark run."
added_date: "2026-12-26"
last_reviewed: "2026-12-26"
added_by: repo-maintainer
reviewed_by: ai-assisted
buzz_sources: []
featured: false
status: active
---

## Overview

VLMEvalKit is an open-source evaluation toolkit for large vision-language models. It lets a user run many image, video, and audio benchmarks through one script, handling dataset download, prompt formatting, model inference, answer extraction, and metric calculation. The package uses generation-based evaluation for every model, with exact matching or LLM-based answer extraction, and supports access to open checkpoints and commercial APIs through one configuration.

## Why it's in the Arsenal

Vision-language evaluation is fragmented: each benchmark has its own repository, prompt format, and scorer. VLMEvalKit reduces that glue work to a model configuration and a benchmark list. It is the multimodal counterpart to LMSYS-style text harnesses and a direct alternative to lmms-eval. Its README also exposes an important comparability caveat: using one generation prompt across models makes runs uniform, but scores can differ from original papers that used benchmark-specific prompts or PPL-based scoring. That makes it a useful tool for relative comparisons inside one protocol, not a universal leaderboard oracle.

## Architecture

Each supported model is wrapped behind a `generate_inner()` interface, so adding a model requires implementing one function while the framework owns downloading, preprocessing, inference, and scoring. Evaluation is generation-based for every benchmark; for multiple-choice tasks the toolkit can apply exact matching or route ambiguous answers to an LLM extractor. Recent releases added audio evaluation and video benchmarks, and distributed inference can run across multiple nodes using LMDeploy or vLLM by setting `use_lmdeploy` or `use_vllm` in a custom model configuration. The repository also publishes an OpenVLM leaderboard and result files, and ships a config system plus `run.py --help` for custom evaluation settings.

## Ecosystem Position

VLMEvalKit overlaps with [lmms-eval](./lmms-eval.md), another multimodal evaluation harness with a model-and-benchmark adapter model, and with [EvalScope](../../tools/evaluation-and-observability/evalscope.md), which also covers multimodal and agent evaluation. Its association with the OpenCompass project and OpenVLM leaderboard is the main differentiator. Compared with [Inspect Evals](./inspect-evals.md), which focuses on Inspect AI tasks across safety, coding, and reasoning, VLMEvalKit is specialised for vision, video, and audio-language benchmarks. It complements [vLLM](../inference-engines/vllm.md) and [LMDeploy](../inference-engines/lmdeploy.md), which can serve as inference backends for distributed runs.

## Getting Started

The QuickStart guide clones the repository and installs the package in editable mode. A single command then runs inference and evaluation for selected data and model names:

```bash
git clone https://github.com/open-compass/VLMEvalKit.git
cd VLMEvalKit
pip install -e .
python run.py --data MMBench_DEV_EN MME SEEDBench_IMG --model idefics_80b_instruct --verbose
```

Use `--mode infer` to generate predictions without scoring, or `torchrun` examples in the QuickStart for multi-GPU inference. Check the model and benchmark feature tables for current names and supported modalities.

## Key Use Cases

1. **Benchmarking a new vision-language model**: implement or copy a model configuration, then run it across a suite of image and video benchmarks with one scorer.
2. **Comparing open and API models**: evaluate local checkpoints and commercial endpoints under the same prompt template and benchmark set.
3. **CI regression on a fixed multimodal suite**: run a small benchmark subset after model or prompt changes and compare extracted accuracy.
4. **Audio and video evaluation**: use the newer audio modality path and video benchmarks for models that accept more than static images.

## Strengths

- One interface covers many vision, video, and audio benchmarks and both open models and API models.
- Handles dataset preparation, inference, answer extraction, and metrics so a model implementer only writes `generate_inner()`.
- Supports distributed inference with LMDeploy and vLLM for large checkpoints.
- Backed by OpenCompass, an active contributor community, and published OpenVLM leaderboard results.

## Limitations

- Generation-based evaluation with a shared prompt can disagree with paper-specific protocols; the README explicitly notes that some benchmarks use PPL-based evaluation or model-specific templates.
- LLM-based answer extraction depends on external judge models and adds cost and version drift; the README's judge-retirement notice shows that default judge changes can alter score comparability.
- Benchmark coverage and default settings evolve quickly, so a score is comparable only when benchmark version, prompt settings, and judge configuration are recorded.
- Installing every model dependency is heavy; optional accelerators such as FlashAttention require manual installation and hardware support.
- Lead-reported results are not independently audited by this entry.

## Relation to the Arsenal

VLMEvalKit is the multimodal evaluation harness beside [lmms-eval](./lmms-eval.md) and [EvalScope](../../tools/evaluation-and-observability/evalscope.md). Pair it with [vLLM](../inference-engines/vllm.md) or [LMDeploy](../inference-engines/lmdeploy.md) for serving open models. For text and agent evaluations, compare [Harbor](./harbor.md) or [Inspect Evals](./inspect-evals.md).

## Resources

- [GitHub repository](https://github.com/open-compass/VLMEvalKit)
- [VLMEvalKit QuickStart](https://github.com/open-compass/VLMEvalKit/blob/main/docs/en/Quickstart.md)
- [OpenVLM leaderboard](https://huggingface.co/spaces/opencompass/open_vlm_leaderboard)
- [VLMEvalKit technical report](https://arxiv.org/abs/2407.11691)

---
*Last reviewed: 2026-12-26 by @repo-maintainer; source documents fetched 2026-12-26.*
