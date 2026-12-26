---
id: pope
title: "POPE"
entry_type: benchmark
category: multimodal
modality: [text, vision]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Object hallucination in large vision-language models through polling-based yes/no questions about whether an object is present in an image."
metrics:
  - name: "F1"
    direction: higher
    notes: "Harmonic mean of precision and recall on object-presence answers"
  - name: "accuracy"
    direction: higher
    notes: "Overall yes/no correctness across the polling questions"
  - name: "precision and recall"
    direction: higher
    notes: "Reported separately to expose yes-bias and missed objects"
protocol:
  dataset: "POPE polling questions built from COCO object annotations, with random, popular, and adversarial negative sampling"
  dataset_url: "https://github.com/RUCAIBox/POPE"
  evaluation_setup: "Ask yes/no questions about object presence for each image, then compute accuracy, precision, recall, and F1 against ground truth. Evaluate the random, popular, and adversarial splits separately."
  version: "EMNLP 2023 release; POPE v2 is included in the repository"
leaderboards:
  - name: "POPE paper results tables"
    url: "https://arxiv.org/abs/2305.10355"
    last_checked: '2026-12-25'
known_issues:
  - "It tests object-present hallucinations only; other hallucination types such as attributes, relations, or OCR are not covered"
  - "Yes/no questions are sensitive to answer bias; accuracy alone can hide a model that always answers yes"
  - "The benchmark derives from COCO annotations and inherits their object coverage and labelling limits"
  - "Prompt phrasing and image resolution can change scores, and there is no continuously updated central leaderboard"
recommended_usage:
  - "Use POPE as a quick hallucination probe on object presence, reporting F1 and precision/recall alongside accuracy"
  - "Test random, popular, and adversarial splits separately to expose bias in negative sampling"
  - "Pair it with HallusionBench for visual illusions and a broader hallucination benchmark for relational or document claims"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [hallusionbench, blink, mmmu-pro]
enrichment_status: reviewed
enrichment_notes: "Verified against the RUCAIBox/POPE repository and arXiv:2305.10355 on 2026-12-25. No hands-on run; splits and metrics come from the paper and repository.\n\nPromoted draft→reviewed on 2026-12-25 by scripts/promote-drafts.js (review record complete, third-party signal present, coupling rules passed). Batch report: docs/reports/draft-promotion-2026-12-25.md"
tags: [evaluation, multimodal, vision, benchmark]
---

## Overview

POPE is a polling-based evaluation of object hallucination in vision-language models. It asks whether a named object is present in an image and compares the yes/no answer with ground truth built from COCO annotations.

The benchmark has three negative-sampling splits: random, popular, and adversarial. Those splits reveal different biases, such as saying yes too often or being fooled by commonly co-occurring objects.

## What it Measures (and what it doesn’t)

Measures object-presence hallucination through accuracy, precision, recall, and F1.

Does not measure hallucinated attributes, relationships, counts, or text in images. It also does not measure open-ended generation quality, because the task is constrained to yes/no answers.

## Dataset & Protocol

- **Dataset:** polling questions built from COCO images with positive objects and sampled negative objects in random, popular, and adversarial settings.
- **Dataset URL:** https://github.com/RUCAIBox/POPE
- **Evaluation setup:** prompt the model with each yes/no object question, collect the answer, and compare with the label. Report accuracy, precision, recall, and F1 for each split.
- **Version:** EMNLP 2023 release; POPE v2 files are also available in the repository.

## Metrics

- **F1:** combined precision and recall on object presence.
- **accuracy:** overall yes/no correctness.
- **precision and recall:** separate rates to show yes-bias and missed-object behaviour.

## How to Run

Download the prompts and annotations from the POPE repository and run the evaluation script with the model's API or local inference wrapper.

```bash
git clone https://github.com/RUCAIBox/POPE
cd POPE
python main.py --model your_model --data COCO --split random
# See the repository README for popular/adversarial splits and evaluation flags.
```

## Known Issues, Leakage & Gaming Risks

- Some models can learn to avoid "yes" answers or guess from object priors instead of looking at the image.
- COCO labels are not perfect, and the set is limited to common object categories.
- Prompt format and decoding settings affect yes/no answers; report them.
- The original paper tables are static; later model comparisons may use different prompts or splits.

## How to Interpret Scores

Read F1 with precision and recall. A high accuracy with low recall can come from answering "no" to nearly everything; a low precision suggests over-claiming objects. Compare the random, popular, and adversarial splits, and treat differences driven only by prompt wording as protocol noise.

## Recommended Usage

Use POPE as a fast screening test for object hallucination in vision-language models. Pair it with HallusionBench for visual illusion and BLINK for perception skill. For RAG or document hallucination, use a text-grounded hallucination corpus instead.

## Related Benchmarks

- [HallusionBench](../multimodal/hallusionbench.md) — language hallucination and visual illusion diagnostics
- [BLINK](../multimodal/blink.md) — visual perception tasks
- [MMMU-Pro](../multimodal/mmmu-pro.md) — robust multimodal reasoning

## Relation to the Arsenal

POPE is the object-hallucination probe in the catalog. It complements multimodal projects, evaluation tips, and guidance on measuring precision and recall separately.

## Resources

- [GitHub repository](https://github.com/RUCAIBox/POPE)
- [Paper](https://arxiv.org/abs/2305.10355)
