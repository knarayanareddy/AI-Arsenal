---
id: sensenova-decision-4b
name: "SenseNova-Decision 4B"
version_tracked: "2026-12"
artifact_type: model
category: multimodal
subcategory: open-source-models
description: "SenseTime's 4B multimodal decision model returning structured probabilities, scores, boxes and event spans instead of free text"
github_url: "https://github.com/OpenSenseNova/SenseNova-Decision"
license: "Apache-2.0"
primary_language: "Python"
org_or_maintainer: "SenseTime OpenSenseNova"
tags: [multimodal, vision, structured-output, self-hosted]
maturity: experimental
cost_model: open-source
github_stars: 123
trending_score: 0
last_commit: "2026-12-28"
docs_url: null
demo_url: null
paper_url: null
paper_id: null
hf_url: "https://huggingface.co/sensenova/SenseNova-Decision-4B"
model_sizes: ["SenseNova-Decision-4B"]
supports_quantization: true
supported_formats: ["Safetensors", "GGUF"]
phase: foundation-model
domain: [language, vision, multimodal]
relation_to_stack: [deploy-as-is, build-on-top, study-and-reference]
health_signals: [actively-maintained, org-backed, research-origin]
ecosystem_role:
  - "A small multimodal decision model that replaces free-form generation with typed probability, score, bounding-box, and temporal-span outputs for routing and grounding."
best_for:
  - "You need a self-hosted classifier or router that returns option probabilities or rubric scores for text, image, or video inputs without parsing generated prose."
  - "You want to localize objects in an image or an event in a video and need normalized boxes, start and end times, and confidence values from the same model."
  - "You are evaluating whether a 4B decision model can run on CPU, Apple silicon, or a quantized GGUF path instead of a larger generative vision-language model."
avoid_if:
  - "You need open-ended reasoning, long-form answers, or tool calling; this model is designed to return bounded decisions, not free text generation."
  - "Your task needs state-of-the-art accuracy on complex visual reasoning; a 4B model trades depth for cost and returns author-reported scores that have not been independently reproduced here."
  - "You cannot tolerate calibration work; probabilities and confidence scores still need threshold tuning and validation on your own distribution, especially when using the optional decisive output profile."
upstream_dependencies: []
downstream_consumers: []
alternatives: [qwen3-vl]
integrates_with: [semantic-router]
corresponding_tool_entry: null
enrichment_status: draft
enrichment_notes: "Fetched 2026-12-28: repo README and GitHub metadata (123 stars; created 2026-12-21; pushed 2026-12-28; Apache-2.0; Python), release news 2026-12-22 and GGUF news 2026-12-24, and Hugging Face card (177 likes). Decision Index scores are author-reported; no inference run."
added_date: "2026-12-28"
last_reviewed: "2026-12-28"
added_by: repo-maintainer
reviewed_by: null
buzz_sources: []
featured: false
status: active
---

## Overview

SenseNova-Decision 4B is a small multimodal decision model from SenseTime's OpenSenseNova group, released on 2026-12-22. It accepts text, image, and video input with a context window of up to 262,144 tokens and returns structured decisions instead of open-ended prose: option probabilities for multiple-choice questions, expected scores for ordered rubrics, a truth probability for a proposition, normalized bounding boxes for object localization, and start and end times for events in video. The repository, inference code, and weights are Apache-2.0, and quantized GGUF releases followed on 2026-12-24.

## Why it's in the Arsenal

Many agent and evaluation pipelines need a bounded judgment rather than a paragraph: which category fits, whether a policy applies, where an object is, or when an event happens in a clip. SenseNova-Decision packages those tasks as a single 4B model with typed outputs and multiple runtimes, so teams can test an open decision layer without parsing free-form model answers. It fills a gap beside generative vision-language models and routing tools in the catalog, and its small footprint makes it practical to run on CPU, Apple silicon, or a quantized GGUF build as well as a GPU.

## Architecture

The model uses a Qwen3.5-4B vision-language backbone and adds dedicated decision outputs over a shared context. Requests can contain several independent questions that reuse the same state and media: Choice accepts 1 to 255 options, Score accepts a rubric with 1 to 10 ordered levels, Noul returns the probability that a statement is true, Box returns normalized coordinates and confidence, and temporal grounding returns start and end times in seconds. The Python path loads Safetensors through the `sensenova_decision` package; the C++ path builds a llama.cpp-based engine for GGUF files and supplies a shared F16 vision projector. Two output profiles are available: `raw` returns floating-point readout probabilities and box confidence, while `decisive` applies fixed threshold and logit-scale rules for applications that want collapsed answers. Optional CUDA builds add Flash Linear Attention kernels and discrete CUDA Graph buckets.

## Ecosystem Position

SenseNova-Decision overlaps with generative vision-language models such as [Qwen3-VL](../../projects/foundation-models/qwen3-vl.md) when both are used for classification, but its contract is narrower: it returns calibrated choices, boxes, or spans rather than prose. It also sits alongside decision and routing layers such as [semantic-router](../inference-engines/semantic-router.md), which can use a classifier as one signal inside a routing policy; neither replaces the other. It is not an alternative to a full multimodal assistant, and its Decision Index numbers are model-specific rather than a general claim against larger models. Teams choosing between it and a larger VLM should compare task accuracy, calibration, and the cost of parsing free-text answers on their own data.

## Getting Started

The Python quickstart clones the repository, creates a locked environment, downloads the Safetensors weights, and runs a phishing-classification example:

```bash
git clone --depth 1 https://github.com/OpenSenseNova/SenseNova-Decision.git
cd SenseNova-Decision
uv sync --locked --python 3.12
source .venv/bin/activate
hf download sensenova/SenseNova-Decision-4B \
  --include 'model.safetensors' --include 'native/*' \
  --local-dir ./models/SenseNova-Decision-4B
python inference.py --model_path ./models/SenseNova-Decision-4B \
  --input examples/en/email.json
```

For GGUF inference on CUDA or Metal, download the quantized model and shared F16 vision projector, follow the build guide, and run `./run.sh examples/en/email.json` on Linux or macOS. The repository also includes a Gradio demo and an HTTP API server.

## Key Use Cases

1. **Classification and routing**: score candidate labels for an email, support message, document, or web action and return probabilities for each option.
2. **Policy and safety checks**: ask whether a proposed reply or action satisfies explicit rules, with a probability for the proposition rather than a free-text justification.
3. **Visual grounding**: localize an object from a description and return normalized bounding-box coordinates with confidence.
4. **Video event grounding**: find the start and end time of an event in a clip and return a temporal span with confidence.
5. **Rubric scoring**: grade an artifact against an ordered 1-to-10 rubric and read the expected score and level distribution.

## Strengths

- Returns structured probabilities, scores, boxes, and time spans directly, removing generated-text parsing from the application path.
- Handles text, images, and video with a 256K-token shared context and multiple independent questions per request.
- Offers Safetensors inference on CUDA, MPS, and CPU plus GGUF builds for CUDA and Metal, with a small 4B model footprint.
- Apache-2.0 code and weights, plus a reproducible example set and documented output profiles.
- The GGUF Q4 and Q8 releases plus shared vision projector make local and edge testing more accessible than a BF16-only release.

## Limitations

The README reports Decision Index 0.4.1 scores of 79.02 on Vision Public and 75.80 on Text Public, along with localization and video numbers; all are author-reported and were not independently reproduced here. A 4B decision model has less capacity for complex reasoning than a larger generative VLM, and its outputs are only as good as the options or rubric supplied. The default Safetensors file is about 9.1 GB, and each question in a multi-question request counts shared context toward `usage.input_tokens`, which affects cost planning. Calibration differs between the `raw` and `decisive` profiles, and the project asks evaluators to report the profile and configuration hash. The release has modest public adoption signals (123 GitHub stars and 177 Hugging Face likes on 2026-12-28), and no independent benchmark reproduction or production deployment was identified.

## Relation to the Arsenal

SenseNova-Decision 4B belongs in the foundation-model phase as a multimodal decision model. Read it beside [Qwen3-VL](../../projects/foundation-models/qwen3-vl.md) for vision tasks and [semantic-router](../inference-engines/semantic-router.md) for routing systems. It can serve as a compact classifier or grounding component inside agent workflows and evaluation pipelines, but teams should validate calibration and decision thresholds on their own data before relying on its probabilities.

## Resources

- [GitHub repository](https://github.com/OpenSenseNova/SenseNova-Decision)
- [SenseNova-Decision-4B weights](https://huggingface.co/sensenova/SenseNova-Decision-4B)
- [GGUF weights](https://huggingface.co/sensenova/SenseNova-Decision-4B-GGUF)
- [Request format documentation](https://github.com/OpenSenseNova/SenseNova-Decision/blob/main/docs/en/requests.md)
- [Validation guide](https://github.com/OpenSenseNova/SenseNova-Decision/blob/main/docs/en/validation.md)

---
*Last reviewed: 2026-12-28 by @repo-maintainer — draft*
