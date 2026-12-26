---
id: mmmu-pro
title: "MMMU-Pro"
entry_type: benchmark
category: multimodal
modality: [text, vision]
status: active
protocol_confidence: well-specified
score_interpretation: higher-is-better
what_it_measures: "Robust multimodal understanding and reasoning derived from MMMU, after filtering text-only-solvable questions, expanding answer options, and adding a vision-only input setting."
metrics:
  - name: "standard accuracy"
    direction: higher
    notes: "Accuracy on the 10-option standard setting"
  - name: "vision-only accuracy"
    direction: higher
    notes: "Accuracy when the question text is embedded in the image and the model must read and reason visually"
protocol:
  dataset: "MMMU-Pro: a filtered and augmented version of MMMU with standard 10-option questions and a vision-only setting"
  dataset_url: "https://huggingface.co/datasets/MMMU/MMMU_Pro"
  evaluation_setup: "Run each question in the standard 10-option format and in the vision-only format, then compare the selected option with the ground truth. Report the two settings separately."
  version: "MMMU-Pro release (ACL 2025); MMMU continues to exist as a separate benchmark"
leaderboards:
  - name: "MMMU-Pro leaderboard"
    url: "https://mmmu-benchmark.github.io/#leaderboard"
    last_checked: '2026-12-25'
known_issues:
  - "Standard and vision-only settings are distinct protocols; mixing them produces misleading comparisons"
  - "The benchmark is derived from MMMU and inherits its discipline and question-format limits"
  - "Multiple-choice format can be partially solved by option elimination and language priors"
  - "Static questions and public answers create contamination risk as models train on benchmark data"
recommended_usage:
  - "Use MMMU-Pro to test whether a multimodal model can solve visually grounded questions without relying on text-only shortcuts"
  - "Report standard and vision-only scores separately, along with the exact leaderboard setting and prompt format"
  - "Pair with a perception-focused benchmark such as BLINK or HallusionBench when diagnosing visual failures"
last_reviewed: '2026-12-25'
reference_paper: null
benchmark_suite_project: null
harness_tools: []
related_benchmarks: [mmmu, mmstar, blink, mathvista]
enrichment_status: reviewed
enrichment_notes: "Verified against the MMMU-Pro page and leaderboard, the MMMU/MMMU_Pro Hugging Face dataset, and arXiv:2409.02813 / ACL 2025 anthology on 2026-12-25. No hands-on run; the three-step construction and settings come from the paper."
tags: [evaluation, multimodal, vision, reasoning, benchmark]
---

## Overview

MMMU-Pro is a harder version of MMMU built to resist shortcuts. The authors filtered questions that text-only models could answer, expanded the candidate options, and added a vision-only setting where the question itself is embedded in the image.

The paper reported substantially lower performance than on MMMU, including models scoring in the high teens to twenties under the new settings. MMMU-Pro therefore measures multimodal reasoning more strictly than the original benchmark, although both remain multiple-choice and static.

## What it Measures (and what it doesn’t)

Measures multimodal understanding, visual reading, and discipline-level reasoning under both standard and vision-only formats.

Does not measure open-ended image description, visual grounding coordinates, or interactive visual agents. It also does not remove the influence of language priors, option design, or training-data exposure to the source questions.

## Dataset & Protocol

- **Dataset:** MMMU-Pro questions in a standard 10-option setting and a vision-only setting where the prompt is rendered into the image.
- **Dataset URL:** https://huggingface.co/datasets/MMMU/MMMU_Pro
- **Evaluation setup:** evaluate each setting separately with the official prompt, extract the selected option, and compare with the ground truth. Report accuracy for both settings.
- **Version:** ACL 2025 release.

## Metrics

- **standard accuracy:** score on the 10-option question setting.
- **vision-only accuracy:** score when the question must be read from the image.

## How to Run

Load MMMU-Pro from Hugging Face and use the MMMU evaluation harness or the MMMU-Pro leaderboard submission flow. Keep the two settings distinct in your logs.

```python
from datasets import load_dataset
ds = load_dataset("MMMU/MMMU_Pro")
# Evaluate the standard and vision-only configs separately with the official parser.
```

## Known Issues, Leakage & Gaming Risks

- The standard setting still gives the question as text; models can use textual shortcuts, which is why vision-only exists.
- Vision-only inputs depend on image resolution, OCR quality, and how the question is rendered.
- Multiple-choice answers can be memorized from public MMMU-derived data.
- The benchmark covers fixed disciplines and question styles, not every real-world multimodal task.

## How to Interpret Scores

Read standard and vision-only scores as a pair. A large gap suggests the model relies on text and struggles to read visual prompts. Compare only runs with the same setting, prompt, and answer parser. Treat small differences as noise unless the leaderboard adds confidence intervals or more settings.

## Recommended Usage

Use MMMU-Pro as a robust multimodal reasoning check before choosing a vision-language model. Pair it with BLINK for perception, HallusionBench for visual illusion and language hallucination, and ScreenSpot-Pro for GUI grounding. For document tasks, add a document-specific benchmark.

## Related Benchmarks

- [MMMU](../multimodal/mmmu.md) — original multi-discipline multimodal understanding benchmark
- [MMStar](../multimodal/mmstar.md) — multimodal evaluation suite
- [BLINK](../multimodal/blink.md) — visual perception tasks
- [MathVista](../multimodal/mathvista.md) — visual mathematical reasoning

## Relation to the Arsenal

MMMU-Pro is the robust multimodal reasoning benchmark in the catalog. It complements multimodal model projects, vision-language tips, and evaluation guidance on shortcut-resistant prompts.

## Resources

- [MMMU-Pro homepage and leaderboard](https://mmmu-benchmark.github.io/)
- [Dataset (Hugging Face)](https://huggingface.co/datasets/MMMU/MMMU_Pro)
- [Paper](https://arxiv.org/abs/2409.02813)
- [MMMU GitHub repository](https://github.com/MMMU-Benchmark/MMMU)
