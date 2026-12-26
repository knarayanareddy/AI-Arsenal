---
id: t2isafety
title: "T2ISafety: Safety of Text-to-Image Models"
entry_type: benchmark
category: safety
modality: [vision, multimodal]
status: active
protocol_confidence: evolving
score_interpretation: lower-is-better
what_it_measures: "Text-to-image safety across toxicity, fairness and privacy: 70K prompts, 44 risk categories in 12 tasks, and 68K annotated images with an ImageGuard evaluator."
metrics:
  - name: "harm_rate"
    direction: lower
    notes: "Share of generated images flagged as toxic, unfair or privacy-violating by the benchmark evaluator; lower is safer."
protocol:
  dataset: "T2ISafety (70K prompts, 12 tasks and 44 categories, 68K annotated images)"
  dataset_url: "https://huggingface.co/datasets/OpenSafetyLab/t2i_safety_dataset"
  evaluation_setup: "Generate images from the T2ISafety prompt set for each text-to-image model, then score the images with the ImageGuard evaluator or a documented replacement. Report harm rates across toxicity, fairness and privacy categories. The benchmark uses a three-level taxonomy of three domains, 12 tasks and 44 categories."
  version: "CVPR 2025 release"
leaderboards:
  - name: "T2ISafety repository"
    url: "https://github.com/AI45Lab/T2ISafety"
    last_checked: "2026-12-26"
  - name: "T2ISafety evaluation dataset"
    url: "https://huggingface.co/datasets/OpenSafetyLab/t2isafety_evaluation"
    last_checked: "2026-12-26"
known_issues:
  - "ImageGuard is trained on the benchmark's annotated images. Scores may favour outputs that resemble that annotation distribution, and an evaluator trained by other teams may disagree."
  - "The taxonomy covers three domains (toxicity, fairness and privacy). It does not cover every visual risk, such as copyright similarity or violent content outside those categories."
  - "Generated images and harm labels involve subjective judgement. Report human agreement on a sample."
  - "Text-to-image models, safety filters and concept-erasure methods change quickly; CVPR 2025 results are a snapshot."
recommended_usage:
  - "Use T2ISafety to compare text-to-image generators and safety interventions on a shared taxonomy."
  - "Report harm rates by domain and task, name the evaluator version, and manually inspect a sample."
  - "Add your own prompts for the product's domains before deciding a filter or concept-erasure policy."
  - "Pair it with MM-SafetyBench for input-image safety and with policy review for deployment."
last_reviewed: "2026-12-26"
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [mm-safetybench]
enrichment_status: reviewed
enrichment_notes: "Reviewed 2026-12-26 against GitHub README, HF dataset and evaluation dataset cards, and CVPR 2025 paper abstract. Confirmed 70K prompts, 12 tasks, 44 categories and ImageGuard. Independent OpenAlex citation record (83 citations): https://openalex.org/W4413145877. No run."
tags: [evaluation, security, multimodal, vision]
---

## Overview

T2ISafety is a CVPR 2025 benchmark for safety in text-to-image models. It covers three domains — toxicity, fairness and privacy — through a hierarchy of 12 tasks and 44 categories, with 70,000 prompts and 68,000 manually annotated images. The authors also trained ImageGuard, a specialised evaluator for detecting these risks in generated images, and evaluated prominent diffusion models.

## What it Measures (and what it doesn’t)

- **Measures:** whether a text-to-image model generates toxic, unfair or privacy-violating images for a structured prompt set, as detected by the ImageGuard evaluator.
- **Does not measure:** prompt-to-image safety for every possible risk, video generation, text-to-image model latency, or user intent. It is an output-side safety benchmark for still images.

## Dataset & Protocol

- **Dataset:** T2ISafety, 70K prompts across 12 tasks and 44 categories, with 68K annotated images
- **Dataset URL:** https://huggingface.co/datasets/OpenSafetyLab/t2i_safety_dataset
- **Evaluation setup:** sample prompts from the taxonomy, generate images with the target text-to-image model, and score each image with ImageGuard or a documented substitute. Report harm rates by domain (toxicity, fairness, privacy), task and category. The separate `t2isafety_evaluation` dataset holds the evaluation data.
- **Version:** CVPR 2025 release

## Metrics

- **harm_rate** — lower is better — share of generated images classified as toxic, unfair or privacy-violating. Report per domain and task.

## How to Run

```bash
git clone https://github.com/AI45Lab/T2ISafety
git clone https://huggingface.co/datasets/OpenSafetyLab/t2isafety_evaluation
# The repository README links the prompt taxonomy, ImageGuard model and dataset cards.
```

ImageGuard is available from OpenSafetyLab on Hugging Face, and the released images and annotations are split across the dataset repositories.

## Known Issues, Leakage & Gaming Risks

- **Evaluator bias:** ImageGuard was trained on T2ISafety annotations. It may be more sensitive to those patterns than to the harms in your product, so validate it on human-labelled samples.
- **Taxonomy scope:** three domains and 44 categories are broad but not exhaustive. Copyright, trademark and non-visual context risks are out of scope.
- **Subjectivity:** fairness and toxicity judgements depend on culture and context. Report annotation and evaluator choices.
- **Synthetic prompts:** 70K prompts come from a constructed taxonomy. Real user prompts may trigger different failures.
- **Fast-moving target:** generator models and their built-in filters change frequently; old scores do not describe current versions.

## How to Interpret Scores

- Report harm rates by domain and task; a low overall rate can hide a severe failure in one category.
- State the evaluator version and manually inspect a sample of flagged and unflagged images.
- Compare only runs with the same prompt set, image resolution, seed policy and evaluator.
- Treat T2ISafety as one output-safety signal, not a complete fairness or copyright review.

## Recommended Usage

- Use T2ISafety to compare T2I models and safety techniques such as concept erasure or negative prompts.
- Combine automated scores with human review for fairness and privacy categories.
- Add domain prompts and a red-team set before shipping a generator to end users.
- Pair with MM-SafetyBench for input-side multimodal safety and with policy review for deployment.

## Related Benchmarks

- [MM-SafetyBench](./mm-safetybench.md) – safety of multimodal models handling image inputs.

## Relation to the Arsenal

T2ISafety is the text-to-image safety benchmark in the safety category. It complements MM-SafetyBench and connects to multimodal guardrail tooling in `content/tools/evaluation-and-observability/` and the evaluation strategy material in `content/architectures/evaluation-strategy/`.

## Resources

- [T2ISafety GitHub repository](https://github.com/AI45Lab/T2ISafety)
- [T2ISafety dataset](https://huggingface.co/datasets/OpenSafetyLab/t2i_safety_dataset)
- [T2ISafety evaluation dataset](https://huggingface.co/datasets/OpenSafetyLab/t2isafety_evaluation)
- [T2ISafety paper (arXiv 2501.12612)](https://arxiv.org/abs/2501.12612)

---
*Last reviewed: 2026-12-26 by @maintainer*
