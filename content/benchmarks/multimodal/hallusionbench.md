---
id: hallusionbench
title: "HallusionBench"
entry_type: benchmark
category: multimodal
modality: [text, vision]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Entangled language hallucination and visual illusion in vision-language models, using paired control questions and edited images to test whether models really follow visual evidence."
metrics:
  - name: "question-pair accuracy"
    direction: higher
    notes: "Accuracy on paired questions designed to expose inconsistent reasoning"
  - name: "VD and VS accuracy"
    direction: higher
    notes: "Separate scores for visually dependent and visually supplement questions, each in easy and hard settings"
protocol:
  dataset: "HallusionBench: 346 curated images and 1,129 questions with paired controls across visual-dependent and visual-supplement categories"
  dataset_url: "https://github.com/tianyi-lab/HallusionBench"
  evaluation_setup: "Ask each question with its image and any control variant, then score answers against the reference. Report question-pair accuracy and the easy/hard breakdowns for visually dependent and visually supplement questions."
  version: "CVPR 2024 release"
leaderboards:
  - name: "HallusionBench leaderboard"
    url: "https://tianyi-lab.github.io/HallusionBench"
    last_checked: '2026-12-25'
known_issues:
  - "The image set is small (346 images) and uses edited or collected images; results are sensitive to the specific examples"
  - "Questions are binary or short-answer and can be affected by prompt wording and answer priors"
  - "The benchmark targets illusion and hallucination diagnostics, not broad multimodal capability"
  - "Public images and questions may appear in training data; updated models may benefit from exposure"
recommended_usage:
  - "Use HallusionBench to test whether a model answers from visual evidence or from language priors when the two conflict"
  - "Report the paired accuracy and the VD/VS easy/hard breakdowns, not just a single overall score"
  - "Inspect control-pair failures; inconsistent answers across paired questions are the main diagnostic signal"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [pope, blink, mmmu-pro, mmbench]
enrichment_status: reviewed
enrichment_notes: "Verified against the HallusionBench project page and leaderboard, the GitHub repository, and the CVPR 2024 paper on 2026-12-25. No hands-on run; counts come from the CVPR paper.\n\nPromoted draft→reviewed on 2026-12-25 by scripts/promote-drafts.js (review record complete, third-party signal present, coupling rules passed). Batch report: docs/reports/draft-promotion-2026-12-25.md"
tags: [evaluation, multimodal, benchmark]
---

## Overview

HallusionBench is a diagnostic suite for tangled language hallucination and visual illusion in vision-language models. It pairs carefully edited or selected images with questions and control questions so that a model's answer reveals whether it follows the image or a language prior.

The benchmark has 346 images and 1,129 questions. Its structure separates visually dependent questions from visually supplement questions and includes easy and hard variants, letting analysts inspect consistency rather than only aggregate accuracy.

## What it Measures (and what it doesn’t)

Measures visual evidence use, resistance to misleading language priors, and consistency across paired questions about the same visual content.

Does not measure general OCR, document reasoning, or open-ended caption quality. It also does not replace a perception benchmark; it is specifically designed around failure modes where language and vision conflict.

## Dataset & Protocol

- **Dataset:** 346 images and 1,129 questions with paired controls, split by visual dependent/supplement and easy/hard categories.
- **Dataset URL:** https://github.com/tianyi-lab/HallusionBench
- **Evaluation setup:** run the model on each question and its image, score answers, and compute question-pair accuracy plus category breakdowns. Use the official scripts for prompt templates and scoring.
- **Version:** CVPR 2024 release.

## Metrics

- **question-pair accuracy:** consistency and correctness on paired questions.
- **VD accuracy:** visually dependent questions, where the answer requires the image.
- **VS accuracy:** visually supplement questions, where the image adds context.

## How to Run

Clone the HallusionBench repository, download the images according to its instructions, and run the evaluation scripts with an API or local multimodal model.

```bash
git clone https://github.com/tianyi-lab/HallusionBench
cd HallusionBench
# Follow the README to download data and run evaluation with your model adapter.
```

## Known Issues, Leakage & Gaming Risks

- Edited images and answer pairs are public; contamination is possible.
- Small image count means a few examples can have large effects.
- Binary questions can be gamed by always answering in the prior direction unless paired controls are scored.
- Different model adapters may use different image preprocessing and chat templates, changing results.

## How to Interpret Scores

Focus on consistency across paired controls and on the gap between easy and hard images. A model that does well on text-heavy or unedited images but fails on edited controls is likely relying on language priors. Report the category breakdown rather than only the headline accuracy.

## Recommended Usage

Use HallusionBench alongside POPE and BLINK to diagnose visual hallucination and illusion failures. It is especially useful before deploying vision-language models for inspection, accessibility, or evidence-reading tasks where visual evidence must override wording.

## Related Benchmarks

- [POPE](../multimodal/pope.md) — object hallucination probing
- [BLINK](../multimodal/blink.md) — visual perception tasks
- [MMMU-Pro](../multimodal/mmmu-pro.md) — robust multimodal reasoning
- [MMBench](../multimodal/mmbench.md) — broad multimodal evaluation

## Relation to the Arsenal

HallusionBench is the visual-illusion and language-hallucination diagnostic in the catalog. It complements multimodal projects, evaluation tips, and guidance on adversarial image testing.

## Resources

- [HallusionBench project page and leaderboard](https://tianyi-lab.github.io/HallusionBench)
- [GitHub repository](https://github.com/tianyi-lab/HallusionBench)
- [Paper (CVPR 2024)](https://openaccess.thecvf.com/content/CVPR2024/papers/Guan_HallusionBench_An_Advanced_Diagnostic_Suite_for_Entangled_Language_Hallucination_and_CVPR_2024_paper.pdf)
